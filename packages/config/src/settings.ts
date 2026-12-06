/**
 * `unicorne.config.ts`, at the root of a design system: the settings of
 * `unicorne-config` (ADR 0054). A list is extended by name, as everywhere in
 * the base: a new name adds, a known name replaces, `null` removes.
 *
 * ```ts
 * import { defineConfig } from "@unicorne/config";
 *
 * export default defineConfig({
 *   compat: { sheets: ["./src/**\/*.css"], ignored: { "css-has": "Only in a progressive enhancement." } },
 * });
 * ```
 *
 * A path starts with `.`, from the folder of `unicorne.config.ts`. Any other
 * value is a path in a package, as installed in that folder:
 * `@unicorne/components/design-system.dsds.yaml`. The same rule holds for
 * every tool that reads the file (`settingPath()`).
 */
import { existsSync, realpathSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import type { Named } from "./named.ts";

export interface CompatSettings {
  /** The sheets `compat` checks against the browserslist: globs, by path or in a package. */
  readonly sheets?: readonly string[];
  /** The reviewed findings of doiuse, by feature, with why they're fine across the matrix. */
  readonly ignored?: Named<string>;
}

export interface DsdsSettings {
  /** The root DSDS documents, by path or in a package: `dsds` validates them and the documents they point at. */
  readonly documents?: readonly string[];
}

export interface UnicorneConfig {
  readonly compat?: CompatSettings;
  readonly dsds?: DsdsSettings;
}

/** The folder of a package, as Node finds it from `root`: the workspace's own, in a monorepo. */
export function packageFolder(name: string, root: string): string {
  const folders = createRequire(join(root, "unicorne.config.ts")).resolve.paths(name) ?? [];
  for (const folder of folders) {
    const manifest = join(folder, name, "package.json");
    if (existsSync(manifest)) {
      return realpathSync(dirname(manifest));
    }
  }
  throw new Error(`${name} : ce package n'est pas installé dans ${root}.`);
}

/**
 * A file or a glob of the settings, as an absolute path: `./src/**\/*.css`
 * from `root`, `@unicorne/components/navigation.yaml` in the package as
 * installed in `root`.
 */
export function settingPath(value: string, root: string): string {
  if (value.startsWith(".")) {
    return resolve(root, value);
  }
  const segments = value.split("/");
  const length = value.startsWith("@") ? 2 : 1;
  return join(packageFolder(segments.slice(0, length).join("/"), root), ...segments.slice(length));
}

/** Types the settings of `unicorne.config.ts`. */
export function defineConfig(config: UnicorneConfig): UnicorneConfig {
  return config;
}

/** The settings of the design system at `root`: its `unicorne.config.ts`, if any. */
export async function loadSettings(root: string): Promise<UnicorneConfig> {
  for (const name of ["unicorne.config.ts", "unicorne.config.js"]) {
    const file = join(root, name);
    if (existsSync(file)) {
      return ((await import(pathToFileURL(file).href)) as { default: UnicorneConfig }).default;
    }
  }
  return {};
}
