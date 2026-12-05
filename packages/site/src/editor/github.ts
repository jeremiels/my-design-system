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

/** Base64 of a UTF-8 text, as the API takes file contents. */
export function base64(text: string): string {
  let binary = "";
  for (const byte of encoder.encode(text)) {
    binary += String.fromCharCode(byte);
  }
  return btoa(binary);
}

/** The UTF-8 text of base64 contents, with the line breaks the API puts in them. */
export function fromBase64(contents: string): string {
  const binary = atob(contents.replace(/\s/g, ""));
  return decoder.decode(Uint8Array.from(binary, (char) => char.charCodeAt(0)));
}

/** The GraphQL endpoint of a REST root: `/api/v3` becomes `/api/graphql`. */
export const graphqlOf = (api: string) =>
  /\/api\/v3\/?$/.test(api)
    ? api.replace(/\/api\/v3\/?$/, "/api/graphql")
    : `${api.replace(/\/$/, "")}/graphql`;

/** The types of the images of a document, by extension. */
const IMAGE_TYPES: Readonly<Record<string, string>> = {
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
  readonly branch: string;
  private readonly token: string;
  private readonly fetcher: typeof fetch;

  constructor(
    options: RepositoryOptions,
    token: string,
    fetcher: typeof fetch = (...args) => fetch(...args),
  ) {
    this.token = token;
    this.fetcher = fetcher;
    this.repository = options.repository;
    this.api = (options.api ?? "https://api.github.com").replace(/\/$/, "");
    this.branch = options.branch ?? "main";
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
    files: readonly { path: string; text: string }[];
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
            additions: options.files.map(({ path, text }) => ({ path, contents: base64(text) })),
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
