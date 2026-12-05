/**
 * The repository on disk (ADR 0041, D9), through the server of
 * `unicorne-site dev`: the editor reads and writes its files without
 * signing in, as Decap CMS's local backend. A save writes the files in
 * the working tree: no branch, no pull request; git commits them.
 */
import {
  GitHub,
  IMAGE_TYPES,
  type FileChange,
  type FolderEntry,
  type RepositoryFile,
} from "./github.ts";

/** The path of the files of the repository, on the server of `unicorne-site dev`. */
export const LOCAL_API = "/__unicorne/files";

/** The name of the working tree, as a branch. */
export const LOCAL_BRANCH = "local";

/** What `LOCAL_API` answers for a file: its text and a hash of its bytes. */
export type LocalFile = RepositoryFile;

/** Bytes, as base64: JSON carries an image this way. */
const base64 = (bytes: Uint8Array) => {
  let binary = "";
  for (const byte of bytes) {
    binary += String.fromCharCode(byte);
  }
  return btoa(binary);
};

export class LocalRepository extends GitHub {
  override readonly local = true;
  readonly #api: string;
  readonly #fetch: typeof fetch;

  constructor(api = LOCAL_API, fetcher: typeof fetch = (...args) => fetch(...args)) {
    super({ repository: LOCAL_BRANCH, branch: LOCAL_BRANCH }, "", fetcher);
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

  override onBranch(): GitHub {
    return this;
  }

  override async user(): Promise<{ login: string }> {
    return { login: LOCAL_BRANCH };
  }

  override async read(path: string): Promise<RepositoryFile | undefined> {
    return (await (await this.#get("path", path))?.json()) as LocalFile | undefined;
  }

  override async list(folder: string): Promise<FolderEntry[]> {
    return ((await (await this.#get("folder", folder))?.json()) as FolderEntry[] | undefined) ?? [];
  }

  override async branches(): Promise<string[]> {
    return [];
  }

  override async blob(path: string): Promise<Blob | undefined> {
    const response = await this.#get("raw", path);
    const extension = /\.([a-z0-9]+)$/i.exec(path)?.[1]?.toLowerCase() ?? "";
    return (
      response && new Blob([await response.arrayBuffer()], { type: IMAGE_TYPES[extension] ?? "" })
    );
  }

  /** The working tree is the only branch. */
  override async head(branch: string): Promise<string | undefined> {
    return branch === LOCAL_BRANCH ? LOCAL_BRANCH : undefined;
  }

  override async createBranch(): Promise<void> {
    throw new Error("Le dépôt local n'a pas de branche.");
  }

  /** Writes the files in the working tree. */
  override async commit(options: { files: readonly FileChange[] }): Promise<string> {
    const response = await this.#fetch(this.#api, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        files: options.files.map((file) =>
          "text" in file
            ? { path: file.path, text: file.text }
            : { path: file.path, base64: base64(file.bytes) },
        ),
      }),
    });
    if (!response.ok) {
      throw new Error(`${response.status} ${await response.text()}`);
    }
    return LOCAL_BRANCH;
  }

  override async pullRequest(): Promise<undefined> {
    return undefined;
  }

  override async openPullRequest(): Promise<never> {
    throw new Error("Le dépôt local n'ouvre pas de pull request.");
  }
}
