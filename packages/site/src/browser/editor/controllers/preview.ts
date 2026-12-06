/**
 * The preview of the open document (ADR 0041, D9): the site's templates,
 * rendered from the document as edited, once the typing stops. The blocks
 * to fix are revised with it.
 */
import type { ReactiveController, TemplateResult } from "lit";
import type { RepositoryFiles } from "../repository/files.ts";
import { navigationPreview, preview, previewContext } from "../ui/preview.ts";
import type { DocumentController } from "./document.ts";
import type { EditorHost } from "./host.ts";
import type { SessionController } from "./session.ts";

/** How long the preview waits after a keystroke. */
const DELAY = 150;

export class PreviewController implements ReactiveController {
  readonly #host: EditorHost;
  readonly #session: SessionController;
  readonly #document: DocumentController;
  #page: TemplateResult | undefined;
  /** The files the page was drawn from: its images point at their URLs. */
  #files: RepositoryFiles | undefined;
  #timer: ReturnType<typeof setTimeout> | undefined;

  constructor(host: EditorHost, session: SessionController, document: DocumentController) {
    this.#host = host;
    this.#session = session;
    this.#document = document;
    host.addController(this);
  }

  hostDisconnected() {
    clearTimeout(this.#timer);
  }

  /** The page of the open document; none once its files are released. */
  get page(): TemplateResult | undefined {
    return this.#files && this.#files === this.#document.files ? this.#page : undefined;
  }

  /** Refreshes the preview once the typing stops. */
  schedule() {
    clearTimeout(this.#timer);
    this.#timer = setTimeout(() => this.refresh(), DELAY);
  }

  /** The preview and the blocks to fix, after a change. */
  refresh() {
    clearTimeout(this.#timer);
    const document = this.#document;
    const { draft, files } = document;
    if (!draft || !files) {
      return;
    }
    const { data, docs, documents } = this.#session;
    const context = previewContext(data!, docs!, files, this.#host.blocks);
    const entry = document.revise();
    this.#files = files;
    if (document.navigation) {
      this.#page =
        document.problems.length === 0
          ? navigationPreview(
              context,
              document.navigation,
              documents.filter(({ kind }) => kind === "entry"),
            )
          : undefined;
    } else {
      try {
        this.#page = preview(context, draft.document, entry!, files);
      } catch {
        this.#page = undefined;
      }
    }
    this.#host.requestUpdate();
  }
}
