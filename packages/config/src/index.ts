/**
 * The settings of `unicorne-config` for a design system (ADR 0054), in its
 * `unicorne.config.ts`: the DSDS documents `dsds` checks, and what `compat` accepts. The
 * other tools take their own config file, which extends the base's.
 */
export type { Named } from "./named.ts";
export { mergeNamed } from "./named.ts";
export {
  defineConfig,
  loadSettings,
  packageFolder,
  settingPath,
  type UnicorneConfig,
} from "./settings.ts";
