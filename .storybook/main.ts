// The Storybook of the base: that of every design system built on it
// (ADR 0054), with all the base's stories, and the documentation pages.
import { defineMain } from "@storybook/web-components-vite/node";
import { unicorneMain } from "@unicorne/config/storybook";

// An object literal: Storybook also reads main.ts without running it.
export default defineMain({
  ...unicorneMain({
    configDir: import.meta.dirname,
    stories: { documentation: "../docs/**/*.mdx" },
    // Node loads vite.config.ts: it resolves the packages to their sources.
    configLoader: "native",
  }),
});
