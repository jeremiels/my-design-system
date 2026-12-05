/**
 * The format of the base (ADR 0054): oxfmt's defaults, and the folders it
 * leaves alone. oxfmt has no `extends`: a design system spreads it in its
 * `oxfmt.config.ts`, then overrides any option.
 *
 * ```ts
 * import unicorne from "@unicorne/config/oxfmt";
 *
 * export default { ...unicorne, ignorePatterns: [...unicorne.ignorePatterns, "src/icons/**"] };
 * ```
 */
export default {
  // The skills installed from another repository (skills-lock.json).
  ignorePatterns: [".agents/**"],
};
