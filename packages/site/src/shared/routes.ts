/**
 * The URLs of the site's pages, under its base path (ADR 0041, D3): the URL
 * of an editorial page comes from its DSDS `id`, so moving it in the
 * navigation breaks no link. It shares its first segment with the sections
 * and the files the site writes itself: those are reserved. Without Node
 * API: the editor reads them in the browser.
 */
export interface Routes {
  /** The base path of the site, with its slashes: `/`, `/2.3/`. */
  readonly base: string;
  readonly home: string;
  readonly components: string;
  readonly tokens: string;
  readonly icons: string;
  /** The editor of the documents (ADR 0041, D9). */
  readonly editor: string;
  component(name: string): string;
  /** The page of a family of tokens: `color`, `spacing`. */
  tokenFamily(family: string): string;
  /** An editorial page, by its DSDS `id`. */
  page(id: string): string;
  /** `editor.json`, beside the editor's page: the editor's settings (D9). */
  readonly editorData: string;
  /** `docs.json`: the documentation of the version, for the tools and for the editor. */
  readonly docsData: string;
  /**
   * An image of a document, published with the site: under `media/`, the
   * path of the document's page, then the image's path from the document.
   * `media/composants/button/apercu.png`. Moving the page or adding another
   * changes no image's URL.
   */
  media(page: string, file: string): string;
  /** A URL of the site as a path under its base: `composants/button/`. */
  relative(url: string): string;
}

/** A path with its slashes: `/docs/`, `/`. */
export const normalizeBase = (base = "/") =>
  `/${base.replace(/^\/+|\/+$/g, "")}/`.replace(/^\/\/$/, "/");

/** The routes of a site served under `base`. */
export function createRoutes(base = "/"): Routes {
  const root = normalizeBase(base);
  const relative = (url: string) => (url.startsWith(root) ? url.slice(root.length) : url);
  const editor = `${root}editeur/`;
  return {
    base: root,
    home: root,
    components: `${root}composants/`,
    tokens: `${root}tokens/`,
    icons: `${root}icones/`,
    editor,
    component: (name) => `${root}composants/${name}/`,
    tokenFamily: (family) => `${root}tokens/${family}/`,
    page: (id) => `${root}${id}/`,
    editorData: `${editor}editor.json`,
    docsData: `${root}${siteFiles.docs}`,
    media: (page, file) => `${root}${siteFiles.media}${relative(page)}${file.replace(/^\/+/, "")}`,
    relative,
  };
}

/** The files and folders the site publishes next to its pages, under its base. */
export const siteFiles = {
  /** The images of the documents: `media/<page>/<file>`. */
  media: "media/",
  /** The scripts and style sheets Vite bundles. */
  assets: "assets/",
  /** The Storybook the workflow publishes beside the site. */
  storybook: "storybook/",
  /** The documentation for the tools of the version: `PUBLISHED_FILE` of `@unicorne/catalog`. */
  docs: "docs.json",
  /** The list of the versions, at the root of the versions (D12). */
  versions: "versions.json",
} as const;

const firstSegment = (path: string) => path.replace(/^\/+/, "").split("/")[0]!.toLowerCase();

/**
 * The first segments of the routes the site generates, every route but the
 * editorial pages', and of its files. The home's is empty.
 */
function generatedSegments(): Set<string> {
  const routes = createRoutes();
  const generated: Record<Exclude<keyof Routes, "base" | "page" | "relative">, string> = {
    home: routes.home,
    components: routes.components,
    tokens: routes.tokens,
    icons: routes.icons,
    editor: routes.editor,
    component: routes.component("name"),
    tokenFamily: routes.tokenFamily("family"),
    editorData: routes.editorData,
    docsData: routes.docsData,
    media: routes.media("page/", "file"),
  };
  return new Set(
    [...Object.values(generated), ...Object.values(siteFiles)].map(firstSegment).filter(Boolean),
  );
}

/**
 * The first segments of the paths the site writes itself: `composants`,
 * `tokens`, `icones`, `editeur`, then its files. The URL of an editorial
 * page can't start with one.
 */
export const reservedSegments: ReadonlySet<string> = /* @__PURE__ */ generatedSegments();

/**
 * The reserved segment the URL of the page `id` would start with, if any:
 * `tokens` for `tokens`, `Tokens` or `tokens/couleurs`. Without case: a
 * folder `Tokens/` is `tokens/` on macOS and Windows.
 */
export function reservedSegmentOf(id: string): string | undefined {
  const segment = firstSegment(id);
  return reservedSegments.has(segment) ? segment : undefined;
}
