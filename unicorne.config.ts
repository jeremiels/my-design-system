// The settings of `unicorne-config` for the base itself (ADR 0054): what a
// design system writes in its own unicorne.config.ts.
import { defineConfig } from "@unicorne/config";

export default defineConfig({
  compat: { sheets: ["packages/components/src/**/*.css", "packages/tokens/css/*.css"] },
  dsds: {
    documents: [
      "packages/components/design-system.dsds.yaml",
      "packages/tokens/src/tokens.dsds.yaml",
    ],
  },
});
