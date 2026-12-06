/**
 * The open document (ADR 0041, D9): its draft, the files it points at, its
 * blocks and its fields as edited, the blocks to fix, and its save. A page,
 * the document of a component, or the navigation. A page created in this
 * session has no file before its first save.
 */
import type { ReactiveController } from "lit";
import type { Node } from "prosemirror-model";
import type { SiteBlock } from "../../../shared/blocks.ts";
import type { EditableDocument } from "../../../shared/contracts.ts";
import type { Navigation } from "../../../shared/navigation.ts";
import { ConflictError, Draft, draftBranch } from "../repository/drafts.ts";
import { RepositoryFiles } from "../repository/files.ts";
import { IMAGE_TYPES, type FileChange } from "../repository/repository.ts";
import {
  draftStatus,
  editedEntry,
  failedStatus,
  newPageChanges,
  referencedFiles,
  savedStatus,
} from "../state/document.ts";
import { toDoc, type Fields, type Problem } from "../state/model.ts";
import { navigationProblems, type EntryPath } from "../state/navigation.ts";
import { newPageId, newPageSource, slugOf } from "../state/new-page.ts";
import { extensionOf, folderOf, freeName, inFolder } from "../state/paths.ts";
import { readEntry, readYaml, writeEntry, writeYaml } from "../state/yaml.ts";
import type { CheckController } from "./check.ts";
import type { EditorHost } from "./host.ts";
import type { SessionController } from "./session.ts";

/** The heaviest image the editor adds: the CI limits the weight of `media/` too (D5). */
export const MAX_IMAGE_BYTES = 1_000_000;

/** An image of the document's `media/`, for the choice of an image. */
export interface MediaImage {
  /** Its URL from the document: `media/carte.png`. */
  readonly src: string;
  readonly name: string;
  /** Its URL in the page: the branch's file, or the one added here. */
  readonly url: string;
}

export class DocumentController implements ReactiveController {
  draft: Draft | undefined;
  files: RepositoryFiles | undefined;
  /** The blocks the draft opened with: the surface draws them. */
  opened: Node | undefined;
  /** The blocks as edited: the surface sends each change. */
  doc: Node | undefined;
  /** The entry as read or last saved. */
  orig: Fields = {};
  name = "";
  group = "";
  /** The navigation, while it is the open document. */
  navigation: Navigation | undefined;
  /** The blocks to fix before a save. */
  problems: readonly Problem[] = [];
  saving = false;
  readonly #host: EditorHost;
  readonly #session: SessionController;
  readonly #check: CheckController;
  readonly #changed: (now: boolean) => void;
  #stopFiles: (() => void) | undefined;
  /** The pages created in this session, and where each goes in the navigation. */
  readonly #created = new Map<string, EntryPath | undefined>();

  /** `changed` runs after each change of the document: at once, or once the typing stops. */
  constructor(
    host: EditorHost,
    session: SessionController,
    check: CheckController,
    changed: (now: boolean) => void,
  ) {
    this.#host = host;
    this.#session = session;
    this.#check = check;
    this.#changed = changed;
    host.addController(this);
  }

  hostDisconnected() {
    this.close();
  }

  /** The blocks outside DSDS the open document may hold: a page's only, as the site draws them. */
  get blocks(): ReadonlyMap<string, SiteBlock> {
    return this.draft?.document.kind === "entry" ? this.#host.blocks : new Map();
  }

  /** Whether the open document is the navigation. */
  get isNavigation(): boolean {
    return this.draft?.document.kind === "navigation";
  }

  /** The folder of the document's images: `media/` beside it. */
  get mediaFolder(): string {
    return inFolder(folderOf(this.draft!.document.path), "media");
  }

  /** Opens a document, from its draft if one is open. */
  async open(id: string) {
    const document = this.#session.documents.find((d) => d.id === id);
    const repository = this.#session.repository;
    if (!document || !repository) {
      return;
    }
    this.close();
    let draft: Draft;
    try {
      draft = await this.#draftOf(document);
    } catch (error) {
      this.draft = undefined;
      this.#host.status = failedStatus(error, this.#host.texts);
      this.#host.requestUpdate();
      return;
    }
    this.files = new RepositoryFiles(repository, draft.ref);
    this.#stopFiles = this.files.listen(() => this.#changed(false));
    this.draft = draft;
    if (document.kind === "navigation") {
      this.orig = {};
      this.opened = this.doc = undefined;
      this.navigation = (readYaml(draft.source) ?? []) as Navigation;
    } else {
      this.navigation = undefined;
      this.orig = readEntry(draft.source || newPageSource(document.id, document.name));
      this.name = String(this.orig.name ?? "");
      this.group = String((this.orig.metadata as Fields | undefined)?.group ?? "");
      this.opened = this.doc = toDoc(this.orig, new Set(this.blocks.keys()));
      // The folder a new image or example goes in: listed now, to name a new file.
      const folder = folderOf(document.path);
      this.files.list(inFolder(folder, "media"));
      if (document.kind === "component") {
        this.files.list(inFolder(folder, "examples"));
      }
    }
    this.#host.status = draftStatus(draft.pullRequest, this.#host.texts);
    this.#changed(true);
  }

