/**
 * A panel of the editor (ADR 0041, D9): an element in the light DOM, drawn
 * with the design system's components under its prefix. A panel holds no
 * state of the document: it shows what `site-editor` gives it, and says
 * what the designer did by an event.
 */
import { LitElement } from "lit";
import { unsafeStatic, type StaticValue } from "lit/static-html.js";
import { frenchEditorTexts, type EditorTexts } from "../texts.ts";

export class EditorPanel extends LitElement {
  static override properties = { prefix: {}, texts: { attribute: false } };

  /** The prefix of the design system's components: `u`, `acme`. */
  declare prefix: string;
  declare texts: EditorTexts;

  constructor() {
    super();
    this.prefix = "u";
    this.texts = frenchEditorTexts;
  }

  // The site's styles reach the panel, and the design system's the controls.
  protected override createRenderRoot() {
    return this;
  }

  /** The tag of a component of the design system: `u-button`. */
  protected tag(name: string): StaticValue {
    return unsafeStatic(`${this.prefix}-${name}`);
  }

  /** Says what the designer did. */
  protected emit<T>(type: string, detail: T) {
    this.dispatchEvent(new CustomEvent<T>(type, { detail }));
  }
}

/** The value of the control an event comes from. */
export const valueOf = (event: Event) => (event.target as HTMLElement & { value: string }).value;
