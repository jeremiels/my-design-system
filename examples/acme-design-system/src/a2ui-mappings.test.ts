// ACME's own tests, in Node (vitest.config.ts, the `unit` project).
import { describe, expect, it } from "vitest";
import { acmeCatalogId, acmeMappings } from "./a2ui-mappings.ts";
import { catalog } from "./brand.ts";

describe("ACME's A2UI mappings", () => {
  it("map ACME's components only", () => {
    const components = Object.values(acmeMappings).flatMap((mapping) =>
      mapping && "component" in mapping ? [mapping.component] : [],
    );
    expect(components).toEqual(["card"]);
    for (const component of components) {
      expect(catalog).toContain(component);
    }
  });

  it("name a catalog ID with its version", () => {
    expect(acmeCatalogId).toMatch(/\/v\d+\/catalog\.json$/);
  });
});
