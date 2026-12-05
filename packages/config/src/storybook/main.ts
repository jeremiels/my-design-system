/**
 * The Storybook of the base, for any design system (ADR 0054): its addons,
 * the base's stories of the components in its catalog, replayed under its
 * prefix, its own stories, and its components' DSDS documents for their
 * pages. A design system names what it changes: a story file, an addon or a
 * document is added by a new name, replaced by its name, or removed with
 * `null`.
 *
 * ```ts
 * import { defineMain } from "@storybook/web-components-vite/node";
 * import { unicorneMain } from "@unicorne/config/storybook";
 * import { catalog } from "../src/brand.ts";
 *
 * // An object literal: Storybook also reads main.ts without running it.
 * export default defineMain({
 *   ...unicorneMain({
 *     configDir: import.meta.dirname,
 *     catalog,
 *     stories: { card: "../src/components/acme-card/*.stories.ts" },
 *     dsds: { acme: "../design-system.dsds.yaml" },
 *   }),
 * });
 * ```
 */
import { readdirSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { readDsdsEntries } from "@unicorne/catalog";
import type { Plugin, UserConfig } from "vite";
import { mergeNamed, type Named } from "../named.ts";
import { storybookAlias } from "./alias.ts";

/** The folder of `@unicorne/components`: its stories and its documents. */
const componentsDir = dirname(
  fileURLToPath(import.meta.resolve("@unicorne/components/custom-elements.json")),
);

/**
 * The base's story files, by the name of their component folder: `button`
 * → its `button.stories.ts`. A file shows its component's parts too:
 * `tabs` shows `tab` and `tab-panel`.
 */
export function baseStories(): Record<string, string> {
  const folder = join(componentsDir, "src/components");
  return Object.fromEntries(
    readdirSync(folder)
      .map((name) => [name, join(folder, name, `${name}.stories.ts`)] as const)
      .filter(([name]) => readdirSync(join(folder, name)).includes(`${name}.stories.ts`)),
  );
}

/** The base's addons, by name. */
export const baseAddons: Readonly<Record<string, string>> = {
  chromatic: "@chromatic-com/storybook",
  a11y: "@storybook/addon-a11y",
  docs: "@storybook/addon-docs",
  vitest: "@storybook/addon-vitest",
};

/** The base's root DSDS document, which lists its components' documents. */
export const baseDsds = join(componentsDir, "design-system.dsds.yaml");

const DSDS_MODULE = "virtual:unicorne/dsds";

/**
 * `virtual:unicorne/dsds`: the DSDS entries of the components, from the
 * root documents in their order. An entry replaces an earlier one with the
 * same `id`: a design system's document of its button replaces the base's.
 */
function dsdsPlugin(documents: readonly string[]): Plugin {
  return {
    name: "unicorne:dsds",
    resolveId(id) {
      return id === DSDS_MODULE ? `\0${DSDS_MODULE}` : undefined;
    },
    async load(id) {
      if (id !== `\0${DSDS_MODULE}`) {
        return undefined;
      }
      const entries = new Map<string, unknown>();
      for (const document of documents) {
        for (const entry of await readDsdsEntries(document)) {
          if (entry.kind === "component" && entry.id) {
            entries.set(entry.id, entry);
          }
        }
      }
      return `export default ${JSON.stringify([...entries.values()])};`;
    },
  };
}

export interface UnicorneMainOptions {
  /** The folder of the Storybook config: `import.meta.dirname` of its main.ts. */
  readonly configDir: string;
  /**
   * The components of the design system, by name. The base's stories of the
   * others are left out. All of them by default.
   */
  readonly catalog?: readonly string[];
  /**
   * The story files, by name, over the base's ({@link baseStories}): a glob
   * relative to `configDir`. A base's name replaces its file, `null`
   * removes it.
   */
  readonly stories?: Named<string>;
  /** The addons, by name, over {@link baseAddons}. */
  readonly addons?: Named<string>;
  /**
   * The root DSDS documents, by name, relative to `configDir`, over the
   * base's (`unicorne`, {@link baseDsds}). A later document replaces the
   * entries of an earlier one by `id`.
   */
  readonly dsds?: Named<string>;
  /** More Vite config, merged last in `viteFinal`. */
  readonly vite?: UserConfig;
  /**
   * How Vite loads the project's vite.config.ts. `native` in the base's
   * monorepo: Node resolves its packages to their TypeScript sources.
   */
  readonly configLoader?: "bundle" | "runner" | "native";
}

/** The main config of a design system's Storybook, for `defineMain()`. */
export function unicorneMain({
  configDir,
  catalog,
  stories,
  addons,
  dsds,
  vite = {},
  configLoader,
}: UnicorneMainOptions) {
  const inCatalog = Object.fromEntries(
    Object.entries(baseStories()).filter(([name]) => !catalog || catalog.includes(name)),
  );
  const documents = Object.values(
    mergeNamed<string>(
      { unicorne: baseDsds },
      Object.fromEntries(
        Object.entries(dsds ?? {}).map(([name, file]) => [
          name,
          typeof file === "string" ? resolve(configDir, file) : file,
        ]),
      ),
    ),
  );
  return {
    // Relative to configDir: the Vitest plugin of Storybook prefixes them with it.
    stories: Object.values(
      mergeNamed<string>(
        Object.fromEntries(
          Object.entries(inCatalog).map(([name, file]) => [name, relative(configDir, file)]),
        ),
        stories,
      ),
    ),
    addons: Object.values(mergeNamed<string>(baseAddons, addons)),
    framework: {
      name: "@storybook/web-components-vite" as const,
      options: configLoader ? { builder: { configLoader } } : {},
    },
    async viteFinal(config: UserConfig) {
      const { mergeConfig } = await import("vite");
      return mergeConfig(
        mergeConfig(config, {
          // The stories import the preview of the Storybook that shows them.
          resolve: { alias: [storybookAlias(configDir)] },
          plugins: [dsdsPlugin(documents)],
        } satisfies UserConfig),
        vite,
      );
    },
  };
}
