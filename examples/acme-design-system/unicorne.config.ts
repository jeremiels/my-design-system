// The settings of `unicorne-config` for ACME (ADR 0054 of the base), and
// its documentation site (ADR 0041), which `unicorne-site` builds: drawn by
// ACME's components, in ACME's colors.
import { defineConfig } from "@unicorne/config";
import { site } from "@unicorne/site/config";

export default defineConfig({
  compat: {
    sheets: ["./src/**/*.css"],
    ignored: {
      // The base accepts `resize` for its textarea. ACME's sheets have none:
      // ACME keeps the check.
      "css-resize": null,
    },
  },
  site: site({
    docs: () => import("./dist/docs.js").then((module) => module.loadAcmeDocs()),
    navigation: "./navigation.yaml",
    components: "./dist/index.js",
    styles: ["./dist/styles.css"],
    blocks: ["./dist/site-blocks.js"],
    brand: "acme",
  }),
});