  /** Opens the document a page of the site links here with: `?document=button`. */
  async openWanted() {
    const wanted = new URLSearchParams(location.search).get("document");
    if (wanted && !this.draft) {
      await this.open(wanted);
    }
  }

  /** The draft of a document: a page created in this session has no file before its first save. */
  async #draftOf(document: EditableDocument): Promise<Draft> {
    const repository = this.#session.repository!;
    return this.#created.has(document.id) &&
      !(await repository.draft(draftBranch(document.id, repository)))
      ? Draft.create(repository, document)
      : Draft.open(repository, document);
  }

  /** Releases the files of the document: the URLs of its images too. */
  close() {
    this.#stopFiles?.();
    this.#stopFiles = undefined;
    this.files?.dispose();
    this.files = undefined;
  }

  /** Closes the document, and forgets it. */
  reset() {
    this.close();
    this.draft = undefined;
    this.navigation = undefined;
    this.opened = this.doc = undefined;
    this.problems = [];
    this.#host.requestUpdate();
  }

  /** A change of the blocks. */
  edit(doc: Node) {
    this.doc = doc;
    this.#changed(false);
  }

  /** A change of the name or of the group. */
  setFields(fields: { readonly name?: string; readonly group?: string }) {
    this.name = fields.name ?? this.name;
    this.group = fields.group ?? this.group;
    this.#changed(false);
  }

  /** A change of the navigation. */
  setNavigation(navigation: Navigation) {
    // A field emptied removes its key: YAML writes no `label: null`.
    this.navigation = JSON.parse(JSON.stringify(navigation)) as Navigation;
    this.#changed(true);
  }

  /** The entry of the document as edited, and its blocks to fix. */
  edited(doc: Node = this.doc!): { entry: Fields; problems: Problem[] } {
    return editedEntry(
      {
        doc,
        orig: this.orig,
        name: this.name,
        group: this.group,
        path: this.draft!.document.path,
        blocks: this.blocks,
      },
      {
        fragment: (path) => this.files?.text(path),
        errors: (markup) => this.#check.errors(markup),
      },
      this.#host.texts,
    );
  }

  /**
   * The blocks to fix, after a change: kept in `problems`. Returns the entry
   * as edited; `undefined` for the navigation.
   */
  revise(): Fields | undefined {
    if (this.navigation) {
      this.problems = this.#navigationProblems().map(({ message }) => ({ pos: -1, message }));
      return undefined;
    }
    const { entry, problems } = this.edited();
    this.problems = problems;
    return entry;
  }

  #navigationProblems() {
    const { docs, documents } = this.#session;
    const pages = new Set([
      ...docs!.pages.map(({ id }) => id),
      ...documents.filter(({ kind }) => kind === "entry").map(({ id }) => id),
    ]);
    return navigationProblems(this.navigation ?? [], pages, this.#host.texts.navigationProblems);
  }

  /** The files a save commits: the document, its new files, and for a new page its listings. */
  async #changes(draft: Draft): Promise<FileChange[]> {
    const { document } = draft;
    if (this.navigation) {
      return [{ path: document.path, text: writeYaml(draft.source, this.navigation) }];
    }
    const { entry } = this.edited();
    const source = draft.source || newPageSource(document.id, this.name);
    const files: FileChange[] = [
      { path: document.path, text: writeEntry(source, entry) },
      ...this.files!.changes(new Set(referencedFiles(this.doc!, document.path).keys())),
    ];
    // A page that only a draft holds: the root document lists it, the navigation places it.
    const pages = this.#session.data!.pages;
    const isNew = !this.#session.siteDocuments.some(({ id }) => id === document.id);
    if (document.kind === "entry" && pages && isNew) {
      files.push(
        ...newPageChanges(
          pages,
          document,
          {
            root: await draft.read(pages.root),
            navigation: pages.navigation ? await draft.read(pages.navigation) : undefined,
          },
          this.#created.get(document.id),
        ),
      );
    }
    return files;
  }

  /** Commits the document on its draft branch and opens its pull request, or writes it on disk. */
  async save() {
    const draft = this.draft!;
    const { texts } = this.#host;
    if (this.problems.length > 0) {
      return;
    }
    this.saving = true;
    this.#host.requestUpdate();
    const name = this.isNavigation ? texts.navigation : this.name;
    try {
      const files = await this.#changes(draft);
      const pullRequest = await draft.save(files, texts.commitMessage(name), {
        title: texts.pullRequestTitle(name),
        body: texts.pullRequestBody,
      });
      this.files!.saved(files);
      if (!this.navigation) {
        this.orig = this.edited().entry;
      }
      this.#host.status = savedStatus(pullRequest, texts);
    } catch (error) {
      if (error instanceof ConflictError) {
        await this.open(draft.document.id);
        this.#host.status = { variant: "warning", text: texts.conflict };
      } else {
        this.#host.status = failedStatus(error, texts);
      }
    } finally {
      this.saving = false;
      this.#host.requestUpdate();
    }
  }

  /**
   * Edits the documents of another version: the next one, on the main
   * branch, or a published one, on its maintenance branch (D12). The open
   * document opens again, from that branch.
   */
  async switchVersion(branch: string) {
    const repository = this.#session.repository;
    if (!repository || branch === repository.branch) {
      return;
    }
    const id = this.draft?.document.id;
    this.reset();
    this.#host.status = undefined;
    await this.#session.onBranch(branch);
    if (id && this.#session.documents.some((document) => document.id === id)) {
      await this.open(id);
    }
  }

  /** The navigation a new page can go in, from the base branch. */
  async navigationForNewPage(): Promise<Navigation> {
    const repository = this.#session.repository!;
    const path = this.#session.data!.pages?.navigation;
    const source = path ? await repository.read(path, repository.branch) : undefined;
    return source ? ((readYaml(source.text) ?? []) as Navigation) : [];
  }

  /** Creates a page, placed under `under` in the navigation at its first save, and opens it. */
  async createPage(title: string, under: EntryPath | undefined) {
    const { data, docs, documents } = this.#session;
    const pages = data!.pages!;
    const id = newPageId(title, [
      ...documents.map(({ id }) => id),
      ...docs!.pages.map(({ id }) => id),
    ]);
    this.#created.set(id, under);
    this.#session.add({
      id,
      name: title,
      kind: "entry",
      path: inFolder(pages.folder, `${id}.dsds.yaml`),
    });
    await this.open(id);
  }

  /** The images of the document's `media/`; empty until the listing arrives. */
  images(): MediaImage[] {
    const folder = this.mediaFolder;
    return (this.files?.list(folder) ?? [])
      .filter(({ name, type }) => type === "file" && extensionOf(name) in IMAGE_TYPES)
      .map(({ name }) => ({
        src: `media/${name}`,
        name,
        url: this.files!.url(inFolder(folder, name)) ?? "",
      }));
  }

  /**
   * Adds an image chosen on disk to `media/`, under a free name, until the
   * save commits it. Returns its URL from the document. Throws an error the
   * designer reads: a format or a weight the site refuses.
   */
  async addImage(file: File): Promise<string> {
    const { texts } = this.#host;
    const extension = extensionOf(file.name);
    const type = IMAGE_TYPES[extension];
    if (!type) {
      throw new Error(texts.addImageHint);
    }
    if (file.size > MAX_IMAGE_BYTES) {
      throw new Error(texts.imageTooLarge(`${MAX_IMAGE_BYTES / 1_000_000} Mo`));
    }
    const base = slugOf(file.name.slice(0, -extension.length - 1)) || "image";
    const folder = this.mediaFolder;
    const name = freeName(base, extension, (name) => this.files!.exists(inFolder(folder, name)));
    const bytes = new Uint8Array(await file.arrayBuffer());
    this.files!.write(inFolder(folder, name), { bytes, type });
    return `media/${name}`;
  }

  /** A new example: its fragment, empty, in `examples/` of a component or `media/` of a page. */
  newExample(): Fields {
    const document = this.draft!.document;
    const folder = document.kind === "component" ? "examples" : "media";
    const path = (name: string) => inFolder(inFolder(folderOf(document.path), folder), name);
    const name = freeName("exemple", "html", (name) => this.files!.exists(path(name)));
    this.files!.write(path(name), "");
    return { showcase: { kind: "html", url: `${folder}/${name}` } };
  }
}
