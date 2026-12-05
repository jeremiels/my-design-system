// ACME's preview: that of the base (ADR 0054 of the base), under ACME's
// prefix, with its styles, its components and its documents.
import { definePreview } from "@storybook/web-components-vite";
import { unicornePreview } from "@unicorne/config/storybook/preview";
import socle from "@unicorne/components/custom-elements.json";
// What an application of ACME loads: the base's layers and tokens, then ACME's values.
import "../src/styles.css";
import "../src/reset.css";
// Registers ACME's whole catalog under `acme-`.
import "../src/define.ts";
import { catalog } from "../src/brand.ts";
// Written by ACME's build (cem analyze): its own components.
import acme from "../custom-elements.json";
import dsds from "virtual:unicorne/dsds";

// ACME's button loads on demand: the stories render once every tag is defined.
await Promise.all(catalog.map((name) => customElements.whenDefined(`acme-${name}`)));

document.documentElement.dataset.brand = "acme";

// An object literal: Storybook also reads preview.ts without running it.
export default definePreview({
  ...unicornePreview({ prefix: "acme", manifests: [socle, acme], dsds, cli: "acme" }),
});
