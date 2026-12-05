/**
 * What the site gives its editor, in `editeur/editor.json` (ADR 0041, D9):
 * the repository, the documents it opens, and the documentation the
 * preview renders with. Without functions: JSON.
 */
import type { DesignSystemDocs } from "@unicorne/catalog";
import type { SiteTexts } from "../texts.ts";
import type { AuthOptions } from "./auth.ts";
import type { EditableDocument } from "./drafts.ts";
import type { RepositoryOptions } from "./github.ts";
import type { PageFiles } from "./new-page.ts";

/** The documentation of the preview: its components and its pages, without functions. */
export type PreviewDocs = Omit<DesignSystemDocs, "importCode"> & {
  /** The code that registers each component, by name. */
  readonly imports: Readonly<Record<string, string>>;
};

export interface EditorData {
  /** The path the site is served under. */
  readonly base: string;
  readonly repository: RepositoryOptions;
  readonly auth?: AuthOptions;
  /** The repository on disk, served by `unicorne-site dev`: no sign-in, a save writes its files. */
  readonly local?: true;
  readonly documents: readonly EditableDocument[];
  /**
   * The prefix of the maintenance branches of the published versions:
   * `release/`. Without it, the editor edits the main branch only (D12).
   */
  readonly maintenance?: string;
  /** Where a new page goes; without it, the editor creates none. */
  readonly pages?: PageFiles;
  readonly docs: PreviewDocs;
  readonly texts: SiteTexts;
}
