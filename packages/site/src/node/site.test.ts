// The site of a design system, rendered by Lit SSR without its components
// (ADR 0041): its pages, its links, its navigation, and a brand's view. Node.
import { checkMarkup, extendDocs, PUBLISHED_FILE, type DesignSystemDocs } from "@unicorne/catalog";
import { loadSocleDocs } from "@unicorne/catalog/socle";
import { html } from "lit";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { mergeBlocks, socleBlocks, type SiteBlock } from "../shared/blocks.ts";
import { editorData } from "./editor-data.ts";
import { editableDocuments } from "../shared/documents.ts";
import { toJson } from "../shared/json.ts";
import type { Navigation } from "../shared/navigation.ts";
import { renderSite } from "./render.ts";
import { createRoutes, normalizeBase, reservedSegments, siteFiles } from "../shared/routes.ts";
import { createSite, type SiteOptions } from "./site.ts";
import { frenchTexts, plural } from "../shared/texts.ts";

const socle = await loadSocleDocs();
const navigation = fileURLToPath(import.meta.resolve("@unicorne/components/navigation.yaml"));

const site = (options: Partial<SiteOptions> = {}) =>
  createSite({ docs: socle, navigation, styles: [], ...options });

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

  it("publishes the images of an editorial page, under its page", () => {
    const path = "media/ecrire-un-message-d-erreur/champ-en-erreur.svg";
    expect(assets.get(path)).toMatch(/pages\/media\/champ-en-erreur\.svg$/);
    expect(pages.get("ecrire-un-message-d-erreur/")).toContain(`src="/${path}"`);
  });

  it("keeps the URL of an image when another page comes first", async () => {
    // A page with an image, beside the base's pages, rendered before them.
    const folder = socle.pages[0]!.file!.replace(/[^/]+$/, "");
    const first = {
      id: "a-lire-d-abord",
      name: "À lire d'abord",
      description: "![Un schéma](media/schema.svg)",
      sections: [],
      file: `${folder}a-lire-d-abord.dsds.yaml`,
    };
    const { assets: after } = await renderSite(
      site({ docs: { ...socle, pages: [first, ...socle.pages] } }),
    );
    expect(after.get("media/a-lire-d-abord/schema.svg")).toBe(`${folder}media/schema.svg`);
    for (const [path, file] of assets) {
      expect(after.get(path), path).toBe(file);
    }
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

describe("the URL of an editorial page", () => {
  const withPage = (id: string, name = "Tokens") =>
    site({
      docs: {
        ...socle,
        pages: [
          ...socle.pages,
          { id, name, description: "", sections: [], file: `/pages/${id}.dsds.yaml` },
        ],
      },
    });

  it("takes no section and no file of the site", () => {
    expect([...reservedSegments]).toEqual([
      "composants",
      "tokens",
      "icones",
      "editeur",
      "docs.json",
      "media",
      "assets",
      "storybook",
      "versions.json",
    ]);
    expect(siteFiles.docs).toBe(PUBLISHED_FILE);
  });

  it("fails on a page whose id is a reserved path", async () => {
    await expect(renderSite(withPage("tokens"))).rejects.toThrow(
      "pages: l'id « tokens » de la page « Tokens » est réservé au site.",
    );
    for (const id of ["icones", "Composants", "editeur/aide", "media", "storybook", "docs.json"]) {
      await expect(renderSite(withPage(id)), id).rejects.toThrow(`l'id « ${id} »`);
    }
  });

  it("fails before a page replaces a generated one", async () => {
    await expect(withPage("tokens").context("/", [], (file) => file)).rejects.toThrow(
      "réservé au site",
    );
  });

  it("starts with any other segment", async () => {
    const { pages } = await renderSite(withPage("tokens-de-couleur", "Tokens de couleur"));
    expect(pages.get("tokens-de-couleur/")).toContain("Tokens de couleur");
    expect(pages.get("tokens/")).toContain("<h1");
  });
});

describe("the routes", () => {
  it("take a base path with or without its slashes", () => {
    for (const base of ["docs", "/docs", "docs/", "/docs/"]) {
      expect(normalizeBase(base)).toBe("/docs/");
    }
    expect(normalizeBase("/")).toBe("/");
    expect(normalizeBase("")).toBe("/");
  });

  it("give every path of the site under its base", () => {
    const routes = createRoutes("/docs/2.3/");
    expect(routes.editorData).toBe("/docs/2.3/editeur/editor.json");
    expect(routes.docsData).toBe("/docs/2.3/docs.json");
    expect(routes.relative(routes.editor)).toBe("editeur/");
    expect(routes.relative(routes.component("button"))).toBe("composants/button/");
    expect(routes.media(routes.component("button"), "apercu.png")).toBe(
      "/docs/2.3/media/composants/button/apercu.png",
    );
    expect(routes.media(routes.page("couleurs"), "/a/b.svg")).toBe(
      "/docs/2.3/media/couleurs/a/b.svg",
    );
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

describe("the files the site writes for its editor and its tools", () => {
  // The repository of the base: the folder of the workspaces.
  const root = dirname(dirname(dirname(navigation)));

  it("gives the editor its settings and the folders of its packages, not the documentation", () => {
    const data = editorData(socle, { repository: "dsi/socle", root }, navigation, "/", frenchTexts);
    expect(data.packages).toEqual({ "@unicorne/components": "packages/components" });
    expect(data.pages).toEqual({
      folder: "packages/components/pages",
      root: "packages/components/design-system.dsds.yaml",
      navigation: "packages/components/navigation.yaml",
    });
    expect(Object.keys(data)).not.toContain("docs");
    expect(JSON.parse(toJson(data))).toEqual(data);
  });

  it("finds each document of the documentation in the repository, from its source", () => {
    const packages = { "@unicorne/components": "packages/components" };
    const documents = editableDocuments(socle, packages);
    expect(documents).toContainEqual({
      id: "button",
      name: "Button",
      kind: "component",
      path: "packages/components/src/components/button/button.dsds.yaml",
    });
    expect(documents).toContainEqual({
      id: "principes-de-la-couleur",
      name: expect.any(String),
      kind: "entry",
      path: "packages/components/pages/principes-de-la-couleur.dsds.yaml",
    });
    // A package at the root of its repository, and an installed one: a brand's base.
    expect(editableDocuments(socle, { "@unicorne/components": "" })[0]?.path).toMatch(/^pages\//);
    expect(editableDocuments(socle, {})).toEqual([]);
  });

  it("writes JSON only from values JSON keeps", () => {
    expect(toJson({ a: [1, "b"], c: { d: null } })).toBe('{"a":[1,"b"],"c":{"d":null}}');
    // @ts-expect-error A function: JSON drops it.
    toJson({ count: (n: number) => n });
    // @ts-expect-error A regular expression: JSON empties it.
    toJson({ internal: [/ADR/] });
    // @ts-expect-error The documentation of a package: its rules and its code.
    toJson(socle);
  });

  it("writes its numbers in the singular or the plural of the texts' language", () => {
    expect(plural(frenchTexts, frenchTexts.iconCount, 1)).toBe("1 icône");
    expect(plural(frenchTexts, frenchTexts.iconCount, 12)).toBe("12 icônes");
    expect(plural({ lang: "en" }, "{count} icon|{count} icons", 0)).toBe("0 icons");
    expect(plural(frenchTexts, "{count} Mo", 3)).toBe("3 Mo");
  });
});
