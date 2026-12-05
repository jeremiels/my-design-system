// The settings of `unicorne-config` for ACME (ADR 0054 of the base).
import { defineConfig } from "@unicorne/config";

export default defineConfig({
  compat: {
    sheets: ["src/**/*.css"],
    ignored: {
      // The base accepts `resize` for its textarea. ACME's sheets have none:
      // ACME keeps the check.
      "css-resize": null,
    },
  },
});
