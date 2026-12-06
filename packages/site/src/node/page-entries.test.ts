// What each page of a site loads in the browser (ADR 0041, D8): the
// components of its tags, its scripts, and the entry that registers them. Node.
import { loadSocleDocs } from "@unicorne/catalog/socle";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { mergeBlocks, type SiteBlock } from "../shared/blocks.ts";
import { siteScripts } from "../shared/scripts.ts";
import { frenchTexts } from "../shared/texts.ts";
import { componentExports, pageEntrySource, PageEntries, PAGE_ENTRY } from "./page-entries.ts";
import { createRenderer, readNavigation, tagsOf } from "./render.ts";

const socle = await loadSocleDocs();
const navigation = await readNavigation(
  fileURLToPath(import.meta.resolve("@unicorne/components/navigation.yaml")),
);

describe("what a page needs in the browser", () => {
  const scripts: SiteBlock = {
    kind: "acme.carousel",
    label: "Carrousel",
    fields: [],
    scripts: ["@acme/design-system/site-carousel"],
    render: (_, { html, tag }) => html`<${tag("button")}>Suivant</${tag("button")}>`,
  };
  const page = {
    id: "carrousel",
    name: "Carrousel",
    description: "Un carrousel.",
    sections: [{ kind: "block", type: "acme.carousel", items: [{}] }],
  } as const;
  const renderer = createRenderer({
    docs: { ...socle, pages: [...socle.pages, page] },
    navigation,
    texts: frenchTexts,
    editor: true,
    blocks: mergeBlocks({ scripts }),
    base: "/docs/next/",
    version: { name: "next", root: "/docs/" },
    head: (path, needs) => ({ scripts: [`/${path}${needs.components.length}.js`] }),
  });

  it("names the components of its tags, and the scripts of its templates and its blocks", async () => {
    const home = (await renderer.needs(""))!;
    expect(home.components).toContain("header");
    expect(home.components).not.toContain("date-picker");
    expect(home.scripts).toEqual([siteScripts.versionSelect]);
    // In the order the page renders them: its content, then its layout.
    expect((await renderer.needs("icones/"))!.scripts).toEqual([
      siteScripts.iconSearch,
      siteScripts.versionSelect,
    ]);
    expect((await renderer.needs("carrousel/"))!.scripts).toEqual([
      "@acme/design-system/site-carousel",
      siteScripts.versionSelect,
    ]);
    expect(await renderer.needs("absente/")).toBeUndefined();
  });

  it("names documented components only: define() registers their dependencies", async () => {
    const documented = new Set(socle.components.map(({ name }) => name));
    const partial = createRenderer({
      docs: { ...socle, components: socle.components.filter(({ name }) => name !== "icon") },
      navigation,
      texts: frenchTexts,
      editor: false,
      head: () => ({}),
    });
    const { components } = (await partial.needs("composants/button/"))!;
    expect(components.every((name) => documented.has(name))).toBe(true);
    expect(components).toContain("button");
    expect(components).not.toContain("icon");
  });

  it("registers every component on the editor's page: its preview renders any page", async () => {
    const editor = (await renderer.needs("editeur/"))!;
    expect(editor.components).toEqual(
      [...new Set(socle.components.map(({ name }) => name))].sort(),
    );
  });

  it("links in its head what the build or dev serves for its needs", async () => {
    const html = (await renderer.render("composants/button/"))!;
    const { components } = (await renderer.needs("composants/button/"))!;
    expect(html).toContain(
      `<script type="module" src="/composants/button/${components.length}.js"></script>`,
    );
  });

  it("reads its tags in its HTML, and in the shadow roots the server rendered", () => {
    const html = `<u-button><template shadowrootmode="open"><u-icon></u-icon><u-spinner></u-spinner></template></u-button><acme-card></acme-card><u-button></u-button>`;
    expect(tagsOf(html, "u")).toEqual(["button", "icon", "spinner"]);
    expect(tagsOf(html, "acme")).toEqual(["card"]);
  });
});

describe("the entry of a page", () => {
  it("finds the design system of the prefix, and each component class", async () => {
    const components = (await import("@unicorne/components")) as Record<string, unknown>;
    const exports = componentExports(components, "u", "@unicorne/components");
    expect(exports.designSystem).toBe("unicorne");
    expect(exports.classes.get("button")).toBe("Button");
    expect(exports.classes.get("table-row")).toBe("TableRow");
    // A base class registers no tag.
    expect([...exports.classes.values()]).not.toContain("ButtonBase");
    expect(() => componentExports(components, "acme", "@acme/design-system")).toThrow(
      "@acme/design-system : ce module n'exporte aucun design system de préfixe « acme »",
    );
    // The whole catalog, imported cold in Node: slower than a unit test under load.
  }, 30_000);

  it("is the same for the pages that need the same", () => {
    const entries = new PageEntries();
    const needs = { components: ["button", "icon"], scripts: [] };
    const id = entries.id(needs);
    expect(id).toMatch(new RegExp(`^${PAGE_ENTRY}[0-9a-f]{8}$`));
    expect(entries.id({ components: ["button", "icon"], scripts: [] })).toBe(id);
    expect(entries.id({ components: ["button"], scripts: [] })).not.toBe(id);
    expect(entries.needs(id)).toEqual(needs);
    expect(entries.needs(`${PAGE_ENTRY}00000000`)).toBeUndefined();
  });

  it("loads the hydration support first, registers the page's components, then loads its scripts", () => {
    const source = pageEntrySource(
      { components: ["button", "card", "unknown"], scripts: ["@unicorne/site/client/icon-search"] },
      {
        components: "@acme/design-system",
        exports: {
          designSystem: "acme",
          classes: new Map([
            ["button", "Button"],
            ["card", "AcmeCard"],
          ]),
        },
        hydrate: "hydrate-support.js",
        script: (specifier) => `/site/${specifier.split("/").pop()}.ts`,
      },
    );
    expect(source.split("\n")).toEqual([
      'import "hydrate-support.js";',
      'import { acme as designSystem, Button as c0, AcmeCard as c1 } from "@acme/design-system";',
      'import "/site/icon-search.ts";',
      "void designSystem.define(c0, c1);",
    ]);
  });
});
