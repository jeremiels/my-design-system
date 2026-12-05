/**
 * The convention of the base for a list a design system extends by name
 * (ADR 0054), as `createCli({ commands })` (ADR 0039): a new name adds an
 * item, a known name replaces it, and `null` removes it.
 */
export type Named<T> = Readonly<Record<string, T | null | undefined>>;

/** `base`, with `overrides` applied: added, replaced or removed by name, in the order of `base` then of the new names. */
export function mergeNamed<T>(base: Named<T>, overrides: Named<T> = {}): Record<string, T> {
  const merged: Record<string, T> = {};
  for (const [name, value] of Object.entries({ ...base, ...overrides })) {
    if (value !== null && value !== undefined) {
      merged[name] = value;
    }
  }
  return merged;
}
