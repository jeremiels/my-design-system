// The lint rules of the base (ADR 0054 of the base), and ACME's own.
import { defineConfig } from "oxlint";
import unicorne from "@unicorne/config/oxlint";

export default defineConfig({
  extends: [unicorne],
  rules: {
    // ACME's documentation tools print to the terminal (bin/).
    "no-console": "off",
    // ACME adds a rule the base doesn't have.
    "no-var": "error",
  },
});
