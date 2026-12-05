/**
 * The files a document points at, read from its branch for the editor's
 * blocks and preview: the fragments of its examples, its images. Read once
 * each; a listener hears when one arrives.
 */
import type { GitHub } from "./github.ts";

/** The path of `url`, relative to the file at `path`, from the root of the repository. */
export const resolvePath = (path: string, url: string) =>
  decodeURIComponent(new URL(url, `file:///${path}`).pathname.slice(1));

export class RepositoryFiles {
  private readonly texts = new Map<string, string | null>();
  private readonly urls = new Map<string, string | null>();
  private readonly listeners = new Set<() => void>();

  private readonly github: GitHub;
  private readonly ref: string;

  constructor(github: GitHub, ref: string) {
    this.github = github;
    this.ref = ref;
  }

  /** The text of a file, or `undefined` until it arrives. */
  text(path: string): string | undefined {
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
    if (!this.urls.has(path)) {
      this.urls.set(path, null);
      void this.github.blob(path, this.ref).then((blob) => {
        this.urls.set(path, blob ? URL.createObjectURL(blob) : null);
        this.changed();
      });
    }
    return this.urls.get(path) ?? undefined;
  }

  /** Calls `listener` when a file arrives. Returns how to stop. */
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
    this.listeners.clear();
  }
}
