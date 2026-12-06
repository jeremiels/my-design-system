// The base has no config a design system can't get (ADR 0054): each config
// file at the root of the monorepo extends @unicorne/config or imports it. A
// config added without the package fails here.
import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const root = join(import.meta.dirname, "../../..");
const read = (path: string) => readFile(join(root, path), "utf8");

/** How each config file of the root takes the base's tools. */
const configs: Record<string, (text: string) => boolean> = {
  "tsconfig.json": (text) => text.includes('"extends": "@unicorne/config/tsconfig.json"'),
  "oxlint.config.ts": (text) => text.includes('from "@unicorne/config/oxlint"'),
  "oxfmt.config.ts": (text) => text.includes('from "@unicorne/config/oxfmt"'),
  "vite.config.ts": (text) => text.includes('from "@unicorne/config/vite"'),
  "vitest.config.ts": (text) => text.includes('from "@unicorne/config/vitest"'),
  ".storybook/main.ts": (text) => text.includes('from "@unicorne/config/storybook"'),
  ".storybook/preview.ts": (text) => text.includes('from "@unicorne/config/storybook/preview"'),
  "unicorne.config.ts": (text) => text.includes('from "@unicorne/config"'),
  "package.json": (text) =>
    JSON.stringify(JSON.parse(text).browserslist) ===
    JSON.stringify(["extends @unicorne/config/browserslist-config"]),
  ".github/workflows/ci.yml": (text) =>
    text.includes("uses: ./.github/workflows/design-system.yml"),
  ".github/workflows/site.yml": (text) =>
    text.includes("uses: ./.github/workflows/publish-site.yml"),
};

/**
 * The base's own files, which a design system writes for itself: an editor
 * setting, and the version of Node its CI reads (`node-version-file`).
 */
const own = [".editorconfig", ".nvmrc"];

/** A file of a tool's config, at the root or in .storybook/. */
const CONFIG =
  /^(\.[\w-]+rc(\.\w+)?|[\w-]+\.config\.\w+|tsconfig(\.[\w-]+)?\.json|\.editorconfig|\.nvmrc|\.browserslistrc)$/;

describe("the config files of the monorepo", () => {
  it.each(Object.entries(configs))(
    "%s takes the base's tools from @unicorne/config",
    async (file, check) => {
      expect(check(await read(file))).toBe(true);
    },
  );

  it("are all listed here", async () => {
    const files = [
      ...(await readdir(root)).filter((name) => CONFIG.test(name) && name !== ".npmrc"),
      ...(await readdir(join(root, ".storybook")))
        .filter((name) => name.endsWith(".ts") && !name.endsWith(".test.ts"))
        .map((name) => `.storybook/${name}`),
    ];
    expect(files.filter((file) => !(file in configs) && !own.includes(file))).toEqual([]);
  });
});
