/**
 * `unicorne-config compat`: checks the CSS sheets of a design system against
 * its browserslist, which extends the base's (doiuse, caniuse data). Fails on
 * any finding not reviewed in `ignored` (ADR 0054).
 *
 * doiuse only knows caniuse features: it misses color-mix(), text-wrap,
 * ::backdrop inheritance, `:state()` and nested at-rules. Those are covered
 * by the manual checklist in docs/reference/support-navigateurs.mdx. Nesting
 * is lowered by Lightning CSS at build time.
 *
 * Uses doiuse as a PostCSS plugin: its CLI streams files in chunks and fails
 * on nested blocks.
 */
import { glob, readFile } from "node:fs/promises";
import { resolve } from "node:path";
import doiuse from "doiuse";
import postcss from "postcss";
import { mergeNamed } from "./named.ts";
import { settingPath, type CompatSettings } from "./settings.ts";

/** The findings the base reviewed, with why they're fine across the supported matrix. */
export const baseIgnored: Readonly<Record<string, string>> = {
  "css-display-contents":
    "Partial means some browsers drop the element's own role from the " +
    "accessibility tree. The hosts of table-cell and table-header-cell carry no " +
    "role: the <td> or <th> of their shadow root is the cell (ADR 0030).",
  "css-clip-path":
    "Partial means no shapes from external SVG files; `clip-path: inset()` " +
    "(.visually-hidden) is a basic shape, supported matrix-wide.",
  "css-masks":
    "Flagged for `clip-path` (.visually-hidden); partial support only lacks " +
    "`mask-*` longhands, which no sheet uses.",
  "css-nesting": "Lowered to flat rules by Lightning CSS at build time (build.cssTarget).",
  "css-resize":
    "iOS Safari has no resize handle: the textarea keeps its `rows` height and " +
    "scrolls (textarea.css) — harmless there.",
  "css3-cursors": "`cursor` values do nothing on touch-only iOS Safari — harmless there.",
  "intrinsic-width": "Firefox only lacks the `stretch` keyword; `fit-content` works since 94.",
  "text-decoration":
    "Flagged for other longhands; `text-decoration-skip-ink` (reset.css) is supported " +
    "matrix-wide and `auto` is its default anyway.",
};

/** The findings of the sheets of `root`: none when every feature is supported or reviewed. */
export async function compatFindings(
  root: string,
  settings: CompatSettings = {},
): Promise<string[]> {
  const ignored = mergeNamed<string>(baseIgnored, settings.ignored);
  const findings: string[] = [];
  const sheets = (settings.sheets ?? ["./src/**/*.css"]).map((sheet) => settingPath(sheet, root));
  for await (const file of glob(sheets, { cwd: root })) {
    const css = await readFile(resolve(root, file), "utf8");
    const plugin = doiuse({
      ignore: Object.keys(ignored),
      onFeatureUsage: ({ message }: { message: string }) => findings.push(message),
    });
    // `from` lets doiuse find package.json "browserslist" and name the file.
    await postcss([plugin]).process(css, { from: resolve(root, file) });
  }
  return findings;
}
