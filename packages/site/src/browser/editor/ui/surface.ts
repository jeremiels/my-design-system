/**
 * The blocks of the open document (ADR 0041, D9): the ProseMirror view, in
 * the column it lays its menus in. A new `doc` draws a new view; each change
 * fires `blocks-edit`, with the blocks as edited.
 */
import { html } from "lit";
import type { Node } from "prosemirror-model";
import type { EditorView } from "prosemirror-view";
import { createView, type ViewOptions } from "./view.ts";
import { EditorPanel } from "./panel.ts";

/** What the view needs beside its blocks: the files, the checks, the choice of an image. */
export type SurfaceOptions = Omit<ViewOptions, "mount" | "doc" | "onChange">;

export class SiteEditorSurface extends EditorPanel {
  static override properties = {
    ...EditorPanel.properties,
    doc: { attribute: false },
    options: { attribute: false },
  };

  /** The blocks the document opened with. */
  declare doc: Node | undefined;
  declare options: SurfaceOptions | undefined;
  #view: EditorView | undefined;
  #viewOf: Node | undefined;

  override disconnectedCallback() {
    super.disconnectedCallback();
    this.#view?.destroy();
    this.#view = this.#viewOf = undefined;
  }

  protected override render() {
    return html`<p class="site-editor-hint" id="site-editor-hint">${this.texts.blocksHint}</p>
      <div class="site-editor-surface"></div>`;
  }

  protected override updated() {
    if (!this.doc || !this.options || this.#viewOf === this.doc) {
      return;
    }
    this.#view?.destroy();
    this.#view = createView({
      ...this.options,
      mount: this.querySelector<HTMLElement>(".site-editor-surface")!,
      doc: this.doc,
      onChange: (doc) => this.emit<Node>("blocks-edit", doc),
    });
    this.#viewOf = this.doc;
  }
}
