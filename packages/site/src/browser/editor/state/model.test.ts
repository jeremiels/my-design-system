import { execFileSync } from "node:child_process";
import { globSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { EditorState, TextSelection } from "prosemirror-state";
import { afterAll, describe, expect, it } from "vitest";
import { mergeBlocks } from "../../../shared/blocks.ts";
import { fromDoc, schema, toDoc, type Fields } from "./model.ts";
import { readEntry, writeEntry } from "./yaml.ts";

const root = fileURLToPath(new URL("../../../../../../", import.meta.url));
const bin = (name: string) => join(root, "node_modules/.bin", name);

/** Every page and every component document of the base and of ACME. */
const files = globSync(
  [
    "packages/components/src/components/*/*.dsds.yaml",
    "packages/components/pages/*.dsds.yaml",
    "examples/acme-design-system/src/components/*/*.dsds.yaml",
    "examples/acme-design-system/pages/*.dsds.yaml",
  ],
  { cwd: root },
);

const read = (file: string) => readFileSync(join(root, file), "utf8");

/** The kinds of the blocks outside DSDS: the base's, and ACME's (`src/site-blocks.ts`). */
const blockKinds = new Set([...mergeBlocks().keys(), "acme.highlight"]);

/** The folders `temporary()` made: removed after the tests. */
const folders: string[] = [];
afterAll(() => {
  for (const folder of folders) {
    rmSync(folder, { recursive: true, force: true });
  }
});

/** Writes `source` into a folder of its own, as `name`, and returns its path. */
function temporary(name: string, source: string): string {
  const folder = mkdtempSync(join(tmpdir(), "unicorne-editor-"));
  folders.push(folder);
  const file = join(folder, name);
  writeFileSync(file, source);
  return file;
}

/** Whether the DSDS tools accept a document: its schema and its format. */
function dsdsAccepts(file: string): void {
  execFileSync(bin("dsds-validate"), [file], { stdio: "pipe" });
  execFileSync(bin("dsds-format"), ["--check", file], { stdio: "pipe" });
}

/** The lines of `after` that are not those of `before`, and the reverse. */
function changedLines(before: string, after: string) {
  const a = before.split("\n");
  const b = after.split("\n");
  return {
    removed: a.filter((line) => !b.includes(line)),
    added: b.filter((line) => !a.includes(line)),
  };
}

/** The document of an entry, edited by `edit`, then written back. */
function edited(source: string, edit: (state: EditorState) => EditorState) {
  const entry = readEntry(source);
  const state = edit(EditorState.create({ doc: toDoc(entry) }));
  const { entry: out, problems } = fromDoc(state.doc, entry);
  return { yaml: writeEntry(source, out), entry: out, problems };
}

describe("the editor's model", () => {
  it("finds the documents of the base and of ACME", () => {
    expect(files.length).toBeGreaterThan(55);
  });

  it.each(files)("gives back %s as is, without an edit", (file) => {
    const source = read(file);
    const entry = readEntry(source);
    const { entry: out, problems } = fromDoc(toDoc(entry), entry);
    expect(out).toEqual(entry);
    expect(JSON.stringify(out)).toBe(JSON.stringify(entry));
    expect(problems).toEqual([]);
    expect(writeEntry(source, out)).toBe(source);
  });

  it("opens every section of the pages as blocks, none kept raw", () => {
    for (const file of files.filter((f) => f.includes("/pages/"))) {
      const doc = toDoc(readEntry(read(file)), blockKinds);
      const raw: string[] = [];
      doc.descendants((node) => {
        if (node.type.name.startsWith("raw_")) {
          raw.push(node.type.name);
        }
      });
      expect(raw, file).toEqual([]);
    }
  });

  it("opens a block outside DSDS by its kind, and writes back the one field changed", () => {
    const source = read("packages/components/pages/principes-de-la-couleur.dsds.yaml");
    const entry = readEntry(source);
    expect(toDoc(entry).toJSON().content).toContainEqual(
      expect.objectContaining({ type: "raw_section" }),
    );
    let state = EditorState.create({ doc: toDoc(entry, blockKinds) });
    let at = -1;
    state.doc.forEach((node, pos) => {
      if (node.type.name === "custom_block") {
        at = pos;
      }
    });
    const block = state.doc.nodeAt(at)!;
    const orig = block.attrs.orig as Fields;
    const [item] = orig.items as Fields[];
    state = state.apply(
      state.tr.setNodeMarkup(at, undefined, {
        orig: { ...orig, items: [{ ...item, tone: "warning" }] },
      }),
    );
    const { entry: out, problems } = fromDoc(state.doc, entry);
    expect(problems).toEqual([]);
    const yaml = writeEntry(source, out);
    expect(changedLines(source, yaml)).toEqual({
      removed: ["      - tone: information"],
      added: ["      - tone: warning"],
    });
    dsdsAccepts(temporary("principes-de-la-couleur.dsds.yaml", yaml));
  });

  it("changes one line of the YAML for one word of a rule", () => {
    const source = read("packages/components/src/components/alert/alert.dsds.yaml");
    const { yaml, problems } = edited(source, (state) => {
      let at = -1;
      state.doc.descendants((node, pos) => {
        if (at < 0 && node.type.name === "rule") {
          at = pos + 1 + node.textContent.indexOf("message");
        }
      });
      return state.apply(state.tr.insertText("bref ", at));
    });
    expect(problems).toEqual([]);
    const { removed, added } = changedLines(source, yaml);
    expect(removed).toEqual([
      "        statement: Utilisez `alert` pour un message lié au contenu qui l'entoure, comme le résultat d'un formulaire.",
    ]);
    expect(added).toEqual([
      "        statement: Utilisez `alert` pour un bref message lié au contenu qui l'entoure, comme le résultat d'un formulaire.",
    ]);
    dsdsAccepts(temporary("alert.dsds.yaml", yaml));
  });

  it("writes a new title and its text as a free section, in the order of the schema", () => {
    const source = read("packages/components/src/components/badge/badge.dsds.yaml");
    const { yaml, entry, problems } = edited(source, (state) => {
      const end = state.doc.content.size;
      const blocks = [
        schema.node("heading", { level: 2 }, schema.text("Accessibilité")),
        schema.node("paragraph", null, [
          schema.text("Le badge "),
          schema.text("ne remplace pas", [schema.marks.strong.create()]),
          schema.text(" un texte. Voir "),
          schema.node("ref", { id: "tag" }),
          schema.text("."),
        ]),
      ];
      return state.apply(state.tr.insert(end, blocks));
    });
    expect(problems).toEqual([]);
    const sections = entry.sections as Fields[];
    expect(sections.at(-1)).toEqual({
      kind: "section",
      for: "all",
      freeform: [
        { title: "Accessibilité", body: "Le badge **ne remplace pas** un texte. Voir <dsds:tag>." },
      ],
    });
    expect(changedLines(source, yaml).removed).toEqual([]);
    dsdsAccepts(temporary("badge.dsds.yaml", yaml));
  });

  it("writes a new rule with its level, and `checkedBy: manual`", () => {
    const source = read("packages/components/src/components/alert/alert.dsds.yaml");
    const { yaml, entry } = edited(source, (state) => {
      let end = -1;
      state.doc.descendants((node, pos) => {
        if (node.type.name === "rule_group") {
          end = pos + node.nodeSize - 1;
        }
      });
      const rule = schema.node(
        "rule",
        { level: "must-not" },
        schema.text("N'empilez pas deux alertes."),
      );
      return state.apply(state.tr.insert(end, rule));
    });
    const items = (entry.sections as Fields[])[1]!.items as Fields[];
    expect(items.at(-1)).toEqual({
      level: "must-not",
      statement: "N'empilez pas deux alertes.",
      checkedBy: "manual",
    });
    expect(changedLines(source, yaml).removed).toEqual([]);
    dsdsAccepts(temporary("alert.dsds.yaml", yaml));
  });

  it("moves a rule, and keeps its other fields", () => {
    const source = read("packages/components/src/components/alert/alert.dsds.yaml");
    const before = readEntry(source);
    const { entry } = edited(source, (state) => {
      let first: { pos: number; size: number } | undefined;
      state.doc.descendants((node, pos) => {
        if (!first && node.type.name === "rule") {
          first = { pos, size: node.nodeSize };
        }
      });
      const rule = state.doc.nodeAt(first!.pos)!;
      const tr = state.tr.delete(first!.pos, first!.pos + first!.size);
      return state.apply(
        tr.insert(tr.mapping.map(first!.pos) + tr.doc.nodeAt(first!.pos)!.nodeSize, rule),
      );
    });
    const items = (entry.sections as Fields[])[1]!.items as Fields[];
    const old = (before.sections as Fields[])[1]!.items as Fields[];
    expect(items).toEqual([old[1], old[0]]);
  });

  it("lists the blocks DSDS cannot hold where they are", () => {
    const entry = readEntry(read("packages/components/pages/principes-de-la-couleur.dsds.yaml"));
    let state = EditorState.create({ doc: toDoc(entry) });
    // A paragraph after a group of rules, and a title 4 at the top.
    state = state.apply(
      state.tr.insert(state.doc.content.size, schema.node("paragraph", null, schema.text("Seul."))),
    );
    state = state.apply(
      state.tr.insert(0, schema.node("heading", { level: 4 }, schema.text("Trop bas"))),
    );
    const { problems } = fromDoc(state.doc, entry);
    expect(problems.map(({ message }) => message)).toEqual([
      "Ce titre 4 n'a pas de titre 3 au-dessus de lui.",
      ...((entry.sections as Fields[]).at(-1)!.kind === "guidelines"
        ? ["Ce bloc n'a pas de titre au-dessus de lui : ajoutez un titre."]
        : []),
      "La page n'a pas d'introduction : écrivez un paragraphe avant le premier titre.",
    ]);
  });

  it("keeps a body it would not write back as is, like a padded table, as is", () => {
    const source = `kind: entry
id: tableau
name: Tableau
description: Une page avec un tableau.
sections:
  - kind: section
    for: all
    freeform:
      - title: Valeurs
        body: |-
          | Nom | Valeur |
          | --- | ------ |
          | a   | 1      |
`;
    const entry = readEntry(source);
    const doc = toDoc(entry);
    expect(doc.child(2).type.name).toBe("raw_body");
    const state = EditorState.create({ doc });
    const tr = state.tr.setSelection(TextSelection.create(doc, 1)).insertText("Toujours ");
    const { entry: out } = fromDoc(state.apply(tr).doc, entry);
    const written = writeEntry(source, out);
    expect(changedLines(source, written)).toEqual({
      removed: ["description: Une page avec un tableau."],
      added: ["description: Toujours Une page avec un tableau."],
    });
  });

  it("opens a table as cells, and writes back the one cell changed", () => {
    const source = `kind: entry
id: tableau
name: Tableau
description: Une page avec un tableau.
sections:
  - kind: section
    for: all
    freeform:
      - title: Valeurs
        body: |-
          | Nom | Valeur |
          | :--- | ---: |
          | \`a\` | 1 \\| 2 |
          | b | <dsds:button> |
`;
    const entry = readEntry(source);
    const doc = toDoc(entry);
    const table = doc.child(2);
    expect(table.type.name).toBe("table");
    expect(table.child(0).child(1).type.name).toBe("table_header");
    expect(table.child(0).child(1).attrs.align).toBe("right");
    expect(table.child(1).child(1).textContent).toBe("1 | 2");
    let cell = -1;
    doc.descendants((node, pos) => {
      if (cell < 0 && node.textContent === "b" && node.type.name === "table_cell") {
        cell = pos;
      }
    });
    const state = EditorState.create({ doc });
    const tr = state.tr.insertText("2", cell + 2);
    const { entry: out } = fromDoc(state.apply(tr).doc, entry);
    expect(changedLines(source, writeEntry(source, out))).toEqual({
      removed: ["          | b | <dsds:button> |"],
      added: ["          | b2 | <dsds:button> |"],
    });
  });
});
