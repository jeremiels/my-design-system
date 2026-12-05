/**
 * The URLs of the site's pages, under its base path (ADR 0041, D3): the URL
 * of an editorial page comes from its DSDS `id`, so moving it in the
 * navigation breaks no link.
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
}

/** The routes of a site served under `base`. */
export function createRoutes(base = "/"): Routes {
  const root = `/${base.replace(/^\/+|\/+$/g, "")}/`.replace(/^\/\/$/, "/");
  return {
    base: root,
    home: root,
    components: `${root}composants/`,
    tokens: `${root}tokens/`,
    icons: `${root}icones/`,
    editor: `${root}editeur/`,
    component: (name) => `${root}composants/${name}/`,
    tokenFamily: (family) => `${root}tokens/${family}/`,
    page: (id) => `${root}${id}/`,
  };
}
