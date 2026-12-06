/**
 * The pages of a site as HTML, rendered by Lit SSR in Node (ADR 0041, D8).
 * Importing this module installs the DOM that Lit SSR gives the components:
 * import it before the modules that register them.
 *
 * `createRenderer()` renders one page at a time: the build renders each,
 * `dev` the one a request asks for. Both load it through Vite's module
 * runner, with the components and the blocks (`render-server.ts`): one
 * graph of modules, which `dev` reloads after a change.
 *
 * A page says what it needs in the browser (`needs()`): the components of
 * its tags, and the scripts its templates and its blocks use. Its `<head>`
 * links what the build or `dev` serves for them.
 */
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { basename, dirname, isAbsolute, relative, sep } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { render } from "@lit-labs/ssr";
import { collectResult } from "@lit-labs/ssr/lib/render-result.js";
import type { DesignSystemDocs } from "@unicorne/catalog";
import { parse } from "yaml";
import { mergeBlocks, type SiteBlock } from "../shared/blocks.ts";
import { escapeHtml as escape } from "../shared/html.ts";
import type { Navigation } from "../shared/navigation.ts";
import { siteContext, sitePages, type SitePage } from "../shared/pages.ts";
import type { SiteContext } from "../shared/templates.ts";
import { layout } from "../shared/templates.ts";
import type { SiteTexts } from "../shared/texts.ts";
import type { SiteVersion } from "../shared/versions.ts";
import type { Site } from "./site.ts";

// For the entry of the module runner: the blocks merge in its graph.
export { mergeBlocks } from "../shared/blocks.ts";

/** What a page needs in the browser. */
export interface PageNeeds {
  /** The names of the components of its tags, sorted: `button`, `icon`. All on the editor's page. */
  readonly components: readonly string[];
  /** The scripts its templates and its blocks use, by package specifier, in order. */
  readonly scripts: readonly string[];
}

/** The URLs a page links in its `<head>`. */
export interface PageHead {
  readonly stylesheets?: readonly string[];
  readonly scripts?: readonly string[];
}

export interface RenderOptions {
  /** The base path of the site: `/`, `/2.3/`. */
  readonly base?: string;
  /** The style sheets and the scripts of a page, by its path under the base, from what it needs. */
  head?(path: string, needs: PageNeeds): PageHead;
  /** The blocks outside DSDS, by kind: the base's by default. */
  readonly blocks?: ReadonlyMap<string, SiteBlock>;
  /** The version the site is built for, served under `base` (D12). */
  readonly version?: SiteVersion;
  /** The `id` of each document the editor opens: their pages link to it (D9). */
  readonly editable?: ReadonlySet<string>;
}

/** What a renderer renders: a site's data, read in Node, and how its pages are served. */
export interface RendererInput extends RenderOptions {
  readonly docs: DesignSystemDocs;
  readonly navigation: Navigation;
  readonly texts: SiteTexts;
  /** The brand, for `data-brand` on `<html>`. */
  readonly brand?: string;
  /** Whether the site has its editor's page. */
  readonly editor: boolean;
  /** The pages the site adds, replaces, or removes with `null`. */
  readonly pages?: Readonly<Record<string, SitePage | null>>;
}

export interface Renderer {
  /** The path of each page under the base: `""` is the home page. */
  readonly paths: readonly string[];
  /** What a page needs in the browser; `undefined` for a path without one. Renders it once. */
  needs(path: string): Promise<PageNeeds | undefined>;
  /** A page as a whole HTML document; `undefined` for a path without one. */
  render(path: string): Promise<string | undefined>;
  /** The image files the pages rendered so far show, by their path under the base. */
  readonly assets: ReadonlyMap<string, string>;
}

export interface RenderedSite {
  /** Each page, by path under the base, as a whole HTML document. */
  readonly pages: ReadonlyMap<string, string>;
  /** The image files the pages show, by the path the site publishes them at, under the base. */
  readonly assets: ReadonlyMap<string, string>;
}

/** Reads `navigation.yaml`, or takes the navigation as given. */
export async function readNavigation(source: string | URL | Navigation): Promise<Navigation> {
  if (typeof source !== "string" && !(source instanceof URL)) {
    return source;
  }
  const path = source instanceof URL ? fileURLToPath(source) : source;
  const navigation = parse(await readFile(path, "utf8")) as unknown;
  if (!Array.isArray(navigation)) {
    throw new Error(`${path}: la navigation est une liste d'entrées.`);
  }
  return navigation as Navigation;
}

/**
 * The names of the components a page's HTML holds, sorted: `<acme-button>`
 * and the tags of the declarative shadow roots, the components they render.
 */
export function tagsOf(html: string, prefix: string): string[] {
  const names = new Set<string>();
  for (const [, name] of html.matchAll(new RegExp(`<${prefix}-([a-z][a-z0-9-]*)`, "g"))) {
    names.add(name!);
  }
  return [...names].sort();
}

