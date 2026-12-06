/**
 * The editor of a site (ADR 0041, D9): `<site-editor src="editor.json">`.
 * The designer signs in with GitHub, opens a page, the document of a
 * component or the navigation, edits it beside its preview, and proposes
 * the change: a commit on `docs/<id>`, and its pull request. A new page
 * goes in `pages/`, in the root document's `refs`, and in the navigation.
 * Drawn with the design system's components, in the light DOM: the site's
 * styles apply to the preview.
 */
import type { Diagnostic } from "@unicorne/catalog";
import { checkMarkup, defaultRules } from "@unicorne/catalog/check";
import { LitElement, nothing, type PropertyValues, type TemplateResult } from "lit";
import { html, unsafeStatic } from "lit/static-html.js";
import type { Node } from "prosemirror-model";
import type { EditorView } from "prosemirror-view";
import { blockValues, mergeBlocks, type SiteBlock } from "../blocks.ts";
import type { Navigation, NavigationEntry } from "../navigation.ts";
import { signIn, storedToken, storeToken } from "./auth.ts";
import type { EditorData } from "./data.ts";
import { ConflictError, Draft, draftBranch, type EditableDocument } from "./drafts.ts";
import { resolvePath, RepositoryFiles } from "./files.ts";
import { GitHub, IMAGE_TYPES, type FileChange } from "./github.ts";
import { LocalRepository } from "./local.ts";
import { fromDoc, rebuild, toDoc, type Fields, type Problem } from "./model.ts";
import {
  addEntry,
  canHoldItems,
  canIndent,
  entries,
  indentEntry,
  moveEntry,
  navigationProblems,
  outdentEntry,
  removeEntry,
  replaceEntry,
  type EntryPath,
} from "./navigation-model.ts";
import { freeId, newPageSource, placePage, slugOf, withPageRef } from "./new-page.ts";
import { navigationPreview, preview, previewContext } from "./preview.ts";
import { frenchEditorTexts, type EditorTexts } from "./texts.ts";
import { createView } from "./view.ts";
import { readEntry, readYaml, writeEntry, writeYaml } from "./yaml.ts";

interface Status {
  readonly variant: "information" | "warning" | "danger";
  readonly text: string;
  readonly href?: string;
}

/** The heaviest image the editor adds: the CI limits the weight of `media/` too (D5). */
export const MAX_IMAGE_BYTES = 1_000_000;

const valueOf = (event: Event) => (event.target as HTMLElement & { value: string }).value;

/** The folder of a file, from the root: `pages` for `pages/a.dsds.yaml`. */
const folderOf = (path: string) => path.slice(0, Math.max(0, path.lastIndexOf("/")));

/** A path in `folder`, without the root's leading `/` when the folder is the root. */
const inFolder = (folder: string, name: string) => (folder ? `${folder}/${name}` : name);

/** The kind of an entry of the navigation. */
function kindOf(entry: NavigationEntry): "page" | "group" | "link" | "generated" {
  return "page" in entry
    ? "page"
    : "generated" in entry
      ? "generated"
      : "href" in entry
        ? "link"
        : "group";
}

export class SiteEditor extends LitElement {
  static override properties = {
    src: {},
    data: { state: true },
    login: { state: true },
    documents: { state: true },
    draft: { state: true },
    name: { state: true },
    group: { state: true },
    navigation: { state: true },
    problems: { state: true },
    status: { state: true },
    saving: { state: true },
    page: { state: true },
    dark: { state: true },
    rtl: { state: true },
    creating: { state: true },
    picking: { state: true },
    pickError: { state: true },
    versions: { state: true },
  };

  /** The URL of `editor.json`. */
  declare src: string;
  declare data: EditorData | undefined;
  declare login: string | undefined;
  /** The documents the editor opens: those of the site, the navigation, the new pages. */
  declare documents: readonly EditableDocument[];
  declare draft: Draft | undefined;
  declare name: string;
  declare group: string;
  /** The navigation, while it is the open document. */
  declare navigation: Navigation | undefined;
  declare problems: readonly Problem[];
  declare status: Status | undefined;
  declare saving: boolean;
  declare page: TemplateResult | undefined;
  declare dark: boolean;
  declare rtl: boolean;
  /** The new page's form, open: the navigation it can go in. */
  declare creating: { navigation: Navigation; title: string; under: string } | undefined;
  /** The choice of an image, open: how to answer it. */
  declare picking: ((src: string | undefined) => void) | undefined;
  declare pickError: string | undefined;
  /** The maintenance branches of the published versions, by the prefix of `editor.json` (D12). */
  declare versions: readonly string[];

