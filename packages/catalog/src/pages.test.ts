// The editorial pages, the groups and the examples of the DSDS documents,
// and a design system's view of them (ADR 0041). Node.
import { describe, expect, it } from "vitest";
import { extendDocs } from "./docs.ts";
import { loadSocleDocs } from "./socle.ts";

const socle = await loadSocleDocs();
const acme = extendDocs(socle, { name: "ACME", prefix: "acme", package: "@acme/design-system" });

describe("the documentation of the base", () => {
  it("has its editorial pages: their introduction, their free content and their rules", () => {
    const page = socle.pages.find(({ id }) => id === "ecrire-un-message-d-erreur")!;
    expect(page.name).toBe("Écrire un message d'erreur");
    expect(page.group).toBe("Patterns");
    expect(page.file).toMatch(/pages\/ecrire-un-message-d-erreur\.dsds\.yaml$/);
    expect(page.sections.map(({ kind }) => kind)).toEqual(["freeform", "guidelines", "freeform"]);
    const [principles] = page.sections[0]!.kind === "freeform" ? page.sections[0]!.items : [];
    expect(principles!.items.map(({ title }) => title)).toEqual(["Dans un champ", "Dans une page"]);
    expect(principles!.items[1]!.examples[0]!.html).toMatch(/^<u-alert variant="danger"\s*>/);
  });

  it("keeps a block outside DSDS as written, by its kind: the site draws it", () => {
    const page = socle.pages.find(({ id }) => id === "principes-de-la-couleur")!;
    const block = page.sections.find((section) => section.kind === "block");
    expect(block).toMatchObject({
      type: "dev.unicorne.callout",
      items: [{ tone: "information", body: expect.stringMatching(/^Information : /) }],
    });
  });

  it("gives each component its group", () => {
    expect(socle.components.filter(({ group }) => !group).map(({ name }) => name)).toEqual([]);
    expect(socle.components.find(({ name }) => name === "button")!.group).toBe("Actions");
  });

  it("reads the markup of a component's examples from their files", () => {
    const [examples] = socle.components.find(({ name }) => name === "button")!.freeform!;
    expect(examples!.title).toBe("Exemples");
    expect(examples!.examples[0]!.html).toContain("<u-button>Envoyer la demande</u-button>");
  });
});

describe("a design system's view", () => {
  it("writes the base's pages and examples under its tags", () => {
    const page = acme.pages.find(({ id }) => id === "ecrire-un-message-d-erreur")!;
    const [principles] = page.sections[0]!.kind === "freeform" ? page.sections[0]!.items : [];
    expect(principles!.items[1]!.examples[0]!.html).toMatch(/^<acme-alert variant="danger"\s*>/);
    const [examples] = acme.components.find(({ name }) => name === "button")!.freeform!;
    expect(examples!.examples[0]!.html).toContain("<acme-button>");
  });

  it("replaces a page of the base by its own of the same id", () => {
    const own = { ...socle.pages[0]!, name: "Les couleurs d'ACME" };
    const view = extendDocs(socle, {
      name: "ACME",
      prefix: "acme",
      package: "@acme/ds",
      pages: [own],
    });
    expect(view.pages.filter(({ id }) => id === own.id).map(({ name }) => name)).toEqual([
      "Les couleurs d'ACME",
    ]);
  });
});
