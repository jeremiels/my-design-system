import { describe, expect, it } from "vitest";
import { mergeManifests, type Manifest } from "./manifest.ts";

const base: Manifest = {
  modules: [
    { path: "button.js", declarations: [{ name: "Button", tagName: "u-button" }] },
    { path: "alert.js", declarations: [{ name: "Alert", tagName: "u-alert" }, { name: "helper" }] },
  ],
};
const brand: Manifest = {
  modules: [
    { path: "acme-button.js", declarations: [{ name: "AcmeButton", tagName: "acme-button" }] },
  ],
};

const tags = (manifest: Manifest) =>
  manifest.modules.flatMap((module) =>
    (module.declarations ?? []).map(({ name, tagName }) => `${name}:${tagName}`),
  );

describe("mergeManifests", () => {
  it("puts the base's tags under the prefix, and lets the design system's replace them", () => {
    expect(tags(mergeManifests("acme", base, brand))).toEqual([
      "Alert:acme-alert",
      "helper:undefined",
      "AcmeButton:acme-button",
    ]);
  });

  it("keeps the base's manifest as is under its own prefix", () => {
    expect(tags(mergeManifests("u", base))).toEqual([
      "Button:u-button",
      "Alert:u-alert",
      "helper:undefined",
    ]);
  });
});
