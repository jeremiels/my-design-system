import { resolve } from "node:path";

/**
 * The stories import the preview of the Storybook that shows them (CSF
 * Factories): `import preview from "#.storybook/preview"`. The base's
 * stories, replayed by a design system, import its own (ADR 0054).
 */
export function storybookAlias(configDir: string) {
  return { find: /^#\.storybook\//, replacement: `${resolve(configDir)}/` };
}
