// The base's stories play under the prefix of any design system (ADR 0054):
// a tag they write outside `html`, `css()` or `tag()` would stay `u-` in a
// design system's Storybook, and its story would test nothing of it.
import { glob, readFile } from "node:fs/promises";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const root = join(import.meta.dirname, "../../components/src/components");
const files: string[] = [];
for await (const file of glob("*/*.stories.ts", { cwd: root })) {
  files.push(file);
}

/** A string literal that starts with a tag of the base: `"u-button"`, `'u-tabs > u-tab'`. */
const BARE_TAG = /(?<!(?:css|tag)\()(["'])u-[a-z][^"'\n]*\1/g;

/** Where a literal names an event of the base, which every design system shares. */
const EVENT = /(?:add|remove)EventListener\($/;

describe.each(files)("%s", (file) => {
  it("writes the base's tags through the helpers of the stories", async () => {
    const source = await readFile(join(root, file), "utf8");
    const bare = [...source.matchAll(BARE_TAG)]
      .filter((match) => !EVENT.test(source.slice(0, match.index)))
      .map(([literal]) => literal);
    expect(bare).toEqual([]);
  });

  it("imports html from the helpers, not from Lit", async () => {
    const source = await readFile(join(root, file), "utf8");
    expect(source).not.toMatch(/import \{[^}]*\bhtml\b[^}]*\} from "lit"/);
  });
});
