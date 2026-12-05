// The editor of the site in a browser (ADR 0041, D9): sign in, open a
// document, edit its blocks beside their preview, propose the change, on a
// GitHub in memory.
import "../../site.css";
import "./define.ts";
import { allComponents, defineComponents } from "@unicorne/components";
import axe from "axe-core";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { page, userEvent } from "vitest/browser";
import { FakeGitHub } from "../testing.ts";
import { frenchTexts } from "../texts.ts";
import type { EditorData } from "./data.ts";
import type { SiteEditor } from "./element.ts";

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

const data: EditorData = {
  base: "/",
  repository: { repository: "dsi/demo" },
  documents: [
    { id: "offre", name: "Présenter une offre", kind: "entry", path: "pages/offre.dsds.yaml" },
    { id: "badge", name: "Badge", kind: "component", path: "src/badge.dsds.yaml" },
  ],
  docs: {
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
      },
    ],
    pages: [],
    imports: { badge: 'import "@dsi/demo/define";' },
    tokens: [],
    tokenModifiers: [],
    tokenGroups: [],
    icons: [],
    rules: [],
    cssRules: [],
    internal: [],
  },
  texts: frenchTexts,
};

defineComponents({ prefix: "u", components: allComponents });

let fake: FakeGitHub;
let editor: SiteEditor;
const realFetch = globalThis.fetch;

const text = () => page.getByRole("textbox", { name: "Contenu de la page" });
const preview = () => page.getByRole("region", { name: "Aperçu" });

/** Signs in with a token, then opens a document by its name in the list. */
async function open(name: RegExp) {
  await page.getByText("Se connecter avec un jeton").click();
  await page.getByRole("textbox", { name: "Jeton d'accès" }).fill("jeton");
  await page.getByRole("button", { name: "Se connecter avec GitHub" }).click();
  await expect.element(page.getByText("Connecté : designer")).toBeVisible();
  await page.getByRole("combobox", { name: "Document" }).click();
  await page.getByRole("option", { name }).click();
  await expect.element(text()).toBeVisible();
}

/** Puts the caret at the end of the block that holds `content`. */
async function caretAfter(content: string) {
  await text().getByText(content).click();
  await userEvent.keyboard("{End}");
}

beforeEach(() => {
  sessionStorage.clear();
  fake = new FakeGitHub({
    repository: "dsi/demo",
    files: { "pages/offre.dsds.yaml": PAGE, "src/badge.dsds.yaml": BADGE },
  });
  globalThis.fetch = fake.fetch(realFetch);
  editor = document.createElement("site-editor") as SiteEditor;
  editor.data = data;
  const content = document.createElement("article");
  content.className = "site-content";
  content.append(editor);
  document.body.append(content);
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
});
