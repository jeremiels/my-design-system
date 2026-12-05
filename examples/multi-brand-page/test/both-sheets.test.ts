// Each brand loads its whole sheet: the base's tokens twice, 0.0.0 then
// 2.0.0, in the same layer and on the same selectors (`:root, [data-brand]`).
// The last one loaded wins, for both brands.
import "@acme/design-system/styles.css";
import "@nova/design-system/styles.css";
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

describe("Both brands with their whole sheet", () => {
  it("registers each brand's components from its own copy of the base", () => {
    expect(baseOf("acme-button")).toBe("0.0.0");
    expect(baseOf("nova-button")).toBe("2.0.0");
  });

  it("gives each brand's button its background", () => {
    expect(background(get("acme-button"))).toBe(ACME_ACTION);
    expect(background(get("acme-in-nova"))).toBe(ACME_ACTION);
    expect(background(get("nova-button"))).toBe(NOVA_ACTION);
  });

  it("gives Nova's components the values of their version", () => {
    expect(radius(get("nova-alert"))).toBe(RADIUS_2);
  });

  // The base's tokens of 2.0.0, loaded last, change ACME's.
  it.fails("keeps ACME's values", () => {
    expect(radius(get("acme-alert"))).toBe(RADIUS_0);
  });
});
