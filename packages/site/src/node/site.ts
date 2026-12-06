/**
 * The site of a design system (ADR 0041, D2): its pages, from its
 * documentation and its navigation. A design system adds a page, replaces
 * one by its path, or removes one with `null`, as `createCli({ commands })`.
 */
import { resolve } from "node:path";
import { settingPath } from "@unicorne/config";
import type { DesignSystemDocs } from "@unicorne/catalog";
import type { InlineConfig } from "vite";
import type { AuthOptions, RepositoryOptions } from "../shared/contracts.ts";
import type { Navigation } from "../shared/navigation.ts";
import { siteContext, sitePages, type ContextOptions, type SitePage } from "../shared/pages.ts";
import type { SiteContext } from "../shared/templates.ts";
import { frenchTexts, type SiteTexts } from "../shared/texts.ts";
import type { SiteDeclaration } from "./config.ts";

export type { ContextOptions, SitePage } from "../shared/pages.ts";

export interface SiteOptions {
  /** The documentation of the design system, or how to load it. */
  readonly docs: DesignSystemDocs | (() => Promise<DesignSystemDocs>);
  /** `navigation.yaml`: its path, or its content. */
  readonly navigation: string | URL | Navigation;
  /**
   * The module of the design system, by package specifier or by path:
   * `@acme/design-system`. It exports the design system, declared by
   * `designSystem()`, and its component classes. The site registers every
   * documented component in Node to render its pages; in the browser, each
   * page registers the components of its tags. Without it, the pages
   * register none.
   */
  readonly components?: string;
  /** The style sheets of the design system, by package specifier or by path. */
  readonly styles: readonly string[];
  /** Its brand, for `data-brand` on `<html>`: `acme`. */
  readonly brand?: string;
  /** The texts of the site, over the French ones. */
  readonly texts?: Partial<SiteTexts>;
  /** Pages to add, or to replace, by path under the base (`a-propos/`); `null` removes one. */
  readonly pages?: Readonly<Record<string, SitePage | null>>;
  /**
   * The modules of the design system's blocks outside DSDS, by package
   * specifier or by path (ADR 0041, D9). Each exports `blocks`, a
   * `SiteBlocks` over the base's: the site draws them in Node, and the
   * editor offers them in the browser.
   */
  readonly blocks?: readonly string[];
  /** Vite's options for the build: its plugins, its `resolve`. */
  readonly vite?: InlineConfig;
  /** The editor of the documents, at `editeur/`, when the site has one (ADR 0041, D9). */
  readonly editor?: EditorOptions;
}

/** Where the editor reads and proposes the documents. */
export interface EditorOptions extends RepositoryOptions {
  /** The folder of the repository on disk: the documents it holds are the ones the editor opens. */
  readonly root: string | URL;
  /** The OAuth exchange service of GitHub, as Sveltia CMS's: without it, a token signs in. */
  readonly auth?: AuthOptions;
  /**
   * The root DSDS document, which lists the pages: a new page goes in
   * `pages/` beside it. Found beside the folder of the pages by default.
   */
  readonly document?: string | URL;
  /**
   * The prefix of the maintenance branches of the published versions:
   * `release/`. The editor lists them, and a correction goes to one (D12).
   */
  readonly maintenance?: string;
  /**
   * The repository on disk, served by `unicorne-site dev`: the editor reads
   * and writes the files of `root`, without signing in.
   */
  readonly local?: boolean;
}

/** A site, ready to render or build. */
export interface Site {
  readonly options: SiteOptions;
  /** Its texts: the French ones, under those of the options. */
  readonly texts: SiteTexts;
  /** The documentation, loaded once. */
  docs(): Promise<DesignSystemDocs>;
  /** The context of the templates, for a site served under `base`. */
  context(
    base: string,
    navigation: Navigation,
    asset: SiteContext["asset"],
    options?: ContextOptions,
  ): Promise<SiteContext>;
  /** Every page, by path under the base: `""` is the home page. */
  pages(context: SiteContext): Map<string, SitePage>;
}

/**
 * The options of a declared site: its paths, which start with `.`, from
 * `root`, the folder of its `unicorne.config.ts`; its package specifiers as
 * they are.
 */
export function siteOptions(declaration: SiteDeclaration, root: string): SiteOptions {
  const module = (value: string) => (value.startsWith(".") ? resolve(root, value) : value);
  const { navigation, components, styles, blocks } = declaration;
  return {
    ...declaration,
    navigation: typeof navigation === "string" ? settingPath(navigation, root) : navigation,
    ...(components ? { components: module(components) } : {}),
    styles: styles.map(module),
    ...(blocks ? { blocks: blocks.map(module) } : {}),
  };
}

/** The site `unicorne.config.ts` declares in `root`: the current folder by default. */
export async function loadSite(root = process.cwd()): Promise<Site> {
  const { loadSettings } = await import("@unicorne/config");
  const { site } = await loadSettings(root);
  if (!site) {
    throw new Error(
      `${root} : aucun unicorne.config.ts n'y déclare de site. Ajoutez-y site({ … }) de @unicorne/site/config.`,
    );
  }
  return createSite(siteOptions(site, root));
}

export function createSite(options: SiteOptions): Site {
  let loaded: Promise<DesignSystemDocs> | undefined;
  const docs = () =>
    (loaded ??=
      typeof options.docs === "function" ? options.docs() : Promise.resolve(options.docs));
  const texts = { ...frenchTexts, ...options.texts };
  return {
    options,
    texts,
    docs,
    async context(base, navigation, asset, contextOptions = {}) {
      return siteContext({
        ...contextOptions,
        docs: await docs(),
        base,
        navigation,
        texts,
        asset,
      });
    },
    pages(context) {
      return sitePages(context, { editor: Boolean(options.editor), pages: options.pages });
    },
  };
}
