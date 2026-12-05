/**
 * The script of the editor's page (ADR 0041, D9): registers `site-editor`.
 * The site's own element, not a component of the design system: the page
 * of the editor loads it beside the design system's components.
 */
import { SiteEditor } from "./element.ts";

if (!customElements.get("site-editor")) {
  customElements.define("site-editor", SiteEditor);
}
