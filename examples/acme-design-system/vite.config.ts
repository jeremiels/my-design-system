// ACME's library: the build of every design system built on the base
// (ADR 0054 of the base), with ACME's entries.
import { mergeConfig } from "vite";
import { brandLibrary } from "@unicorne/config/vite";

export default mergeConfig(
  brandLibrary({
    root: import.meta.dirname,
    // The version ACME gives its registrations (src/design-system.ts).
    versions: { __ACME_VERSION__: "package.json" },
    entries: {
      index: "src/index.ts",
      define: "src/define.ts",
      // ACME's catalog and texts, and its documentation, in Node (ADR 0039 of the base).
      brand: "src/brand.ts",
      docs: "src/docs.ts",
      // ACME's blocks outside DSDS, for its site and its editor (ADR 0041 of the base).
      "site-blocks": "src/site-blocks.ts",
      // ACME's components in an A2UI surface, for the page of an agent (ADR 0052 of the base).
      a2ui: "src/a2ui.ts",
      // Also loaded on demand by src/design-system.ts: its own chunk.
      "acme-button": "src/components/acme-button/acme-button.ts",
      styles: "src/styles.css",
      // ACME's values alone, for a zone of a page of another design system (ADR 0013).
      theme: "src/theme.css",
      reset: "src/reset.css",
    },
  }),
  // ACME's own: nothing the base sets. A design system overrides any option here.
  {},
);
