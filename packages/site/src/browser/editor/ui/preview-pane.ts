/**
 * The preview of the open document (ADR 0041, D9), in the light or the dark
 * theme, left to right or right to left: the site's styles apply to it.
 */
import { nothing, type TemplateResult } from "lit";
import { html } from "lit/static-html.js";
import { EditorPanel } from "./panel.ts";

export class SiteEditorPreview extends EditorPanel {
  static override properties = {
    ...EditorPanel.properties,
    page: { attribute: false },
    dark: { state: true },
    rtl: { state: true },
  };

  declare page: TemplateResult | undefined;
  declare dark: boolean;
  declare rtl: boolean;

  constructor() {
    super();
    this.dark = false;
    this.rtl = false;
  }

  protected override render() {
    const { texts } = this;
    const toggle = this.tag("toggle-button");
    return html`<div class="site-editor-preview-tools">
        <${toggle} size="small" .pressed=${this.dark} @change=${() => (this.dark = !this.dark)}
          >${texts.dark}</${toggle}
        >
        <${toggle} size="small" .pressed=${this.rtl} @change=${() => (this.rtl = !this.rtl)}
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
      </section>`;
  }
}
