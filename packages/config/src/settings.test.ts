import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { packageFolder, settingPath } from "./settings.ts";

const root = join(import.meta.dirname, "../../..");

describe("a path of unicorne.config.ts", () => {
  it("starts from the folder of the file with `.`, and from a package as installed otherwise", () => {
    expect(settingPath("./src/**/*.css", root)).toBe(join(root, "src/**/*.css"));
    // The workspace of the monorepo: the package's own folder, not its link.
    expect(packageFolder("@unicorne/tokens", root)).toBe(join(root, "packages/tokens"));
    expect(settingPath("@unicorne/components/src/**/*.css", root)).toBe(
      join(root, "packages/components/src/**/*.css"),
    );
    expect(settingPath("yaml/package.json", root)).toBe(
      join(root, "node_modules/yaml/package.json"),
    );
    expect(() => settingPath("@acme/absent/navigation.yaml", root)).toThrow(
      "@acme/absent : ce package n'est pas installé",
    );
  });
});
