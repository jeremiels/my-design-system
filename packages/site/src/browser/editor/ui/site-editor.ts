/**
 * The editor of a site (ADR 0041, D9): `<site-editor src="editor.json">`.
 * The designer signs in with GitHub, opens a page, the document of a
 * component or the navigation, edits it beside its preview, and proposes
 * the change: a commit on `docs/<id>`, and its pull request. A new page
 * goes in `pages/`, in the root document's `refs`, and in the navigation.
 *
 * The element composes: its controllers keep the state (`controllers/`),
 * its panels draw it (`site-editor-*`), each in the light DOM, with the
 * design system's components: the site's styles apply to the preview.
 */
import { LitElement, nothing } from "lit";
import { html, unsafeStatic } from "lit/static-html.js";
import type { Node } from "prosemirror-model";
import { mergeBlocks, type SiteBlock } from "../../../shared/blocks.ts";
import type { DesignSystemDocs } from "@unicorne/catalog/entries";
import type { EditorData } from "../../../shared/contracts.ts";
import type { Navigation } from "../../../shared/navigation.ts";
import { CheckController } from "../controllers/check.ts";
import { DocumentController } from "../controllers/document.ts";
import { PreviewController } from "../controllers/preview.ts";
import { SessionController } from "../controllers/session.ts";
import { documentOptions, type Status } from "../state/document.ts";
import { frenchEditorTexts, type EditorTexts } from "../texts.ts";
import type { SiteEditorImagePicker } from "./image-picker.ts";
import type { NewPageDetail, SiteEditorNewPage } from "./new-page.ts";
import { valueOf } from "./panel.ts";
import type { SignInDetail } from "./sign-in.ts";

export class SiteEditor extends LitElement {
  static override properties = { src: {}, status: { state: true } };

  /** The blocks outside DSDS, by kind: the base's, and the design system's (`defineEditor()`). */
  static blocks: ReadonlyMap<string, SiteBlock> = mergeBlocks();

  /** The URL of `editor.json`. */
  declare src: string;
  /** What the editor says, above the document. */
  declare status: Status | undefined;
  texts: EditorTexts = frenchEditorTexts;

