// The brand's own manifest. `dependencies: true` pulls in the base's manifest
// (its `customElements` field) so components extending the base's classes are
// documented with what they inherit. Its dependency crawl prints
// "Cannot resolve './x.js'" for TypeScript sources (imported as .js); harmless.
import { tokensManifest } from "@unicorne/components/cem-plugin";
import { brandResolver } from "@unicorne/tokens/dtcg-sources";

export default {
  globs: ["src/**/*.ts"],
  // The modules of its documentation tools (Node) and of A2UI document no component.
  exclude: [
    "src/define.ts",
    "src/**/*.d.ts",
    "src/docs.ts",
    "src/brand.ts",
    "src/a2ui.ts",
    "src/a2ui-mappings.ts",
    // Its tests and stories (ADR 0054 of the base).
    "src/**/*.test.ts",
    "src/**/*.stories.ts",
  ],
  outdir: ".",
  litelement: true,
  dependencies: true,
  plugins: [
    // `@tokens`: the tokens of ACME's files, from its DTCG tokens. The
    // base's tokens stay documented by the base's manifest, and inherited.
    tokensManifest({
      resolver: brandResolver({ name: "acme", sources: "tokens" }),
      components: { card: { prefix: "acme" } },
      emit: (file) => !file.includes("/node_modules/"),
    }),
  ],
};
