// The Markdown of DSDS as the site renders it (ADR 0041, D8). Node.
import { describe, expect, it } from "vitest";
import { createMarkdown } from "./markdown.ts";

const md = createMarkdown({
  linkTag: "acme-link",
  entry: (id) => (id === "button" ? { href: "/composants/button/", label: "Button" } : undefined),
  asset: (url) => `/media/1/${url.replace(/^media\//, "")}`,
});

describe("the Markdown of a DSDS document", () => {
  it("links an entry to its page, by the design system's link", () => {
    expect(md.inline("Voir <dsds:button>.")).toBe(
      'Voir <acme-link href="/composants/button/">Button</acme-link>.',
    );
    expect(md.inline("Le [bouton](dsds:button) envoie.")).toBe(
      'Le <acme-link href="/composants/button/">bouton</acme-link> envoie.',
    );
  });

  it("writes an entry without a page as code", () => {
    expect(md.inline("Voir <dsds:color>.")).toBe("Voir <code>color</code>.");
    expect(md.inline("Voir [les couleurs](dsds:color).")).toBe("Voir <code>les couleurs</code>.");
  });

  it("publishes an image, with its text alternative", () => {
    expect(md.block("![Un champ en erreur](media/champ.svg)")).toBe(
      '<p><img src="/media/1/champ.svg" alt="Un champ en erreur"></p>\n',
    );
  });

  it("renders GFM tables, and no raw HTML", () => {
    expect(md.block("| A | B |\n| - | - |\n| 1 | 2 |")).toContain("<td>1</td>");
    expect(md.block('<script>alert("x")</script>')).not.toContain("<script>");
  });
});
