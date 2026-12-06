/**
 * The preview of a document (ADR 0041, D9): the site's own templates,
 * rendered in the browser from the edited entry. No second template.
 */
import type { DesignSystemDocs } from "@unicorne/catalog/entries";
import {
  componentUsageOf,
  pageOf,
  type DsdsEntry,
  type EntryFiles,
} from "@unicorne/catalog/entries";
import { html, nothing, type TemplateResult } from "lit";
import { mergeBlocks, type SiteBlock } from "../../../shared/blocks.ts";
import { resolveNavigation, type Navigation } from "../../../shared/navigation.ts";
import { createRoutes } from "../../../shared/routes.ts";
import { markdownOf } from "../../../shared/pages.ts";
import {
  componentPage,
  editorialPage,
  sideNavigation,
  type SiteContext,
} from "../../../shared/templates.ts";
import type { EditorData } from "../../../shared/contracts.ts";
import type { EditableDocument } from "../repository/drafts.ts";
import type { RepositoryFiles } from "../repository/files.ts";
import { resolvePath } from "../state/paths.ts";
import type { Fields } from "../state/model.ts";

/**
 * The context of the templates, in the browser: the documentation is the
 * version's `docs.json`, and images come from the repository.
 */
export function previewContext(
  data: EditorData,
  docs: DesignSystemDocs,
  files: RepositoryFiles,
  blocks: ReadonlyMap<string, SiteBlock> = mergeBlocks(),
): SiteContext {
  const routes = createRoutes(data.base);
  // A document's file is its path from the root of the repository, with a leading `/`.
  const asset = (url: string, document?: string) =>
    document ? (files.url(resolvePath(document.replace(/^\//, ""), url)) ?? "") : url;
  return {
    docs,
    routes,
    texts: data.texts,
    navigation: [],
    asset,
    markdown: (file) => markdownOf(docs, routes, asset, file),
    blocks,
  };
}

/** The files of the examples of a document, as the catalog reads them. */
function entryFiles(document: EditableDocument, files: RepositoryFiles): EntryFiles {
  return { html: (url) => files.text(resolvePath(document.path, url)) };
}

/** The page of the edited entry, as the site shows it. */
export function preview(
  context: SiteContext,
  document: EditableDocument,
  entry: Fields,
  files: RepositoryFiles,
): TemplateResult {
  const dsds = entry as DsdsEntry;
  if (document.kind === "entry") {
    return editorialPage(
      context,
      pageOf(
        { ...dsds, id: document.id },
        { file: `/${document.path}` },
        entryFiles(document, files),
      ),
    );
  }
  const component = context.docs.components.find(({ name }) => name === document.id);
  if (!component) {
    throw new Error(`${document.id} : ce composant n'est pas dans la documentation.`);
  }
  // The usage of the edited entry replaces the one the site was built with.
  const usage = componentUsageOf(dsds, entryFiles(document, files));
  return componentPage(context, {
    ...component,
    file: `/${document.path}`,
    usage: usage.description ?? component.usage,
    guidelines: usage.guidelines,
    group: usage.group,
    freeform: usage.freeform,
  });
}

/**
 * The navigation as the site draws it: each entry of the header, and the
 * side navigation of its pages. `pages` are the pages only a draft holds.
 */
export function navigationPreview(
  context: SiteContext,
  navigation: Navigation,
  pages: readonly { id: string; name: string }[] = [],
): TemplateResult {
  const known = new Set(context.docs.pages.map(({ id }) => id));
  const docs = {
    ...context.docs,
    pages: [
      ...context.docs.pages,
      ...pages
        .filter(({ id }) => !known.has(id))
        .map(
          ({ id, name }) =>
            ({ id, name, sections: [] }) as unknown as DesignSystemDocs["pages"][number],
        ),
    ],
  };
  const items = resolveNavigation(navigation, docs, context.routes, context.texts);
  return html`${items.map(
    (item) =>
      html`<section class="site-editor-navigation-preview">
        <h2>${item.label}</h2>
        ${item.items.length > 0 ? sideNavigation({ ...context, docs }, item, "") : nothing}
      </section>`,
  )}`;
}
