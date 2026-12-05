import { describe, expect, it } from "vitest";
import { mergeNamed } from "./named.ts";

describe("mergeNamed", () => {
  it("adds a new name, replaces a known one, and removes one with null", () => {
    expect(mergeNamed({ a: 1, b: 2, c: 3 }, { b: 20, c: null, d: 4 })).toEqual({
      a: 1,
      b: 20,
      d: 4,
    });
  });

  it("keeps the order of the base, then of the new names", () => {
    expect(Object.keys(mergeNamed({ a: 1, b: 2 }, { c: 3, a: 10 }))).toEqual(["a", "b", "c"]);
  });

  it("returns the base without overrides", () => {
    expect(mergeNamed({ a: 1 })).toEqual({ a: 1 });
  });
});
