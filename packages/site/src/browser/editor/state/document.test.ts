import { describe, expect, it } from "vitest";
import { mergeBlocks } from "../../../shared/blocks.ts";
import type { EditableDocument } from "../../../shared/contracts.ts";
import { frenchEditorTexts as texts } from "../texts.ts";
import {
  documentOptions,
  draftStatus,
  editedEntry,
  failedStatus,
  newPageChanges,
  referencedFiles,
  savedStatus,
  type EditedDocument,
  type EntryChecks,
} from "./document.ts";
import { toDoc } from "./model.ts";
import { readEntry } from "./yaml.ts";

const PAGE = `kind: entry
id: offre
name: Présenter une offre
description: Une offre se présente dans une carte.
sections:
  - kind: section
    for: all
    freeform:
      - title: Une carte par offre
        body: |-
          Une liste d'offres montre une carte par offre.

          ![Une carte](media/carte.png)
        examples:
          - title: Une carte
            showcase:
              kind: html
              url: media/carte.html
  - kind: dev.unicorne.callout
    for: all
    items:
      - tone: warning
        body: ""
`;

const blocks = mergeBlocks();

/** The page as the editor opens it, with its fields changed by `fields`. */
function edited(fields: Partial<EditedDocument> = {}): EditedDocument {
  const orig = readEntry(PAGE);
  return {
    doc: toDoc(orig, new Set(blocks.keys())),
    orig,
    name: "Présenter une offre",
    group: "",
    path: "pages/offre.dsds.yaml",
    blocks,
    ...fields,
  };
}

/** The checks of an example: its fragment, and the errors `check` counts in it. */
const checks = (fragment: string | undefined, errors = 0): EntryChecks => ({
  fragment: (path) => (path === "pages/media/carte.html" ? fragment : undefined),
  errors: () => errors,
});

describe("the document in the editor", () => {
  it("finds the files a document points at, from the root", () => {
    const { doc, path } = edited();
    expect([...referencedFiles(doc, path)].map(([file, { kind }]) => [file, kind])).toEqual([
      ["pages/media/carte.png", "image"],
      ["pages/media/carte.html", "html"],
    ]);
  });

  it("lists an empty name, an empty example and an empty field of a block as blocks to fix", () => {
    const { problems } = editedEntry(edited({ name: " " }), checks(""), texts);
    expect(problems.map(({ message }) => message)).toEqual([
      texts.emptyName,
      texts.emptyExample,
      texts.emptyBlockField("Encadré", "Texte"),
    ]);
  });

  it("counts the errors of an example, and waits for its fragment before it says anything", () => {
    const message = (fragment: string | undefined, errors: number) =>
      editedEntry(edited(), checks(fragment, errors), texts)
        .problems.map(({ message }) => message)
        .filter((text) => text !== texts.emptyBlockField("Encadré", "Texte"));
    expect(message("<u-badge></u-badge>", 2)).toEqual([texts.exampleErrors(2)]);
    expect(message("<u-badge>Nouveau</u-badge>", 0)).toEqual([]);
    expect(message(undefined, 0)).toEqual([]);
  });

  it("writes the name and the group in the entry, and leaves the rest as read", () => {
    const { entry } = editedEntry(
      edited({ name: "Présenter des offres", group: "Patterns" }),
      checks("<u-badge>Nouveau</u-badge>"),
      texts,
    );
    expect(entry.name).toBe("Présenter des offres");
    expect(entry.metadata).toEqual({ group: "Patterns" });
    expect(entry.description).toBe("Une offre se présente dans une carte.");
    expect(entry.sections).toEqual(readEntry(PAGE).sections);
  });

  it("lists a new page in the root document, and places it in the navigation", () => {
    const pages = {
      folder: "pages",
      root: "design-system.dsds.yaml",
      navigation: "navigation.yaml",
    };
    const document: EditableDocument = {
      id: "prix",
      name: "Écrire un prix",
      kind: "entry",
      path: "pages/prix.dsds.yaml",
    };
    const root = "name: Démo\nrefs:\n  - href: ./pages/offre.dsds.yaml\n    rel: file\n";
    const navigation = "- label: Patterns\n  items:\n    - page: offre\n";
    expect(newPageChanges(pages, document, { root, navigation }, [0])).toEqual([
      {
        path: "design-system.dsds.yaml",
        text: `${root}  - href: ./pages/prix.dsds.yaml\n    rel: file\n`,
      },
      { path: "navigation.yaml", text: `${navigation}    - page: prix\n` },
    ]);
    // Placed nowhere: the navigation does not change.
    expect(newPageChanges(pages, document, { root, navigation }, undefined)).toHaveLength(1);
  });

  it("names each document of the list with its kind, and says what a save did", () => {
    expect(
      documentOptions(
        [
          { id: "navigation", name: "Navigation", kind: "navigation", path: "navigation.yaml" },
          { id: "offre", name: "Offre", kind: "entry", path: "pages/offre.dsds.yaml" },
          { id: "badge", name: "Badge", kind: "component", path: "src/badge.dsds.yaml" },
        ],
        texts,
      ).map(({ label }) => label),
    ).toEqual(["Navigation", `Offre · ${texts.page}`, `Badge · ${texts.component}`]);
    const pullRequest = { number: 3, url: "https://github.com/dsi/demo/pull/3" };
    expect(draftStatus(undefined, texts)).toBeUndefined();
    expect(draftStatus(pullRequest, texts)).toEqual({
      variant: "information",
      text: texts.draft(3),
      href: pullRequest.url,
    });
    expect(savedStatus(undefined, texts).text).toBe(texts.savedLocally);
    expect(savedStatus(pullRequest, texts).text).toBe(texts.saved(3));
    expect(failedStatus(new Error("404"), texts)).toEqual({
      variant: "danger",
      text: texts.failed("404"),
    });
  });
});