/** The renderer of a site's pages, with the components registered so far. */
export function createRenderer(input: RendererInput): Renderer {
  const assets = new Map<string, string>();
  const published = new Map<string, string>();
  let pageOfFile: ReadonlyMap<string, string> | undefined;
  /**
   * The URL of an image: under the page of the document that shows it, at
   * its path from the document, without the `media/` folder documents keep
   * their images in. An image outside the document's folder, or shown by no
   * document, takes a name from its bytes. Either way, the URL doesn't
   * depend on the other pages.
   */
  const urlOf = (file: string, document: string) => {
    const { docs, routes } = context;
    pageOfFile ??= new Map([
      ...docs.pages.flatMap(({ id, file }) => (file ? [[file, routes.page(id)] as const] : [])),
      ...docs.components.flatMap(({ name, file }) =>
        file ? [[file, routes.component(name)] as const] : [],
      ),
    ]);
    const page = pageOfFile.get(document);
    const path = relative(dirname(document), file).split(sep).join("/");
    if (page && path && !path.startsWith("../") && !isAbsolute(path)) {
      return routes.media(page, path.replace(/^media\//, ""));
    }
    const hash = createHash("sha256").update(readFileSync(file)).digest("hex").slice(0, 12);
    return routes.media(`${routes.base}${hash}/`, basename(file));
  };
  const context: SiteContext = siteContext({
    docs: input.docs,
    base: input.base ?? "/",
    navigation: input.navigation,
    texts: input.texts,
    asset: (src, document) => {
      if (!document) {
        return src;
      }
      const file = fileURLToPath(new URL(src, pathToFileURL(document)));
      const key = `${document}\0${file}`;
      let url = published.get(key);
      if (!url) {
        url = urlOf(file, document);
        published.set(key, url);
        assets.set(context.routes.relative(url), file);
      }
      return url;
    },
    blocks: input.blocks ?? mergeBlocks(),
    ...(input.version ? { version: input.version } : {}),
    ...(input.editable ? { editable: input.editable } : {}),
    use: (script) => scripts?.add(script),
  });
  const { docs, routes } = context;
  const pages = sitePages(context, { editor: input.editor, pages: input.pages });
  const { brand, texts } = input;
  const editorPath = routes.relative(routes.editor);
  const allComponents = [...new Set(docs.components.map(({ name }) => name))].sort();
  const documented = new Set(allComponents);

  // The scripts of the page being rendered: one page at a time.
  let scripts: Set<string> | undefined;
  let queue: Promise<unknown> = Promise.resolve();
  const bodies = new Map<string, Promise<{ body: string; needs: PageNeeds }>>();
  /** The body of a page, rendered once, and what it needs in the browser. */
  const bodyOf = (path: string, page: SitePage) => {
    let rendered = bodies.get(path);
    if (!rendered) {
      rendered = queue.then(async () => {
        scripts = new Set();
        try {
          const url = `${routes.base}${path}`;
          const body = await collectResult(
            render(layout(context, url, page.render(context), page.document)),
          );
          const needs: PageNeeds = {
            // The editor's preview may render any page: its page registers every component.
            // Elsewhere, the documented ones of its tags: `define()` registers their dependencies.
            components:
              path === editorPath && input.editor
                ? allComponents
                : tagsOf(body, docs.prefix).filter((name) => documented.has(name)),
            scripts: [...scripts],
          };
          return { body, needs };
        } finally {
          scripts = undefined;
        }
      });
      // A page that fails, mid-edit in `dev`: the next request renders it again.
      rendered.catch(() => bodies.delete(path));
      queue = rendered.catch(() => undefined);
      bodies.set(path, rendered);
    }
    return rendered;
  };
  const headOf = (path: string, needs: PageNeeds) => {
    const head = input.head?.(path, needs) ?? {};
    return [
      ...(head.stylesheets ?? []).map((href) => `<link rel="stylesheet" href="${escape(href)}">`),
      ...(head.scripts ?? []).map((src) => `<script type="module" src="${escape(src)}"></script>`),
    ].join("\n    ");
  };
  return {
    paths: [...pages.keys()],
    assets,
    async needs(path) {
      const page = pages.get(path);
      return page && (await bodyOf(path, page)).needs;
    },
    async render(path) {
      const page = pages.get(path);
      if (!page) {
        return undefined;
      }
      const { body, needs } = await bodyOf(path, page);
      const title = path === "" ? docs.name : `${page.title} · ${docs.name}`;
      return `<!doctype html>
<html lang="${escape(texts.lang)}"${brand ? ` data-brand="${escape(brand)}"` : ""}>
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${escape(title)}</title>
    ${headOf(path, needs)}
  </head>
  <body>
${body}
  </body>
</html>
`;
    },
  };
}

/** Renders every page of the site, with the components registered so far. */
export async function renderSite(site: Site, options: RenderOptions = {}): Promise<RenderedSite> {
  const renderer = createRenderer({
    ...options,
    docs: await site.docs(),
    navigation: await readNavigation(site.options.navigation),
    texts: site.texts,
    ...(site.options.brand ? { brand: site.options.brand } : {}),
    editor: Boolean(site.options.editor),
    ...(site.options.pages ? { pages: site.options.pages } : {}),
  });
  const pages = new Map<string, string>();
  for (const path of renderer.paths) {
    pages.set(path, (await renderer.render(path))!);
  }
  return { pages, assets: renderer.assets };
}
