// The tests of the monorepo: those of every design system built on the base
// (ADR 0054), with the projects of its packages. `npm run coverage` keeps
// Chromium alone: @vitest/coverage-v8 measures one browser.
import { mergeConfig } from "vitest/config";
import { allEngines, browserProject, unicorneVitest, unitProject } from "@unicorne/config/vitest";
// Inherit vite.config.ts (plugins such as the CSS import-attributes one,
// aliases): Vitest doesn't load it on its own once vitest.config.ts exists.
import viteConfig from "./vite.config.ts";

export default mergeConfig(
  viteConfig,
  unicorneVitest({
    root: import.meta.dirname,
    coverage: {
      include: [
        "packages/*/src/**/*.ts",
        "packages/*/plugins/**/*.ts",
        "packages/tokens/testing/**/*.ts",
      ],
    },
    projects: {
      // The plugins, and the components' state: functions without DOM (ADR 0010).
      unit: unitProject({
        include: [
          "packages/*/plugins/**/*.test.ts",
          "packages/components/src/state/**/*.test.ts",
          // The documentation tools (ADR 0039): Node only.
          "packages/catalog/src/**/*.test.ts",
          "packages/cli/src/**/*.test.ts",
          "packages/mcp/src/**/*.test.ts",
          // The A2UI catalog's document (ADR 0052).
          "packages/a2ui/src/document.test.ts",
          // The documentation site, rendered by Lit SSR (ADR 0041).
          "packages/site/src/**/*.test.ts",
          // The tools of the design systems (ADR 0054).
          "packages/config/src/*.test.ts",
        ],
        exclude: ["**/*.browser.test.ts"],
      }),
      // Logic that needs a real DOM: the registry, the tokens' contrast,
      // the DSDS documents against the components.
      browser: browserProject({
        include: [
          "packages/components/src/**/*.test.ts",
          "packages/tokens/testing/**/*.test.ts",
          ".storybook/**/*.test.ts",
          // The A2UI adapters, in a surface (ADR 0052).
          "packages/a2ui/src/catalog.test.ts",
          // The helpers that replay the stories under a prefix (ADR 0054).
          "packages/config/src/storybook/*.test.ts",
          // The editor of the site (ADR 0041, D9).
          "packages/site/src/**/*.browser.test.ts",
        ],
        exclude: ["packages/components/src/state/**", "packages/components/src/ssr.test.ts"],
        setupFiles: ["packages/components/src/browser.setup.ts"],
      }),
      // The rendering contract (ADR 0014): the catalog rendered by Lit SSR
      // in Node (globalSetup), then hydrated in each engine.
      ssr: {
        ...browserProject(
          {
            name: "ssr",
            include: ["packages/components/src/ssr.test.ts"],
            globalSetup: ["packages/components/src/ssr.setup.ts"],
          },
          allEngines,
        ),
        optimizeDeps: {
          // Imported first by src/ssr.test.ts: found mid-run otherwise.
          include: ["@lit-labs/ssr-client/lit-element-hydrate-support.js"],
        },
      },
    },
  }),
);