  /** The blocks outside DSDS, by kind: the base's, and the design system's (`defineEditor()`). */
  static blocks: ReadonlyMap<string, SiteBlock> = mergeBlocks();

  texts: EditorTexts = frenchEditorTexts;
  private github: GitHub | undefined;
  private orig: Fields = {};
  private files: RepositoryFiles | undefined;
  private view: EditorView | undefined;
  private viewOf: Draft | undefined;
  private timer: ReturnType<typeof setTimeout> | undefined;
  private stopFiles: (() => void) | undefined;
  /** The pages created in this session, and where each goes in the navigation. */
  private readonly created = new Map<string, EntryPath | undefined>();

  constructor() {
    super();
    this.src = "";
    this.name = "";
    this.group = "";
    this.documents = [];
    this.versions = [];
    this.problems = [];
    this.saving = false;
    this.dark = false;
    this.rtl = false;
  }

  // The site's styles reach the preview, and the design system's the controls.
  protected override createRenderRoot() {
    return this;
  }

  override async connectedCallback() {
    super.connectedCallback();
    if (!this.data && this.src) {
      this.data = (await (await fetch(this.src)).json()) as EditorData;
    }
    if (this.data?.local && !this.login) {
      // The repository on disk, served by `unicorne-site dev`: no sign-in.
      await this.connectTo(new LocalRepository());
    } else if (this.data && !this.login) {
      const token = storedToken();
      if (token) {
        await this.connect(token);
      }
    }
  }

  override disconnectedCallback() {
    super.disconnectedCallback();
    this.close();
  }

  private tag(name: string) {
    return unsafeStatic(`${this.data!.docs.prefix}-${name}`);
  }

  private connect(token: string) {
    return this.connectTo(new GitHub(this.data!.repository, token), token);
  }

  /** Reads the documents of a repository: GitHub's, with a token, or the one on disk. */
  private async connectTo(github: GitHub, token?: string) {
    try {
      this.login = (await github.user()).login;
      this.github = github;
      if (token) {
        storeToken(token);
      }
      this.status = undefined;
      const { maintenance } = this.data!;
      this.versions = maintenance ? await github.branches(maintenance) : [];
      this.documents = await this.allDocuments(github);
      // A page of the site links here with its document: `?document=button`.
      const wanted = new URLSearchParams(location.search).get("document");
      if (wanted && !this.draft) {
        await this.open(wanted);
      }
    } catch (error) {
      if (token) {
        storeToken(undefined);
      }
      this.status = { variant: "danger", text: this.texts.failed((error as Error).message) };
    }
  }

  /**
   * The documents of the site, the navigation, and the pages that only a
   * draft holds: a `docs/<id>` branch with a page of that `id`. A new page
   * goes in the next version only: a maintenance branch lists none.
   */
  private async allDocuments(github: GitHub): Promise<EditableDocument[]> {
    const { documents, pages } = this.data!;
    const known = new Set(documents.map(({ id }) => id));
    const drafts: EditableDocument[] = [];
    if (pages && github.branch === github.main) {
      for (const branch of await github.branches("docs/")) {
        const id = branch.slice("docs/".length);
        const path = inFolder(pages.folder, `${id}.dsds.yaml`);
        // A maintenance branch's draft (`--`), or a document of the site.
        if (known.has(id) || id === "navigation" || id.includes("--")) {
          continue;
        }
        const file = await github.read(path, branch);
        if (file) {
          const name = String(readEntry(file.text).name ?? id);
          drafts.push({ id, name, kind: "entry", path });
        }
      }
    }
    const navigation: EditableDocument[] = pages?.navigation
      ? [
          {
            id: "navigation",
            name: this.texts.navigation,
            kind: "navigation",
            path: pages.navigation,
          },
        ]
      : [];
    return [...navigation, ...documents, ...drafts];
  }

  private async signIn() {
    try {
      await this.connect(await signIn(this.data!.auth!));
    } catch (error) {
      this.status = { variant: "danger", text: this.texts.failed((error as Error).message) };
    }
  }

  private signOut() {
    storeToken(undefined);
    this.close();
    this.github = undefined;
    this.login = undefined;
    this.draft = undefined;
    this.navigation = undefined;
  }

  private close() {
    this.view?.destroy();
    this.view = undefined;
    this.viewOf = undefined;
    this.stopFiles?.();
    this.files?.dispose();
    this.files = undefined;
    // Its images point at the URLs just released: the next document draws its own.
    this.page = undefined;
  }

