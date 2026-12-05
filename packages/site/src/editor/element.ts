/**
 * The editor of a site (ADR 0041, D9): `<site-editor src="editor.json">`.
 * The designer signs in with GitHub, opens a page or the document of a
 * component, edits its blocks beside their preview, and proposes the
 * change: a commit on `docs/<id>`, and its pull request. Drawn with the
 * design system's components, in the light DOM: the site's styles apply
 * to the preview.
 */
import { LitElement, nothing, type PropertyValues, type TemplateResult } from "lit";
import { html, unsafeStatic } from "lit/static-html.js";
import type { EditorView } from "prosemirror-view";
import type { Node } from "prosemirror-model";
import { signIn, storedToken, storeToken } from "./auth.ts";
import type { EditorData } from "./data.ts";
import { ConflictError, Draft, type EditableDocument } from "./drafts.ts";
import { RepositoryFiles } from "./files.ts";
import { GitHub } from "./github.ts";
import { fromDoc, rebuild, toDoc, type Fields, type Problem } from "./model.ts";
import { preview, previewContext } from "./preview.ts";
import { frenchEditorTexts, type EditorTexts } from "./texts.ts";
import { createView } from "./view.ts";
import { readEntry, writeEntry } from "./yaml.ts";

interface Status {
  readonly variant: "information" | "warning" | "danger";
  readonly text: string;
  readonly href?: string;
}

const valueOf = (event: Event) => (event.target as HTMLElement & { value: string }).value;

export class SiteEditor extends LitElement {
  static override properties = {
    src: {},
    data: { state: true },
    login: { state: true },
    draft: { state: true },
    name: { state: true },
    group: { state: true },
    problems: { state: true },
    status: { state: true },
    saving: { state: true },
    page: { state: true },
  };

  /** The URL of `editor.json`. */
  declare src: string;
  declare data: EditorData | undefined;
  declare login: string | undefined;
  declare draft: Draft | undefined;
  declare name: string;
  declare group: string;
  declare problems: readonly Problem[];
  declare status: Status | undefined;
  declare saving: boolean;
  declare page: TemplateResult | undefined;

  texts: EditorTexts = frenchEditorTexts;
  private github: GitHub | undefined;
  private orig: Fields = {};
  private files: RepositoryFiles | undefined;
  private view: EditorView | undefined;
  private viewOf: Draft | undefined;
  private timer: ReturnType<typeof setTimeout> | undefined;
  private stopFiles: (() => void) | undefined;

  constructor() {
    super();
    this.src = "";
    this.name = "";
    this.group = "";
    this.problems = [];
    this.saving = false;
  }

  // The site's styles reach the preview, and the design system's the controls.
  protected override createRenderRoot() {
    return this;
  }

