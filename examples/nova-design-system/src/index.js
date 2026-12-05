/**
 * Nova's design system (ADR 0006 of the base): a few of the base's
 * components, with the base's icons and texts. Declaring it registers nothing.
 */
import { designSystem } from "@unicorne/components";

export const nova = designSystem({
  prefix: "nova",
  catalog: ["button", "alert", "modal", "icon", "spinner"],
  version: "0.0.0",
});
