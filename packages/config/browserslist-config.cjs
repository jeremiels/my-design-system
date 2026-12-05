// The browsers the base supports (docs/reference/support-navigateurs.mdx,
// ADR 0011): JS and CSS are lowered to them, and `unicorne-config compat`
// checks the sheets against them. A design system extends it in its
// package.json: `"browserslist": ["extends @unicorne/config/browserslist-config"]`,
// then adds or removes queries after it (ADR 0054).
module.exports = [
  "chrome >= 111",
  "edge >= 111",
  "and_chr >= 111",
  "samsung >= 22",
  "opera >= 97",
  "op_mob >= 75",
  "firefox >= 115",
  "and_ff >= 115",
  "safari >= 16.4",
  "ios_saf >= 16.4",
  "Firefox ESR",
];
