// The editor of the site in a browser (ADR 0041, D9): sign in, open a
// document, edit its blocks beside their preview, propose the change, on a
// GitHub in memory.
import "../../shared/site.css";
import "./editor.css";
import { defineEditor } from "./define.ts";
import { allComponents, defineComponents } from "@unicorne/components";
import axe from "axe-core";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { page, userEvent } from "vitest/browser";
import { FakeGitHub } from "../testing.ts";
import type { DesignSystemDocs } from "@unicorne/catalog/entries";
import { frenchTexts } from "../../shared/texts.ts";
import type { EditorData } from "../../shared/contracts.ts";
import type { SiteEditor } from "./ui/site-editor.ts";
import { LOCAL_API } from "./repository/local.ts";

const PAGE = `kind: entry
id: offre
name: Présenter une offre
description: Une offre se présente dans une carte.
sections:
  - kind: section
    for: all
    freeform:
      - title: Une carte par offre
        body: Une liste d'offres montre une carte par offre.
  - kind: guidelines
    for: all
    title: À faire
    items:
      - level: must
        statement: Donnez un titre à chaque carte.
        checkedBy: manual
      - level: should
        statement: Gardez un seul bouton par carte.
        checkedBy: manual
`;

const BADGE = `kind: component
id: badge
name: Badge
description: Un statut, en un mot.
metadata:
  group: Retours
sections:
  - kind: guidelines
    for: all
    items:
      - level: must
        statement: Écrivez le statut en un mot.
        checkedBy: manual
`;

/** The documentation of the site, from its `docs.json`. */
const docs: DesignSystemDocs = {
  name: "Démo",
  prefix: "u",
  package: "@dsi/demo",
  description: "",
  components: [
    {
      name: "badge",
      tag: "u-badge",
      className: "Badge",
      summary: "",
      description: "",
      attributes: [],
      properties: [],
      events: [],
      slots: [],
      parts: [],
      tokens: [],
      methods: [],
      guidelines: [],
      source: { package: "@dsi/demo", path: "src/badge.dsds.yaml" },
    },
  ],
  pages: [
    {
      id: "offre",
      name: "Présenter une offre",
      description: "",
      sections: [],
      source: { package: "@dsi/demo", path: "pages/offre.dsds.yaml" },
    },
  ],
  tokens: [],
  tokenModifiers: [],
  tokenGroups: [],
  icons: [],
  rules: [],
  cssRules: [],
  internal: [],
  importCode: () => 'import "@dsi/demo/define";',
};

const data: EditorData = {
  base: "/",
  repository: { repository: "dsi/demo" },
  // The package of the documentation is the repository.
  packages: { "@dsi/demo": "" },
  texts: frenchTexts,
};

const ROOT = `# Le document racine.
name: Démo
refs:
  - href: ./pages/offre.dsds.yaml
    rel: file
  - href: ./src/badge.dsds.yaml
    rel: file
`;

const NAVIGATION = `# La navigation.
- generated: components
- label: Patterns
  items:
    - page: offre
`;

/** The data of a site that creates pages: its root document and its navigation are in the repository. */
const withPages: EditorData = {
  ...data,
  pages: { folder: "pages", root: "design-system.dsds.yaml", navigation: "navigation.yaml" },
};

defineComponents({ prefix: "u", components: allComponents });
// A design system's block, over the base's callout.
defineEditor([
  {
    highlight: {
      kind: "demo.highlight",
      label: "Mise en avant",
      fields: [{ name: "heading", label: "Titre de la carte", type: "text", required: true }],
      render: (values, { html }) => html`<p>${values.heading}</p>`,
    },
  },
]);

let fake: FakeGitHub;
let editor: SiteEditor;
const realFetch = globalThis.fetch;

const text = () => page.getByRole("textbox", { name: "Contenu de la page" });
const preview = () => page.getByRole("region", { name: "Aperçu" });

/** Signs in with a token. */
async function signIn() {
  // Without an OAuth service, the token is the only way in: its form is open.
  await page.getByRole("textbox", { name: "Jeton d'accès" }).fill("jeton");
  await page.getByRole("button", { name: "Se connecter avec GitHub" }).click();
  await expect.element(page.getByText("Connecté : designer")).toBeVisible();
}

