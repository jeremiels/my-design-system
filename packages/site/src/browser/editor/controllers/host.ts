import type { ReactiveControllerHost } from "lit";
import type { SiteBlock } from "../../../shared/blocks.ts";
import type { Status } from "../state/document.ts";
import type { EditorTexts } from "../texts.ts";

/** The element the controllers of the editor update: `site-editor`. */
export interface EditorHost extends ReactiveControllerHost {
  readonly texts: EditorTexts;
  /** The blocks outside DSDS, by kind: the base's, and the design system's. */
  readonly blocks: ReadonlyMap<string, SiteBlock>;
  /** What the editor says, above the document: a controller sets it, the element shows it. */
  status: Status | undefined;
}
