/**
 * A page the designer creates in the editor (ADR 0041, D3): a DSDS document
 * of `kind: entry` in the folder of the pages, listed by the root document's
 * `refs`, and placed in the navigation. One commit writes the three files.
 */
import { stringify } from "yaml";
import type { PageFiles } from "../../../shared/contracts.ts";
import type { Navigation } from "../../../shared/navigation.ts";
import { reservedSegments } from "../../../shared/routes.ts";
import type { Fields } from "./model.ts";
import { addEntry, hasPage, type EntryPath } from "./navigation.ts";

export type { PageFiles } from "../../../shared/contracts.ts";

/** The `id` of a page, from its title: `Écrire un message` becomes `ecrire-un-message`. */
export function slugOf(name: string): string {
  return name
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** An `id` from `name` that none of `taken` has: `couleurs`, else `couleurs-2`. */
export function freeId(name: string, taken: ReadonlySet<string>): string {
  const base = slugOf(name) || "page";
  let id = base;
  for (let n = 2; taken.has(id); n++) {
    id = `${base}-${n}`;
  }
  return id;
}

/**
 * The `id` of a new page, from its title: free among `taken`, the ids of the
 * documents, and outside the sections and the files of the site, whose URLs
 * it would take. `Tokens` becomes `tokens-2`.
 */
export function newPageId(name: string, taken: Iterable<string>): string {
  return freeId(name, new Set([...taken, ...reservedSegments]));
}

/** The YAML of a new page: its `id` and its title. The editor writes the rest. */
export function newPageSource(id: string, name: string): string {
  return stringify({ kind: "entry", id, name }, { lineWidth: 0 });
}

/** The path of `to` from the folder of `from`, both from the root: `./pages/a.dsds.yaml`. */
export function relativePath(from: string, to: string): string {
  const a = from.split("/").slice(0, -1);
  const b = to.split("/");
  let common = 0;
  while (common < a.length && common < b.length - 1 && a[common] === b[common]) {
    common++;
  }
  const up = a.length - common;
  return `${up === 0 ? "./" : "../".repeat(up)}${b.slice(common).join("/")}`;
}

interface Ref extends Fields {
  href?: string;
}

/**
 * The root document with a ref to the page, after the last ref of the
 * folder of the pages, else first. The same document when it has one.
 */
export function withPageRef(root: Fields, files: PageFiles, path: string): Fields {
  const href = relativePath(files.root, path);
  const refs = (Array.isArray(root.refs) ? root.refs : []) as Ref[];
  if (refs.some((ref) => ref.href === href)) {
    return root;
  }
  const folder = href.slice(0, href.lastIndexOf("/") + 1);
  let at = 0;
  refs.forEach((ref, index) => {
    if (typeof ref.href === "string" && ref.href.startsWith(folder)) {
      at = index + 1;
    }
  });
  const ref = { href, rel: "file" };
  return { ...root, refs: [...refs.slice(0, at), ref, ...refs.slice(at)] };
}

/**
 * The navigation with the page in the items of `under`, the path of an
 * entry; `[]` puts it in the header. The same navigation when it has the
 * page, or when `under` is `undefined`.
 */
export function placePage(
  navigation: Navigation,
  id: string,
  under: EntryPath | undefined,
): Navigation {
  return under === undefined || hasPage(navigation, id)
    ? navigation
    : addEntry(navigation, under, { page: id });
}
