/**
 * The open document, as the editor changes it (ADR 0041, D9): its entry as
 * edited, the blocks to fix before a save, the files a save commits, and
 * what the editor says about it. Pure functions, without the DOM: the
 * controllers keep the state, and call these.
 */
import type { Node } from "prosemirror-model";
import { blockValues, type SiteBlock } from "../../../shared/blocks.ts";
import type { EditableDocument, PageFiles } from "../../../shared/contracts.ts";
import type { Navigation } from "../../../shared/navigation.ts";
import type { FileChange, PullRequest } from "../repository/repository.ts";
import type { EditorTexts } from "../texts.ts";
import { fromDoc, rebuild, type Fields, type Problem } from "./model.ts";
import type { EntryPath } from "./navigation.ts";
import { placePage, withPageRef } from "./new-page.ts";
import { resolvePath } from "./paths.ts";
import { readEntry, readYaml, writeEntry, writeYaml } from "./yaml.ts";

/** What the editor says, above the document. */
export interface Status {
  readonly variant: "information" | "warning" | "danger";
  readonly text: string;
  readonly href?: string;
}

/** The status of a draft just opened: its pull request, if it has one. */
export const draftStatus = (
  pullRequest: PullRequest | undefined,
  texts: EditorTexts,
): Status | undefined =>
  pullRequest
    ? { variant: "information", text: texts.draft(pullRequest.number), href: pullRequest.url }
    : undefined;

/** The status of a save: its pull request, or the files written on disk. */
export const savedStatus = (pullRequest: PullRequest | undefined, texts: EditorTexts): Status =>
  pullRequest
    ? { variant: "information", text: texts.saved(pullRequest.number), href: pullRequest.url }
    : { variant: "information", text: texts.savedLocally };

/** The status of what failed. */
export const failedStatus = (error: unknown, texts: EditorTexts): Status => ({
  variant: "danger",
  text: texts.failed((error as Error).message),
});

/** The files a document points at, from the root: its images and the fragments of its examples. */
export function referencedFiles(
  doc: Node,
  path: string,
): Map<string, { pos: number; kind: "image" | "html" }> {
  const files = new Map<string, { pos: number; kind: "image" | "html" }>();
  doc.descendants((node, pos) => {
    if (node.type.name === "image_block") {
      files.set(resolvePath(path, node.attrs.src as string), { pos, kind: "image" });
    } else if (node.type.name === "example") {
      const showcase = (node.attrs.orig as Fields).showcase as Fields | undefined;
      if (showcase?.kind === "html" && typeof showcase.url === "string") {
        files.set(resolvePath(path, showcase.url), { pos, kind: "html" });
      }
    }
    return node.isBlock && !node.isTextblock;
  });
  return files;
}

/** The document as the editor holds it: its blocks, and the fields above them. */
export interface EditedDocument {
  readonly doc: Node;
  /** The entry as read or last saved. */
  readonly orig: Fields;
  readonly name: string;
  readonly group: string;
  /** Its file, from the root. */
  readonly path: string;
  /** The blocks outside DSDS it may hold, by kind. */
  readonly blocks: ReadonlyMap<string, SiteBlock>;
}

/** What the edited entry needs from outside: the fragments of its examples, and `check`. */
export interface EntryChecks {
  /** The text of a fragment, or `undefined` until it arrives. */
  fragment(path: string): string | undefined;
  /** The errors `check` finds in a fragment. */
  errors(markup: string): number;
}

/** The entry of the document as edited, and its blocks to fix. */
export function editedEntry(
  document: EditedDocument,
  checks: EntryChecks,
  texts: EditorTexts,
): { entry: Fields; problems: Problem[] } {
  const { doc, orig, name, blocks } = document;
  const { entry, problems } = fromDoc(doc, orig, texts.problems);
  const metadata = orig.metadata as Fields | undefined;
  const group = document.group.trim() || undefined;
  if (!name.trim()) {
    problems.unshift({ pos: -1, message: texts.emptyName });
  }
  // An example without code, or whose code `check` refuses.
  for (const [path, { pos, kind }] of referencedFiles(doc, document.path)) {
    const markup = kind === "html" ? checks.fragment(path) : undefined;
    if (markup === undefined) {
      continue;
    }
    const errors = markup.trim() ? checks.errors(markup) : -1;
    if (errors !== 0) {
      problems.push({
        pos,
        message: errors < 0 ? texts.emptyExample : texts.exampleErrors(errors),
      });
    }
  }
  // A block outside DSDS without one of its required fields.
  doc.forEach((node, pos) => {
    const section = node.attrs.orig as Fields | undefined;
    const block = node.type.name === "custom_block" ? blocks.get(String(section?.kind)) : undefined;
    if (block) {
      const values = blockValues(block, ((section!.items ?? []) as Fields[])[0]);
      for (const field of block.fields) {
        if (field.required && !values[field.name]?.trim()) {
          problems.push({ pos, message: texts.emptyBlockField(block.label, field.label) });
        }
      }
    }
  });
  const out = rebuild(
    entry,
    {
      name,
      description: entry.description,
      metadata:
        group === (metadata?.group ?? undefined)
          ? metadata
          : metadata || group
            ? rebuild(metadata ?? null, { group })
            : undefined,
    },
    "id",
  );
  return { entry: out, problems };
}

/**
 * The files a new page changes beside its own: the root document lists it,
 * and the navigation places it under `under`. `root` and `navigation` are
 * their texts, as read from the draft's branch.
 */
export function newPageChanges(
  pages: PageFiles,
  document: EditableDocument,
  texts: { readonly root?: string; readonly navigation?: string },
  under: EntryPath | undefined,
): FileChange[] {
  const files: FileChange[] = [];
  if (texts.root !== undefined) {
    files.push({
      path: pages.root,
      text: writeEntry(texts.root, withPageRef(readEntry(texts.root), pages, document.path)),
    });
  }
  if (pages.navigation && texts.navigation !== undefined && under !== undefined) {
    const placed = placePage(readYaml(texts.navigation) as Navigation, document.id, under);
    files.push({ path: pages.navigation, text: writeYaml(texts.navigation, placed) });
  }
  return files;
}

/** The options of the list of documents: a page or a component says which it is. */
export function documentOptions(documents: readonly EditableDocument[], texts: EditorTexts) {
  const kinds = { entry: texts.page, component: texts.component, navigation: texts.navigation };
  return documents.map(({ id, name, kind }) => ({
    value: id,
    label: kind === "navigation" ? name : `${name} · ${kinds[kind]}`,
  }));
}
