/**
 * The site of a design system, declared in its `unicorne.config.ts` (ADR
 * 0041, ADR 0054): `unicorne-site build`, `dev` and `versions` read it in
 * the folder they run in. This module adds the key `site` to the settings
 * of `@unicorne/config`, which knows nothing of the site.
 *
 * ```ts
 * import { defineConfig } from "@unicorne/config";
 * import { site } from "@unicorne/site/config";
 *
 * export default defineConfig({
 *   site: site({
 *     docs: () => import("./dist/docs.js").then((module) => module.loadAcmeDocs()),
 *     navigation: "./navigation.yaml",
 *     components: "./dist/index.js",
 *     styles: ["./dist/styles.css"],
 *     brand: "acme",
 *   }),
 * });
 * ```
 *
 * Types only, and a function that returns its argument: loading the
 * settings loads neither the site nor the components.
 */
import type { SiteOptions } from "./site.ts";

/**
 * The site as a design system declares it. A path starts with `.`, from the
 * folder of `unicorne.config.ts`: `./dist/index.js`. Any other string is a
 * package specifier: `@acme/design-system`, `navigation` a file of
 * a package: `@unicorne/components/navigation.yaml`. The command
 * turns the editor on (`--repository`).
 */
export interface SiteDeclaration extends Omit<SiteOptions, "editor" | "navigation"> {
  /** `navigation.yaml`, by its path or its package, or its content. */
  readonly navigation: string | Exclude<SiteOptions["navigation"], string | URL>;
}

declare module "@unicorne/config" {
  interface UnicorneConfig {
    /** The documentation site (ADR 0041): `unicorne-site` builds and serves it. */
    readonly site?: SiteDeclaration;
  }
}

/** Types the declaration of the site in `unicorne.config.ts`. */
export function site(declaration: SiteDeclaration): SiteDeclaration {
  return declaration;
}
