/**
 * The script of the editor's page (ADR 0041, D9): registers `site-editor`
 * and its panels. The site's own elements, not components of the design
 * system: the page of the editor loads them beside the design system's
 * components. The site calls `defineEditor()` with the design system's blocks.
 */
import { mergeBlocks, type SiteBlocks } from "../../shared/blocks.ts";
import { SiteEditorImagePicker } from "./ui/image-picker.ts";
import { SiteEditorNavigationPanel } from "./ui/navigation-panel.ts";
import { SiteEditorNewPage } from "./ui/new-page.ts";
import { SiteEditorPreview } from "./ui/preview-pane.ts";
import { SiteEditorSignIn } from "./ui/sign-in.ts";
import { SiteEditor } from "./ui/site-editor.ts";
import { SiteEditorSurface } from "./ui/surface.ts";

/** The elements of the editor, by tag. */
const elements: Readonly<Record<string, CustomElementConstructor>> = {
  "site-editor": SiteEditor,
  "site-editor-sign-in": SiteEditorSignIn,
  "site-editor-navigation-panel": SiteEditorNavigationPanel,
  "site-editor-new-page": SiteEditorNewPage,
  "site-editor-image-picker": SiteEditorImagePicker,
  "site-editor-surface": SiteEditorSurface,
  "site-editor-preview": SiteEditorPreview,
};

/** Registers the editor, with the blocks of each layer over the base's. */
export function defineEditor(layers: readonly SiteBlocks[] = []): void {
  SiteEditor.blocks = mergeBlocks(...layers);
  for (const [tag, element] of Object.entries(elements)) {
    if (!customElements.get(tag)) {
      customElements.define(tag, element);
    }
  }
}