  override async connectedCallback() {
    super.connectedCallback();
    if (!this.data && this.src) {
      this.data = (await (await fetch(this.src)).json()) as EditorData;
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

  private async connect(token: string) {
    try {
      const github = new GitHub(this.data!.repository, token);
      this.login = (await github.user()).login;
      this.github = github;
      storeToken(token);
      this.status = undefined;
    } catch (error) {
      storeToken(undefined);
      this.status = { variant: "danger", text: this.texts.failed((error as Error).message) };
    }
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
  }

  private close() {
    this.view?.destroy();
    this.view = undefined;
    this.viewOf = undefined;
    this.stopFiles?.();
    this.files?.dispose();
    this.files = undefined;
  }

  /** Opens a document, from its draft if one is open. */
  async open(id: string) {
    const document = this.data!.documents.find((d) => d.id === id);
    if (!document || !this.github) {
      return;
    }
    this.close();
    const draft = await Draft.open(this.github, document);
    this.orig = readEntry(draft.source);
    this.name = String(this.orig.name ?? "");
    this.group = String((this.orig.metadata as Fields | undefined)?.group ?? "");
    this.files = new RepositoryFiles(this.github, draft.ref);
    this.stopFiles = this.files.listen(() => this.schedule());
    this.draft = draft;
    this.status = draft.pullRequest
      ? {
          variant: "information",
          text: this.texts.draft(draft.pullRequest.number),
          href: draft.pullRequest.url,
        }
      : undefined;
  }

  protected override updated(changed: PropertyValues<this>) {
    if (changed.has("draft") && this.draft && this.viewOf !== this.draft) {
      const mount = this.querySelector<HTMLElement>(".site-editor-surface")!;
      this.view?.destroy();
      this.view = createView({
        mount,
        doc: toDoc(this.orig),
        prefix: this.data!.docs.prefix,
        texts: this.texts,
        levels: this.data!.texts.levels,
        files: this.files!,
        path: this.draft.document.path,
        problems: (doc) => this.current(doc).problems,
        onChange: () => this.schedule(),
      });
      this.viewOf = this.draft;
      this.refresh();
    }
  }

  /** The entry of the document as edited, and its blocks to fix. */
  current(doc: Node = this.view!.state.doc): { entry: Fields; problems: Problem[] } {
    const { entry, problems } = fromDoc(doc, this.orig, this.texts.problems);
    const metadata = this.orig.metadata as Fields | undefined;
    const group = this.group.trim() || undefined;
    if (!this.name.trim()) {
      problems.unshift({ pos: -1, message: this.texts.emptyName });
    }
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
    if (!this.view || !this.draft || !this.files) {
      return;
    }
    const { entry, problems } = this.current();
    this.problems = problems;
    try {
      this.page = preview(
        previewContext(this.data!, this.files),
        this.draft.document,
        entry,
        this.files,
      );
    } catch {
      this.page = undefined;
    }
  }

  /** Commits the document on its draft branch, and opens its pull request. */
  async save() {
    const draft = this.draft!;
    const { entry, problems } = this.current();
    if (problems.length > 0) {
      return;
    }
    this.saving = true;
    try {
      const pullRequest = await draft.save(
        writeEntry(draft.source, entry),
        this.texts.commitMessage(this.name),
        { title: this.texts.pullRequestTitle(this.name), body: this.texts.pullRequestBody },
      );
      this.orig = entry;
      this.status = {
        variant: "information",
        text: this.texts.saved(pullRequest.number),
        href: pullRequest.url,
      };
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

  private documentOptions(documents: readonly EditableDocument[]) {
    return documents.map(({ id, name, kind }) => ({
      value: id,
      label: `${name} · ${kind === "entry" ? this.texts.page : this.texts.component}`,
    }));
  }

  private signInPart() {
    const button = this.tag("button");
    const field = this.tag("text-field");
    let token = "";
    return html`${
        this.data!.auth
          ? html`<${button} @click=${() => this.signIn()}>${this.texts.signIn}</${button}>`
          : nothing
      }
      <details class="site-editor-token">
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
    const status = this.status;
    return html`<div class="site-editor">
      <div class="site-editor-bar">
        ${
          this.login
            ? html`<span>${texts.signedInAs(this.login)}</span>
                <${select}
                  label=${texts.document}
                  placeholder=${texts.chooseDocument}
                  .options=${this.documentOptions(this.data.documents)}
                  .value=${this.draft?.document.id ?? ""}
                  @change=${(event: Event) => this.open(valueOf(event))}
                ></${select}>
                <${button} variant="neutral" appearance="outlined" @click=${() => this.signOut()}
                  >${texts.signOut}</${button}
                >`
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
          ? html`<div class="site-editor-fields">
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
              </div>
              <div class="site-editor-panes">
                <div class="site-editor-blocks"><div class="site-editor-surface"></div></div>
                <section class="site-editor-preview" aria-label=${texts.preview}>
                  ${this.page ?? nothing}
                </section>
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
                  >${texts.save}</${button}
                >
              </div>`
          : nothing
      }
    </div>`;
  }
}
