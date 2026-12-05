/**
 * The API of GitHub, or of GitHub Enterprise, from the browser, with the
 * designer's token (ADR 0041, D9): read a file, open a branch, commit with
 * `createCommitOnBranch`, open a pull request. The path Sveltia CMS takes.
 */

/** Where the documents of a design system live. */
export interface RepositoryOptions {
  /** `owner/name`: `dsi/acme-design-system`. */
  readonly repository: string;
  /** The root of the REST API: `https://api.github.com`, `https://github.example/api/v3`. */
  readonly api?: string;
  /** The branch the drafts start from: `main`. */
  readonly branch?: string;
}

/** A file read from a branch: its text, and the SHA of its blob. */
export interface RepositoryFile {
  readonly text: string;
  readonly sha: string;
}

/** A file to commit: a text, or bytes, an image. */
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

/** An answer of the API that is not a success. */
export class GitHubError extends Error {
  readonly status: number;

  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

const encoder = new TextEncoder();
const decoder = new TextDecoder();

/** Base64 of bytes, or of a UTF-8 text, as the API takes file contents. */
export function base64(contents: string | Uint8Array): string {
  let binary = "";
  for (const byte of typeof contents === "string" ? encoder.encode(contents) : contents) {
    binary += String.fromCharCode(byte);
  }
  return btoa(binary);
}

/** The bytes of base64 contents, with the line breaks the API puts in them. */
export function bytesOf(contents: string): Uint8Array {
  return Uint8Array.from(atob(contents.replace(/\s/g, "")), (char) => char.charCodeAt(0));
}

/** The UTF-8 text of base64 contents. */
export function fromBase64(contents: string): string {
  return decoder.decode(bytesOf(contents));
}

/** The GraphQL endpoint of a REST root: `/api/v3` becomes `/api/graphql`. */
export const graphqlOf = (api: string) =>
  /\/api\/v3\/?$/.test(api)
    ? api.replace(/\/api\/v3\/?$/, "/api/graphql")
    : `${api.replace(/\/$/, "")}/graphql`;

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

const segment = (path: string) => path.split("/").map(encodeURIComponent).join("/");

export class GitHub {
  readonly repository: string;
  readonly api: string;
  /** The branch the drafts start from, and their pull requests go to. */
  readonly branch: string;
  /** The branch of the next version: `main`. `branch` is a maintenance branch when it differs. */
  readonly main: string;
  /** Whether it is the working tree on disk: a save writes its files, without a branch or a pull request. */
  readonly local: boolean = false;
  private readonly options: RepositoryOptions;
  private readonly token: string;
  private readonly fetcher: typeof fetch;

  constructor(
    options: RepositoryOptions,
    token: string,
    fetcher: typeof fetch = (...args) => fetch(...args),
  ) {
    this.options = options;
    this.token = token;
    this.fetcher = fetcher;
    this.repository = options.repository;
    this.api = (options.api ?? "https://api.github.com").replace(/\/$/, "");
    this.main = options.branch ?? "main";
    this.branch = this.main;
  }

  /**
   * The same repository, whose drafts start from `branch` and go back to it:
   * a maintenance branch of a published version (ADR 0041, D12).
   */
  onBranch(branch: string): GitHub {
    const github = new GitHub(this.options, this.token, this.fetcher);
    (github as { branch: string }).branch = branch;
    return github;
  }

  private async request(url: string, init: RequestInit = {}): Promise<Response> {
    const response = await this.fetcher(url, {
      ...init,
      headers: {
        accept: "application/vnd.github+json",
        authorization: `Bearer ${this.token}`,
        ...(init.body ? { "content-type": "application/json" } : {}),
        ...init.headers,
      },
    });
    if (!response.ok && response.status !== 404) {
      const body = (await response.json().catch(() => ({}))) as { message?: string };
      throw new GitHubError(response.status, body.message ?? response.statusText);
    }
    return response;
  }

  private async rest<T>(path: string, init?: RequestInit): Promise<T | undefined> {
    const response = await this.request(`${this.api}${path}`, init);
    return response.status === 404 ? undefined : ((await response.json()) as T);
  }

  private async graphql<T>(query: string, variables: Record<string, unknown>): Promise<T> {
    const response = await this.request(graphqlOf(this.api), {
      method: "POST",
      body: JSON.stringify({ query, variables }),
    });
    const { data, errors } = (await response.json()) as {
      data?: T;
      errors?: { message: string }[];
    };
    if (errors?.length || !data) {
      throw new GitHubError(response.status, errors?.[0]?.message ?? "GraphQL");
    }
    return data;
  }

  /** The signed-in user. */
  async user(): Promise<{ login: string }> {
    const user = await this.rest<{ login: string }>("/user");
    if (!user) {
      throw new GitHubError(404, "user");
    }
    return user;
  }

