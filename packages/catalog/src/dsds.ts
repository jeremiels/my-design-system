import { existsSync, readFileSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { dirname, join, relative, resolve, sep } from "node:path";
import { parse } from "yaml";
import {
  componentUsageOf,
  guidelinesOf,
  LEVELS,
  pageOf,
  type ComponentUsage,
  type DsdsEntry,
  type EntryFiles,
} from "./entries.ts";
import type { Guideline, GuidelineLevel, PageDoc, Source, TokenCombo } from "./model.ts";

export { EXTENSIONS_NAMESPACE, type ComponentUsage } from "./entries.ts";

/** The usage of each documented component, by component name. */
export type UsageDocs = ReadonlyMap<string, ComponentUsage>;

/** What the DSDS documents of a design system say of one of its tokens (ADR 0046). */
export interface TokenUsage {
  /** How to use it, in a sentence: the `description` of its entry. */
  readonly description?: string;
  readonly guidelines: readonly Guideline[];
  /** The tokens it goes with, or never with. */
  readonly combos: readonly TokenCombo[];
  /**
   * Whether the entry is a group's (`kind: entry` with `metadata.group`, ADR
   * 0050): its rules apply to every token of the group.
   */
  readonly group?: boolean;
}

/** The usage of each documented token, by token ID. */
export type TokenUsageDocs = ReadonlyMap<string, TokenUsage>;

interface DsdsDocument extends DsdsEntry {
  entries?: DsdsEntry[];
  refs?: { href?: string; rel?: string }[];
}

/** The files of the examples of a document, relative to it, on disk. */
function filesOf(file: string): EntryFiles {
  const path = (url: string) => resolve(dirname(file), url);
  return {
    html: (url) => (existsSync(path(url)) ? readFileSync(path(url), "utf8") : undefined),
  };
}

/** The package of each folder: its name and its folder, or none above it. */
const packages = new Map<string, { name: string; folder: string } | undefined>();

/** The nearest package with a name, from `folder` up. */
function packageOf(folder: string): { name: string; folder: string } | undefined {
  if (!packages.has(folder)) {
    const manifest = join(folder, "package.json");
    const name = existsSync(manifest)
      ? (JSON.parse(readFileSync(manifest, "utf8")) as { name?: string }).name
      : undefined;
    const parent = dirname(folder);
    packages.set(
      folder,
      name ? { name, folder } : parent === folder ? undefined : packageOf(parent),
    );
  }
  return packages.get(folder);
}

/**
 * Where a document comes from: the nearest package with a name above it,
 * and its path in the package. None outside a package.
 */
export function sourceOf(file: string): Source | undefined {
  const owner = packageOf(dirname(resolve(file)));
  return owner
    ? { package: owner.name, path: relative(owner.folder, resolve(file)).split(sep).join("/") }
    : undefined;
}

/** Where a document is: its file on this machine, and its source. */
const locationOf = (file: string) => {
  const source = sourceOf(file);
  return { file, ...(source ? { source } : {}) };
};

/** The usage of the component entries of a document, merged into `usage`. */
function collect(entry: DsdsEntry, file: string, usage: Map<string, ComponentUsage>): void {
  if (entry.kind === "component" && entry.id) {
    usage.set(entry.id, { ...componentUsageOf(entry, filesOf(file)), ...locationOf(file) });
  }
}

/** A token reference of a combo, without its braces: `{color.surface.default}`. */
const tokenOf = (target: string) => /^\{(.+)\}$/.exec(target)?.[1];

/**
 * The usage of the token entries of a document, merged into `usage`: their
 * rules, and their combos, on the token each combo names as its subject.
 */
function collectToken(entry: DsdsEntry, file: string, usage: Map<string, TokenUsage>): void {
  // A group's entry: its rules, for every token of the group.
  const group = entry.kind === "entry" ? entry.metadata?.group : undefined;
  if (group) {
    usage.set(group, {
      ...(entry.description ? { description: entry.description.trim() } : {}),
      guidelines: guidelinesOf(entry, filesOf(file)),
      combos: [],
      group: true,
    });
    return;
  }
  if (entry.kind !== "token" || !entry.id) {
    return;
  }
  const own = usage.get(entry.id);
  usage.set(entry.id, {
    ...own,
    ...(entry.description ? { description: entry.description.trim() } : {}),
    guidelines: [...(own?.guidelines ?? []), ...guidelinesOf(entry, filesOf(file))],
    combos: own?.combos ?? [],
  });
  for (const combo of entry.combos ?? []) {
    const subject = combo.subject && tokenOf(combo.subject);
    const items = (combo.items ?? []).flatMap((item) => tokenOf(item) ?? []);
    if (!subject || !combo.level || !LEVELS.has(combo.level) || items.length === 0) {
      continue;
    }
    const target = usage.get(subject) ?? { guidelines: [], combos: [] };
    usage.set(subject, {
      ...target,
      combos: [
        ...target.combos,
        {
          level: combo.level as GuidelineLevel,
          items,
          ...(combo.note ? { note: combo.note } : {}),
        },
      ],
    });
  }
}

/**
 * Every entry of a DSDS document and of the documents its `refs` with
 * `rel: file` point at, relative to it. The Storybook of a design system
 * shows those of its components (`@unicorne/config/storybook`, ADR 0054).
 */
export async function readEntries(file: string): Promise<DsdsEntry[]> {
  return (await readFiles(file)).map(({ entry }) => entry);
}

/** Every entry of a DSDS document and of those it points at, with its file. */
async function readFiles(file: string): Promise<{ entry: DsdsEntry; file: string }[]> {
  const entries: { entry: DsdsEntry; file: string }[] = [];
  const visited = new Set<string>();
  const visit = async (path: string) => {
    if (visited.has(path)) {
      return;
    }
    visited.add(path);
    const document = parse(await readFile(path, "utf8")) as DsdsDocument;
    for (const entry of [document, ...(document.entries ?? [])]) {
      entries.push({ entry, file: path });
    }
    for (const ref of document.refs ?? []) {
      if (ref.rel === "file" && ref.href) {
        await visit(resolve(dirname(path), ref.href));
      }
    }
  };
  await visit(resolve(file));
  return entries;
}

/**
 * Reads a DSDS document and the documents its `refs` with `rel: file`
 * point at, relative to it: the root document of a design system, its
 * `design-system.dsds.yaml`, gives the usage of all its components.
 */
export async function readUsage(file: string): Promise<UsageDocs> {
  const usage = new Map<string, ComponentUsage>();
  for (const { entry, file: path } of await readFiles(file)) {
    collect(entry, path, usage);
  }
  return usage;
}

/**
 * The editorial pages of a DSDS document and of those it points at (ADR
 * 0041, D1): its `entry` entries, for people. A section for agents, or for
 * the base's contributors, stays out.
 */
export async function readPages(file: string): Promise<PageDoc[]> {
  return (await readFiles(file)).flatMap(({ entry, file: path }) =>
    entry.kind === "entry" && entry.id
      ? [pageOf({ ...entry, id: entry.id }, locationOf(path), filesOf(path))]
      : [],
  );
}

/**
 * The token entries of a DSDS document and of those it points at (ADR
 * 0046): how to use each token, and the tokens it goes with.
 */
export async function readTokenUsage(file: string): Promise<TokenUsageDocs> {
  const usage = new Map<string, TokenUsage>();
  for (const { entry, file: path } of await readFiles(file)) {
    collectToken(entry, path, usage);
  }
  return usage;
}
