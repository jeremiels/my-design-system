// ACME's Storybook: that of the base (ADR 0054 of the base), with the base's
// stories of the components in ACME's catalog, replayed as acme-*, and
// ACME's own.
import { defineMain } from "@storybook/web-components-vite/node";
import { unicorneMain } from "@unicorne/config/storybook";
import { catalog } from "../src/brand.ts";

// An object literal: Storybook also reads main.ts without running it.
export default defineMain({
  ...unicorneMain({
    configDir: import.meta.dirname,
    catalog,
    stories: {
      card: "../src/components/acme-card/*.stories.ts",
      // In ACME's catalog, but its stories group the buttons in a toolbar,
      // which ACME doesn't offer: ACME leaves them out.
      "toggle-button": null,
    },
    addons: { chromatic: null },
    dsds: { acme: "../design-system.dsds.yaml" },
  }),
});