  /** A file of a branch, or `undefined`. */
  async read(path: string, ref: string): Promise<RepositoryFile | undefined> {
    const file = await this.rest<{ content: string; sha: string }>(
      `/repos/${this.repository}/contents/${segment(path)}?ref=${encodeURIComponent(ref)}`,
    );
    return file && { text: fromBase64(file.content), sha: file.sha };
  }

  /** The files and folders of a folder of a branch: none when it does not exist. */
  async list(folder: string, ref: string): Promise<FolderEntry[]> {
    const entries = await this.rest<FolderEntry[] | { type: string }>(
      `/repos/${this.repository}/contents/${segment(folder)}?ref=${encodeURIComponent(ref)}`,
    );
    return Array.isArray(entries)
      ? entries
          .filter(({ type }) => type === "file" || type === "dir")
          .map(({ name, path, type }) => ({ name, path, type }))
      : [];
  }

  /** The branches whose name starts with `prefix`: `docs/`. */
  async branches(prefix: string): Promise<string[]> {
    const refs = await this.rest<{ ref: string }[]>(
      `/repos/${this.repository}/git/matching-refs/heads/${segment(prefix)}`,
    );
    return (refs ?? []).map(({ ref }) => ref.replace(/^refs\/heads\//, ""));
  }

  /**
   * The bytes of a file of a branch, as a blob of its type: an image, for
   * the preview. The API serves them without an image type.
   */
  async blob(path: string, ref: string): Promise<Blob | undefined> {
    const response = await this.request(
      `${this.api}/repos/${this.repository}/contents/${segment(path)}?ref=${encodeURIComponent(ref)}`,
      { headers: { accept: "application/vnd.github.raw" } },
    );
    if (response.status === 404) {
      return undefined;
    }
    const extension = /\.([a-z0-9]+)$/i.exec(path)?.[1]?.toLowerCase() ?? "";
    return new Blob([await response.arrayBuffer()], { type: IMAGE_TYPES[extension] ?? "" });
  }

  /** The commit a branch points at, or `undefined` when it does not exist. */
  async head(branch: string): Promise<string | undefined> {
    // `matching-refs` answers 200 with no ref, where `ref` answers 404.
    const refs = await this.rest<{ ref: string; object: { sha: string } }[]>(
      `/repos/${this.repository}/git/matching-refs/heads/${segment(branch)}`,
    );
    return refs?.find(({ ref }) => ref === `refs/heads/${branch}`)?.object.sha;
  }

  /** Opens `branch` on commit `sha`. */
  async createBranch(branch: string, sha: string): Promise<void> {
    await this.rest(`/repos/${this.repository}/git/refs`, {
      method: "POST",
      body: JSON.stringify({ ref: `refs/heads/${branch}`, sha }),
    });
  }

  /**
   * Commits files on a branch, in one commit, if the branch is still at
   * `expectedHead`. Returns the new commit.
   */
  async commit(options: {
    branch: string;
    expectedHead: string;
    message: string;
    files: readonly FileChange[];
  }): Promise<string> {
    const data = await this.graphql<{
      createCommitOnBranch: { commit: { oid: string } };
    }>(
      `mutation ($input: CreateCommitOnBranchInput!) {
        createCommitOnBranch(input: $input) { commit { oid } }
      }`,
      {
        input: {
          branch: { repositoryNameWithOwner: this.repository, branchName: options.branch },
          message: { headline: options.message },
          expectedHeadOid: options.expectedHead,
          fileChanges: {
            additions: options.files.map((file) => ({
              path: file.path,
              contents: base64("text" in file ? file.text : file.bytes),
            })),
          },
        },
      },
    );
    return data.createCommitOnBranch.commit.oid;
  }

  /** The open pull request of a branch, or `undefined`. */
  async pullRequest(branch: string): Promise<PullRequest | undefined> {
    const [owner] = this.repository.split("/");
    const pulls = await this.rest<{ number: number; html_url: string }[]>(
      `/repos/${this.repository}/pulls?state=open&head=${encodeURIComponent(`${owner}:${branch}`)}`,
    );
    const pull = pulls?.[0];
    return pull && { number: pull.number, url: pull.html_url };
  }

  /** Opens a pull request from `branch` to the base branch. */
  async openPullRequest(branch: string, title: string, body: string): Promise<PullRequest> {
    const pull = await this.rest<{ number: number; html_url: string }>(
      `/repos/${this.repository}/pulls`,
      { method: "POST", body: JSON.stringify({ title, head: branch, base: this.branch, body }) },
    );
    if (!pull) {
      throw new GitHubError(404, "pulls");
    }
    return { number: pull.number, url: pull.html_url };
  }
}
