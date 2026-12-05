/**
 * The pages of a site as HTML, rendered by Lit SSR in Node (ADR 0041, D8).
 * Importing this module installs the DOM that Lit SSR gives the components:
 * import it before the modules that register them.
 */
import { readFile } from "node:fs/promises";
import { basename } from "node:path";
import { fileURLToPath } from "node:url";
import { render } from "@lit-labs/ssr";
import { collectResult } from "@lit-labs/ssr/lib/render-result.js";
import { parse } from "yaml";
import type { SiteBlock } from "./blocks.ts";
import type { SiteVersion } from "./versions.ts";
import type { Navigation } from "./navigation.ts";
import type { Site } from "./site.ts";
import { layout } from "./templates.ts";

export interface RenderOptions {
  /** The base path of the site: `/`, `/2.3/`. */
  readonly base?: string;
  /** The URLs of its style sheets and of its script, in `<head>`. */
  readonly stylesheets?: readonly string[];
  readonly scripts?: readonly string[];
  /** The scripts of one page only, by its path under the base: the editor's. */
  readonly pageScripts?: ReadonlyMap<string, readonly string[]>;
  /** The blocks outside DSDS, by kind: the base's by default. */
  readonly blocks?: ReadonlyMap<string, SiteBlock>;
  /** The version the site is built for, served under `base` (D12). */
  readonly version?: SiteVersion;
  /** The `id` of each document the editor opens: their pages link to it (D9). */
  readonly editable?: ReadonlySet<string>;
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

const escape = (text: string) =>
  text.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

/** Renders every page of the site, with the components registered so far. */
export async function renderSite(site: Site, options: RenderOptions = {}): Promise<RenderedSite> {
  const assets = new Map<string, string>();
  const published = new Map<string, string>();
  const context = await site.context(
    options.base ?? "/",
    await readNavigation(site.options.navigation),
    (file) => {
      let path = published.get(file);
      if (!path) {
        // One folder per image: two documents may have images of the same name.
        path = `media/${published.size + 1}/${basename(file)}`;
        published.set(file, path);
        assets.set(path, file);
      }
      return `${context.routes.base}${path}`;
    },
    { blocks: options.blocks, version: options.version, editable: options.editable },
  );
  const { docs, routes } = context;
  const { lang = "fr", brand } = site.options;
  const headOf = (path: string) =>
    [
      ...(options.stylesheets ?? []).map(
        (href) => `<link rel="stylesheet" href="${escape(href)}">`,
      ),
      ...[...(options.scripts ?? []), ...(options.pageScripts?.get(path) ?? [])].map(
        (src) => `<script type="module" src="${escape(src)}"></script>`,
      ),
    ].join("\n    ");
  const pages = new Map<string, string>();
  for (const [path, page] of site.pages(context)) {
    const head = headOf(path);
    const url = `${routes.base}${path}`;
    const body = await collectResult(
      render(layout(context, url, page.render(context), page.document)),
    );
    const title = path === "" ? docs.name : `${page.title} · ${docs.name}`;
    pages.set(
      path,
      `<!doctype html>
<html lang="${escape(lang)}"${brand ? ` data-brand="${escape(brand)}"` : ""}>
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${escape(title)}</title>
    ${head}
  </head>
  <body>
${body}
  </body>
</html>
`,
    );
  }
  return { pages, assets };
}
