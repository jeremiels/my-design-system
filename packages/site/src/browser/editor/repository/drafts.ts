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
import type { EditableDocument } from "../../../shared/contracts.ts";
import { folderOf } from "../state/paths.ts";
import type { FileChange, PullRequest, PullRequestText, Repository } from "./repository.ts";

export type { EditableDocument } from "../../../shared/contracts.ts";
export type { PullRequestText } from "./repository.ts";

/**
 * The branch of a document's draft: `docs/<id>` from the main branch,
 * `docs/<id>--<branch>` from a maintenance branch, its `/` as `-`. A DSDS
 * `id` holds no `--`: the two never meet.
 */
export const draftBranch = (id: string, repository: Pick<Repository, "branch" | "main">) =>
  repository.branch === repository.main
    ? `docs/${id}`
    : `docs/${id}--${repository.branch.replaceAll("/", "-")}`;

/** The file changed since the editor read it. */
export class ConflictError extends Error {}

export class Draft {
  /** The branch of the draft: `docs/<id>`. */
  readonly branch: string;
  readonly document: EditableDocument;
  /** The branch the document was read from: the draft's, or the base branch. */
  ref: string;
  /** The YAML of the document, as last read or saved; empty for a new one. */
  source: string;
  pullRequest: PullRequest | undefined;
  private readonly repository: Repository;
  /** The SHA of each file read, by path: `null` when it did not exist. */
  private readonly shas = new Map<string, string | null>();
  /** The text of each file read or saved, by path. */
  private readonly texts = new Map<string, string>();

  private constructor(
    repository: Repository,
    document: EditableDocument,
    ref: string,
    pullRequest: PullRequest | undefined,
  ) {
    this.repository = repository;
    this.document = document;
    this.branch = draftBranch(document.id, repository);
    this.ref = ref;
    this.source = "";
    this.pullRequest = pullRequest;
  }

  /** The document, from its draft when one is open, else from the base branch. */
  static async open(repository: Repository, document: EditableDocument): Promise<Draft> {
    const place = await repository.draft(draftBranch(document.id, repository));
    const draft = new Draft(
      repository,
      document,
      place?.ref ?? repository.branch,
      place?.pullRequest,
    );
    const source = await draft.read(document.path);
    if (source === undefined) {
      throw new Error(`${document.path} : ce fichier n'existe pas sur ${draft.ref}.`);
    }
    draft.source = source;
    return draft;
  }

  /** A new document, whose file the first save writes. */
  static async create(repository: Repository, document: EditableDocument): Promise<Draft> {
    const draft = new Draft(repository, document, repository.branch, undefined);
    // The listing of its folder says whether the file exists, without a 404.
    const exists = (await repository.list(folderOf(document.path), repository.branch)).some(
      ({ path }) => path === document.path,
    );
    if (exists || (await repository.draft(draft.branch))) {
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
    const file = await this.repository.read(path, this.ref);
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
          ? (await this.repository.list(folderOf(path), this.ref)).some(
              (entry) => entry.path === path,
            )
            ? "added"
            : null
          : ((await this.repository.read(path, this.ref))?.sha ?? null);
      if (current !== expected) {
        throw new ConflictError(path);
      }
    }
    const changed = files.filter(
      (file) => !("text" in file) || file.text !== this.texts.get(file.path),
    );
    const place = await this.repository.save(this.branch, changed, message, pullRequest);
    this.ref = place.ref;
    for (const file of changed) {
      if ("text" in file) {
        const saved = await this.repository.read(file.path, this.ref);
        this.shas.set(file.path, saved?.sha ?? null);
        this.texts.set(file.path, file.text);
        if (file.path === this.document.path) {
          this.source = file.text;
        }
      }
    }
    this.pullRequest = place.pullRequest;
    return this.pullRequest;
  }
}
