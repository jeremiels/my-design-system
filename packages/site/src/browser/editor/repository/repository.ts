/**
 * Where the editor reads and saves the documents (ADR 0041, D9): a
 * repository on GitHub, whose save proposes the change on a branch and its
 * pull request, or the repository on disk, served by `unicorne-site dev`,
 * whose save writes the files. The editor and its drafts know this
 * interface only.
 */

/** A file read from a branch: its text, and the SHA of its blob, or a hash of its bytes on disk. */
export interface RepositoryFile {
  readonly text: string;
  readonly sha: string;
}

/** A file to save: a text, or bytes, an image. */
export type FileChange =
  | { readonly path: string; readonly text: string }
  | { readonly path: string; readonly bytes: Uint8Array };

/** An entry of a folder of a branch. */
export interface FolderEntry {
  readonly name: string;
  /** Its path from the root of the repository. */
  readonly path: string;
  readonly type: "file" | "dir";
}

export interface PullRequest {
  readonly number: number;
  readonly url: string;
}

/** What a pull request says: its title and its description. */
export interface PullRequestText {
  readonly title: string;
  readonly body: string;
}

/** Where a draft is: the ref its files are read from, and its pull request. */
export interface DraftPlace {
  readonly ref: string;
  readonly pullRequest?: PullRequest;
}

export interface Repository {
  /** The branch the documents are read from, and saved back to: `main`, or a maintenance branch. */
  readonly branch: string;
  /** The branch of the next version: `main`. `branch` is a maintenance branch when it differs. */
  readonly main: string;
  /** Whether a save proposes the change, on a branch and its pull request; else it writes the files. */
  readonly proposes: boolean;
  /** Who edits: the signed-in user. */
  user(): Promise<{ login: string }>;
  /** A file of a ref, or `undefined`. */
  read(path: string, ref: string): Promise<RepositoryFile | undefined>;
  /** The files and folders of a folder of a ref: none when it does not exist. */
  list(folder: string, ref: string): Promise<FolderEntry[]>;
  /** The bytes of a file of a ref, as a blob of its type: an image, for the preview. */
  blob(path: string, ref: string): Promise<Blob | undefined>;
  /** The branches whose name starts with `prefix`: `docs/`. */
  branches(prefix: string): Promise<string[]>;
  /** The same repository, whose documents are read from `branch` and saved back to it (D12). */
  onBranch(branch: string): Repository;
  /** The draft that `branch` holds, or `undefined` while it does not exist. */
  draft(branch: string): Promise<DraftPlace | undefined>;
  /**
   * Saves files: on GitHub, commits them on the draft's `branch`, opened
   * from `this.branch` at the first save, and opens its pull request once.
   * On disk, writes them. Returns where the files are now.
   */
  save(
    branch: string,
    files: readonly FileChange[],
    message: string,
    pullRequest: PullRequestText,
  ): Promise<DraftPlace>;
}

/** The types of the images of a document, by extension. */
export const IMAGE_TYPES: Readonly<Record<string, string>> = {
  svg: "image/svg+xml",
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  gif: "image/gif",
  webp: "image/webp",
  avif: "image/avif",
};

/** The type of an image, by the extension of its path: `""` for another file. */
export const imageTypeOf = (path: string) =>
  IMAGE_TYPES[/\.([a-z0-9]+)$/i.exec(path)?.[1]?.toLowerCase() ?? ""] ?? "";

const encoder = new TextEncoder();

/** Base64 of bytes, or of a UTF-8 text, as GitHub and `LOCAL_API` take file contents. */
export function base64(contents: string | Uint8Array): string {
  let binary = "";
  for (const byte of typeof contents === "string" ? encoder.encode(contents) : contents) {
    binary += String.fromCharCode(byte);
  }
  return btoa(binary);
}