/** Signs in with a token, then opens a document by its name in the list. */
async function open(name: RegExp, surface = true) {
  await signIn();
  await page.getByRole("combobox", { name: "Document" }).click();
  await page.getByRole("option", { name }).click();
  if (surface) {
    await expect.element(text()).toBeVisible();
  }
}

/** Inserts a block by the `/` menu, in a new block after the one that holds `content`. */
async function insert(content: string, choice: string) {
  await caretAfter(content);
  await userEvent.keyboard(`{Enter}/${choice.toLowerCase()}`);
  await expect.element(page.getByRole("option", { name: choice })).toBeVisible();
  await userEvent.keyboard("{Enter}");
}

/** Saves, and waits for the pull request. */
async function save() {
  await page.getByRole("button", { name: "Enregistrer et proposer" }).click();
  await expect.element(page.getByText(/Enregistré dans la proposition/)).toBeVisible();
}

/** Puts the caret at the end of the block that holds `content`. */
async function caretAfter(content: string) {
  await text().getByText(content).click();
  await userEvent.keyboard("{End}");
}

/** A blue pixel, as a PNG. */
const PIXEL = Uint8Array.from(
  atob(
    "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==",
  ),
  (char) => char.charCodeAt(0),
);

/** The editor, in a page of the site, on `editorData`. */
function mount(editorData: EditorData) {
  editor = document.createElement("site-editor") as SiteEditor;
  editor.data = editorData;
  editor.docs = docs;
  const content = document.createElement("article");
  content.className = "site-content";
  content.append(editor);
  document.body.append(content);
}

beforeEach(() => {
  sessionStorage.clear();
  fake = new FakeGitHub({
    repository: "dsi/demo",
    files: {
      "design-system.dsds.yaml": ROOT,
      "navigation.yaml": NAVIGATION,
      "pages/offre.dsds.yaml": PAGE,
      "pages/media/carte.png": PIXEL,
      "src/badge.dsds.yaml": BADGE,
    },
  });
  globalThis.fetch = fake.fetch(realFetch);
  mount(data);
});

afterEach(() => {
  editor.parentElement!.remove();
  globalThis.fetch = realFetch;
});

