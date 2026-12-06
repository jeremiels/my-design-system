/**
 * The choice of an image (ADR 0041, D9): one of the document's `media/`, or
 * one added from the disk. `pick()` opens it, and resolves with the URL of
 * the image from the document; with none when the designer cancels.
 */
import { nothing } from "lit";
import { html, unsafeStatic } from "lit/static-html.js";
import type { MediaImage } from "../controllers/document.ts";
import { IMAGE_TYPES } from "../repository/repository.ts";
import { EditorPanel } from "./panel.ts";

export class SiteEditorImagePicker extends EditorPanel {
  static override properties = {
    ...EditorPanel.properties,
    images: { attribute: false },
    add: { attribute: false },
    picking: { state: true },
    error: { state: true },
  };

  /** The images of the document's `media/`. */
  declare images: readonly MediaImage[];
  /** Adds an image chosen on disk; returns its URL, or throws what the designer reads. */
  declare add: (file: File) => Promise<string>;
  /** How to answer the choice, while it is open. */
  declare picking: ((src: string | undefined) => void) | undefined;
  declare error: string | undefined;

  constructor() {
    super();
    this.images = [];
    this.add = () => Promise.reject(new Error("unicorne-site : aucun ajout d'image."));
  }

  /** Asks for an image. */
  pick(): Promise<string | undefined> {
    this.picking?.(undefined);
    this.error = undefined;
    return new Promise((resolve) => {
      this.picking = (src) => {
        this.picking = undefined;
        resolve(src);
      };
    });
  }

  async #added(file: File | undefined) {
    if (!file) {
      return;
    }
    try {
      this.picking?.(await this.add(file));
    } catch (error) {
      this.error = (error as Error).message;
    }
  }

  protected override render() {
    const { texts } = this;
    const modal = this.tag("modal");
    const button = this.tag("button");
    const fileField = this.tag("file-field");
    const notice = this.tag("notice");
    return html`<${modal}
      label=${texts.chooseImage}
      close-label=${texts.cancel}
      ?open=${!!this.picking}
      @${unsafeStatic(`${this.prefix}-close`)}=${() => this.picking?.(undefined)}
    >
      ${
        this.picking
          ? html`${
                this.images.length > 0
                  ? html`<ul class="site-editor-media">
                      ${this.images.map(
                        ({ src, name, url }) =>
                          html`<li>
                            <${button}
                              variant="neutral"
                              appearance="outlined"
                              @click=${() => this.picking?.(src)}
                            >
                              <img src=${url} alt="" />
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
                  this.#added((event.target as HTMLElement & { files: readonly File[] }).files[0])}
              ></${fileField}>
              ${this.error ? html`<${notice} variant="danger">${this.error}</${notice}>` : nothing}`
          : nothing
      }
    </${modal}>`;
  }
}
