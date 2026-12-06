/**
 * The navigation of a site (ADR 0041, D3): a tree that a designer edits,
 * `navigation.yaml`, next to the root DSDS document. Its first level is the
 * header's; the next two are the side navigation's. An entry names an
 * editorial page by its `id`, a generated section, or a link.
 */
import type { DesignSystemDocs } from "@unicorne/catalog/entries";
import type { Routes } from "./routes.ts";
import type { SiteTexts } from "./texts.ts";

/** The sections the site writes from the documentation, without any page to edit. */
export type GeneratedSection = "components" | "tokens" | "icons";

/** An entry of `navigation.yaml`. */
export type NavigationEntry =
  | {
      /** The `id` of an editorial page. */
      readonly page: string;
      /** Its label: the name of the page by default. */
      readonly label?: string;
      readonly items?: readonly NavigationEntry[];
    }
  | {
      readonly generated: GeneratedSection;
      readonly label?: string;
    }
  | { readonly label: string; readonly href: string }
  | { readonly label: string; readonly items: readonly NavigationEntry[] };

/** `navigation.yaml`: the entries of the header, their pages and their sub-pages. */
export type Navigation = readonly NavigationEntry[];

/** An item of the resolved navigation: a page, a link, or a group of items. */
export interface NavigationItem {
  readonly label: string;
  /** Its URL; a group has none. */
  readonly href?: string;
  readonly items: readonly NavigationItem[];
}

/**
 * The URL of a link of the navigation. A path without a scheme or a leading
 * `/` is a file published next to the site, its Storybook for instance: it
 * starts from the root of the site, its version included. `storybook/` is
 * `/docs/2.3/storybook/` in the version 2.3.
 */
export function linkOf(href: string, routes: Routes): string {
  return /^([a-z][a-z\d+.-]*:|\/|#|\?)/i.test(href) ? href : `${routes.base}${href}`;
}

/** A family of tokens: the first segment of the IDs of semantic tokens, `color`. */
export function tokenFamilies(docs: DesignSystemDocs): string[] {
  return [
    ...new Set(
      docs.tokens.filter(({ level }) => level === "semantic").map(({ id }) => id.split(".")[0]!),
    ),
  ];
}

/** The components by group, in the order of their first appearance; those without a group last. */
export function componentGroups(
  docs: DesignSystemDocs,
  texts: SiteTexts,
): [group: string, names: string[]][] {
  const groups = new Map<string, string[]>();
  for (const component of [...docs.components].sort((a, b) => a.name.localeCompare(b.name))) {
    const group = component.group ?? texts.otherComponents;
    groups.set(group, [...(groups.get(group) ?? []), component.name]);
  }
  const other = groups.get(texts.otherComponents);
  groups.delete(texts.otherComponents);
  return [
    ...[...groups].sort(([a], [b]) => a.localeCompare(b, "fr")),
    ...(other ? [[texts.otherComponents, other] as [string, string[]]] : []),
  ];
}

/** The title of a component: its name in words, `Text field`. */
export const componentTitle = (name: string) =>
  name.charAt(0).toUpperCase() + name.slice(1).replaceAll("-", " ");

/**
 * The navigation, with the URL of each item. Throws on an entry that names
 * a page the documentation lacks, or that has neither page, section, link
 * nor items: the build of the site fails (ADR 0041, D3).
 */
export function resolveNavigation(
  navigation: Navigation,
  docs: DesignSystemDocs,
  routes: Routes,
  texts: SiteTexts,
): NavigationItem[] {
  const pages = new Map(docs.pages.map((page) => [page.id, page]));
  const resolve = (entry: NavigationEntry, depth: number): NavigationItem => {
    if (depth > 2) {
      throw new Error(`navigation: « ${labelOf(entry)} » est au-delà du troisième niveau.`);
    }
    const children = (items: readonly NavigationEntry[] | undefined) =>
      (items ?? []).map((item) => resolve(item, depth + 1));
    if ("page" in entry) {
      const page = pages.get(entry.page);
      if (!page) {
        throw new Error(`navigation: la page « ${entry.page} » n'existe pas.`);
      }
      return {
        label: entry.label ?? page.name,
        href: routes.page(page.id),
        items: children(entry.items),
      };
    }
    if ("generated" in entry) {
      return generated(entry.generated, entry.label, docs, routes, texts);
    }
    if ("href" in entry) {
      return { label: entry.label, href: linkOf(entry.href, routes), items: [] };
    }
    if ("items" in entry && entry.label) {
      return { label: entry.label, items: children(entry.items) };
    }
    throw new Error(
      `navigation: l'entrée ${JSON.stringify(entry)} n'a ni page, ni rubrique générée, ni lien, ni items.`,
    );
  };
  return navigation.map((entry) => resolve(entry, 0));
}

const labelOf = (entry: NavigationEntry) =>
  ("label" in entry && entry.label) || ("page" in entry && entry.page) || "?";

/** A generated section, with its pages. */
function generated(
  section: GeneratedSection,
  label: string | undefined,
  docs: DesignSystemDocs,
  routes: Routes,
  texts: SiteTexts,
): NavigationItem {
  switch (section) {
    case "components":
      return {
        label: label ?? texts.components,
        href: routes.components,
        items: componentGroups(docs, texts).map(([group, names]) => ({
          label: group,
          items: names.map((name) => ({
            label: componentTitle(name),
            href: routes.component(name),
            items: [],
          })),
        })),
      };
    case "tokens":
      return {
        label: label ?? texts.tokens,
        href: routes.tokens,
        items: tokenFamilies(docs).map((family) => ({
          label: texts.tokenFamilies[family] ?? family,
          href: routes.tokenFamily(family),
          items: [],
        })),
      };
    case "icons":
      return { label: label ?? texts.icons, href: routes.icons, items: [] };
    default:
      throw new Error(`navigation: la rubrique générée « ${String(section)} » n'existe pas.`);
  }
}

/** The URL an item leads to: its own, or that of its first page. */
export function hrefOf(item: NavigationItem): string | undefined {
  return item.href ?? item.items.map(hrefOf).find(Boolean);
}

/** Whether an item, or one of its items, leads to `path`. */
export function contains(item: NavigationItem, path: string): boolean {
  return item.href === path || item.items.some((child) => contains(child, path));
}
