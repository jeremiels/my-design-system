/**
 * ACME's blocks outside DSDS, for its site and its editor (ADR 0041 of the
 * base, D9): over the base's callout, a highlight drawn by ACME's card.
 * Its site (`unicorne.config.ts`) loads this module in Node, and its editor
 * in the browser.
 */
import type { SiteBlocks } from "@unicorne/site/blocks";

export const blocks: SiteBlocks = {
  /** A point to remember, in a card: its heading, its text. */
  highlight: {
    kind: "acme.highlight",
    label: "Mise en avant",
    fields: [
      { name: "heading", label: "Titre de la carte", type: "text", required: true },
      { name: "body", label: "Texte de la carte", type: "markdown", required: true },
    ],
    render: (values, { html, tag, markdown }) =>
      html`<${tag("card")} heading=${values.heading ?? ""}
        >${markdown(values.body ?? "")}</${tag("card")}
      >`,
  },
};
