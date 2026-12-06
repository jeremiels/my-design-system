/**
 * The pages of a site (ADR 0041, D2), from its documentation: the table of
 * its pages by path, and the context of its templates. Node and browser:
 * the build renders the pages, the editor's preview renders one.
 */
import type { DesignSystemDocs } from "@unicorne/catalog/entries";
import type { TemplateResult } from "lit";
import { mergeBlocks, type SiteBlock } from "./blocks.ts";
import { createMarkdown, type Markdown } from "./markdown.ts";
import { componentTitle, resolveNavigation, tokenFamilies, type Navigation } from "./navigation.ts";
import { createRoutes, reservedSegmentOf, reservedSegments, type Routes } from "./routes.ts";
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
import type { SiteTexts } from "./texts.ts";
import type { SiteVersion } from "./versions.ts";

/** A page of the site: its title, and its content, inside the layout. */
export interface SitePage {
  readonly title: string;
  /** The `id` of the document it shows: its « Modifier cette page » link opens it in the editor. */
  readonly document?: string;
  render(context: SiteContext): TemplateResult;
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

/** What the context of the templates is made of. */
export interface ContextInput extends ContextOptions {
  readonly docs: DesignSystemDocs;
  /** The path the site is served under. */
  readonly base: string;
  readonly navigation: Navigation;
  readonly texts: SiteTexts;
  readonly asset: SiteContext["asset"];
  /** Collects the scripts each page uses: the renderer's. */
  readonly use?: SiteContext["use"];
}

/**
 * Fails on an editorial page whose URL would take a section or a file of the
 * site: its page would replace the generated one without a word (ADR 0041, D3).
 */
function checkPageIds(docs: DesignSystemDocs): void {
  for (const page of docs.pages) {
    if (reservedSegmentOf(page.id)) {
      throw new Error(
        `pages: l'id « ${page.id} » de la page « ${page.name} » est réservé au site. ` +
          `Une page ne commence pas par ${[...reservedSegments].join(", ")}.`,
      );
    }
  }
}

/** The context of the templates, for a site served under `base`. */
export function siteContext({
  docs,
  base,
  navigation,
  texts,
  asset,
  blocks = mergeBlocks(),
  version,
  editable,
  use,
}: ContextInput): SiteContext {
  checkPageIds(docs);
  const routes = createRoutes(base);
  return {
    docs,
    routes,
    texts,
    navigation: resolveNavigation(navigation, docs, routes, texts),
    asset,
    markdown: (file) => markdownOf(docs, routes, asset, file),
    blocks,
    ...(version ? { version } : {}),
    ...(editable ? { editable } : {}),
    ...(use ? { use } : {}),
  };
}

/** The pages a site adds, replaces by path, or removes with `null`; and whether it has an editor. */
export interface PageOptions {
  readonly editor: boolean;
  readonly pages?: Readonly<Record<string, SitePage | null>>;
}

/** Every page, by path under the base: `""` is the home page. */
export function sitePages(context: SiteContext, options: PageOptions): Map<string, SitePage> {
  const { docs, routes, texts } = context;
  const { relative } = routes;
  const pages = new Map<string, SitePage>([
    ["", { title: docs.name, render: homePage }],
    [relative(routes.components), { title: texts.components, render: componentsPage }],
    [relative(routes.tokens), { title: texts.tokens, render: tokensPage }],
    [relative(routes.icons), { title: texts.icons, render: iconsPage }],
  ]);
  if (options.editor) {
    pages.set(relative(routes.editor), { title: texts.editor, render: editorPage });
  }
  for (const component of docs.components) {
    pages.set(relative(routes.component(component.name)), {
      title: componentTitle(component.name),
      document: component.name,
      render: (c) => componentPage(c, component),
    });
  }
  for (const family of tokenFamilies(docs)) {
    pages.set(relative(routes.tokenFamily(family)), {
      title: texts.tokenFamilies[family] ?? family,
      render: (c) => tokenFamilyPage(c, family),
    });
  }
  for (const page of docs.pages) {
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
}

/**
 * The Markdown of a document of the design system: a `dsds:` link leads to
 * a component or to an editorial page, an image is published with the site.
 */
export function markdownOf(
  docs: DesignSystemDocs,
  routes: Routes,
  asset: SiteContext["asset"],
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
    asset: (url) => (/^([a-z]+:|\/|#)/i.test(url) || !file ? url : asset(url, file)),
  });
}