  /** Opens a document, from its draft if one is open. */
  async open(id: string) {
    const document = this.documents.find((d) => d.id === id);
    if (!document || !this.github) {
      return;
    }
    this.close();
    let draft: Draft;
    try {
      draft = await this.draftOf(document);
    } catch (error) {
      this.draft = undefined;
      this.status = { variant: "danger", text: this.texts.failed((error as Error).message) };
      return;
    }
    this.files = new RepositoryFiles(this.github, draft.ref);
    this.stopFiles = this.files.listen(() => this.schedule());
    if (document.kind === "navigation") {
      this.orig = {};
      this.navigation = (readYaml(draft.source) ?? []) as Navigation;
    } else {
      this.navigation = undefined;
      this.orig = readEntry(draft.source || newPageSource(document.id, document.name));
      this.name = String(this.orig.name ?? "");
      this.group = String((this.orig.metadata as Fields | undefined)?.group ?? "");
      // The folder a new image or example goes in: listed now, to name a new file.
      const folder = folderOf(document.path);
      this.files.list(inFolder(folder, "media"));
      if (document.kind === "component") {
        this.files.list(inFolder(folder, "examples"));
      }
    }
    this.draft = draft;
    this.status = draft.pullRequest
      ? {
          variant: "information",
          text: this.texts.draft(draft.pullRequest.number),
          href: draft.pullRequest.url,
        }
      : undefined;
    if (document.kind === "navigation") {
      this.refresh();
    }
  }

  /** The draft of a document: a page created in this session has no file before its first save. */
  private async draftOf(document: EditableDocument): Promise<Draft> {
    const github = this.github!;
    return this.created.has(document.id) && !(await github.head(draftBranch(document.id, github)))
      ? Draft.create(github, document)
      : Draft.open(github, document);
  }

  protected override updated(changed: PropertyValues<this>) {
    if (
      changed.has("draft") &&
      this.draft &&
      this.draft.document.kind !== "navigation" &&
      this.viewOf !== this.draft
    ) {
      const mount = this.querySelector<HTMLElement>(".site-editor-surface")!;
      this.view?.destroy();
      const document = this.draft.document;
      const blocks = this.blocks;
      this.view = createView({
        mount,
        doc: toDoc(this.orig, new Set(blocks.keys())),
        blocks,
        prefix: this.data!.docs.prefix,
        texts: this.texts,
        levels: this.data!.texts.levels,
        files: this.files!,
        path: document.path,
        problems: (doc) => this.current(doc).problems,
        onChange: () => this.schedule(),
        pickImage: () => this.pickImage(),
        newExample: () => this.newExample(),
        checkFragment: (markup) =>
          this.diagnostics(markup).map(({ line, message }) => this.texts.diagnostic(line, message)),
      });
      this.viewOf = this.draft;
      this.refresh();
    }
  }

  /** The blocks outside DSDS of the open document: a page's only, as the site draws them. */
  private get blocks(): ReadonlyMap<string, SiteBlock> {
    return this.draft?.document.kind === "entry" ? SiteEditor.blocks : new Map();
  }

  /** The context of the preview: the site's templates, with the editor's blocks. */
  private context() {
    return previewContext(this.data!, this.files!, SiteEditor.blocks);
  }

  /** What `check` finds in a fragment, with the design system's components and icons. */
  private diagnostics(markup: string): Diagnostic[] {
    const docs = this.context().docs;
    // The CSS of a fragment is not checked here: the editor has no tokens.
    return checkMarkup({ ...docs, rules: defaultRules, cssRules: [] }, markup, {
      file: "example.html",
    });
  }

  /** The files of the examples and images of a document, from the root. */
  private referencedFiles(doc: Node): Map<string, { pos: number; kind: "image" | "html" }> {
    const path = this.draft!.document.path;
    const files = new Map<string, { pos: number; kind: "image" | "html" }>();
    doc.descendants((node, pos) => {
      if (node.type.name === "image_block") {
        files.set(resolvePath(path, node.attrs.src as string), { pos, kind: "image" });
      } else if (node.type.name === "example") {
        const showcase = (node.attrs.orig as Fields).showcase as Fields | undefined;
        if (showcase?.kind === "html" && typeof showcase.url === "string") {
          files.set(resolvePath(path, showcase.url), { pos, kind: "html" });
        }
      }
      return node.isBlock && !node.isTextblock;
    });
    return files;
  }

