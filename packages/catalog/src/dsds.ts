import { readFileSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { parse } from "yaml";
import type {
  ExampleDoc,
  FreeformDoc,
  Guideline,
  GuidelineCheck,
  GuidelineLevel,
  PageDoc,
  PageSection,
  TokenCombo,
} from "./model.ts";

/** What the DSDS documents of a design system say of one of its components. */
export interface ComponentUsage {
  /** What it is, in a sentence. */
  readonly description?: string;
  readonly guidelines: readonly Guideline[];
  /** Its family: `metadata.group`. */
  readonly group?: string;
  /** Its free content, with its examples (ADR 0041). */
  readonly freeform?: readonly FreeformDoc[];
}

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

/** The namespace of the base's own data in DSDS `$extensions`. */
export const EXTENSIONS_NAMESPACE = "dev.unicorne";

// The few shapes of a DSDS document this module reads.
interface Extensions {
  [namespace: string]: { audience?: string; check?: Record<string, unknown> } | undefined;
}
interface DsdsExample {
  title?: string;
  description?: string;
  showcase?: { kind?: string; url?: string; alt?: string };
}
interface DsdsFreeform {
  title?: string;
  body?: string;
  examples?: DsdsExample[];
  items?: DsdsFreeform[];
}
interface DsdsItem {
  level?: string;
  statement?: string;
  example?: DsdsExample;
  alternatives?: { to?: string }[];
  checkedBy?: string;
  checks?: ({ href?: string; role?: string } | string)[];
  $extensions?: Extensions;
}
interface DsdsSection {
  kind?: string;
  for?: string;
  framing?: string;
  title?: string;
  items?: DsdsItem[];
  freeform?: DsdsFreeform[];
  $extensions?: Extensions;
}
interface DsdsCombo {
  subject?: string;
  level?: string;
  items?: string[];
  note?: string;
}
interface DsdsEntry {
  kind?: string;
  id?: string;
  name?: string;
  description?: string;
  sections?: DsdsSection[];
  combos?: DsdsCombo[];
  metadata?: { group?: string };
}
interface DsdsDocument extends DsdsEntry {
  entries?: DsdsEntry[];
  refs?: { href?: string; rel?: string }[];
}

const LEVELS = new Set(["must", "should", "may", "should-not", "must-not"]);

/** `<dsds:button>`, a link to another entry, as the name of the entry, in code. */
const plain = (statement: string) => statement.replace(/<dsds:([\w-]+)>/g, "`$1`");

/** Whether the base's extensions mark an item or a section for contributors. */
const forContributors = (extensions: Extensions | undefined) =>
  extensions?.[EXTENSIONS_NAMESPACE]?.audience === "contributors";

/**
 * The rule of `check` an item turns on: its `checks` pointer with
 * `role: lint-rule`, whose fragment is the id of the rule, and the options
 * of its extensions.
 */
function checkOf(item: DsdsItem): GuidelineCheck | undefined {
  for (const pointer of item.checks ?? []) {
    if (typeof pointer === "string" || pointer.role !== "lint-rule" || !pointer.href) {
      continue;
    }
    const rule = pointer.href.split("#")[1];
    if (rule) {
      return { rule, options: item.$extensions?.[EXTENSIONS_NAMESPACE]?.check ?? {} };
    }
  }
  return undefined;
}

/**
 * An example, with the markup or the image of its `showcase`, relative to
 * the file of its document. A showcase of another kind, or a missing file,
 * leaves the example without it.
 */
function exampleOf(example: DsdsExample, file: string): ExampleDoc {
  const { kind, url, alt } = example.showcase ?? {};
  const path = url && !/^[a-z]+:/i.test(url) ? resolve(dirname(file), url) : undefined;
  return {
    ...(example.title ? { title: example.title } : {}),
    ...(example.description ? { description: example.description.trim() } : {}),
    ...(kind === "html" && path ? { html: readFileSync(path, "utf8").trim() } : {}),
    ...(kind === "image" && path ? { image: { file: path, alt: alt ?? "" } } : {}),
  };
}

/** A block of free content and its sub-blocks. */
function freeformOf(block: DsdsFreeform, file: string): FreeformDoc {
  return {
    title: block.title ?? "",
    ...(block.body ? { body: block.body.trim() } : {}),
    examples: (block.examples ?? []).map((example) => exampleOf(example, file)),
    items: (block.items ?? []).map((item) => freeformOf(item, file)),
  };
}

/** The free content of the sections of an entry for people, in order. */
function freeformOfEntry(entry: DsdsEntry, file: string): FreeformDoc[] {
  return (entry.sections ?? [])
    .filter((section) => section.for !== "agent" && !forContributors(section.$extensions))
    .flatMap((section) => (section.freeform ?? []).map((block) => freeformOf(block, file)));
}

/** The usage of the component entries of a document, merged into `usage`. */
function collect(document: DsdsEntry, file: string, usage: Map<string, ComponentUsage>): void {
  if (document.kind !== "component" || !document.id) {
    return;
  }
  const freeform = freeformOfEntry(document, file);
  usage.set(document.id, {
    ...(document.description ? { description: document.description.trim() } : {}),
    guidelines: guidelinesOf(document, file),
    ...(document.metadata?.group ? { group: document.metadata.group } : {}),
    ...(freeform.length > 0 ? { freeform } : {}),
  });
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
      guidelines: guidelinesOf(entry, file),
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
    guidelines: [...(own?.guidelines ?? []), ...guidelinesOf(entry, file)],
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

/** The rules of the guidelines sections of an entry. */
function guidelinesOf(document: DsdsEntry, file: string): Guideline[] {
  return (document.sections ?? []).flatMap((section) => rulesOf(section, file));
}

/** The rules of a section, none for a section of another kind. */
function rulesOf(section: DsdsSection, file: string): Guideline[] {
  const guidelines: Guideline[] = [];
  if (section.kind === "guidelines") {
    for (const item of section.items ?? []) {
      if (!item.statement || !item.level || !LEVELS.has(item.level)) {
        continue;
      }
      const check = checkOf(item);
      guidelines.push({
        level: item.level as GuidelineLevel,
        statement: plain(item.statement),
        ...(section.title ? { section: section.title } : {}),
        framing: section.framing === "when-to-use" ? "when-to-use" : "how-to-use",
        audience: section.for === "agent" || section.for === "human" ? section.for : "all",
        scope:
          forContributors(section.$extensions) || forContributors(item.$extensions)
            ? "contributors"
            : "users",
        alternatives: (item.alternatives ?? []).flatMap(({ to }) => (to ? [to] : [])),
        ...(item.checkedBy ? { checkedBy: item.checkedBy } : {}),
        ...(check ? { check } : {}),
        ...(item.example ? { example: exampleOf(item.example, file) } : {}),
      });
    }
  }
  return guidelines;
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
  const pages: PageDoc[] = [];
  for (const { entry, file: path } of await readFiles(file)) {
    if (entry.kind !== "entry" || !entry.id) {
      continue;
    }
    const sections: PageSection[] = (entry.sections ?? [])
      .filter((section) => section.for !== "agent" && !forContributors(section.$extensions))
      .flatMap((section): PageSection[] => {
        const title = section.title ? { title: section.title } : {};
        if (section.kind === "guidelines") {
          return [{ kind: "guidelines", ...title, guidelines: rulesOf(section, path) }];
        }
        return section.freeform
          ? [
              {
                kind: "freeform",
                ...title,
                items: section.freeform.map((b) => freeformOf(b, path)),
              },
            ]
          : [];
      });
    pages.push({
      id: entry.id,
      name: entry.name ?? entry.id,
      description: entry.description?.trim() ?? "",
      ...(entry.metadata?.group ? { group: entry.metadata.group } : {}),
      sections,
      file: path,
    });
  }
  return pages;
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
