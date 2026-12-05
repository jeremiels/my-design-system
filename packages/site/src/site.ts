/**
 * The site of a design system (ADR 0041, D2): its pages, from its
 * documentation and its navigation. A design system adds a page, replaces
 * one by its path, or removes one with `null`, as `createCli({ commands })`.
 */
import type { DesignSystemDocs } from "@unicorne/catalog";
import type { TemplateResult } from "lit";
import type { InlineConfig } from "vite";
import { mergeBlocks, type SiteBlock } from "./blocks.ts";
import type { AuthOptions } from "./editor/auth.ts";
import type { RepositoryOptions } from "./editor/github.ts";
import { createMarkdown, type Markdown } from "./markdown.ts";
import { componentTitle, resolveNavigation, tokenFamilies, type Navigation } from "./navigation.ts";
import { createRoutes, type Routes } from "./routes.ts";
import {
  componentPage,
  componentsPage,
  editorialPage,
  editorPage,
  homePage,
  iconsPage,
  tokenFamilyPage,
  tokensPage,
  type SiteContext,
} from "./templates.ts";
import { frenchTexts, type SiteTexts } from "./texts.ts";
import type { SiteVersion } from "./versions.ts";

/** A page of the site: its title, and its content, inside the layout. */
export interface SitePage {
  readonly title: string;
  /** The `id` of the document it shows: its « Modifier cette page » link opens it in the editor. */
  readonly document?: string;
  render(context: SiteContext): TemplateResult;
}

export interface SiteOptions {
  /** The documentation of the design system, or how to load it. */
  readonly docs: DesignSystemDocs | (() => Promise<DesignSystemDocs>);
  /** `navigation.yaml`: its path, or its content. */
  readonly navigation: string | URL | Navigation;
  /**
   * The modules that register the design system's components, by package
   * specifier or by path: `@acme/design-system/define`. The site loads
   * them in Node to render its pages, and in the browser to hydrate them.
   */
  readonly define: readonly string[];
  /** The style sheets of the design system, by package specifier or by path. */
  readonly styles: readonly string[];
  /** Its brand, for `data-brand` on `<html>`: `acme`. */
  readonly brand?: string;
  /** The language of the pages: `fr`. */
  readonly lang?: string;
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

/** What the build adds to the context of the templates. */
export interface ContextOptions {
  /** The blocks outside DSDS the build loaded: the base's by default. */
  readonly blocks?: ReadonlyMap<string, SiteBlock>;
  /** The version the site is built for (D12). */
  readonly version?: SiteVersion;
  /** The `id` of each document the editor opens: their pages link to it (D9). */
  readonly editable?: ReadonlySet<string>;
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
    asset: (file: string) => string,
    options?: ContextOptions,
  ): Promise<SiteContext>;
  /** Every page, by path under the base: `""` is the home page. */
  pages(context: SiteContext): Map<string, SitePage>;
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
    async context(base, navigation, asset, { blocks = mergeBlocks(), version, editable } = {}) {
      const documentation = await docs();
      const routes = createRoutes(base);
      return {
        docs: documentation,
        routes,
        texts,
        navigation: resolveNavigation(navigation, documentation, routes, texts),
        asset,
        markdown: (file) => markdownOf(documentation, routes, asset, file),
        blocks,
        ...(version ? { version } : {}),
        ...(editable ? { editable } : {}),
      };
    },
    pages(context) {
      const { docs: documentation, routes, texts: words } = context;
      const relative = (url: string) => url.slice(routes.base.length);
      const pages = new Map<string, SitePage>([
        ["", { title: documentation.name, render: homePage }],
        [relative(routes.components), { title: words.components, render: componentsPage }],
        [relative(routes.tokens), { title: words.tokens, render: tokensPage }],
        [relative(routes.icons), { title: words.icons, render: iconsPage }],
      ]);
      if (options.editor) {
        pages.set(relative(routes.editor), { title: words.editor, render: editorPage });
      }
      for (const component of documentation.components) {
        pages.set(relative(routes.component(component.name)), {
          title: componentTitle(component.name),
          document: component.name,
          render: (c) => componentPage(c, component),
        });
      }
      for (const family of tokenFamilies(documentation)) {
        pages.set(relative(routes.tokenFamily(family)), {
          title: words.tokenFamilies[family] ?? family,
          render: (c) => tokenFamilyPage(c, family),
        });
      }
      for (const page of documentation.pages) {
        pages.set(relative(routes.page(page.id)), {
          title: page.name,
          document: page.id,
          render: (c) => editorialPage(c, page),
        });
      }
      for (const [path, page] of Object.entries(options.pages ?? {})) {
        if (page) {
          pages.set(path, page);
        } else {
          pages.delete(path);
        }
      }
      return pages;
    },
  };
}

/**
 * The Markdown of a document of the design system: a `dsds:` link leads to
 * a component or to an editorial page, an image is published with the site.
 */
export function markdownOf(
  docs: DesignSystemDocs,
  routes: Routes,
  asset: (file: string) => string,
  file: string | undefined,
): Markdown {
  const components = new Set(docs.components.map(({ name }) => name));
  const pages = new Map(docs.pages.map((page) => [page.id, page.name]));
  return createMarkdown({
    linkTag: `${docs.prefix}-link`,
    entry: (id) =>
      components.has(id)
        ? { href: routes.component(id), label: componentTitle(id) }
        : pages.has(id)
          ? { href: routes.page(id), label: pages.get(id)! }
          : undefined,
    asset: (url) =>
      /^([a-z]+:|\/|#)/i.test(url) || !file
        ? url
        : asset(decodeURIComponent(new URL(url, `file://${file}`).pathname)),
  });
}