  /** The entry of the document as edited, and its blocks to fix. */
  current(doc: Node = this.view!.state.doc): { entry: Fields; problems: Problem[] } {
    const { entry, problems } = fromDoc(doc, this.orig, this.texts.problems);
    const metadata = this.orig.metadata as Fields | undefined;
    const group = this.group.trim() || undefined;
    if (!this.name.trim()) {
      problems.unshift({ pos: -1, message: this.texts.emptyName });
    }
    // An example without code, or whose code `check` refuses.
    for (const [path, { pos, kind }] of this.referencedFiles(doc)) {
      const markup = kind === "html" ? this.files?.text(path) : undefined;
      if (markup === undefined) {
        continue;
      }
      const errors = markup.trim()
        ? this.diagnostics(markup).filter(({ severity }) => severity === "error").length
        : -1;
      if (errors !== 0) {
        problems.push({
          pos,
          message: errors < 0 ? this.texts.emptyExample : this.texts.exampleErrors(errors),
        });
      }
    }
    // A block outside DSDS without one of its required fields.
    doc.forEach((node, pos) => {
      const section = node.attrs.orig as Fields | undefined;
      const block =
        node.type.name === "custom_block" ? this.blocks.get(String(section?.kind)) : undefined;
      if (block) {
        const values = blockValues(block, ((section!.items ?? []) as Fields[])[0]);
        for (const field of block.fields) {
          if (field.required && !values[field.name]?.trim()) {
            problems.push({ pos, message: this.texts.emptyBlockField(block.label, field.label) });
          }
        }
      }
    });
    const out = rebuild(
      entry,
      {
        name: this.name,
        description: entry.description,
        metadata:
          group === (metadata?.group ?? undefined)
            ? metadata
            : metadata || group
              ? rebuild(metadata ?? null, { group })
              : undefined,
      },
      "id",
    );
    return { entry: out, problems };
  }

