/**
 * The navigation as the editor changes it (ADR 0041, D3 and D9): a tree of
 * three levels, whose entries the designer adds, removes, moves and points
 * at a page. Pure functions on `navigation.yaml`'s value: each returns a new
 * tree. An entry is found by its path: its index at each level.
 */
import type { Navigation, NavigationEntry } from "../../../shared/navigation.ts";

/** The indexes of an entry, from the header down: `[1, 0]`. */
export type EntryPath = readonly number[];

/** The levels of the navigation: the header, its pages, their sub-pages. */
export const NAVIGATION_DEPTH = 3;

/** The kinds of an entry of the navigation. */
export type EntryKind = "page" | "group" | "link" | "generated";

/** The kind of an entry of the navigation. */
export function entryKind(entry: NavigationEntry): EntryKind {
  return "page" in entry
    ? "page"
    : "generated" in entry
      ? "generated"
      : "href" in entry
        ? "link"
        : "group";
}

/** A new entry of a kind, its fields empty: a page entry points at `page`. */
export function blankEntry(kind: EntryKind, page = ""): NavigationEntry {
  return kind === "page"
    ? { page }
    : kind === "group"
      ? { label: "", items: [] }
      : kind === "link"
        ? { label: "", href: "" }
        : { generated: "components" };
}

const itemsOf = (entry: NavigationEntry): readonly NavigationEntry[] =>
  "items" in entry && entry.items ? entry.items : [];

/** Whether an entry can hold sub-entries: a page, or a group. */
export const canHoldItems = (entry: NavigationEntry) =>
  "page" in entry || ("items" in entry && !("href" in entry) && !("generated" in entry));

/**
 * An entry with `items`. A page without items has no `items` key; a group
 * keeps it, even empty: it is what makes it a group. A link or a generated
 * section has none.
 */
function withItems(entry: NavigationEntry, items: readonly NavigationEntry[]): NavigationEntry {
  const rest = Object.fromEntries(
    Object.entries(entry).filter(([key]) => key !== "items"),
  ) as NavigationEntry;
  if ("href" in entry || "generated" in entry || ("page" in entry && items.length === 0)) {
    return rest;
  }
  return { ...rest, items } as NavigationEntry;
}

/** The entries at `parent`, changed by `change`. */
function atLevel(
  navigation: Navigation,
  parent: EntryPath,
  change: (items: NavigationEntry[]) => NavigationEntry[],
): Navigation {
  if (parent.length === 0) {
    return change([...navigation]);
  }
  const [head, ...rest] = parent;
  return navigation.map((entry, index) =>
    index === head ? withItems(entry, atLevel(itemsOf(entry), rest, change)) : entry,
  );
}

/** The entry at `path`, or `undefined`. */
export function entryAt(navigation: Navigation, path: EntryPath): NavigationEntry | undefined {
  let items = navigation;
  let entry: NavigationEntry | undefined;
  for (const index of path) {
    entry = items[index];
    if (!entry) {
      return undefined;
    }
    items = itemsOf(entry);
  }
  return entry;
}

/** The navigation with the entry at `path` replaced by `entry`. */
export function replaceEntry(
  navigation: Navigation,
  path: EntryPath,
  entry: NavigationEntry,
): Navigation {
  const index = path.at(-1)!;
  return atLevel(navigation, path.slice(0, -1), (items) =>
    items.map((item, i) => (i === index ? withItems(entry, itemsOf(item)) : item)),
  );
}

/** The navigation without the entry at `path`, and its sub-entries. */
export function removeEntry(navigation: Navigation, path: EntryPath): Navigation {
  const index = path.at(-1)!;
  return atLevel(navigation, path.slice(0, -1), (items) => items.filter((_, i) => i !== index));
}

/** The navigation with `entry` added at the end of the items of `parent`: `[]` is the header. */
export function addEntry(
  navigation: Navigation,
  parent: EntryPath,
  entry: NavigationEntry,
): Navigation {
  return atLevel(navigation, parent, (items) => [...items, entry]);
}

/** The navigation with the entry at `path` moved past its sibling, up (-1) or down (1). */
export function moveEntry(navigation: Navigation, path: EntryPath, direction: -1 | 1): Navigation {
  const index = path.at(-1)!;
  return atLevel(navigation, path.slice(0, -1), (items) => {
    const other = index + direction;
    if (other < 0 || other >= items.length) {
      return items;
    }
    [items[index], items[other]] = [items[other]!, items[index]!];
    return items;
  });
}

