/**
 * The API of GitHub, or of GitHub Enterprise, from the browser, with the
 * designer's token (ADR 0041, D9): read a file, open a branch, commit with
 * `createCommitOnBranch`, open a pull request. The path Sveltia CMS takes.
 */
import type { RepositoryOptions } from "../../../shared/contracts.ts";
import {
  base64,
  imageTypeOf,
  type DraftPlace,
  type FileChange,
  type FolderEntry,
  type PullRequest,
  type PullRequestText,
  type Repository,
  type RepositoryFile,
} from "./repository.ts";

export type { RepositoryOptions } from "../../../shared/contracts.ts";

/** An answer of the API that is not a success. */
export class GitHubError extends Error {
  readonly status: number;

  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

const decoder = new TextDecoder();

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

const segment = (path: string) => path.split("/").map(encodeURIComponent).join("/");

/** A repository on GitHub: a save commits on the draft's branch, and opens its pull request. */
export class GitHub implements Repository {
  readonly repository: string;
  readonly api: string;
  /** The branch the drafts start from, and their pull requests go to. */
  readonly branch: string;
  /** The branch of the next version: `main`. `branch` is a maintenance branch when it differs. */
  readonly main: string;
  readonly proposes = true;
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
    return new Blob([await response.arrayBuffer()], { type: imageTypeOf(path) });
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

  async draft(branch: string): Promise<DraftPlace | undefined> {
    if (!(await this.head(branch))) {
      return undefined;
    }
    const pullRequest = await this.pullRequest(branch);
    return { ref: branch, ...(pullRequest ? { pullRequest } : {}) };
  }

  async save(
    branch: string,
    files: readonly FileChange[],
    message: string,
    text: PullRequestText,
  ): Promise<DraftPlace> {
    let head = await this.head(branch);
    if (!head) {
      const base = await this.head(this.branch);
      if (!base) {
        throw new Error(`La branche ${this.branch} n'existe pas.`);
      }
      await this.createBranch(branch, base);
      head = base;
    }
    if (files.length > 0) {
      await this.commit({ branch, expectedHead: head, message, files });
    }
    const pullRequest =
      (await this.pullRequest(branch)) ??
      (await this.openPullRequest(branch, text.title, text.body));
    return { ref: branch, pullRequest };
  }
}