  private schedule() {
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.refresh(), 150);
  }

  /** The preview and the blocks to fix, after a change. */
  private refresh() {
    if (!this.draft || !this.files) {
      return;
    }
    const context = this.context();
    if (this.navigation) {
      this.problems = this.navigationProblems().map(({ message }) => ({ pos: -1, message }));
      this.page =
        this.problems.length === 0
          ? navigationPreview(
              context,
              this.navigation,
              this.documents.filter(({ kind }) => kind === "entry"),
            )
          : undefined;
      return;
    }
    if (!this.view) {
      return;
    }
    const { entry, problems } = this.current();
    this.problems = problems;
    try {
      this.page = preview(context, this.draft.document, entry, this.files);
    } catch {
      this.page = undefined;
    }
  }

  private navigationProblems() {
    const pages = new Set([
      ...this.data!.docs.pages.map(({ id }) => id),
      ...this.documents.filter(({ kind }) => kind === "entry").map(({ id }) => id),
    ]);
    return navigationProblems(this.navigation ?? [], pages, this.texts.navigationProblems);
  }

  /** The files a save commits: the document, its new files, and for a new page its listings. */
  private async changes(draft: Draft): Promise<FileChange[]> {
    const { document } = draft;
    if (this.navigation) {
      return [{ path: document.path, text: writeYaml(draft.source, this.navigation) }];
    }
    const { entry } = this.current();
    const source = draft.source || newPageSource(document.id, this.name);
    const files: FileChange[] = [
      { path: document.path, text: writeEntry(source, entry) },
      ...this.files!.changes(new Set(this.referencedFiles(this.view!.state.doc).keys())),
    ];
    // A page that only a draft holds: the root document lists it, the navigation places it.
    const pages = this.data!.pages;
    const isNew = !this.data!.documents.some(({ id }) => id === document.id);
    if (document.kind === "entry" && pages && isNew) {
      const root = await draft.read(pages.root);
      if (root !== undefined) {
        files.push({
          path: pages.root,
          text: writeEntry(root, withPageRef(readEntry(root), pages, document.path)),
        });
      }
      const under = this.created.get(document.id);
      const navigation = pages.navigation ? await draft.read(pages.navigation) : undefined;
      if (navigation !== undefined && under !== undefined) {
        const placed = placePage(readYaml(navigation) as Navigation, document.id, under);
        files.push({ path: pages.navigation!, text: writeYaml(navigation, placed) });
      }
    }
    return files;
  }

  /** Commits the document on its draft branch, and opens its pull request. */
  async save() {
    const draft = this.draft!;
    if (this.problems.length > 0) {
      return;
    }
    this.saving = true;
    const name = draft.document.kind === "navigation" ? this.texts.navigation : this.name;
    try {
      const files = await this.changes(draft);
      const pullRequest = await draft.save(files, this.texts.commitMessage(name), {
        title: this.texts.pullRequestTitle(name),
        body: this.texts.pullRequestBody,
      });
      this.files!.saved(files);
      if (!this.navigation) {
        this.orig = this.current().entry;
      }
      this.status = pullRequest
        ? {
            variant: "information",
            text: this.texts.saved(pullRequest.number),
            href: pullRequest.url,
          }
        : { variant: "information", text: this.texts.savedLocally };
    } catch (error) {
      if (error instanceof ConflictError) {
        await this.open(draft.document.id);
        this.status = { variant: "warning", text: this.texts.conflict };
      } else {
        this.status = { variant: "danger", text: this.texts.failed((error as Error).message) };
      }
    } finally {
      this.saving = false;
    }
  }

  /**
   * Edits the documents of another version: the next one, on the main
   * branch, or a published one, on its maintenance branch (D12). The open
   * document opens again, from that branch.
   */
  async switchVersion(branch: string) {
    const github = this.github;
    if (!github || branch === github.branch) {
      return;
    }
    const id = this.draft?.document.id;
    this.close();
    this.draft = undefined;
    this.navigation = undefined;
    this.status = undefined;
    this.github = github.onBranch(branch);
    this.documents = await this.allDocuments(this.github);
    if (id && this.documents.some((document) => document.id === id)) {
      await this.open(id);
    }
  }

  /** Opens the form of a new page, with the navigation it can go in. */
  private async startPage() {
    const path = this.data!.pages?.navigation;
    const source = path ? await this.github!.read(path, this.github!.branch) : undefined;
    this.creating = {
      navigation: source ? ((readYaml(source.text) ?? []) as Navigation) : [],
      title: "",
      under: "",
    };
  }

  /** Creates the page of the form, and opens it. */
  private async createPage() {
    const form = this.creating!;
    const title = form.title.trim();
    if (!title) {
      return;
    }
    const pages = this.data!.pages!;
    const taken = new Set([
      ...this.documents.map(({ id }) => id),
      ...this.data!.docs.pages.map(({ id }) => id),
    ]);
    const id = freeId(title, taken);
    const document: EditableDocument = {
      id,
      name: title,
      kind: "entry",
      path: inFolder(pages.folder, `${id}.dsds.yaml`),
    };
    this.created.set(id, form.under ? (JSON.parse(form.under) as EntryPath) : undefined);
    this.documents = [...this.documents, document];
    this.creating = undefined;
    await this.open(id);
  }

  /** Asks for an image of the document's `media/`, or a new one. */
  private pickImage(): Promise<string | undefined> {
    this.pickError = undefined;
    return new Promise((resolve) => {
      this.picking = (src) => {
        this.picking = undefined;
        resolve(src);
      };
    });
  }

  /** The folder of the document's images: `media/` beside it. */
  private get mediaFolder() {
    return inFolder(folderOf(this.draft!.document.path), "media");
  }

  /** Adds the image the designer chose on disk to `media/`, under a free name. */
  private async addImage(file: File | undefined) {
    if (!file) {
      return;
    }
    const extension = /\.([a-z0-9]+)$/i.exec(file.name)?.[1]?.toLowerCase() ?? "";
    const type = IMAGE_TYPES[extension];
    if (!type) {
      this.pickError = this.texts.addImageHint;
      return;
    }
    if (file.size > MAX_IMAGE_BYTES) {
      this.pickError = this.texts.imageTooLarge(`${MAX_IMAGE_BYTES / 1_000_000} Mo`);
      return;
    }
    const base = slugOf(file.name.slice(0, -extension.length - 1)) || "image";
    let name = `${base}.${extension}`;
    for (let n = 2; this.files!.exists(inFolder(this.mediaFolder, name)); n++) {
      name = `${base}-${n}.${extension}`;
    }
    const bytes = new Uint8Array(await file.arrayBuffer());
    this.files!.write(inFolder(this.mediaFolder, name), { bytes, type });
    this.picking?.(`media/${name}`);
  }

  /** A new example: its fragment, empty, in `examples/` of a component or `media/` of a page. */
  private newExample(): Fields {
    const document = this.draft!.document;
    const folder = document.kind === "component" ? "examples" : "media";
    const path = (name: string) => inFolder(inFolder(folderOf(document.path), folder), name);
    let name = "exemple.html";
    for (let n = 2; this.files!.exists(path(name)); n++) {
      name = `exemple-${n}.html`;
    }
    this.files!.write(path(name), "");
    return { showcase: { kind: "html", url: `${folder}/${name}` } };
  }

  private documentOptions(documents: readonly EditableDocument[]) {
    const kinds = {
      entry: this.texts.page,
      component: this.texts.component,
      navigation: this.texts.navigation,
    };
    return documents.map(({ id, name, kind }) => ({
      value: id,
      label: kind === "navigation" ? name : `${name} · ${kinds[kind]}`,
    }));
  }

  private signInPart() {
    const button = this.tag("button");
    const field = this.tag("text-field");
    let token = "";
    const { auth, repository } = this.data!;
    return html`<p>${this.texts.signInIntro(repository.repository)}</p>
      ${
        auth
          ? html`<${button} @click=${() => this.signIn()}>${this.texts.signIn}</${button}>`
          : nothing
      }
      <details class="site-editor-token" ?open=${!auth}>
        <summary>${this.texts.signInWithToken}</summary>
        <${field}
          type="password"
          label=${this.texts.token}
          hint=${this.texts.tokenHint}
          @input=${(event: Event) => (token = valueOf(event))}
        ></${field}>
        <${button} variant="secondary" @click=${() => this.connect(token)}
          >${this.texts.signIn}</${button}
        >
      </details>`;
  }

  /** Changes the open navigation, and its preview. */
  private setNavigation(navigation: Navigation) {
    // A field emptied removes its key: YAML writes no `label: null`.
    this.navigation = JSON.parse(JSON.stringify(navigation)) as Navigation;
    this.refresh();
  }

  /** The entries of the navigation, each with its fields and its moves. */
  private navigationPart(navigation: Navigation) {
    const { texts } = this;
    const button = this.tag("button");
    const select = this.tag("select");
    const field = this.tag("text-field");
    const pages = this.data!.docs.pages.map(({ id, name }) => ({ value: id, label: name }));
    const drafts = this.documents
      .filter(({ kind, id }) => kind === "entry" && !pages.some(({ value }) => value === id))
      .map(({ id, name }) => ({ value: id, label: name }));
    const sections = (["components", "tokens", "icons"] as const).map((value) => ({
      value,
      label: texts.sections[value],
    }));
    const change = (path: EntryPath, entry: NavigationEntry) =>
      this.setNavigation(replaceEntry(navigation, path, entry));
    const tool = (label: string, disabled: boolean, act: () => Navigation) =>
      html`<${button}
        size="small"
        variant="neutral"
        appearance="outlined"
        ?disabled=${disabled}
        @click=${() => this.setNavigation(act())}
        >${label}</${button}
      >`;
    const fields = (entry: NavigationEntry, path: EntryPath) => {
      const label = (required: boolean) =>
        html`<${field}
          label=${texts.entryLabel}
          ?required=${required}
          .value=${("label" in entry && entry.label) || ""}
          @input=${(event: Event) =>
            change(path, { ...entry, label: valueOf(event) || undefined } as NavigationEntry)}
        ></${field}>`;
      switch (kindOf(entry)) {
        case "page":
          return html`<${select}
              label=${texts.entryPage}
              .options=${[...pages, ...drafts]}
              .value=${(entry as { page: string }).page}
              @change=${(event: Event) => change(path, { ...entry, page: valueOf(event) })}
            ></${select}>
            ${label(false)}`;
        case "generated":
          return html`<${select}
              label=${texts.entrySection}
              .options=${sections}
              .value=${(entry as { generated: string }).generated}
              @change=${(event: Event) =>
                change(path, { ...entry, generated: valueOf(event) } as NavigationEntry)}
            ></${select}>
            ${label(false)}`;
        case "link":
          return html`${label(true)}
            <${field}
              label=${texts.entryHref}
              type="url"
              .value=${(entry as { href: string }).href}
              @input=${(event: Event) => change(path, { ...entry, href: valueOf(event) } as NavigationEntry)}
            ></${field}>`;
        default:
          return label(true);
      }
    };
    let kind: "page" | "group" | "link" | "generated" = "page";
    const blank = (): NavigationEntry =>
      kind === "page"
        ? { page: pages[0]?.value ?? "" }
        : kind === "group"
          ? { label: "", items: [] }
          : kind === "link"
            ? { label: "", href: "" }
            : { generated: "components" };
    return html`<ol class="site-editor-navigation" aria-label=${texts.navigationEntries}>
        ${entries(navigation).map(({ entry, path }) => {
          const index = path.at(-1)!;
          const siblings = path.length === 1 ? navigation.length : Infinity;
          return html`<li
            class="site-editor-navigation-entry"
            style=${`--depth: ${path.length - 1}`}
          >
            <strong>${texts.entryKinds[kindOf(entry)]}</strong>
            <div class="site-editor-navigation-fields">${fields(entry, path)}</div>
            <div class="site-editor-navigation-tools">
              ${tool(texts.moveUp, index === 0, () => moveEntry(navigation, path, -1))}
              ${tool(texts.moveDown, index + 1 >= siblings, () => moveEntry(navigation, path, 1))}
              ${tool(texts.indent, !canIndent(navigation, path), () => indentEntry(navigation, path))}
              ${tool(texts.outdent, path.length < 2, () => outdentEntry(navigation, path))}
              ${tool(texts.remove, false, () => removeEntry(navigation, path))}
            </div>
          </li>`;
        })}
      </ol>
      <div class="site-editor-navigation-add">
        <${select}
          label=${texts.addEntry}
          .options=${(["page", "group", "link", "generated"] as const).map((value) => ({
            value,
            label: texts.entryKinds[value],
          }))}
          .value=${kind}
          @change=${(event: Event) => (kind = valueOf(event) as typeof kind)}
        ></${select}>
        <${button}
          variant="secondary"
          @click=${() => this.setNavigation(addEntry(navigation, [], blank()))}
          >${texts.addEntry}</${button}
        >
      </div>`;
  }

  /** The form of a new page: its title, and its place in the navigation. */
  private newPagePart() {
    const { texts } = this;
    const form = this.creating;
    const modal = this.tag("modal");
    const field = this.tag("text-field");
    const select = this.tag("select");
    const button = this.tag("button");
    const navigation = form?.navigation ?? [];
    const placements = [
      { value: "", label: texts.nowhere },
      { value: "[]", label: texts.header },
      ...navigation.flatMap((entry, index) =>
        canHoldItems(entry)
          ? [
              {
                value: JSON.stringify([index]),
                label:
                  ("label" in entry && entry.label) ||
                  ("page" in entry &&
                    this.data!.docs.pages.find(({ id }) => id === entry.page)?.name) ||
                  String(index + 1),
              },
            ]
          : [],
      ),
    ];
    return html`<${modal}
      label=${texts.newPage}
      close-label=${texts.cancel}
      ?open=${!!form}
      @${unsafeStatic(`${this.data!.docs.prefix}-close`)}=${() => (this.creating = undefined)}
    >
      ${
        form
          ? html`<form
              class="site-editor-form"
              @submit=${(event: Event) => {
                event.preventDefault();
                void this.createPage();
              }}
            >
              <${field}
                label=${texts.newPageTitle}
                required
                autofocus
                .value=${form.title}
                @input=${(event: Event) => (form.title = valueOf(event))}
              ></${field}>
              ${
                this.data!.pages?.navigation
                  ? html`<${select}
                      label=${texts.placement}
                      hint=${texts.placementHint}
                      .options=${placements}
                      .value=${form.under}
                      @change=${(event: Event) => (form.under = valueOf(event))}
                    ></${select}>`
                  : nothing
              }
              <div class="site-editor-actions">
                <${button} type="submit">${texts.createPage}</${button}>
                <${button}
                  variant="neutral"
                  appearance="outlined"
                  @click=${() => (this.creating = undefined)}
                  >${texts.cancel}</${button}
                >
              </div>
            </form>`
          : nothing
      }
    </${modal}>`;
  }

  /** The choice of an image: those of `media/`, or one added from the disk. */
  private imagePart() {
    const { texts } = this;
    const modal = this.tag("modal");
    const button = this.tag("button");
    const fileField = this.tag("file-field");
    const notice = this.tag("notice");
    const images = this.picking
      ? (this.files?.list(this.mediaFolder) ?? []).filter(({ name, type }) => {
          const extension = /\.([a-z0-9]+)$/i.exec(name)?.[1]?.toLowerCase() ?? "";
          return type === "file" && extension in IMAGE_TYPES;
        })
      : [];
    return html`<${modal}
      label=${texts.chooseImage}
      close-label=${texts.cancel}
      ?open=${!!this.picking}
      @${unsafeStatic(`${this.data!.docs.prefix}-close`)}=${() => this.picking?.(undefined)}
    >
      ${
        this.picking
          ? html`${
                images.length > 0
                  ? html`<ul class="site-editor-media">
                      ${images.map(
                        ({ name }) =>
                          html`<li>
                            <${button}
                              variant="neutral"
                              appearance="outlined"
                              @click=${() => this.picking?.(`media/${name}`)}
                            >
                              <img
                                src=${this.files!.url(inFolder(this.mediaFolder, name)) ?? ""}
                                alt=""
                              />
                              ${name}
                            </${button}>
                          </li>`,
                      )}
                    </ul>`
                  : html`<p>${texts.noImages}</p>`
              }
              <${fileField}
                label=${texts.addImage}
                hint=${texts.addImageHint}
                accept=${Object.keys(IMAGE_TYPES)
                  .map((extension) => `.${extension}`)
                  .join(",")}
                @change=${(event: Event) =>
                  this.addImage(
                    (event.target as HTMLElement & { files: readonly File[] }).files[0],
                  )}
              ></${fileField}>
              ${this.pickError ? html`<${notice} variant="danger">${this.pickError}</${notice}>` : nothing}`
          : nothing
      }
    </${modal}>`;
  }

  protected override render() {
    if (!this.data) {
      return nothing;
    }
    const { texts } = this;
    const button = this.tag("button");
    const select = this.tag("select");
    const field = this.tag("text-field");
    const notice = this.tag("notice");
    const link = this.tag("link");
    const toggle = this.tag("toggle-button");
    const status = this.status;
    const isNavigation = this.draft?.document.kind === "navigation";
    const onMaintenance = !!this.github && this.github.branch !== this.github.main;
    return html`<div class="site-editor">
      <div class="site-editor-bar">
        ${
          this.login
            ? html`<span
                  >${this.github?.local ? texts.localFiles : texts.signedInAs(this.login)}</span
                >
                ${
                  this.versions.length > 0
                    ? html`<${select}
                        label=${texts.version}
                        hint=${onMaintenance ? texts.maintenanceHint : texts.nextVersionHint}
                        .options=${[
                          { value: this.github!.main, label: texts.nextVersion(this.github!.main) },
                          ...this.versions.map((branch) => ({ value: branch, label: branch })),
                        ]}
                        .value=${this.github!.branch}
                        @change=${(event: Event) => this.switchVersion(valueOf(event))}
                      ></${select}>`
                    : nothing
                }
                <${select}
                  label=${texts.document}
                  placeholder=${texts.chooseDocument}
                  .options=${this.documentOptions(this.documents)}
                  .value=${this.draft?.document.id ?? ""}
                  @change=${(event: Event) => this.open(valueOf(event))}
                ></${select}>
                ${
                  this.data.pages && !onMaintenance
                    ? html`<${button} variant="secondary" @click=${() => this.startPage()}
                        >${texts.newPage}</${button}
                      >`
                    : nothing
                }
                ${
                  this.github?.local
                    ? nothing
                    : html`<${button}
                        variant="neutral"
                        appearance="outlined"
                        @click=${() => this.signOut()}
                        >${texts.signOut}</${button}
                      >`
                }`
            : this.signInPart()
        }
      </div>
      ${
        status
          ? html`<${notice} variant=${status.variant} role="status">
              ${status.text}
              ${status.href ? html`<${link} href=${status.href}>${status.href}</${link}>` : nothing}
            </${notice}>`
          : nothing
      }
      ${
        this.draft
          ? html`${
                isNavigation
                  ? nothing
                  : html`<div class="site-editor-fields">
                      <${field}
                        label=${texts.name}
                        .value=${this.name}
                        @input=${(event: Event) => {
                          this.name = valueOf(event);
                          this.schedule();
                        }}
                      ></${field}>
                      <${field}
                        label=${texts.group}
                        .value=${this.group}
                        @input=${(event: Event) => {
                          this.group = valueOf(event);
                          this.schedule();
                        }}
                      ></${field}>
                    </div>`
              }
              <div class="site-editor-panes">
                <div class="site-editor-blocks">
                  ${
                    isNavigation && this.navigation
                      ? this.navigationPart(this.navigation)
                      : html`<p class="site-editor-hint" id="site-editor-hint">
                            ${texts.blocksHint}
                          </p>
                          <div class="site-editor-surface"></div>`
                  }
                </div>
                <div class="site-editor-preview-pane">
                  <div class="site-editor-preview-tools">
                    <${toggle}
                      size="small"
                      .pressed=${this.dark}
                      @change=${() => (this.dark = !this.dark)}
                      >${texts.dark}</${toggle}
                    >
                    <${toggle}
                      size="small"
                      .pressed=${this.rtl}
                      @change=${() => (this.rtl = !this.rtl)}
                      >${texts.rtl}</${toggle}
                    >
                  </div>
                  <section
                    class="site-editor-preview"
                    aria-label=${texts.preview}
                    data-theme=${this.dark ? "dark" : "light"}
                    dir=${this.rtl ? "rtl" : "ltr"}
                  >
                    ${this.page ?? nothing}
                  </section>
                </div>
              </div>
              ${
                this.problems.length > 0
                  ? html`<${notice} variant="warning">
                      <strong>${texts.problemsTitle(this.problems.length)}</strong>
                      <ul>
                        ${this.problems.map(({ message }) => html`<li>${message}</li>`)}
                      </ul>
                    </${notice}>`
                  : nothing
              }
              <div class="site-editor-actions">
                <${button}
                  ?disabled=${this.problems.length > 0}
                  ?loading=${this.saving}
                  @click=${() => this.save()}
                  >${this.github?.local ? texts.saveLocally : texts.save}</${button}
                >
              </div>`
          : nothing
      }
      ${this.login ? html`${this.newPagePart()}${this.imagePart()}` : nothing}
    </div>`;
  }
}
