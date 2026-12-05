/**
 * The files a document points at, read from its branch for the editor's
 * blocks and preview: the fragments of its examples, its images. Read once
 * each; a listener hears when one arrives. A file the designer writes, an
 * image added or a fragment changed, stays here until the save commits it.
 */
import type { FileChange, FolderEntry, GitHub } from "./github.ts";

/** The path of `url`, relative to the file at `path`, from the root of the repository. */
export const resolvePath = (path: string, url: string) =>
  decodeURIComponent(new URL(url, `file:///${path}`).pathname.slice(1));

/** A file written in the editor, not saved yet. */
type LocalFile = { text: string } | { bytes: Uint8Array; url: string };

export class RepositoryFiles {
  private readonly texts = new Map<string, string | null>();
  private readonly urls = new Map<string, string | null>();
  private readonly folders = new Map<string, FolderEntry[] | null>();
  private readonly local = new Map<string, LocalFile>();
  /** The local files the next save commits: those written since the last one. */
  private readonly unsaved = new Set<string>();
  private readonly listeners = new Set<() => void>();

  private readonly github: GitHub;
  private readonly ref: string;

  constructor(github: GitHub, ref: string) {
    this.github = github;
    this.ref = ref;
  }

  /** The text of a file, or `undefined` until it arrives. */
  text(path: string): string | undefined {
    const local = this.local.get(path);
    if (local) {
      return "text" in local ? local.text : undefined;
    }
    if (!this.texts.has(path)) {
      this.texts.set(path, null);
      void this.github.read(path, this.ref).then((file) => {
        this.texts.set(path, file?.text ?? null);
        this.changed();
      });
    }
    return this.texts.get(path) ?? undefined;
  }

  /** An URL of a file's bytes, an image, or `undefined` until it arrives. */
  url(path: string): string | undefined {
    const local = this.local.get(path);
    if (local) {
      return "url" in local ? local.url : undefined;
    }
    if (!this.urls.has(path)) {
      this.urls.set(path, null);
      void this.github.blob(path, this.ref).then((blob) => {
        this.urls.set(path, blob ? URL.createObjectURL(blob) : null);
        this.changed();
      });
    }
    return this.urls.get(path) ?? undefined;
  }

  /**
   * The files of a folder, those written here included, by name; `undefined`
   * until the listing arrives.
   */
  list(folder: string): FolderEntry[] | undefined {
    if (!this.folders.has(folder)) {
      this.folders.set(folder, null);
      void this.github.list(folder, this.ref).then((entries) => {
        this.folders.set(folder, entries);
        this.changed();
      });
    }
    const remote = this.folders.get(folder);
    if (!remote) {
      return undefined;
    }
    const names = new Set(remote.map(({ name }) => name));
    const local = [...this.local.keys()]
      .filter(
        (path) => path.startsWith(`${folder}/`) && !path.slice(folder.length + 1).includes("/"),
      )
      .map((path) => ({ name: path.slice(folder.length + 1), path, type: "file" as const }))
      .filter(({ name }) => !names.has(name));
    return [...remote, ...local].sort((a, b) => a.name.localeCompare(b.name));
  }

  /** Whether a file exists, here or on the branch, as far as the listing of its folder says. */
  exists(path: string): boolean {
    const folder = path.slice(0, path.lastIndexOf("/"));
    return this.local.has(path) || !!this.list(folder)?.some((entry) => entry.path === path);
  }

  /** Writes a file, until the save commits it: a fragment's text, an image's bytes. */
  write(path: string, contents: string | { bytes: Uint8Array; type: string }): void {
    const old = this.local.get(path);
    if (old && "url" in old) {
      URL.revokeObjectURL(old.url);
    }
    this.local.set(
      path,
      typeof contents === "string"
        ? { text: contents }
        : {
            bytes: contents.bytes,
            url: URL.createObjectURL(
              new Blob([contents.bytes as BlobPart], { type: contents.type }),
            ),
          },
    );
    this.unsaved.add(path);
    this.changed();
  }

  /** The files written since the last save, among `paths`: those the document points at. */
  changes(paths: ReadonlySet<string>): FileChange[] {
    return [...this.unsaved]
      .filter((path) => paths.has(path))
      .map((path) => {
        const file = this.local.get(path)!;
        return "text" in file ? { path, text: file.text } : { path, bytes: file.bytes };
      });
  }

  /** After a save: the files it committed are no longer to commit. */
  saved(changes: readonly FileChange[]): void {
    for (const { path } of changes) {
      this.unsaved.delete(path);
    }
  }

  /** Calls `listener` when a file arrives or changes. Returns how to stop. */
  listen(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private changed() {
    for (const listener of this.listeners) {
      listener();
    }
  }

  /** Releases the URLs of the images. */
  dispose() {
    for (const url of this.urls.values()) {
      if (url) {
        URL.revokeObjectURL(url);
      }
    }
    for (const file of this.local.values()) {
      if ("url" in file) {
        URL.revokeObjectURL(file.url);
      }
    }
    this.listeners.clear();
  }
}
