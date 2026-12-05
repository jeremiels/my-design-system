/**
 * The lint rules of the base (ADR 0054). A design system extends them in its
 * `oxlint.config.ts`, then adds rules or changes their level:
 *
 * ```ts
 * import { defineConfig } from "oxlint";
 * import unicorne from "@unicorne/config/oxlint";
 *
 * export default defineConfig({ extends: [unicorne], rules: { "no-console": "off" } });
 * ```
 */
import { defineConfig } from "oxlint";

export default defineConfig({
  ignorePatterns: ["node_modules/**", "dist/**", "**/*.d.ts"],
  rules: {
    "no-console": "warn",
    eqeqeq: "error",
    curly: "error",
    "no-unused-vars": "warn",
  },
  plugins: ["import"],
});
