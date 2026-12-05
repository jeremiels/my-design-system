/**
 * The preview of a document (ADR 0041, D9): the site's own templates,
 * rendered in the browser from the edited entry. No second template.
 */
import type { DesignSystemDocs } from "@unicorne/catalog";
import {
  componentUsageOf,
  pageOf,
  type DsdsEntry,
  type EntryFiles,
} from "@unicorne/catalog/entries";
import type { TemplateResult } from "lit";
import { createRoutes } from "../routes.ts";
import { markdownOf } from "../site.ts";
import { componentPage, editorialPage, type SiteContext } from "../templates.ts";
import type { EditorData } from "./data.ts";
import type { EditableDocument } from "./drafts.ts";
import { resolvePath, type RepositoryFiles } from "./files.ts";
import type { Fields } from "./model.ts";

/** The context of the templates, in the browser: images come from the repository. */
export function previewContext(data: EditorData, files: RepositoryFiles): SiteContext {
  const docs: DesignSystemDocs = {
    ...data.docs,
    importCode: (component) => data.docs.imports[component.name] ?? "",
  };
  const routes = createRoutes(data.base);
  // An image's file is its path from the root of the repository, with a leading `/`.
  const asset = (file: string) => files.url(file.replace(/^\//, "")) ?? "";
  return {
    docs,
    routes,
    texts: data.texts,
    navigation: [],
    asset,
    markdown: (file) => markdownOf(docs, routes, asset, file),
  };
}

/** The files of the examples of a document, as the catalog reads them. */
function entryFiles(document: EditableDocument, files: RepositoryFiles): EntryFiles {
  return {
    html: (url) => files.text(resolvePath(document.path, url)),
    image: (url) => `/${resolvePath(document.path, url)}`,
  };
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
      pageOf({ ...dsds, id: document.id }, `/${document.path}`, entryFiles(document, files)),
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
    usage: usage.description ?? component.usage,
    guidelines: usage.guidelines,
    group: usage.group,
    freeform: usage.freeform,
  });
}
