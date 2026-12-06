import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { dsdsFiles } from "./dsds.ts";

const root = join(import.meta.dirname, "../../..");

describe("dsdsFiles", () => {
  it("follows the refs of the root documents, once each, in the packages as installed", async () => {
    const files = await dsdsFiles(root, [
      "@unicorne/components/design-system.dsds.yaml",
      "./packages/tokens/src/tokens.dsds.yaml",
    ]);
    expect(files[0]).toBe("packages/components/design-system.dsds.yaml");
    expect(files).toContain("packages/components/src/components/button/button.dsds.yaml");
    expect(files).toContain("packages/tokens/src/semantic/color.dsds.yaml");
    expect(new Set(files).size).toBe(files.length);
  });
});
