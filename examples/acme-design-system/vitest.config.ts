// ACME's tests: those of every design system built on the base (ADR 0054 of
// the base). The base's stories, replayed as acme-*, in Chromium alone; and
// ACME's own tests, in Node.
import { mergeConfig } from "vitest/config";
import { unicorneVitest, unitProject } from "@unicorne/config/vitest";
import viteConfig from "./vite.config.ts";

export default mergeConfig(
  viteConfig,
  unicorneVitest({
    root: import.meta.dirname,
    engines: ["chromium"],
    projects: { unit: unitProject({ include: ["src/**/*.test.ts"] }) },
  }),
);
