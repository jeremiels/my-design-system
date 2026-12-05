// The page of ADR 0013 (D4): ACME's sheet for the page, and Nova's theme.css
// alone for its zone. The base's tokens are then ACME's copy, 0.0.0: Nova's
// components, on 2.0.0, read tokens of another version.
import "@acme/design-system/styles.css";
import "@nova/design-system/theme.css";
import "@acme/design-system/define";
import "@nova/design-system/define";
import { describe, expect, it } from "vitest";
import {
  ACME_ACTION,
  NOVA_ACTION,
  RADIUS_0,
  RADIUS_2,
  background,
  baseOf,
  radius,
  renderPage,
} from "./page.ts";

const get = await renderPage();

describe("Nova as a guest zone, with its theme.css", () => {
  it("registers each brand's components from its own copy of the base", () => {
    expect(baseOf("acme-button")).toBe("0.0.0");
    expect(baseOf("nova-button")).toBe("2.0.0");
    expect(baseOf("nova-modal")).toBe("2.0.0");
  });

  it("renders each brand's inner components under its own prefix", () => {
    expect(get("acme-modal").shadowRoot.querySelector("acme-button")).not.toBeNull();
    expect(get("nova-modal").shadowRoot.querySelector("nova-button")).not.toBeNull();
    expect(get("nova-modal").shadowRoot.querySelector("acme-button")).toBeNull();
  });

  it("loads one copy of Lit", () => {
    expect((globalThis as { litElementVersions?: string[] }).litElementVersions).toHaveLength(1);
  });

  it("keeps ACME's values, on the page and inside the Nova zone", () => {
    expect(background(get("acme-button"))).toBe(ACME_ACTION);
    expect(background(get("acme-in-nova"))).toBe(ACME_ACTION);
    expect(radius(get("acme-alert"))).toBe(RADIUS_0);
  });

  // Nova's button reads --u-color-action-fill, which the base's tokens of
  // 0.0.0 don't declare: its background is transparent.
  it.fails("gives Nova's button its background", () => {
    expect(background(get("nova-button"))).toBe(NOVA_ACTION);
  });

  // Nova's alert reads --u-radius-md from the base's tokens of 0.0.0.
  it.fails("gives Nova's components the values of their version", () => {
    expect(radius(get("nova-alert"))).toBe(RADIUS_2);
  });
});
