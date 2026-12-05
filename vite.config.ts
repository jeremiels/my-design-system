// The development environment of the monorepo: the demo (index.html),
// Storybook and Vitest. The Vite of every design system built on the base
// (ADR 0054), plus what the monorepo adds. Each package builds with its own
// config (packages/components/vite.config.ts).
import { resolve } from "node:path";
import { defaultClientConditions, defaultServerConditions, mergeConfig } from "vite";
import { unicorneVite } from "@unicorne/config/vite";

// A package imports another from its TypeScript sources, without building it
// first (ADR 0003): the exports maps of the packages have this condition.
const SOURCE = "@unicorne/source";

export default mergeConfig(
  unicorneVite({
    root: import.meta.dirname,
    // The version a registration carries (src/version.ts, ADR 0012).
    versions: { __UNICORNE_VERSION__: "packages/components/package.json" },
    // Imported by @unicorne/a2ui (ADR 0052) and its tests.
    dependencies: ["@a2ui/web_core", "@a2ui/web_core/universal", "@a2ui/lit"],
  }),
  {
    resolve: {
      conditions: [SOURCE, ...defaultClientConditions],
      // The stories import the Storybook preview (CSF Factories).
      alias: [
        { find: /^#\.storybook\//, replacement: `${resolve(import.meta.dirname, ".storybook")}/` },
      ],
    },
    ssr: { resolve: { conditions: [SOURCE, ...defaultServerConditions] } },
  },
);
