/**
 * `unicorne.config.ts`, at the root of a design system: the settings of
 * `unicorne-config` (ADR 0054). A list is extended by name, as everywhere in
 * the base: a new name adds, a known name replaces, `null` removes.
 *
 * ```ts
 * import { defineConfig } from "@unicorne/config";
 *
 * export default defineConfig({
 *   compat: { sheets: ["src/**\/*.css"], ignored: { "css-has": "Only in a progressive enhancement." } },
 * });
 * ```
 */
import { existsSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import type { Named } from "./named.ts";

export interface CompatSettings {
  /** The sheets `compat` checks against the browserslist: globs from the root. */
  readonly sheets?: readonly string[];
  /** The reviewed findings of doiuse, by feature, with why they're fine across the matrix. */
  readonly ignored?: Named<string>;
}

export interface DsdsSettings {
  /** The root DSDS documents: `dsds` validates them and the documents they point at. */
  readonly documents?: readonly string[];
}

export interface UnicorneConfig {
  readonly compat?: CompatSettings;
  readonly dsds?: DsdsSettings;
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
