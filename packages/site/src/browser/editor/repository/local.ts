/**
 * The repository on disk (ADR 0041, D9), through the server of
 * `unicorne-site dev`: the editor reads and writes its files without
 * signing in, as Decap CMS's local backend. A save writes the files in
 * the working tree: no branch, no pull request; git commits them.
 */
import { LOCAL_API, LOCAL_BRANCH } from "../../../shared/contracts.ts";
import {
  base64,
  imageTypeOf,
  type DraftPlace,
  type FileChange,
  type FolderEntry,
  type Repository,
  type RepositoryFile,
} from "./repository.ts";

export { LOCAL_API, LOCAL_BRANCH } from "../../../shared/contracts.ts";

/** What `LOCAL_API` answers for a file: its text and a hash of its bytes. */
export type LocalFile = RepositoryFile;

export class LocalRepository implements Repository {
  /** The working tree is its only branch. */
  readonly branch = LOCAL_BRANCH;
  readonly main = LOCAL_BRANCH;
  readonly proposes = false;
  readonly #api: string;
  readonly #fetch: typeof fetch;

  constructor(api = LOCAL_API, fetcher: typeof fetch = (...args) => fetch(...args)) {
    this.#api = api;
    this.#fetch = fetcher;
  }

  async #get(query: string, value: string): Promise<Response | undefined> {
    const response = await this.#fetch(`${this.#api}?${query}=${encodeURIComponent(value)}`);
    if (response.status === 404) {
      return undefined;
    }
    if (!response.ok) {
      throw new Error(`${value} : ${response.status} ${await response.text()}`);
    }
    return response;
  }

  async user(): Promise<{ login: string }> {
    return { login: LOCAL_BRANCH };
  }

  async read(path: string): Promise<RepositoryFile | undefined> {
    return (await (await this.#get("path", path))?.json()) as LocalFile | undefined;
  }

  async list(folder: string): Promise<FolderEntry[]> {
    return ((await (await this.#get("folder", folder))?.json()) as FolderEntry[] | undefined) ?? [];
  }

  async blob(path: string): Promise<Blob | undefined> {
    const response = await this.#get("raw", path);
    return response && new Blob([await response.arrayBuffer()], { type: imageTypeOf(path) });
  }

  async branches(): Promise<string[]> {
    return [];
  }

  onBranch(): Repository {
    return this;
  }

  /** No draft: the working tree holds the changes. */
  async draft(): Promise<undefined> {
    return undefined;
  }

  /** Writes the files in the working tree. */
  async save(_branch: string, files: readonly FileChange[]): Promise<DraftPlace> {
    if (files.length > 0) {
      const response = await this.#fetch(this.#api, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          files: files.map((file) =>
            "text" in file
              ? { path: file.path, text: file.text }
              : { path: file.path, base64: base64(file.bytes) },
          ),
        }),
      });
      if (!response.ok) {
        throw new Error(`${response.status} ${await response.text()}`);
      }
    }
    return { ref: LOCAL_BRANCH };
  }
}
