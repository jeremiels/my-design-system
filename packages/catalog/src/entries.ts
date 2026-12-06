/**
 * What one DSDS entry says, for the tools of a design system: the usage of
 * a component, an editorial page, the rules of a section. Without Node: the
 * editor of the site reads an entry in the browser (ADR 0041, D9), and the
 * files of its examples through `EntryFiles`. Its model's types come with
 * it, for code that runs in the browser.
 */
export type * from "./model.ts";
import type {
  ComponentDoc,
  ExampleDoc,
  FreeformDoc,
  Guideline,
  GuidelineCheck,
  GuidelineLevel,
  PageDoc,
  PageSection,
  Source,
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
  /** The file of its DSDS document on this machine. */
  readonly file?: string;
  /** Where its DSDS document comes from: the editor of the site opens it (ADR 0041, D9). */
  readonly source?: Source;
}

/**
 * The files the examples of an entry show, by their URL in the document,
 * relative to its file. A missing file leaves the example without it. An
 * image keeps its URL: the site resolves it from the document.
 */
export interface EntryFiles {
  /** The markup of an HTML fragment. */
  html(url: string): string | undefined;
}

/** The namespace of the base's own data in DSDS `$extensions`. */
export const EXTENSIONS_NAMESPACE = "dev.unicorne";

// The few shapes of a DSDS document the tools read.
export interface DsdsExtensions {
  [namespace: string]: { audience?: string; check?: Record<string, unknown> } | undefined;
}
export interface DsdsExample {
  title?: string;
  description?: string;
  showcase?: { kind?: string; url?: string; alt?: string };
}
export interface DsdsFreeform {
  title?: string;
  body?: string;
  examples?: DsdsExample[];
  items?: DsdsFreeform[];
}
export interface DsdsItem {
  level?: string;
  statement?: string;
  example?: DsdsExample;
  alternatives?: { to?: string }[];
  checkedBy?: string;
  checks?: ({ href?: string; role?: string } | string)[];
  $extensions?: DsdsExtensions;
}
export interface DsdsSection {
  kind?: string;
  for?: string;
  framing?: string;
  title?: string;
  items?: DsdsItem[];
  freeform?: DsdsFreeform[];
  $extensions?: DsdsExtensions;
}
export interface DsdsCombo {
  subject?: string;
  level?: string;
  items?: string[];
  note?: string;
}
export interface DsdsEntry {
  kind?: string;
  id?: string;
  name?: string;
  description?: string;
  sections?: DsdsSection[];
  combos?: DsdsCombo[];
  metadata?: { group?: string };
}

export const LEVELS: ReadonlySet<string> = new Set([
  "must",
  "should",
  "may",
  "should-not",
  "must-not",
]);

/** `<dsds:button>`, a link to another entry, as the name of the entry, in code. */
const plain = (statement: string) => statement.replace(/<dsds:([\w-]+)>/g, "`$1`");

/** Whether the base's extensions mark an item or a section for contributors. */
export const forContributors = (extensions: DsdsExtensions | undefined) =>
  extensions?.[EXTENSIONS_NAMESPACE]?.audience === "contributors";

/** Whether a kind is a namespaced one, outside DSDS: `dev.unicorne.callout`. */
export const isNamespaced = (kind: string) => /^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(kind);

/** Whether a section is for people: not for agents only, nor for the base's contributors. */
const forPeople = (section: DsdsSection) =>
  section.for !== "agent" && !forContributors(section.$extensions);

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

/** An example, with the markup or the image of its `showcase`. */
function exampleOf(example: DsdsExample, files: EntryFiles): ExampleDoc {
  const { kind, url, alt } = example.showcase ?? {};
  const local = url && !/^[a-z]+:/i.test(url) ? url : undefined;
  const markup = kind === "html" && local ? files.html(local) : undefined;
  return {
    ...(example.title ? { title: example.title } : {}),
    ...(example.description ? { description: example.description.trim() } : {}),
    ...(markup !== undefined ? { html: markup.trim() } : {}),
    ...(kind === "image" && local ? { image: { url: local, alt: alt ?? "" } } : {}),
  };
}

