/**
 * A GitHub in memory, for the tests of the editor (ADR 0041, D9): the few
 * calls of its REST and GraphQL APIs the editor makes, on one repository.
 * `handle()` answers a request: a `fetch` stub, or Playwright's `route`.
 */
import { base64, fromBase64, graphqlOf } from "./editor/github.ts";

export interface FakeRequest {
  readonly method: string;
  readonly url: string;
  readonly headers?: Readonly<Record<string, string>>;
  readonly body?: string | null;
}

export interface FakeResponse {
  readonly status: number;
  readonly contentType: string;
  readonly body: string;
}

export interface FakePullRequest {
  readonly number: number;
  readonly title: string;
  readonly body: string;
  readonly head: string;
  readonly base: string;
  readonly html_url: string;
}

/** A SHA of a text: stable, short, enough for a test. */
function sha(text: string): string {
  let hash = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    hash = Math.imul(hash ^ text.charCodeAt(i), 0x01000193) >>> 0;
  }
  return hash.toString(16).padStart(8, "0").repeat(5);
}

export class FakeGitHub {
  readonly pulls: FakePullRequest[] = [];
  /** The headlines of the commits, in order. */
  readonly commits: string[] = [];
  private readonly trees = new Map<string, Map<string, string>>();
  private readonly branches = new Map<string, string>();
  private readonly repository: string;
  private readonly api: string;
  private readonly login: string;

  /** `files`: the files of the base branch, by path. */
  constructor(options: {
    repository: string;
    files: Readonly<Record<string, string>>;
    branch?: string;
    api?: string;
    login?: string;
  }) {
    this.repository = options.repository;
    this.api = (options.api ?? "https://api.github.com").replace(/\/$/, "");
    this.login = options.login ?? "designer";
    const tree = new Map(Object.entries(options.files));
    const head = sha(JSON.stringify([...tree]));
    this.trees.set(head, tree);
    this.branches.set(options.branch ?? "main", head);
  }

  /** A file of a branch, or `undefined`. */
  file(branch: string, path: string): string | undefined {
    const head = this.branches.get(branch);
    return head ? this.trees.get(head)?.get(path) : undefined;
  }

  /** Changes a file on a branch, as someone else would. */
  write(branch: string, path: string, text: string): void {
    const tree = new Map(this.trees.get(this.branches.get(branch)!));
    tree.set(path, text);
    const head = sha(JSON.stringify([...tree]) + this.commits.length);
    this.trees.set(head, tree);
    this.branches.set(branch, head);
    this.commits.push(`write ${path}`);
  }

  /** Whether a request is one for this API. */
  owns(url: string): boolean {
    return url.startsWith(this.api) || url === this.graphql;
  }

  private get graphql() {
    return graphqlOf(this.api);
  }

  handle(request: FakeRequest): FakeResponse {
    const json = (status: number, value: unknown): FakeResponse => ({
      status,
      contentType: "application/json",
      body: JSON.stringify(value),
    });
    const notFound = json(404, { message: "Not Found" });
    const url = new URL(request.url);
    const body = request.body ? (JSON.parse(request.body) as Record<string, unknown>) : {};
    if (request.url.startsWith(this.graphql)) {
      return this.commit(body.variables as { input: CommitInput }, json);
    }
    const path = decodeURIComponent(
      url.pathname.slice(new URL(this.api).pathname.replace(/\/$/, "").length),
    );
    const repo = `/repos/${this.repository}`;
    if (path === "/user") {
      return json(200, { login: this.login });
    }
    if (request.method === "GET" && path.startsWith(`${repo}/contents/`)) {
      const ref = url.searchParams.get("ref") ?? "main";
      const text = this.file(ref, path.slice(`${repo}/contents/`.length));
      if (text === undefined) {
        return notFound;
      }
      return request.headers?.accept === "application/vnd.github.raw"
        ? { status: 200, contentType: "application/octet-stream", body: text }
        : json(200, { content: base64(text), sha: sha(text), encoding: "base64" });
    }
    if (request.method === "GET" && path.startsWith(`${repo}/git/matching-refs/heads/`)) {
      const prefix = path.slice(`${repo}/git/matching-refs/heads/`.length);
      return json(
        200,
        [...this.branches]
          .filter(([name]) => name.startsWith(prefix))
          .map(([name, head]) => ({ ref: `refs/heads/${name}`, object: { sha: head } })),
      );
    }
    if (request.method === "POST" && path === `${repo}/git/refs`) {
      const ref = String(body.ref).replace(/^refs\/heads\//, "");
      if (this.branches.has(ref)) {
        return json(422, { message: "Reference already exists" });
      }
      this.branches.set(ref, String(body.sha));
      return json(201, { ref: body.ref, object: { sha: body.sha } });
    }
    if (request.method === "GET" && path === `${repo}/pulls`) {
      const head = url.searchParams.get("head")?.split(":")[1];
      return json(
        200,
        this.pulls.filter((pull) => !head || pull.head === head),
      );
    }
    if (request.method === "POST" && path === `${repo}/pulls`) {
      const number = this.pulls.length + 1;
      const pull: FakePullRequest = {
        number,
        title: String(body.title),
        body: String(body.body),
        head: String(body.head),
        base: String(body.base),
        html_url: `https://github.com/${this.repository}/pull/${number}`,
      };
      this.pulls.push(pull);
      return json(201, pull);
    }
    return notFound;
  }

  private commit(
    variables: { input: CommitInput },
    json: (status: number, value: unknown) => FakeResponse,
  ): FakeResponse {
    const { branch, expectedHeadOid, message, fileChanges } = variables.input;
    const head = this.branches.get(branch.branchName);
    if (!head || branch.repositoryNameWithOwner !== this.repository) {
      return json(200, { errors: [{ message: "No such branch" }] });
    }
    if (head !== expectedHeadOid) {
      return json(200, { errors: [{ message: "Expected branch to point to another commit" }] });
    }
    const tree = new Map(this.trees.get(head));
    for (const { path, contents } of fileChanges.additions ?? []) {
      tree.set(path, fromBase64(contents));
    }
    const oid = sha(JSON.stringify([...tree]) + this.commits.length);
    this.trees.set(oid, tree);
    this.branches.set(branch.branchName, oid);
    this.commits.push(message.headline);
    return json(200, { data: { createCommitOnBranch: { commit: { oid } } } });
  }

  /** A `fetch` that answers this API, and passes the other requests on. */
  fetch(next: typeof fetch = globalThis.fetch.bind(globalThis)): typeof fetch {
    return async (input, init) => {
      const request = new Request(input, init);
      if (!this.owns(request.url)) {
        return next(input, init);
      }
      const answer = this.handle({
        method: request.method,
        url: request.url,
        headers: Object.fromEntries(request.headers),
        body: request.method === "GET" ? null : await request.text(),
      });
      return new Response(answer.status === 204 ? null : answer.body, {
        status: answer.status,
        headers: { "content-type": answer.contentType },
      });
    };
  }
}

interface CommitInput {
  branch: { repositoryNameWithOwner: string; branchName: string };
  expectedHeadOid: string;
  message: { headline: string };
  fileChanges: { additions?: { path: string; contents: string }[] };
}
