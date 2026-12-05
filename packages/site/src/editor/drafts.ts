/**
 * A draft of a document (ADR 0041, D9): a change opens the branch
 * `docs/<id>` and its pull request; each save adds a commit to it. The
 * editor keeps the SHA of the file it read: when someone else changed the
 * file since, it says so and reloads, and merges nothing on its own.
 *
 * A correction of a published version starts from its maintenance branch,
 * and its pull request goes back to it (D12): `docs/<id>--release-2.3`.
 *
 * On the repository on disk (`LocalRepository`), a save writes the files in
 * the working tree: no branch, no pull request.
 */
import type { FileChange, GitHub, PullRequest } from "./github.ts";

/** A document the editor opens: a page, the document of a component, or the navigation. */
export interface EditableDocument {
  /** Its DSDS `id`: `ecrire-un-message-d-erreur`, `button`; `navigation` for the navigation. */
  readonly id: string;
  readonly name: string;
  readonly kind: "entry" | "component" | "navigation";
  /** Its file, from the root of the repository: `pages/presenter-une-offre.dsds.yaml`. */
  readonly path: string;
}

/** The folder of a file, from the root: `pages` for `pages/a.dsds.yaml`. */
const folderOf = (path: string) => path.slice(0, Math.max(0, path.lastIndexOf("/")));

/**
 * The branch of a document's draft: `docs/<id>` from the main branch,
 * `docs/<id>--<branch>` from a maintenance branch, its `/` as `-`. A DSDS
 * `id` holds no `--`: the two never meet.
 */
export const draftBranch = (id: string, github: Pick<GitHub, "branch" | "main">) =>
  github.branch === github.main
    ? `docs/${id}`
    : `docs/${id}--${github.branch.replaceAll("/", "-")}`;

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
  /** The YAML of the document, as last read or saved; empty for a new one. */
  source: string;
  pullRequest: PullRequest | undefined;
  private readonly github: GitHub;
  /** The SHA of each file read, by path: `null` when it did not exist. */
  private readonly shas = new Map<string, string | null>();
  /** The text of each file read or saved, by path. */
  private readonly texts = new Map<string, string>();

  private constructor(
    github: GitHub,
    document: EditableDocument,
    ref: string,
    pullRequest: PullRequest | undefined,
  ) {
    this.github = github;
    this.document = document;
    this.branch = draftBranch(document.id, github);
    this.ref = ref;
    this.source = "";
    this.pullRequest = pullRequest;
  }

  /** The document, from its draft when one is open, else from the base branch. */
  static async open(github: GitHub, document: EditableDocument): Promise<Draft> {
    const branch = draftBranch(document.id, github);
    const head = await github.head(branch);
    const ref = head ? branch : github.branch;
    const pullRequest = head ? await github.pullRequest(branch) : undefined;
    const draft = new Draft(github, document, ref, pullRequest);
    const source = await draft.read(document.path);
    if (source === undefined) {
      throw new Error(`${document.path} : ce fichier n'existe pas sur ${ref}.`);
    }
    draft.source = source;
    return draft;
  }

  /** A new document, whose file the first save writes. */
  static async create(github: GitHub, document: EditableDocument): Promise<Draft> {
    const draft = new Draft(github, document, github.branch, undefined);
    // The listing of its folder says whether the file exists, without a 404.
    const exists = (await github.list(folderOf(document.path), github.branch)).some(
      ({ path }) => path === document.path,
    );
    if (exists || (await github.head(draft.branch))) {
      throw new Error(`${document.path} : ce document existe déjà.`);
    }
    draft.shas.set(document.path, null);
    return draft;
  }

  /**
   * A file of the draft's branch, read for a save that changes it: the
   * document, the root document, the navigation. `undefined` when absent.
   */
  async read(path: string): Promise<string | undefined> {
    const file = await this.github.read(path, this.ref);
    this.shas.set(path, file?.sha ?? null);
    if (file) {
      this.texts.set(path, file.text);
    }
    return file?.text;
  }

  /**
   * Commits the files on the draft's branch, opened from the base branch on
   * the first save, and opens its pull request once. A file read since the
   * draft opened must not have changed. A text equal to the one read stays
   * out of the commit. On the repository on disk, writes the files, and
   * returns no pull request.
   */
  async save(
    files: readonly FileChange[],
    message: string,
    pullRequest: PullRequestText,
  ): Promise<PullRequest | undefined> {
    for (const { path } of files) {
      const expected = this.shas.get(path);
      if (expected === undefined) {
        continue;
      }
      // A file that did not exist must still not: its folder says so, without a 404.
      const current =
        expected === null
          ? (await this.github.list(folderOf(path), this.ref)).some((entry) => entry.path === path)
            ? "added"
            : null
          : ((await this.github.read(path, this.ref))?.sha ?? null);
      if (current !== expected) {
        throw new ConflictError(path);
      }
    }
    const { local } = this.github;
    // On disk, the files go in the working tree itself.
    const branch = local ? this.github.branch : this.branch;
    let head = await this.github.head(branch);
    if (!head) {
      head = await this.github.head(this.github.branch);
      if (!head) {
        throw new Error(`La branche ${this.github.branch} n'existe pas.`);
      }
      await this.github.createBranch(this.branch, head);
      this.ref = this.branch;
    }
    const changed = files.filter(
      (file) => !("text" in file) || file.text !== this.texts.get(file.path),
    );
    if (changed.length > 0) {
      await this.github.commit({
        branch,
        expectedHead: head,
        message,
        files: changed,
      });
      for (const file of changed) {
        if ("text" in file) {
          const saved = await this.github.read(file.path, branch);
          this.shas.set(file.path, saved?.sha ?? null);
          this.texts.set(file.path, file.text);
          if (file.path === this.document.path) {
            this.source = file.text;
          }
        }
      }
    }
    if (local) {
      return undefined;
    }
    this.pullRequest ??=
      (await this.github.pullRequest(this.branch)) ??
      (await this.github.openPullRequest(this.branch, pullRequest.title, pullRequest.body));
    return this.pullRequest;
  }
}