/** A block of free content and its sub-blocks. */
function freeformOf(block: DsdsFreeform, files: EntryFiles): FreeformDoc {
  return {
    title: block.title ?? "",
    ...(block.body ? { body: block.body.trim() } : {}),
    examples: (block.examples ?? []).map((example) => exampleOf(example, files)),
    items: (block.items ?? []).map((item) => freeformOf(item, files)),
  };
}

/** The rules of a section, none for a section of another kind. */
export function rulesOf(section: DsdsSection, files: EntryFiles): Guideline[] {
  const guidelines: Guideline[] = [];
  if (section.kind !== "guidelines") {
    return guidelines;
  }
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
      ...(item.example ? { example: exampleOf(item.example, files) } : {}),
    });
  }
  return guidelines;
}

/** The rules of the guidelines sections of an entry. */
export function guidelinesOf(entry: DsdsEntry, files: EntryFiles): Guideline[] {
  return (entry.sections ?? []).flatMap((section) => rulesOf(section, files));
}

/** The usage of a component entry: its description, its rules, its group, its free content. */
export function componentUsageOf(entry: DsdsEntry, files: EntryFiles): ComponentUsage {
  const freeform = (entry.sections ?? [])
    .filter(forPeople)
    .flatMap((section) => (section.freeform ?? []).map((block) => freeformOf(block, files)));
  return {
    ...(entry.description ? { description: entry.description.trim() } : {}),
    guidelines: guidelinesOf(entry, files),
    ...(entry.metadata?.group ? { group: entry.metadata.group } : {}),
    ...(freeform.length > 0 ? { freeform } : {}),
  };
}

/**
 * A component with the usage of its DSDS document: its description wins,
 * its rules come after the component's, its group and its free content
 * replace the component's.
 */
export function withComponentUsage(
  component: ComponentDoc,
  usage: ComponentUsage | undefined,
): ComponentDoc {
  return usage
    ? {
        ...component,
        ...(usage.description ? { usage: usage.description } : {}),
        guidelines: [...component.guidelines, ...usage.guidelines],
        ...(usage.group ? { group: usage.group } : {}),
        ...(usage.freeform ? { freeform: usage.freeform } : {}),
        ...(usage.file ? { file: usage.file } : {}),
        ...(usage.source ? { source: usage.source } : {}),
      }
    : component;
}

/**
 * The editorial page of an entry of `kind: entry` (ADR 0041, D1), for
 * people: a section for agents, or for the base's contributors, stays out.
 * `location` is where its document is: its relative links start there.
 */
export function pageOf(
  entry: DsdsEntry & { id: string },
  location: Pick<PageDoc, "file" | "source">,
  files: EntryFiles,
): PageDoc {
  const sections = (entry.sections ?? []).filter(forPeople).flatMap((section): PageSection[] => {
    const title = section.title ? { title: section.title } : {};
    if (section.kind === "guidelines") {
      return [{ kind: "guidelines", ...title, guidelines: rulesOf(section, files) }];
    }
    if (section.kind && isNamespaced(section.kind)) {
      const items = (section.items ?? []) as unknown as Record<string, unknown>[];
      return [{ kind: "block", type: section.kind, ...title, items }];
    }
    return section.freeform
      ? [{ kind: "freeform", ...title, items: section.freeform.map((b) => freeformOf(b, files)) }]
      : [];
  });
  return {
    id: entry.id,
    name: entry.name ?? entry.id,
    description: entry.description?.trim() ?? "",
    ...(entry.metadata?.group ? { group: entry.metadata.group } : {}),
    sections,
    ...(location.file ? { file: location.file } : {}),
    ...(location.source ? { source: location.source } : {}),
  };
}
