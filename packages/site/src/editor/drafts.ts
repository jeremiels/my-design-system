/**
 * A draft of a document (ADR 0041, D9): a change opens the branch
 * `docs/<id>` and its pull request; each save adds a commit to it. The
 * editor keeps the SHA of the file it read: when someone else changed the
 * file since, it says so and reloads, and merges nothing on its own.
 */
import type { GitHub, PullRequest } from "./github.ts";

/** A document the editor opens: a page, or the document of a component. */
export interface EditableDocument {
  /** Its DSDS `id`: `ecrire-un-message-d-erreur`, `button`. */
  readonly id: string;
  readonly name: string;
  readonly kind: "entry" | "component";
  /** Its file, from the root of the repository: `pages/presenter-une-offre.dsds.yaml`. */
  readonly path: string;
}

/** The file changed since the editor read it. */
export class ConflictError extends Error {}

/** What a pull request says: its title and its description. */
export interface PullRequestText {
  readonly title: string;
  readonly body: string;
}

export class Draft {
  /** The branch of the draft: `docs/<id>`. */
  readonly branch: string;
  readonly document: EditableDocument;
  /** The branch the document was read from: the draft's, or the base branch. */
  ref: string;
  /** The YAML of the document, as last read or saved. */
  source: string;
  pullRequest: PullRequest | undefined;
  private readonly github: GitHub;
  private sha: string;

  private constructor(
    github: GitHub,
    document: EditableDocument,
    ref: string,
    source: string,
    sha: string,
    pullRequest: PullRequest | undefined,
  ) {
    this.github = github;
    this.document = document;
    this.branch = `docs/${document.id}`;
    this.ref = ref;
    this.source = source;
    this.sha = sha;
    this.pullRequest = pullRequest;
  }

  /** The document, from its draft when one is open, else from the base branch. */
  static async open(github: GitHub, document: EditableDocument): Promise<Draft> {
    const branch = `docs/${document.id}`;
    const head = await github.head(branch);
    const ref = head ? branch : github.branch;
    const file = await github.read(document.path, ref);
    if (!file) {
      throw new Error(`${document.path} : ce fichier n'existe pas sur ${ref}.`);
    }
    const pullRequest = head ? await github.pullRequest(branch) : undefined;
    return new Draft(github, document, ref, file.text, file.sha, pullRequest);
  }

  /**
   * Commits `text` on the draft's branch, opened from the base branch on
   * the first save, and opens its pull request once.
   */
  async save(text: string, message: string, pullRequest: PullRequestText): Promise<PullRequest> {
    const current = await this.github.read(this.document.path, this.ref);
    if (!current || current.sha !== this.sha) {
      throw new ConflictError(this.document.path);
    }
    let head = await this.github.head(this.branch);
    if (!head) {
      head = await this.github.head(this.github.branch);
      if (!head) {
        throw new Error(`La branche ${this.github.branch} n'existe pas.`);
      }
      await this.github.createBranch(this.branch, head);
      this.ref = this.branch;
    }
    if (text !== this.source) {
      await this.github.commit({
        branch: this.branch,
        expectedHead: head,
        message,
        files: [{ path: this.document.path, text }],
      });
      const saved = await this.github.read(this.document.path, this.branch);
      this.sha = saved?.sha ?? this.sha;
      this.source = text;
    }
    this.pullRequest ??=
      (await this.github.pullRequest(this.branch)) ??
      (await this.github.openPullRequest(this.branch, pullRequest.title, pullRequest.body));
    return this.pullRequest;
  }
}
