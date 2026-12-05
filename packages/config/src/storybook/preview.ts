/**
 * The preview of the base's Storybook, for any design system (ADR 0054):
 * its components' API from its manifest, in autodocs and controls; their
 * documented events in the Actions panel; their DSDS guidelines on their
 * page; axe on every story; and the base's stories under its prefix. A
 * design system spreads it into `definePreview()`, after loading its styles
 * and registering its components, and overrides any parameter:
 *
 * ```ts
 * import { definePreview } from "@storybook/web-components-vite";
 * import { unicornePreview } from "@unicorne/config/storybook/preview";
 *
 * const base = unicornePreview({ prefix: "acme", manifests: [socle, acme], dsds });
 * export default definePreview({ ...base, parameters: { ...base.parameters, layout: "centered" } });
 * ```
 */
/// <reference path="../../storybook/ambient.d.ts" preserve="true" />
import addonA11y from "@storybook/addon-a11y";
import addonDocs from "@storybook/addon-docs";
import * as manifestArgTypes from "@storybook/web-components/entry-preview-argtypes";
import { setCustomElementsManifest } from "@storybook/web-components-vite";
import { setEventsManifest, withComponentEvents } from "./actions.ts";
import { configureGuidelines, type ComponentEntry } from "./guidelines.ts";
import { mergeManifests, type Manifest } from "./manifest.ts";
import { setStoryPrefix } from "./stories.ts";
import { DocumentationPage } from "./template.ts";

export { mergeManifests, type Manifest } from "./manifest.ts";

export interface UnicornePreviewOptions {
  /** The prefix the design system registers its components under: `acme`. */
  readonly prefix: string;
  /**
   * The manifests: the base's first, whose tags take the prefix, then the
   * design system's, whose declarations replace the base's by tag.
   */
  readonly manifests: readonly [Manifest, ...Manifest[]];
  /** The DSDS entries of the components (`virtual:unicorne/dsds`, from `unicorneMain({ dsds })`). */
  readonly dsds?: readonly ComponentEntry[];
  /** The command that checks the usage rules, named on the pages: `acme`. */
  readonly cli?: string;
  /** Whether the pages show the rules for the base's contributors: in the base's Storybook only. */
  readonly contributorRules?: boolean;
}

/** The project annotations of a design system's Storybook. */
export function unicornePreview({
  prefix,
  manifests: [base, ...own],
  dsds = [],
  cli,
  contributorRules = false,
}: UnicornePreviewOptions) {
  const manifest = mergeManifests(prefix, base, ...own);
  setStoryPrefix(prefix);
  // Attributes, properties, slots, parts, CSS custom properties and events in
  // autodocs and controls (ADR 0001, D5).
  setCustomElementsManifest(manifest);
  setEventsManifest(manifest);
  configureGuidelines({ entries: dsds, prefix, cli, contributorRules });
  return {
    decorators: [withComponentEvents],
    parameters: {
      options: {
        // Diátaxis order (docs/reference/charte-de-redaction.mdx).
        storySort: {
          order: [
            "Documentation",
            ["Premiers pas", "Guides", "Référence", "Explication", "ADR"],
            "Components",
          ],
        },
      },
      controls: {
        matchers: {
          color: /(background|color)$/i,
          date: /Date$/i,
        },
      },
      docs: {
        page: DocumentationPage,
        toc: true as const,
        // Expands the source code block by default for every story.
        canvas: { sourceState: "shown" as const },
      },
      a11y: {
        // Any axe violation fails the story's test, in every engine.
        test: "error" as const,
      },
    },
    // definePreview() (CSF Factories) only composes the framework's
    // entry-preview and entry-preview-docs: without entry-preview-argtypes,
    // autodocs and controls ignore the Custom Elements Manifest.
    addons: [addonA11y(), addonDocs(), manifestArgTypes],
  };
}
