/**
 * The script of the editor's page (ADR 0041, D9): registers `site-editor`.
 * The site's own element, not a component of the design system: the page
 * of the editor loads it beside the design system's components. The site
 * calls `defineEditor()` with the design system's blocks.
 */
import { mergeBlocks, type SiteBlocks } from "../blocks.ts";
import { SiteEditor } from "./element.ts";

/** Registers `site-editor`, with the blocks of each layer over the base's. */
export function defineEditor(layers: readonly SiteBlocks[] = []): void {
  SiteEditor.blocks = mergeBlocks(...layers);
  if (!customElements.get("site-editor")) {
    customElements.define("site-editor", SiteEditor);
  }
}
