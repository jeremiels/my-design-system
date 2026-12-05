// The stories as Vitest tests (`storybookProject()`, ADR 0054): the project
// annotations of the Storybook's own preview, through the alias its stories
// import it by (src/storybook/alias.ts). Plain JavaScript: the preview is
// the design system's, which this package can't type.
import { beforeAll } from "vitest";
import preview from "#.storybook/preview";

// No visual regression in the base: it is a proof of concept. The final
// version compares the stories in Chromatic.
beforeAll(preview.composed.beforeAll);
