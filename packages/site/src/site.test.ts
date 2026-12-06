// The site of a design system, rendered by Lit SSR without its components
// (ADR 0041): its pages, its links, its navigation, and a brand's view. Node.
import { checkMarkup, extendDocs, type DesignSystemDocs } from "@unicorne/catalog";
import { loadSocleDocs } from "@unicorne/catalog/socle";
import { html } from "lit";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { mergeBlocks, socleBlocks, type SiteBlock } from "./blocks.ts";
import type { Navigation } from "./navigation.ts";
import { renderSite } from "./render.ts";
import { createSite, type SiteOptions } from "./site.ts";

const socle = await loadSocleDocs();
const navigation = fileURLToPath(import.meta.resolve("@unicorne/components/navigation.yaml"));

const site = (options: Partial<SiteOptions> = {}) =>
  createSite({ docs: socle, navigation, define: [], styles: [], ...options });

/** The internal links of a page: its `href`s and `src`s that start with `/`. */
const linksOf = (html: string) =>
  [...html.matchAll(/(?:href|src)="(\/[^"]*)"/g)].map(([, url]) => url!.replace(/#.*$/, ""));

describe("the site of the base", async () => {
  const { pages, assets } = await renderSite(site());

  it("has a page per component, per family of semantic tokens, and per editorial page", () => {
    for (const { name } of socle.components) {
      expect(pages.has(`composants/${name}/`), name).toBe(true);
    }
    expect(pages.has("tokens/color/")).toBe(true);
    expect(pages.has("icones/")).toBe(true);
    expect(pages.has("principes-de-la-couleur/")).toBe(true);
    expect(pages.has("ecrire-un-message-d-erreur/")).toBe(true);
  });

  it("gives each page one heading of level 1, and a title", () => {
    for (const [path, html] of pages) {
      expect(html.match(/<h1[ >]/g), path).toHaveLength(1);
      expect(html, path).toMatch(/<title>[^<]+<\/title>/);
    }
  });

  it("links only to its own pages and files", () => {
    // Its Storybook, built next to it: `npm run site`.
    const published = new Set(["/storybook/", ...[...pages.keys()].map((path) => `/${path}`)]);
    for (const path of assets.keys()) {
      published.add(`/${path}`);
    }
    for (const [path, html] of pages) {
      for (const link of linksOf(html)) {
        expect(published.has(link), `${path} → ${link}`).toBe(true);
      }
    }
  });

  it("renders a component's examples with its components, and shows their code", () => {
    const button = pages.get("composants/button/")!;
    expect(button).toContain("<u-button>Envoyer la demande</u-button>");
    expect(button).toContain("&lt;u-button&gt;Envoyer la demande&lt;/u-button&gt;");
  });

  it("publishes the images of an editorial page", () => {
    expect([...assets.values()].some((file) => file.endsWith("champ-en-erreur.svg"))).toBe(true);
  });

  it("draws a block outside DSDS by its kind: a callout is a notice", () => {
    expect(pages.get("principes-de-la-couleur/")).toMatch(
      /<u-notice class="site-callout" variant="information"[^>]*>[\s\S]*<p>Information : un token/,
    );
  });

  it("serves its pages under a base path", async () => {
    const { pages: under } = await renderSite(site(), { base: "/2.3/" });
    expect(under.get("composants/button/")).toContain('href="/2.3/composants/"');
  });

  it("leads a relative link of its navigation to the root of its version: its Storybook", async () => {
    const { pages: under } = await renderSite(
      site({
        navigation: [
          { label: "Storybook", href: "storybook/" },
          { label: "Dépôt", href: "https://github.example/dsi/socle" },
          { label: "Statut", href: "/statut/" },
        ],
      }),
      { base: "/socle/2.3/" },
    );
    const page = under.get("composants/button/")!;
    expect(page).toContain('href="/socle/2.3/storybook/"');
    expect(page).toContain('href="https://github.example/dsi/socle"');
    expect(page).toContain('href="/statut/"');
  });

  it("links the pages of its editor's documents to it (D9)", async () => {
    const { pages: editable } = await renderSite(site(), {
      editable: new Set(["button", "principes-de-la-couleur"]),
    });
    expect(editable.get("composants/button/")).toContain('href="/editeur/?document=button"');
    expect(editable.get("composants/button/")).toContain("Modifier cette page");
    expect(editable.get("principes-de-la-couleur/")).toContain("?document=principes-de-la-couleur");
    // A document the editor doesn't open, and a page without a document: no link.
    expect(editable.get("composants/alert/")).not.toContain("Modifier cette page");
    expect(editable.get("composants/")).not.toContain("Modifier cette page");
    expect(pages.get("composants/button/")).not.toContain("Modifier cette page");
  });

  it("shows its version, and the banner of the next one (D12)", async () => {
    const version = (name: string) =>
      renderSite(site(), { base: `/docs/${name}/`, version: { name, root: "/docs/" } });
    const next = (await version("next")).pages.get("")!;
    expect(next).toMatch(/<u-select[^>]* slot="actions"[^>]* data-site-version="next"/);
    expect(next).toContain('data-site-root="/docs/"');
    // Its own version, as an option child: the hydrated select reads it as the server did.
    expect(next).toMatch(/<option value="next" selected[^>]*>(<!--[^>]*-->)?Prochaine version/);
    expect(next).toContain("Information : cette documentation décrit la prochaine version");
    expect(next).toContain('banner-label="Information importante"');
    const published = (await version("2.3")).pages.get("")!;
    expect(published).toMatch(/<u-notice[^>]*variant="warning"\s+hidden\s+data-site-outdated/);
    expect(pages.get("")).not.toContain("data-site-version");
  });
});

