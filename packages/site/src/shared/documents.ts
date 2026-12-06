/**
 * The documents the editor opens (ADR 0041, D9): the pages and the
 * components of the documentation whose source is a package of the
 * repository. Without Node: the build links their pages to the editor, and
 * the editor lists them.
 */
import type { DesignSystemDocs, Source } from "@unicorne/catalog/entries";
import { componentTitle } from "./navigation.ts";
import type { EditableDocument } from "./contracts.ts";

/** The path of a source in the repository, or `undefined` outside it. */
export function pathOf(
  source: Source | undefined,
  packages: Readonly<Record<string, string>>,
): string | undefined {
  const folder = source && packages[source.package];
  return source && folder !== undefined
    ? folder
      ? `${folder}/${source.path}`
      : source.path
    : undefined;
}

/** The pages and the components the editor opens, in the order of the documentation. */
export function editableDocuments(
  docs: Pick<DesignSystemDocs, "pages" | "components">,
  packages: Readonly<Record<string, string>>,
): EditableDocument[] {
  return [
    ...docs.pages.flatMap(({ id, name, source }) => {
      const path = pathOf(source, packages);
      return path ? [{ id, name, kind: "entry" as const, path }] : [];
    }),
    ...docs.components.flatMap(({ name, source }) => {
      const path = pathOf(source, packages);
      return path
        ? [{ id: name, name: componentTitle(name), kind: "component" as const, path }]
        : [];
    }),
  ];
}
