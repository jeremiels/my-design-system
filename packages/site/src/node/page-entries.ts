/**
 * The scripts of the pages (ADR 0041, D8): one entry per set of needs. An
 * entry registers the components of a page's tags with the design system's
 * `define()`, its overrides and its icons, then loads the page's scripts.
 * The pages that need the same share it; Vite splits what entries share.
 */
import { createHash } from "node:crypto";
import type { PageNeeds } from "./render.ts";

/** The virtual id of a page's entry: `virtual:unicorne-site-page/3f2a9c1b`. */
export const PAGE_ENTRY = "virtual:unicorne-site-page/";

/** Where the module of the components keeps what an entry imports, by export name. */
export interface ComponentExports {
  /** The export of the design system whose prefix the site renders: `acme`. */
  readonly designSystem: string;
  /** The export of each component class, by component name: `button` → `Button`. */
  readonly classes: ReadonlyMap<string, string>;
}

/** What `define()` takes: a component class, named by its static `componentName`. */
const componentNameOf = (value: unknown): string | undefined => {
  const name =
    typeof value === "function" ? (value as { componentName?: unknown }).componentName : undefined;
  return typeof name === "string" && name ? name : undefined;
};

const isDesignSystem = (value: unknown, prefix: string): boolean =>
  typeof value === "object" &&
  value !== null &&
  (value as { prefix?: unknown }).prefix === prefix &&
  typeof (value as { define?: unknown }).define === "function";

/**
 * The design system of a module, and its component classes: the module of
 * `components` exports both, as `@acme/design-system` exports `acme`,
 * `Button` and `AcmeCard`.
 */
export function componentExports(
  module: Readonly<Record<string, unknown>>,
  prefix: string,
  specifier: string,
): ComponentExports {
  const designSystem = Object.keys(module).find((name) => isDesignSystem(module[name], prefix));
  if (!designSystem) {
    throw new Error(
      `${specifier} : ce module n'exporte aucun design system de préfixe « ${prefix} », ` +
        `déclaré par designSystem({ prefix: "${prefix}" }).`,
    );
  }
  const classes = new Map<string, string>();
  for (const [name, value] of Object.entries(module)) {
    const component = componentNameOf(value);
    if (component && !classes.has(component)) {
      classes.set(component, name);
    }
  }
  return { designSystem, classes };
}

/** The entries of a site's pages, by id: the build bundles each, `dev` serves each. */
export class PageEntries {
  /** The exports of the components module, once the render server has loaded it. */
  exports: ComponentExports | undefined;
  readonly #needs = new Map<string, PageNeeds>();

  /** The id of the entry of a page: the same for every page that needs the same. */
  id(needs: PageNeeds): string {
    const key = createHash("sha256").update(JSON.stringify(needs)).digest("hex").slice(0, 8);
    this.#needs.set(key, needs);
    return `${PAGE_ENTRY}${key}`;
  }

  /** What the entry of an id loads; `undefined` for an id no page gave. */
  needs(id: string): PageNeeds | undefined {
    return id.startsWith(PAGE_ENTRY) ? this.#needs.get(id.slice(PAGE_ENTRY.length)) : undefined;
  }
}

export interface PageEntrySource {
  /** The module of the components, as the site declares it: `@acme/design-system`. */
  readonly components?: string;
  readonly exports?: ComponentExports;
  /** Lit's hydration support: imported before any component. */
  readonly hydrate: string;
  /** The specifier a script is imported by: this package's own resolved from it. */
  readonly script: (specifier: string) => string;
  /** Lines added at the end: `dev`'s reload. */
  readonly tail?: readonly string[];
}

/** The source of a page's entry. */
export function pageEntrySource(needs: PageNeeds, source: PageEntrySource): string {
  const json = JSON.stringify;
  const lines = [`import ${json(source.hydrate)};`];
  const exports = source.exports;
  const classes =
    exports && source.components
      ? needs.components.flatMap((name) => {
          const exported = exports.classes.get(name);
          return exported ? [exported] : [];
        })
      : [];
  if (exports && source.components && classes.length > 0) {
    const imported = [
      `${exports.designSystem} as designSystem`,
      ...classes.map((name, i) => `${name} as c${i}`),
    ];
    lines.push(`import { ${imported.join(", ")} } from ${json(source.components)};`);
  }
  // Imports run first, whatever their place: the scripts need no component.
  lines.push(...needs.scripts.map((script) => `import ${json(source.script(script))};`));
  if (classes.length > 0) {
    lines.push(`void designSystem.define(${classes.map((_, i) => `c${i}`).join(", ")});`);
  }
  return [...lines, ...(source.tail ?? [])].join("\n");
}