it("writes examples that check accepts (ADR 0041, D5)", () => {
  const examples = [
    ...socle.components.flatMap(({ freeform }) => freeform ?? []),
    ...socle.pages.flatMap(({ sections }) =>
      sections.flatMap((section) => (section.kind === "freeform" ? section.items : [])),
    ),
  ].flatMap(function all(block): string[] {
    return [
      ...block.examples.flatMap(({ html }) => (html ? [html] : [])),
      ...block.items.flatMap(all),
    ];
  });
  expect(examples.length).toBeGreaterThan(0);
  for (const html of examples) {
    expect(
      checkMarkup(socle, html).filter(({ severity }) => severity === "error"),
      html,
    ).toEqual([]);
  }
});

describe("the site of a brand", async () => {
  const acme: DesignSystemDocs = extendDocs(socle, {
    name: "ACME",
    prefix: "acme",
    package: "@acme/design-system",
    catalog: [
      "button",
      "alert",
      "page",
      "header",
      "footer",
      "side-nav",
      "side-nav-item",
      "link",
      "badge",
      "table",
      "table-row",
      "table-cell",
      "table-header-cell",
      "icon",
      "text-field",
    ],
  });
  const brandNavigation: Navigation = [
    { generated: "components" },
    { label: "Fondations", items: [{ page: "principes-de-la-couleur" }, { generated: "tokens" }] },
  ];
  const { pages } = await renderSite(
    site({ docs: acme, navigation: brandNavigation, brand: "acme" }),
  );

  it("names no tag of the base, and none of its packages", () => {
    for (const [path, html] of pages) {
      expect(html, path).not.toMatch(/<u-|&lt;u-|@unicorne|Unicorne/);
    }
    expect(pages.get("composants/button/")).toContain(
      "<acme-button>Envoyer la demande</acme-button>",
    );
  });

  it("shows the base's page its navigation names, under its tags", () => {
    expect(pages.get("principes-de-la-couleur/")).toContain("<acme-link");
    expect(pages.get("")).toContain('data-brand="acme"');
  });
});

describe("the navigation", () => {
  it("fails on a page the documentation lacks", async () => {
    await expect(renderSite(site({ navigation: [{ page: "absente" }] }))).rejects.toThrow(
      "la page « absente » n'existe pas",
    );
  });

  it("fails beyond its third level", async () => {
    const deep: Navigation = [
      {
        label: "1",
        items: [{ label: "2", items: [{ label: "3", items: [{ generated: "icons" }] }] }],
      },
    ];
    await expect(renderSite(site({ navigation: deep }))).rejects.toThrow("troisième niveau");
  });
});

it("adds, replaces or removes a page by its path", async () => {
  const { pages } = await renderSite(
    site({
      pages: {
        "a-propos/": { title: "À propos", render: () => html`<h1>À propos</h1>` },
        "": { title: "Accueil", render: () => html`<h1>Bienvenue</h1>` },
        "icones/": null,
      },
    }),
  );
  expect(pages.get("a-propos/")).toContain("<h1>À propos</h1>");
  expect(pages.get("")).toContain("<h1>Bienvenue</h1>");
  expect(pages.has("icones/")).toBe(false);
});

describe("the blocks of a design system (ADR 0041, D9)", () => {
  const highlight: SiteBlock = {
    kind: "acme.highlight",
    label: "Mise en avant",
    fields: [{ name: "heading", label: "Titre", type: "text", required: true }],
    render: (values, { html, tag }) =>
      html`<${tag("card")} heading=${values.heading}></${tag("card")}>`,
  };

  it("adds a block, replaces one, or removes one, by its name", () => {
    expect([...mergeBlocks().keys()]).toEqual(["dev.unicorne.callout"]);
    expect([...mergeBlocks({ highlight }, { callout: null }).keys()]).toEqual(["acme.highlight"]);
    const callout = { ...socleBlocks.callout, label: "Encart" };
    expect(mergeBlocks({ callout }).get("dev.unicorne.callout")!.label).toBe("Encart");
  });

  it("draws a page's block with the design system's tags; a kind no block draws shows nothing", async () => {
    const page = {
      id: "presenter-une-offre",
      name: "Présenter une offre",
      description: "Une offre se présente dans une carte.",
      sections: [
        { kind: "block", type: "acme.highlight", items: [{ heading: "Trois mois offerts" }] },
        { kind: "block", type: "acme.unknown", items: [{ text: "Un bloc inconnu" }] },
      ],
      file: "/pages/presenter-une-offre.dsds.yaml",
    } as const;
    const { pages } = await renderSite(
      site({ docs: { ...socle, pages: [...socle.pages, page] } }),
      {
        blocks: mergeBlocks({ highlight }),
      },
    );
    const html = pages.get("presenter-une-offre/")!;
    expect(html).toMatch(/<u-card[^>]* heading="Trois mois offerts"/);
    expect(html).not.toContain("Un bloc inconnu");
  });
});