describe("the editor", () => {
  it("opens a page beside its preview, and passes axe", async () => {
    await open(/Présenter une offre/);
    await expect
      .element(preview().getByRole("heading", { level: 1 }))
      .toHaveTextContent("Présenter une offre");
    await expect.element(preview().getByText("Donnez un titre à chaque carte.")).toBeVisible();
    // The list of documents fades out after the choice: axe reads it until it is gone.
    await expect
      .poll(async () =>
        (await axe.run(editor)).violations.map(
          ({ id, nodes }) => `${id}: ${nodes[0]?.html} ${nodes[0]?.any[0]?.message}`,
        ),
      )
      .toEqual([]);
  });

  it("previews a change as it is typed, and proposes it in a pull request", async () => {
    await open(/Présenter une offre/);
    await caretAfter("Une offre se présente dans une carte.");
    await userEvent.keyboard(" Toujours.");
    await expect.element(preview().getByText(/dans une carte\. Toujours\./)).toBeVisible();

    await page.getByRole("button", { name: "Enregistrer et proposer" }).click();
    await expect.element(page.getByText(/Enregistré dans la proposition n° 1/)).toBeVisible();
    expect(fake.file("docs/offre", "pages/offre.dsds.yaml")).toBe(
      PAGE.replace("dans une carte.\n", "dans une carte. Toujours.\n"),
    );
    expect(fake.file("main", "pages/offre.dsds.yaml")).toBe(PAGE);
    expect(fake.pulls).toMatchObject([
      { title: "docs: Présenter une offre", head: "docs/offre", base: "main" },
    ]);
  });

  it("inserts a title and its text by the / menu", async () => {
    await open(/Présenter une offre/);
    await caretAfter("Une liste d'offres montre une carte par offre.");
    await userEvent.keyboard("{Enter}/titre 3");
    await expect.element(page.getByRole("option", { name: "Titre 3" })).toBeVisible();
    await userEvent.keyboard(
      "{ArrowDown}{ArrowUp}{Enter}Dans une liste{Enter}Une carte par ligne.",
    );
    await expect
      .element(preview().getByRole("heading", { level: 3, name: "Dans une liste" }))
      .toBeVisible();

    await page.getByRole("button", { name: "Enregistrer et proposer" }).click();
    await expect.element(page.getByText(/Enregistré/)).toBeVisible();
    expect(fake.file("docs/offre", "pages/offre.dsds.yaml")).toContain(
      [
        "        body: Une liste d'offres montre une carte par offre.",
        "        items:",
        "          - title: Dans une liste",
        "            body: Une carte par ligne.",
      ].join("\n"),
    );
  });

  it("moves a rule with Alt+Arrow, and changes its level", async () => {
    await open(/Présenter une offre/);
    await caretAfter("Donnez un titre à chaque carte.");
    await userEvent.keyboard("{Alt>}{ArrowDown}{/Alt}");
    const levels = page.getByRole("combobox", { name: "Niveau de la règle" });
    await expect.element(levels.first()).toHaveTextContent("Devrait");
    await levels.first().click();
    await page.getByRole("option", { name: "Peut" }).click();
    await expect.element(preview().getByText("Peut")).toBeVisible();

    await page.getByRole("button", { name: "Enregistrer et proposer" }).click();
    await expect.element(page.getByText(/Enregistré/)).toBeVisible();
    expect(fake.file("docs/offre", "pages/offre.dsds.yaml")).toContain(
      [
        "      - level: may",
        "        statement: Gardez un seul bouton par carte.",
        "        checkedBy: manual",
        "      - level: must",
        "        statement: Donnez un titre à chaque carte.",
      ].join("\n"),
    );
  });

  it("adds a block after another by its +, and chooses its kind in the / menu", async () => {
    await open(/Présenter une offre/);
    await userEvent.hover(text().getByText("Une liste d'offres montre une carte par offre."));
    await page.getByRole("button", { name: "Ajouter un bloc après" }).click();
    await expect.element(page.getByRole("option", { name: "Titre 2" })).toBeVisible();
    await userEvent.keyboard("titre 3{Enter}Dans une liste{Enter}Une carte par ligne.");
    await expect
      .element(preview().getByRole("heading", { level: 3, name: "Dans une liste" }))
      .toBeVisible();

    await save();
    expect(fake.file("docs/offre", "pages/offre.dsds.yaml")).toContain(
      [
        "        body: Une liste d'offres montre une carte par offre.",
        "        items:",
        "          - title: Dans une liste",
        "            body: Une carte par ligne.",
      ].join("\n"),
    );
  });

  it("moves, duplicates and removes a block from the actions of its ⋮⋮, by the keyboard", async () => {
    await open(/Présenter une offre/);
    await userEvent.hover(text().getByText("Gardez un seul bouton par carte."));
    const grip = page.getByRole("button", { name: "Déplacer ou modifier le bloc" });
    // The focus goes to the host of the button, whose shadow root holds its <button>.
    const gripFocused = () => document.activeElement?.matches(".site-editor-grip") ?? false;
    await grip.click();
    const actions = page.getByRole("menu", { name: "Déplacer ou modifier le bloc" });
    await expect.element(actions.getByRole("menuitem", { name: "Monter" })).toHaveFocus();
    await expect.element(actions.getByRole("menuitem", { name: "Descendre" })).toBeDisabled();
    expect((await axe.run(editor)).violations.map(({ id }) => id)).toEqual([]);
    await userEvent.keyboard("{Enter}");
    await expect.element(actions).not.toBeInTheDocument();
    await expect.poll(gripFocused).toBe(true);

    // Escape closes the menu, and gives the focus back to ⋮⋮.
    await userEvent.keyboard("{Enter}");
    await expect.element(actions).toBeVisible();
    await userEvent.keyboard("{Escape}");
    await expect.element(actions).not.toBeInTheDocument();
    await expect.poll(gripFocused).toBe(true);

    await userEvent.keyboard("{Enter}{End}{ArrowUp}{Enter}");
    await expect.element(text().getByText("Gardez un seul bouton par carte.").nth(1)).toBeVisible();
    await userEvent.keyboard("{Enter}{End}{Enter}");
    await expect.element(text().getByText("Gardez un seul bouton par carte.")).toBeVisible();

    await save();
    expect(fake.file("docs/offre", "pages/offre.dsds.yaml")).toContain(
      [
        "      - level: should",
        "        statement: Gardez un seul bouton par carte.",
        "        checkedBy: manual",
        "      - level: must",
        "        statement: Donnez un titre à chaque carte.",
        "        checkedBy: manual",
        "",
      ].join("\n"),
    );
  });

  it("turns a block into another kind from its ⋮⋮, and checks its own", async () => {
    await open(/Présenter une offre/);
    const actions = page.getByRole("menu", { name: "Déplacer ou modifier le bloc" });
    const grip = page.getByRole("button", { name: "Déplacer ou modifier le bloc" });
    await userEvent.hover(text().getByText("Une liste d'offres montre une carte par offre."));
    await grip.click();
    const kinds = actions.getByRole("group", { name: "Transformer en" });
    await expect
      .element(kinds.getByRole("menuitemradio", { name: "Texte", checked: true }))
      .toBeDisabled();
    expect((await axe.run(editor)).violations.map(({ id }) => id)).toEqual([]);
    await kinds.getByRole("menuitemradio", { name: "Liste à puces" }).click();
    const line = "Une liste d'offres montre une carte par offre.";
    /** The tag of the block that holds the line, in the surface. */
    const kindOf = () => document.querySelector(".ProseMirror > :nth-child(3)")?.tagName;
    await expect.poll(kindOf).toBe("UL");

    // A list turns into the other list, then into a quote; a rule has no kinds.
    await userEvent.hover(text().getByText(line));
    await grip.click();
    await kinds.getByRole("menuitemradio", { name: "Liste numérotée" }).click();
    await expect.poll(kindOf).toBe("OL");
    await userEvent.hover(text().getByText(line));
    await grip.click();
    await kinds.getByRole("menuitemradio", { name: "Citation" }).click();
    await expect.poll(kindOf).toBe("BLOCKQUOTE");
    await userEvent.hover(text().getByText("Donnez un titre à chaque carte."));
    await grip.click();
    await expect.element(actions.getByRole("menuitem", { name: "Dupliquer" })).toBeVisible();
    await expect.element(kinds).not.toBeInTheDocument();
    await userEvent.keyboard("{Escape}");

    await save();
    expect(fake.file("docs/offre", "pages/offre.dsds.yaml")).toContain(
      `body: "> Une liste d'offres montre une carte par offre."`,
    );
  });

  it("drags a block by its ⋮⋮ before another, and opens no menu on release", async () => {
    await open(/Présenter une offre/);
    await userEvent.hover(text().getByText("Gardez un seul bouton par carte."));
    await userEvent.dragAndDrop(
      page.getByRole("button", { name: "Déplacer ou modifier le bloc" }),
      text().getByText("Donnez un titre à chaque carte."),
      { targetPosition: { x: 4, y: 2 } },
    );
    await expect
      .element(page.getByRole("menu", { name: "Déplacer ou modifier le bloc" }))
      .not.toBeInTheDocument();

    await save();
    expect(fake.file("docs/offre", "pages/offre.dsds.yaml")).toMatch(
      /statement: Gardez un seul bouton par carte\.\n.*\n.*\n\s+statement: Donnez un titre/,
    );
  });

  it("puts a selected text in bold from its bar, and passes axe", async () => {
    await open(/Présenter une offre/);
    await caretAfter("Une liste d'offres montre une carte par offre.");
    await userEvent.keyboard(`{Shift>}${"{ArrowLeft}".repeat(6)}{/Shift}`);
    const bar = page.getByRole("toolbar", { name: "Mise en forme" });
    await expect.element(bar).toBeVisible();
    expect((await axe.run(editor)).violations.map(({ id }) => id)).toEqual([]);
    await page.getByRole("button", { name: "Gras" }).click();
    await expect.element(page.getByRole("button", { name: "Gras", pressed: true })).toBeVisible();
    await expect
      .element(preview().getByText("offre.", { exact: true }))
      .toHaveProperty("tagName", "STRONG");
    // The caret alone: no bar.
    await userEvent.keyboard("{End}");
    await expect.element(bar).not.toBeInTheDocument();

    await save();
    expect(fake.file("docs/offre", "pages/offre.dsds.yaml")).toContain(
      "body: Une liste d'offres montre une carte par **offre.**",
    );
  });

  it("links a selected text with Ctrl+K, and reaches the bar with Alt+F10", async () => {
    await open(/Présenter une offre/);
    await caretAfter("Une liste d'offres montre une carte par offre.");
    await userEvent.keyboard(`{Shift>}${"{ArrowLeft}".repeat(6)}{/Shift}{Control>}k{/Control}`);
    // The focus goes to the host of each control, whose shadow root holds the native one.
    const focused = () => document.activeElement?.getAttribute("label") ?? "";
    await expect.poll(focused).toBe("Adresse du lien");
    expect((await axe.run(editor)).violations.map(({ id }) => id)).toEqual([]);
    await userEvent.keyboard("https://exemple.fr/offres{Enter}");
    await expect
      .element(preview().getByRole("link", { name: "offre." }))
      .toHaveAttribute("href", "https://exemple.fr/offres");

    // The selection stays: Alt+F10 reaches the bar, the arrows move in it, Escape goes back.
    await userEvent.keyboard("{Alt>}{F10}{/Alt}");
    await expect.poll(focused).toBe("Gras");
    await userEvent.keyboard("{ArrowRight}");
    await expect.poll(focused).toBe("Italique");
    await userEvent.keyboard("{Enter}");
    await expect.poll(focused).toBe("Italique");
    await userEvent.keyboard("{Escape}");
    await expect.element(text()).toHaveFocus();

    await save();
    expect(fake.file("docs/offre", "pages/offre.dsds.yaml")).toContain(
      "body: Une liste d'offres montre une carte par *[offre.](https://exemple.fr/offres)*",
    );
  });

  it("lists the blocks to fix, and waits for them before saving", async () => {
    await open(/Présenter une offre/);
    await text().getByText("Une offre se présente dans une carte.").click();
    await userEvent.keyboard(`{End}${"{Backspace}".repeat(60)}`);
    await expect.element(page.getByText(/La page n'a pas d'introduction/)).toBeVisible();
    await expect
      .element(page.getByRole("button", { name: "Enregistrer et proposer" }))
      .toHaveAttribute("disabled");
  });

  it("edits the document of a component, and its group", async () => {
    await open(/Badge/);
    await expect.element(preview().getByRole("heading", { level: 1 })).toHaveTextContent("Badge");
    await page.getByRole("textbox", { name: "Groupe" }).fill("Contenu");
    await page.getByRole("button", { name: "Enregistrer et proposer" }).click();
    await expect.element(page.getByText(/Enregistré/)).toBeVisible();
    expect(fake.file("docs/badge", "src/badge.dsds.yaml")).toBe(
      BADGE.replace("group: Retours", "group: Contenu"),
    );
  });

  it("opens the document a page of the site links to: ?document=", async () => {
    const url = location.href;
    history.replaceState(null, "", "?document=badge");
    try {
      await signIn();
      await expect.element(text()).toBeVisible();
      await expect.element(preview().getByRole("heading", { level: 1 })).toHaveTextContent("Badge");
    } finally {
      history.replaceState(null, "", url);
    }
  });

  it("edits the files on disk without signing in, as unicorne-site dev serves them", async () => {
    // The files API of `unicorne-site dev`, in memory.
    const disk = new Map<string, string>([
      ["design-system.dsds.yaml", ROOT],
      ["navigation.yaml", NAVIGATION],
      ["pages/offre.dsds.yaml", PAGE],
      ["src/badge.dsds.yaml", BADGE],
    ]);
    globalThis.fetch = async (input, init) => {
      const url = new URL(String(input), location.href);
      if (url.pathname !== LOCAL_API) {
        return realFetch(input, init);
      }
      if (init?.method === "POST") {
        const { files } = JSON.parse(String(init.body)) as {
          files: { path: string; text: string }[];
        };
        for (const { path, text } of files) {
          disk.set(path, text);
        }
        return new Response(null, { status: 204 });
      }
      const [query, path = ""] = [...url.searchParams][0]!;
      if (query === "folder") {
        const entries = [...disk.keys()]
          .filter(
            (file) =>
              file.startsWith(path ? `${path}/` : "") && !file.slice(path.length + 1).includes("/"),
          )
          .map((file) => ({ name: file.split("/").pop(), path: file, type: "file" }));
        return Response.json(entries);
      }
      const text = disk.get(path);
      return text === undefined
        ? new Response(null, { status: 404 })
        : Response.json({ text, sha: `${text.length}:${text}` });
    };
    editor.parentElement!.remove();
    mount({ ...data, local: true });

    await expect.element(page.getByText("Fichiers du dépôt, sur ce poste")).toBeVisible();
    await expect.element(page.getByText("Se connecter avec un jeton")).not.toBeInTheDocument();
    await page.getByRole("combobox", { name: "Document" }).click();
    await page.getByRole("option", { name: /Présenter une offre/ }).click();
    await caretAfter("Une offre se présente dans une carte.");
    await userEvent.keyboard(" Toujours.");
    await page.getByRole("button", { name: "Enregistrer", exact: true }).click();
    await expect.element(page.getByText(/Enregistré dans les fichiers du dépôt/)).toBeVisible();
    expect(disk.get("pages/offre.dsds.yaml")).toBe(
      PAGE.replace("dans une carte.\n", "dans une carte. Toujours.\n"),
    );
    expect(fake.pulls).toEqual([]);
  });

  it("reloads a document someone else changed, without saving over it", async () => {
    await open(/Présenter une offre/);
    fake.write("main", "pages/offre.dsds.yaml", PAGE.replace("une carte.\n", "un bloc.\n"));
    await caretAfter("Une offre se présente dans une carte.");
    await userEvent.keyboard(" Toujours.");
    await page.getByRole("button", { name: "Enregistrer et proposer" }).click();
    await expect.element(page.getByText(/a changé depuis son ouverture/)).toBeVisible();
    await expect.element(text().getByText("Une offre se présente dans un bloc.")).toBeVisible();
    expect(fake.pulls).toEqual([]);
  });

  it("writes a table, cell by cell, and adds a row with Enter", async () => {
    await open(/Présenter une offre/);
    await insert("Une liste d'offres montre une carte par offre.", "Tableau");
    await userEvent.keyboard("Nom{Tab}Valeur{Tab}a{Tab}1{Tab}b{Tab}2{Enter}3");
    await expect
      .element(preview().getByRole("table"))
      .toMatchTextContent(/Nom\s*Valeur\s*a\s*1\s*b\s*2\s*3/);
    // A column added after the selected cell, then removed from its own cell.
    await page.getByRole("button", { name: "Ajouter une colonne" }).click();
    await userEvent.keyboard("{Tab}");
    await page.getByRole("button", { name: "Retirer la colonne" }).click();
    await save();
    expect(fake.file("docs/offre", "pages/offre.dsds.yaml")).toContain(
      [
        "          Une liste d'offres montre une carte par offre.",
        "",
        "          | Nom | Valeur |",
        "          | --- | --- |",
        "          | a | 1 |",
        "          | b | 2 |",
        "          |  | 3 |",
      ].join("\n"),
    );
  });

  it("adds an image to media/, with its text alternative, in the commit of the page", async () => {
    await open(/Présenter une offre/);
    await insert("Une liste d'offres montre une carte par offre.", "Image");
    // The content of a modal is slotted: a descendant of the page, not of its `dialog`.
    await expect.element(page.getByRole("dialog", { name: "Choisir une image" })).toBeVisible();
    await expect.element(page.getByRole("button", { name: "carte.png" })).toBeVisible();
    const input = editor
      .querySelector("u-file-field")!
      .shadowRoot!.querySelector<HTMLInputElement>("input[type=file]")!;
    await userEvent.upload(
      page.elementLocator(input),
      new File([PIXEL as BlobPart], "Palette Bleue.png", { type: "image/png" }),
    );
    await expect.element(page.getByText("Cette image n'a pas de texte alternatif.")).toBeVisible();
    // The focus is in the field of the text alternative: the keyboard writes it.
    await expect.element(page.getByRole("textbox", { name: "Texte alternatif" })).toBeVisible();
    await userEvent.keyboard("Une palette de bleus.");
    await expect
      .element(preview().getByRole("img", { name: "Une palette de bleus." }))
      .toBeVisible();
    await save();
    expect(fake.bytes("docs/offre", "pages/media/palette-bleue.png")).toEqual(PIXEL);
    expect(fake.file("docs/offre", "pages/offre.dsds.yaml")).toContain(
      "          ![Une palette de bleus.](media/palette-bleue.png)",
    );
    expect(fake.commits).toEqual(["docs: Présenter une offre"]);
  });

  it("writes the code of a new example, checked by check, in its own file", async () => {
    await open(/Présenter une offre/);
    await insert("Une liste d'offres montre une carte par offre.", "Exemple de composant");
    await expect
      .element(page.getByText("Cet exemple n'a pas de code : écrivez son HTML."))
      .toBeVisible();
    await page.getByRole("textbox", { name: "Titre de l'exemple" }).fill("Un badge");
    await page.getByText("Code HTML").click();
    const code = page.getByRole("textbox", { name: "Code HTML" });
    await code.fill('<u-badge tone="info">Nouveau</u-badge>');
    await expect.element(page.getByText("Le code de cet exemple a une erreur.")).toBeVisible();
    await expect.element(page.getByText(/Ligne 1 : .*tone/)).toBeVisible();
    await code.fill("<u-badge>Nouveau</u-badge>");
    await expect.element(preview().getByText("Nouveau")).toBeVisible();
    await save();
    expect(fake.file("docs/offre", "pages/media/exemple.html")).toBe(
      "<u-badge>Nouveau</u-badge>\n",
    );
    expect(fake.file("docs/offre", "pages/offre.dsds.yaml")).toContain(
      [
        "        examples:",
        "          - title: Un badge",
        "            showcase:",
        "              kind: html",
        "              url: media/exemple.html",
      ].join("\n"),
    );
  });

  it("creates a page, lists it in the root document, and places it in the navigation", async () => {
    editor.parentElement!.remove();
    mount(withPages);
    await signIn();
    await page.getByRole("button", { name: "Nouvelle page" }).click();
    await expect.element(page.getByRole("dialog", { name: "Nouvelle page" })).toBeVisible();
    await page.getByRole("textbox", { name: "Titre de la page" }).fill("Écrire un prix");
    await page.getByRole("combobox", { name: "Place dans la navigation" }).click();
    await page.getByRole("option", { name: "Patterns" }).click();
    await page.getByRole("button", { name: "Créer la page" }).click();
    await expect.element(text()).toBeVisible();
    await expect.element(page.getByText(/La page n'a pas d'introduction/)).toBeVisible();
    await text().click();
    await userEvent.keyboard("Un prix s'écrit toutes taxes comprises.");
    await save();
    expect(fake.file("docs/ecrire-un-prix", "pages/ecrire-un-prix.dsds.yaml")).toBe(
      [
        "kind: entry",
        "id: ecrire-un-prix",
        "name: Écrire un prix",
        "description: Un prix s'écrit toutes taxes comprises.",
        "",
      ].join("\n"),
    );
    expect(fake.file("docs/ecrire-un-prix", "design-system.dsds.yaml")).toBe(
      ROOT.replace(
        "    rel: file\n",
        "    rel: file\n  - href: ./pages/ecrire-un-prix.dsds.yaml\n    rel: file\n",
      ),
    );
    expect(fake.file("docs/ecrire-un-prix", "navigation.yaml")).toBe(
      `${NAVIGATION}    - page: ecrire-un-prix\n`,
    );
    expect(fake.commits).toEqual(["docs: Écrire un prix"]);
  });

  it("finds the new pages that only a draft holds", async () => {
    fake.write("main", "x", "");
    editor.parentElement!.remove();
    const draft = new FakeGitHub({
      repository: "dsi/demo",
      files: { "pages/offre.dsds.yaml": PAGE },
    });
    globalThis.fetch = draft.fetch(realFetch);
    const github = await import("./repository/github.ts");
    const api = new github.GitHub({ repository: "dsi/demo" }, "jeton", draft.fetch(realFetch));
    await api.createBranch("docs/couleurs", (await api.head("main"))!);
    await api.commit({
      branch: "docs/couleurs",
      expectedHead: (await api.head("docs/couleurs"))!,
      message: "docs: Couleurs",
      files: [
        { path: "pages/couleurs.dsds.yaml", text: "kind: entry\nid: couleurs\nname: Couleurs\n" },
      ],
    });
    mount(withPages);
    await open(/Couleurs/);
    await expect.element(page.getByRole("textbox", { name: "Titre" })).toHaveValue("Couleurs");
  });

  it("moves, renames and adds the entries of the navigation", async () => {
    editor.parentElement!.remove();
    mount(withPages);
    await open(/^Navigation$/, false);
    const entries = page.getByRole("list", { name: "Entrées de la navigation" });
    await expect.element(preview().getByRole("heading", { name: "Patterns" })).toBeVisible();
    await entries.getByRole("button", { name: "Descendre" }).first().click();
    await entries.getByRole("textbox", { name: "Libellé" }).first().fill("Modèles");
    await page.getByRole("button", { name: "Ajouter une entrée" }).click();
    await expect.element(page.getByText("Ce lien n'a pas d'adresse.")).not.toBeInTheDocument();
    await expect.element(preview().getByRole("heading", { name: "Modèles" })).toBeVisible();
    await save();
    expect(fake.file("docs/navigation", "navigation.yaml")).toBe(
      [
        "# La navigation.",
        "- label: Modèles",
        "  items:",
        "    - page: offre",
        "- generated: components",
        "- page: offre",
        "",
      ].join("\n"),
    );
  });

  it("previews the page in the dark theme, and right to left", async () => {
    await open(/Présenter une offre/);
    await page.getByRole("button", { name: "Thème sombre" }).click();
    await page.getByRole("button", { name: "De droite à gauche" }).click();
    await expect.element(preview()).toHaveAttribute("data-theme", "dark");
    await expect.element(preview()).toHaveAttribute("dir", "rtl");
  });

  it("inserts a callout, a block outside DSDS, edits its fields, and draws it in the preview", async () => {
    await open(/Présenter une offre/);
    await insert("Une liste d'offres montre une carte par offre.", "Encadré");
    await expect.element(page.getByText("Encadré : le champ Texte est vide.")).toBeVisible();
    await page.getByRole("combobox", { name: "Nature" }).click();
    await page.getByRole("option", { name: "Avertissement" }).click();
    await page
      .getByRole("textbox", { name: "Texte", exact: true })
      .fill("Attention : une offre expire.");
    await expect.element(preview().getByText("Attention : une offre expire.")).toBeVisible();
    await expect
      .element(page.getByText("Encadré : le champ Texte est vide."))
      .not.toBeInTheDocument();
    await save();
    expect(fake.file("docs/offre", "pages/offre.dsds.yaml")).toContain(
      [
        "        body: Une liste d'offres montre une carte par offre.",
        "  - kind: dev.unicorne.callout",
        "    for: all",
        "    items:",
        "      - tone: warning",
        '        body: "Attention : une offre expire."',
        "  - kind: guidelines",
      ].join("\n"),
    );
  });

  it("offers the design system's blocks in a page, and none in a component's document", async () => {
    await open(/Présenter une offre/);
    await caretAfter("Une offre se présente dans une carte.");
    await userEvent.keyboard("{Enter}/mise");
    await expect.element(page.getByRole("option", { name: "Mise en avant" })).toBeVisible();
    await userEvent.keyboard("{Escape}");

    await page.getByRole("combobox", { name: "Document" }).click();
    await page.getByRole("option", { name: /Badge/ }).click();
    await caretAfter("Un statut, en un mot.");
    await userEvent.keyboard("{Enter}/encadr");
    await expect.element(page.getByRole("option", { name: "Encadré" })).not.toBeInTheDocument();
  });

  it("corrects a published version on its maintenance branch (D12)", async () => {
    editor.parentElement!.remove();
    mount({ ...withPages, maintenance: "release/" });
    fake.branch("release/2.3");
    fake.write(
      "main",
      "pages/offre.dsds.yaml",
      PAGE.replace("dans une carte.", "dans une carte, en 2.4."),
    );
    await signIn();
    await expect.element(page.getByRole("button", { name: "Nouvelle page" })).toBeVisible();
    await page.getByRole("combobox", { name: "Version" }).click();
    await page.getByRole("option", { name: "release/2.3" }).click();
    await expect.element(page.getByText(/Une correction de cette version/)).toBeVisible();
    await expect
      .element(page.getByRole("button", { name: "Nouvelle page" }))
      .not.toBeInTheDocument();

    await page.getByRole("combobox", { name: "Document" }).click();
    await page.getByRole("option", { name: /Présenter une offre/ }).click();
    await caretAfter("Une offre se présente dans une carte.");
    await userEvent.keyboard(" Toujours.");
    await save();
    expect(fake.file("docs/offre--release-2.3", "pages/offre.dsds.yaml")).toBe(
      PAGE.replace("dans une carte.\n", "dans une carte. Toujours.\n"),
    );
    expect(fake.pulls).toMatchObject([{ head: "docs/offre--release-2.3", base: "release/2.3" }]);

    // Back to the next version: the page as main holds it.
    await page.getByRole("combobox", { name: "Version" }).click();
    await page.getByRole("option", { name: "Prochaine version (main)" }).click();
    await expect.element(text().getByText(/dans une carte, en 2\.4\./)).toBeVisible();
  });
});
