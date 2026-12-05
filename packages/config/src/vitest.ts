/**
 * The tests of the base, for a design system built on it (ADR 0054): Vitest
 * projects in Node, in a browser, and the stories with their play functions
 * and axe, in the three engines. A design system names its projects: it
 * adds one, replaces one of the defaults by its name, or removes it with
 * `null`.
 *
 * ```ts
 * import { mergeConfig } from "vitest/config";
 * import { unicorneVitest, unitProject } from "@unicorne/config/vitest";
 * import viteConfig from "./vite.config.ts";
 *
 * export default mergeConfig(
 *   viteConfig,
 *   unicorneVitest({
 *     root: import.meta.dirname,
 *     engines: ["chromium"],
 *     projects: { unit: unitProject({ include: ["src/**\/*.test.ts"] }) },
 *   }),
 * );
 * ```
 */
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { storybookTest } from "@storybook/addon-vitest/vitest-plugin";
import { playwright } from "@vitest/browser-playwright";
import type { TestProjectInlineConfiguration, ViteUserConfig } from "vitest/config";
import { mergeNamed, type Named } from "./named.ts";

/** A browser engine of Playwright. */
export type Engine = "chromium" | "firefox" | "webkit";

/** The current versions of the three engines. The oldest supported versions are only checked statically, by `unicorne-config compat`. */
export const allEngines: readonly Engine[] = ["chromium", "firefox", "webkit"];

/**
 * The engines of a run: Chromium alone when measuring coverage
 * (`COVERAGE=1`), since @vitest/coverage-v8 measures one browser. A new list
 * of instances each time: Vitest names the instances it is given.
 */
export function instancesOf(engines: readonly Engine[] = allEngines) {
  return (process.env.COVERAGE ? (["chromium"] as const) : engines).map((browser) => ({ browser }));
}

/** The setup of the stories' project, at the root of this package (storybook/vitest-setup.js). */
const storiesSetup = fileURLToPath(new URL("../storybook/vitest-setup.js", import.meta.url));

/** Tests in Node: functions without DOM, plugins, documentation tools. */
export function unitProject(
  test: TestProjectInlineConfiguration["test"],
): TestProjectInlineConfiguration {
  return { extends: true, test: { name: "unit", environment: "node", ...test } };
}

/** Tests in a browser, Chromium by default: logic that needs a real DOM. */
export function browserProject(
  test: TestProjectInlineConfiguration["test"],
  engines: readonly Engine[] = ["chromium"],
): TestProjectInlineConfiguration {
  return {
    extends: true,
    test: {
      name: "browser",
      ...test,
      browser: {
        enabled: true,
        headless: true,
        provider: playwright(),
        instances: instancesOf(engines),
      },
    },
  };
}

export interface StorybookProjectOptions {
  /** The folder of the Storybook config: `.storybook`, from the root. */
  readonly configDir: string;
  readonly engines?: readonly Engine[];
}

/**
 * The stories, each one a test: its play function, and axe, whose any
 * violation fails it (`a11y.test: "error"`, in the preview). The plugin
 * applies the `viteFinal` of the Storybook config (`unicorneMain()`): its
 * alias and its documents.
 */
export function storybookProject({
  configDir,
  engines,
}: StorybookProjectOptions): TestProjectInlineConfiguration {
  return {
    extends: true,
    plugins: [storybookTest({ configDir })],
    optimizeDeps: {
      // Imported by the preview's actions. The plugin pre-bundles
      // storybook/preview-api and storybook/test, not this one: Vite
      // discovers it mid-run on a stale cache and reloads the iframes.
      include: ["storybook/actions"],
    },
    test: {
      name: "storybook",
      browser: {
        enabled: true,
        headless: true,
        provider: playwright(),
        instances: instancesOf(engines),
      },
      setupFiles: [storiesSetup],
    },
  };
}

export interface UnicorneVitestOptions {
  /** The folder of the design system. */
  readonly root: string;
  /** The engines of the stories, and of the projects that use the default. */
  readonly engines?: readonly Engine[];
  /** What `COVERAGE=1` measures: globs, from the root. */
  readonly coverage?: { readonly include: readonly string[]; readonly exclude?: readonly string[] };
  /**
   * The projects, by name, over the default `storybook` project: a new name
   * adds a project, `storybook` replaces it, and `null` removes it.
   */
  readonly projects?: Named<TestProjectInlineConfiguration>;
}

/** The test config of a design system, to merge over its Vite config with `mergeConfig()`. */
export function unicorneVitest({
  root,
  engines,
  coverage,
  projects,
}: UnicorneVitestOptions): ViteUserConfig {
  return {
    test: {
      coverage: {
        provider: "v8",
        include: [...(coverage?.include ?? ["src/**/*.ts"])],
        exclude: [
          "**/*.stories.ts",
          "**/*.test.ts",
          "**/*.setup.ts",
          "**/*.d.ts",
          ...(coverage?.exclude ?? []),
        ],
        reporter: ["text", "html"],
        reportsDirectory: "coverage",
      },
      projects: Object.values(
        mergeNamed<TestProjectInlineConfiguration>(
          { storybook: storybookProject({ configDir: resolve(root, ".storybook"), engines }) },
          projects,
        ),
      ),
    },
  };
}
