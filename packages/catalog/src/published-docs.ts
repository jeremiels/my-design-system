/**
 * `docs.json`, the documentation a site publishes for each of its versions
 * (ADR 0039, ADR 0041): the data its DSDS documents give, its components,
 * tokens, icons and pages, and the code that imports each component. The
 * same on every machine: a document names its package and its path, never
 * a file of the machine that built the site. Without Node: the editor of
 * the site reads it in the browser (D9).
 */
import type { ComponentDoc, DesignSystemDocs, PageDoc } from "./model.ts";

/** The file of the documentation, at the root of each version of the site. */
export const PUBLISHED_FILE = "docs.json";

/** The format of `docs.json`: a tool reads only the one it knows. */
export const PUBLISHED_FORMAT = 2;

/** A document as published: its `source`, without its `file`. */
export type Published<T extends { readonly file?: string }> = Omit<T, "file">;

/** The documentation a site publishes: the data of its DSDS documents, without code. */
export interface PublishedDocs extends Pick<
  DesignSystemDocs,
  | "name"
  | "prefix"
  | "package"
  | "description"
  | "tokens"
  | "tokenModifiers"
  | "tokenGroups"
  | "icons"
> {
  readonly format: typeof PUBLISHED_FORMAT;
  /** The version of the site: `2.3`, `next`. */
  readonly version?: string;
  readonly components: readonly Published<ComponentDoc>[];
  readonly pages: readonly Published<PageDoc>[];
  /** The code that registers each component in an application, by name. */
  readonly imports: Readonly<Record<string, string>>;
}

const withoutFile = <T extends { readonly file?: string }>({ file: _, ...rest }: T) => rest;

/** The documentation a site publishes, from the one it is built on. */
export function publishDocs(docs: DesignSystemDocs, version?: string): PublishedDocs {
  return {
    format: PUBLISHED_FORMAT,
    ...(version ? { version } : {}),
    name: docs.name,
    prefix: docs.prefix,
    package: docs.package,
    description: docs.description,
    components: docs.components.map(withoutFile),
    tokens: docs.tokens,
    tokenModifiers: docs.tokenModifiers,
    tokenGroups: docs.tokenGroups,
    icons: docs.icons,
    pages: docs.pages.map(withoutFile),
    imports: Object.fromEntries(docs.components.map((c) => [c.name, docs.importCode(c)])),
  };
}

/**
 * The documentation of the package with the data a site published. Its
 * rules of `check`, its code and its filters stay; a page and a component
 * keep the file the package has for them.
 */
export function withPublished(
  bundled: DesignSystemDocs,
  published: PublishedDocs,
): DesignSystemDocs {
  const pages = new Map(bundled.pages.map(({ id, file }) => [id, file]));
  const components = new Map(bundled.components.map(({ name, file }) => [name, file]));
  const file = (value: string | undefined) => (value ? { file: value } : {});
  return {
    ...bundled,
    description: published.description,
    components: published.components.map((c) => ({ ...c, ...file(components.get(c.name)) })),
    tokens: published.tokens,
    tokenModifiers: published.tokenModifiers,
    tokenGroups: published.tokenGroups,
    icons: published.icons,
    pages: published.pages.map((page) => ({ ...page, ...file(pages.get(page.id)) })),
  };
}

/**
 * The published documentation alone, without a package: the editor's, in
 * the browser. It checks nothing: no rule of `check`.
 */
export function docsOfPublished(published: PublishedDocs): DesignSystemDocs {
  return {
    name: published.name,
    prefix: published.prefix,
    package: published.package,
    description: published.description,
    components: published.components,
    tokens: published.tokens,
    tokenModifiers: published.tokenModifiers,
    tokenGroups: published.tokenGroups,
    icons: published.icons,
    pages: published.pages,
    rules: [],
    cssRules: [],
    internal: [],
    importCode: (component) => published.imports[component.name] ?? "",
  };
}

/** Whether a value is published documentation, in the format this tool reads. */
export function isPublished(value: unknown): value is PublishedDocs {
  const docs = value as Partial<PublishedDocs> | null;
  return (
    docs?.format === PUBLISHED_FORMAT &&
    typeof docs.name === "string" &&
    typeof docs.prefix === "string" &&
    typeof docs.package === "string" &&
    typeof docs.description === "string" &&
    typeof docs.imports === "object" &&
    docs.imports !== null &&
    [
      docs.components,
      docs.tokens,
      docs.tokenModifiers,
      docs.tokenGroups,
      docs.icons,
      docs.pages,
    ].every(Array.isArray)
  );
}
