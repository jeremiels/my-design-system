// The settings of `unicorne-config` for the base itself (ADR 0054): what a
// design system writes in its own unicorne.config.ts. And the base's
// documentation site (ADR 0041), which `unicorne-site` builds: its
// components from their sources, through the Vite config of the monorepo,
// with its `@unicorne/source` condition and its CSS plugin.
import { fileURLToPath } from "node:url";
import { defineConfig } from "@unicorne/config";
import { site } from "@unicorne/site/config";

export default defineConfig({
  compat: { sheets: ["@unicorne/components/src/**/*.css", "@unicorne/tokens/css/*.css"] },
  dsds: {
    documents: [
      "@unicorne/components/design-system.dsds.yaml",
      "@unicorne/tokens/src/tokens.dsds.yaml",
    ],
  },
  site: site({
    docs: () => import("@unicorne/catalog/socle").then((module) => module.loadSocleDocs()),
    navigation: "@unicorne/components/navigation.yaml",
    components: "@unicorne/components",
    styles: ["@unicorne/components/styles.css", "@unicorne/tokens/tokens.css"],
    vite: {
      configFile: fileURLToPath(new URL("vite.config.ts", import.meta.url)),
      configLoader: "native",
    },
  }),
});
