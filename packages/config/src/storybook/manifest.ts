/**
 * The Custom Elements Manifest a design system's Storybook reads: the base's
 * declarations under its prefix, then its own, which replace them by tag
 * (ADR 0054). Its manifest documents its own classes only: the base's stay in
 * `@unicorne/components/custom-elements.json`.
 */

export interface Declaration {
  name: string;
  tagName?: string;
  events?: { name: string }[];
  [key: string]: unknown;
}

export interface Manifest {
  schemaVersion?: string;
  modules: { path?: string; declarations?: Declaration[]; [key: string]: unknown }[];
  [key: string]: unknown;
}

/** The prefix of the base's tags, in its manifest. */
const BASE = "u-";

/**
 * One manifest for the tags of `prefix`: the declarations of `base` with
 * their tags under `prefix`, then those of `own`. A tag `own` declares
 * (`acme-button`, ACME's override of the button) leaves out the base's.
 */
export function mergeManifests(prefix: string, base: Manifest, ...own: Manifest[]): Manifest {
  const declared = new Set(
    own.flatMap((manifest) =>
      manifest.modules.flatMap((module) =>
        (module.declarations ?? []).flatMap((declaration) => declaration.tagName ?? []),
      ),
    ),
  );
  const retag = (tagName: string) => `${prefix}-${tagName.slice(BASE.length)}`;
  const modules = base.modules.map((module) => ({
    ...module,
    declarations: (module.declarations ?? [])
      .map((declaration) =>
        declaration.tagName?.startsWith(BASE)
          ? { ...declaration, tagName: retag(declaration.tagName) }
          : declaration,
      )
      .filter(
        (declaration) => !own.length || !declaration.tagName || !declared.has(declaration.tagName),
      ),
  }));
  return { ...base, modules: [...modules, ...own.flatMap((manifest) => manifest.modules)] };
}
