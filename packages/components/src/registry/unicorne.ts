import { designSystem, type DesignSystem } from "./design-system.js";

/**
 * The base itself, under its `u` prefix, with its whole catalog and its
 * icons: what its own documentation site and its demos register. Declaring
 * it registers nothing (ADR 0006): `await unicorne.define(Button)`
 * registers `u-button` and the components it renders.
 */
export const unicorne: DesignSystem = /* @__PURE__ */ designSystem({ prefix: "u" });