  readonly #session = new SessionController(this);
  readonly #check = new CheckController(this, this.#session);
  readonly #document = new DocumentController(this, this.#session, this.#check, (now) =>
    now ? this.#preview.refresh() : this.#preview.schedule(),
  );
  readonly #preview = new PreviewController(this, this.#session, this.#document);

  constructor() {
    super();
    this.src = "";
  }

  /** The settings of the editor, from `editor.json`: given, or read from `src`. */
  get data(): EditorData | undefined {
    return this.#session.data;
  }
  set data(data: EditorData | undefined) {
    this.#session.data = data;
    this.requestUpdate();
  }

  /** The documentation of the version: given, or read from its `docs.json`. */
  get docs(): DesignSystemDocs | undefined {
    return this.#session.docs;
  }
  set docs(docs: DesignSystemDocs | undefined) {
    this.#session.docs = docs;
    this.requestUpdate();
  }

  get blocks(): ReadonlyMap<string, SiteBlock> {
    return SiteEditor.blocks;
  }

  // The site's styles reach the preview, and the design system's the controls.
  protected override createRenderRoot() {
    return this;
  }

  override connectedCallback() {
    super.connectedCallback();
    void this.#start();
  }

  async #start() {
    await this.#session.load(this.src);
    if (await this.#session.resume()) {
      await this.#document.openWanted();
    }
  }

  /** Opens a document, from its draft if one is open. */
  open(id: string): Promise<void> {
    return this.#document.open(id);
  }

  /** Saves the open document: a commit and its pull request, or the files on disk. */
  save(): Promise<void> {
    return this.#document.save();
  }

  /** Edits the documents of another version, on its branch (D12). */
  switchVersion(branch: string): Promise<void> {
    return this.#document.switchVersion(branch);
  }

  async #signIn({ token }: SignInDetail) {
    const signedIn =
      token === undefined ? await this.#session.signIn() : await this.#session.connect(token);
    if (signedIn) {
      await this.#document.openWanted();
    }
  }

  #signOut() {
    this.#session.signOut();
    this.#document.reset();
  }

  async #startPage() {
    const form = this.querySelector<SiteEditorNewPage>("site-editor-new-page")!;
    form.show(await this.#document.navigationForNewPage());
  }

  #tag(name: string) {
    return unsafeStatic(`${this.#session.docs!.prefix}-${name}`);
  }

  /** The signed-in designer, the version and the document, and the sign-out. */
  #bar() {
    const { texts } = this;
    const session = this.#session;
    const repository = session.repository!;
    const button = this.#tag("button");
    const select = this.#tag("select");
    return html`<span>${session.local ? texts.localFiles : texts.signedInAs(session.login!)}</span>
      ${
        session.versions.length > 0
          ? html`<${select}
              label=${texts.version}
              hint=${session.onMaintenance ? texts.maintenanceHint : texts.nextVersionHint}
              .options=${[
                { value: repository.main, label: texts.nextVersion(repository.main) },
                ...session.versions.map((branch) => ({ value: branch, label: branch })),
              ]}
              .value=${repository.branch}
              @change=${(event: Event) => this.switchVersion(valueOf(event))}
            ></${select}>`
          : nothing
      }
      <${select}
        label=${texts.document}
        placeholder=${texts.chooseDocument}
        .options=${documentOptions(session.documents, texts)}
        .value=${this.#document.draft?.document.id ?? ""}
        @change=${(event: Event) => this.open(valueOf(event))}
      ></${select}>
      ${
        session.data!.pages && !session.onMaintenance
          ? html`<${button} variant="secondary" @click=${() => this.#startPage()}
              >${texts.newPage}</${button}
            >`
          : nothing
      }
      ${
        session.local
          ? nothing
          : html`<${button} variant="neutral" appearance="outlined" @click=${() => this.#signOut()}
              >${texts.signOut}</${button}
            >`
      }`;
  }

  /** The open document: its fields, its blocks or entries beside the preview, and its save. */
  #documentPart() {
    const { texts } = this;
    const session = this.#session;
    const document = this.#document;
    const draft = document.draft!;
    const prefix = session.docs!.prefix;
    const button = this.#tag("button");
    const field = this.#tag("text-field");
    const notice = this.#tag("notice");
    const { problems } = document;
    return html`${
        document.isNavigation
          ? nothing
          : html`<div class="site-editor-fields">
              <${field}
                label=${texts.name}
                .value=${document.name}
                @input=${(event: Event) => document.setFields({ name: valueOf(event) })}
              ></${field}>
              <${field}
                label=${texts.group}
                .value=${document.group}
                @input=${(event: Event) => document.setFields({ group: valueOf(event) })}
              ></${field}>
            </div>`
      }
      <div class="site-editor-panes">
        ${
          document.isNavigation
            ? html`<div class="site-editor-blocks">
                <site-editor-navigation-panel
                  prefix=${prefix}
                  .texts=${texts}
                  .navigation=${document.navigation ?? []}
                  .pages=${this.#pageOptions()}
                  @navigation-change=${(event: CustomEvent<Navigation>) =>
                    document.setNavigation(event.detail)}
                ></site-editor-navigation-panel>
              </div>`
            : html`<site-editor-surface
                class="site-editor-blocks"
                prefix=${prefix}
                .texts=${texts}
                .doc=${document.opened}
                .options=${{
                  prefix,
                  texts,
                  levels: session.data!.texts.levels,
                  files: document.files!,
                  path: draft.document.path,
                  blocks: document.blocks,
                  problems: (doc: Node) => document.edited(doc).problems,
                  pickImage: () =>
                    this.querySelector<SiteEditorImagePicker>("site-editor-image-picker")!.pick(),
                  newExample: () => document.newExample(),
                  checkFragment: (markup: string) => this.#check.lines(markup),
                }}
                @blocks-edit=${(event: CustomEvent<Node>) => document.edit(event.detail)}
              ></site-editor-surface>`
        }
        <site-editor-preview
          class="site-editor-preview-pane"
          prefix=${prefix}
          .texts=${texts}
          .page=${this.#preview.page}
        ></site-editor-preview>
      </div>
      ${
        problems.length > 0
          ? html`<${notice} variant="warning">
              <strong>${texts.problemsTitle(problems.length)}</strong>
              <ul>
                ${problems.map(({ message }) => html`<li>${message}</li>`)}
              </ul>
            </${notice}>`
          : nothing
      }
      <div class="site-editor-actions">
        <${button}
          ?disabled=${problems.length > 0}
          ?loading=${document.saving}
          @click=${() => this.save()}
          >${session.local ? texts.saveLocally : texts.save}</${button}
        >
      </div>`;
  }

  /** The pages an entry of the navigation can show: the site's, then those only a draft holds. */
  #pageOptions() {
    const pages = this.#session.docs!.pages.map(({ id, name }) => ({ value: id, label: name }));
    const drafts = this.#session.documents
      .filter(({ kind, id }) => kind === "entry" && !pages.some(({ value }) => value === id))
      .map(({ id, name }) => ({ value: id, label: name }));
    return [...pages, ...drafts];
  }

  protected override render() {
    const session = this.#session;
    const document = this.#document;
    if (!session.data || !session.docs) {
      return nothing;
    }
    const { texts, status } = this;
    const { prefix } = session.docs;
    const notice = this.#tag("notice");
    const link = this.#tag("link");
    return html`<div class="site-editor">
      <div class="site-editor-bar">
        ${
          session.login
            ? this.#bar()
            : html`<site-editor-sign-in
                prefix=${prefix}
                .texts=${texts}
                repository=${session.data.repository.repository}
                ?auth=${!!session.data.auth}
                @sign-in=${(event: CustomEvent<SignInDetail>) => this.#signIn(event.detail)}
              ></site-editor-sign-in>`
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
      ${document.draft ? this.#documentPart() : nothing}
      ${
        session.login
          ? html`<site-editor-new-page
                prefix=${prefix}
                .texts=${texts}
                ?placing=${!!session.data.pages?.navigation}
                .pageNames=${new Map(session.docs.pages.map(({ id, name }) => [id, name]))}
                @page-create=${(event: CustomEvent<NewPageDetail>) =>
                  document.createPage(event.detail.title, event.detail.under)}
              ></site-editor-new-page>
              <site-editor-image-picker
                prefix=${prefix}
                .texts=${texts}
                .images=${document.draft && document.files && !document.isNavigation ? document.images() : []}
                .add=${(file: File) => document.addImage(file)}
              ></site-editor-image-picker>`
          : nothing
      }
    </div>`;
  }
}
