/**
 * The Vite of the base, for a design system built on it (ADR 0054): what its
 * demo, its Storybook and its tests need, and the build of its library. A
 * design system merges its own config over them with Vite's `mergeConfig()`:
 *
 * ```ts
 * import { mergeConfig } from "vite";
 * import { brandLibrary } from "@unicorne/config/vite";
 *
 * export default mergeConfig(
 *   brandLibrary({ root: import.meta.dirname, versions: { __ACME_VERSION__: "package.json" }, entries: { … } }),
 *   { build: { sourcemap: true } },
 * );
 * ```
 */
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { cssImportAttributes } from "@unicorne/components/vite-plugin";
import browserslistToEsbuild from "browserslist-to-esbuild";
import type { UserConfig } from "vite";

/**
 * The modules the base's components import, for Vite to pre-bundle them
 * before the first test. Otherwise Vite discovers one mid-run in Vitest or
 * Storybook (e.g. lit/static-html.js), re-optimizes, and the test iframes
 * already loaded fail on a cold cache. Add any new `lit/...` import here.
 */
export const baseDependencies: readonly string[] = [
  "lit",
  "lit/decorators.js",
  "lit/directives/if-defined.js",
  "lit/directives/live.js",
  "lit/directives/ref.js",
  "lit/directives/repeat.js",
  "lit/directives/style-map.js",
  "lit/directives/unsafe-html.js",
  "lit/static-html.js",
  // Loaded where Invoker Commands are missing (ADR 0008).
  "invokers-polyfill/fn",
  // Loaded where CSS anchor positioning is missing (ADR 0009).
  "@floating-ui/dom",
];

export interface UnicorneViteOptions {
  /** The folder of the design system: the paths of `versions` are relative to it. */
  readonly root: string;
  /**
   * The version each registration carries (ADR 0012), by the global the
   * code reads, from a package.json: `{ __ACME_VERSION__: "package.json" }`.
   */
  readonly versions?: Readonly<Record<string, string>>;
  /** More modules to pre-bundle, after {@link baseDependencies}. */
  readonly dependencies?: readonly string[];
}

/**
 * The development config of a design system: the plugin of the CSS module
 * scripts (`import sheet from "./x.css" with { type: "css" }`), the versions
 * of its registrations, and the modules to pre-bundle.
 */
export function unicorneVite({
  root,
  versions = {},
  dependencies = [],
}: UnicorneViteOptions): UserConfig {
  return {
    plugins: [cssImportAttributes()],
    define: Object.fromEntries(
      Object.entries(versions).map(([name, file]) => {
        const { version } = JSON.parse(readFileSync(resolve(root, file), "utf8")) as {
          version: string;
        };
        return [name, JSON.stringify(version)];
      }),
    ),
    optimizeDeps: { include: [...baseDependencies, ...dependencies] },
  };
}

export interface BrandLibraryOptions extends UnicorneViteOptions {
  /** The modules of the package, by the name of their file in dist/: `{ index: "src/index.ts" }`. */
  readonly entries: Readonly<Record<string, string>>;
}

/**
 * The build of a design system's package: one ES module per entry, its CSS
 * entries on their own, lowered to its browserslist. Lit, the base, the A2UI
 * renderer and Node's modules stay imports: the application gets a single
 * copy of each, and the documentation tools run in Node.
 */
export function brandLibrary({ entries, ...options }: BrandLibraryOptions): UserConfig {
  // Its package.json's browserslist, which extends the base's (ADR 0054).
  const targets = browserslistToEsbuild(undefined, { path: options.root });
  return {
    ...unicorneVite(options),
    build: {
      target: targets,
      cssTarget: targets,
      // Lib mode merges the CSS into one file by default: the CSS entries
      // (styles, theme, reset) are emitted on their own.
      cssCodeSplit: true,
      lib: {
        entry: Object.fromEntries(
          Object.entries(entries).map(([name, file]) => [name, resolve(options.root, file)]),
        ),
        formats: ["es"],
        fileName: (_format, entryName) => `${entryName}.js`,
      },
      rolldownOptions: {
        external: [/^lit/, /^@unicorne\//, /^@a2ui\//, /^node:/],
      },
    },
  };
}
