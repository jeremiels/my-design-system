// The format of the base (ADR 0054 of the base). oxfmt has no `extends`:
// ACME spreads it, and would override any option after it.
import unicorne from "@unicorne/config/oxfmt";

export default { ...unicorne };