/** The depth of an entry's deepest sub-entry: 1 for an entry without items. */
const heightOf = (entry: NavigationEntry): number =>
  1 + Math.max(0, ...itemsOf(entry).map(heightOf));

/**
 * Whether the entry at `path` can go under its previous sibling: that
 * sibling holds items, and the entry stays within three levels.
 */
export function canIndent(navigation: Navigation, path: EntryPath): boolean {
  const index = path.at(-1)!;
  const previous = index > 0 ? entryAt(navigation, [...path.slice(0, -1), index - 1]) : undefined;
  const entry = entryAt(navigation, path);
  return (
    !!previous &&
    !!entry &&
    canHoldItems(previous) &&
    path.length + heightOf(entry) <= NAVIGATION_DEPTH
  );
}

/** The navigation with the entry at `path` as the last item of its previous sibling. */
export function indentEntry(navigation: Navigation, path: EntryPath): Navigation {
  if (!canIndent(navigation, path)) {
    return navigation;
  }
  const entry = entryAt(navigation, path)!;
  const index = path.at(-1)!;
  const parent = path.slice(0, -1);
  return addEntry(removeEntry(navigation, path), [...parent, index - 1], entry);
}

/** The navigation with the entry at `path` after its parent, one level up. */
export function outdentEntry(navigation: Navigation, path: EntryPath): Navigation {
  if (path.length < 2) {
    return navigation;
  }
  const entry = entryAt(navigation, path)!;
  const parent = path.slice(0, -1);
  const grandparent = parent.slice(0, -1);
  const at = parent.at(-1)! + 1;
  return atLevel(removeEntry(navigation, path), grandparent, (items) => [
    ...items.slice(0, at),
    entry,
    ...items.slice(at),
  ]);
}

/** Whether a page is somewhere in the navigation. */
export function hasPage(navigation: Navigation, id: string): boolean {
  return navigation.some(
    (entry) => ("page" in entry && entry.page === id) || hasPage(itemsOf(entry), id),
  );
}

/** Every entry, depth first, with its path. */
export function entries(
  navigation: Navigation,
  parent: EntryPath = [],
): { entry: NavigationEntry; path: EntryPath }[] {
  return navigation.flatMap((entry, index) => {
    const path = [...parent, index];
    return [{ entry, path }, ...entries(itemsOf(entry), path)];
  });
}

/** An entry of the navigation that the site cannot build. */
export interface NavigationProblem {
  readonly path: EntryPath;
  readonly message: string;
}

/** The texts of the problems of the navigation. */
export interface NavigationProblemTexts {
  unknownPage(id: string): string;
  noPage: string;
  noLabel: string;
  noHref: string;
  tooDeep: string;
}

export const frenchNavigationProblems: NavigationProblemTexts = {
  unknownPage: (id) => `La page « ${id} » n'existe pas.`,
  noPage: "Cette entrée ne nomme aucune page : choisissez-en une.",
  noLabel: "Ce groupe n'a pas de titre.",
  noHref: "Ce lien n'a pas d'adresse.",
  tooDeep: "Cette entrée est au-delà du troisième niveau.",
};

/** The entries the site's build would refuse (`resolveNavigation()`), and why. */
export function navigationProblems(
  navigation: Navigation,
  pages: ReadonlySet<string>,
  texts: NavigationProblemTexts = frenchNavigationProblems,
): NavigationProblem[] {
  return entries(navigation).flatMap(({ entry, path }): NavigationProblem[] => {
    if (path.length > NAVIGATION_DEPTH) {
      return [{ path, message: texts.tooDeep }];
    }
    if ("page" in entry) {
      return !entry.page
        ? [{ path, message: texts.noPage }]
        : pages.has(entry.page)
          ? []
          : [{ path, message: texts.unknownPage(entry.page) }];
    }
    if ("href" in entry) {
      return [
        ...(entry.label.trim() ? [] : [{ path, message: texts.noLabel }]),
        ...(entry.href.trim() ? [] : [{ path, message: texts.noHref }]),
      ];
    }
    if ("items" in entry && !entry.label?.trim()) {
      return [{ path, message: texts.noLabel }];
    }
    return [];
  });
}
