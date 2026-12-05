/**
 * The usage guidelines of a component's docs page, in Markdown, from its
 * DSDS document (ADR 0040). The documents are those of the design system
 * whose Storybook shows the page: the base's, then its own, which replace
 * the base's by `id` (`unicorneMain({ dsds })`, ADR 0054). The API stays in
 * the Custom Elements Manifest.
 */

export type Level = "must" | "should" | "may" | "should-not" | "must-not";

export interface Pointer {
  to?: string;
  href?: string;
  role?: string;
  note?: string;
}

export interface GuidelineItem {
  level?: Level;
  statement?: string;
  checkedBy?: "automated" | "assisted" | "manual";
  checks?: (Pointer | string)[];
  alternatives?: (Pointer | string)[];
  $extensions?: { "dev.unicorne"?: { audience?: "contributors" } };
}

export interface Section {
  kind: string;
  for: "all" | "human" | "agent";
  framing?: "when-to-use" | "how-to-use";
  title?: string;
  items?: GuidelineItem[];
}

export interface Trait {
  traitType: "variant" | "state";
  kind: "boolean" | "enum";
  id: string;
  description: string;
  values?: { id: string; description: string }[];
}

export interface ComponentEntry {
  kind: "component";
  id: string;
  name: string;
  description: string;
  sections?: Section[];
  traits?: Trait[];
  refs?: Pointer[];
  specs?: (Pointer | string)[];
  sourceFiles?: { platform: string; file: Pointer | string }[];
}

export interface GuidelinesOptions {
  /** The DSDS entries of the design system's components. A later entry replaces an earlier one with the same `id`. */
  readonly entries: readonly ComponentEntry[];
  /** The prefix of its tags: `acme`. */
  readonly prefix: string;
  /** The command that checks the rules (ADR 0040): `acme`. */
  readonly cli?: string;
  /**
   * Whether the page shows the rules for the contributors of the base
   * (`$extensions: { dev.unicorne: { audience: contributors } }`): in the
   * base's Storybook only. A design system's pages leave them out.
   */
  readonly contributorRules?: boolean;
}

let options: GuidelinesOptions = { entries: [], prefix: "u" };
let entries = new Map<string, ComponentEntry>();

/** Sets the documents and the design system the pages show. Called by `unicornePreview()`. */
export function configureGuidelines(value: GuidelinesOptions): void {
  options = value;
  entries = new Map(value.entries.map((entry) => [entry.id, entry]));
}

const LEVELS: Record<Level, string> = {
  must: "Obligatoire",
  should: "Recommandé",
  may: "Possible",
  "should-not": "Déconseillé",
  "must-not": "Interdit",
};

/**
 * `<dsds:id>` shows the target's name and `[text](dsds:id)` its text: a
 * `dsds:` URL is never output as a link (DSDS, Specification).
 */
function resolveLinks(markdown: string): string {
  return markdown
    .replace(/<dsds:([^>]+)>/g, (_, id: string) => `**${entries.get(id)?.name ?? id}**`)
    .replace(/\[([^\]]+)\]\(dsds:[^)]+\)/g, "$1");
}

const pointerText = (pointer: Pointer | string) =>
  typeof pointer === "string" ? pointer : (pointer.href ?? pointer.to ?? "");

/**
 * A check, as the docs page names it: a file, or a rule of the design
 * system's `check` for a `lint-rule` (`npm:@unicorne/catalog#required-attribute`, ADR 0040).
 */
function checkText(check: Pointer | string): string {
  if (typeof check !== "string" && check.role === "lint-rule" && check.href?.includes("#")) {
    return `\`${options.cli ?? "unicorne"} check\` (\`${check.href.split("#")[1]}\`)`;
  }
  return `\`${pointerText(check).replace(/^(\.\.?\/)+/, "")}\``;
}

const forContributors = (item: GuidelineItem) =>
  item.$extensions?.["dev.unicorne"]?.audience === "contributors";

/**
 * The guidelines of the component `tag` (`acme-button`), in Markdown, for a
 * docs page: every section but those `for: agent`, which DSDS keeps out of
 * what people read. Empty when the component has no DSDS document.
 */
export function guidelinesMarkdown(tag: string | undefined): string {
  const entry = tag?.startsWith(`${options.prefix}-`)
    ? entries.get(tag.slice(options.prefix.length + 1))
    : undefined;
  if (!entry) {
    return "";
  }
  const guidelines = (entry.sections ?? [])
    .filter((section) => section.kind === "guidelines" && section.for !== "agent")
    .map((section) => ({
      section,
      items: (section.items ?? []).filter(
        (item) => options.contributorRules || !forContributors(item),
      ),
    }))
    .filter(({ items }) => items.length > 0)
    .map(({ section, items }) => {
      const title =
        section.framing === "when-to-use" ? "Quand l'utiliser" : (section.title ?? "Règles");
      const lines = items.map((item) => {
        const checks = item.checks?.length
          ? ` _Vérifié par ${item.checks.map(checkText).join(", ")}._`
          : "";
        return `- **${LEVELS[item.level ?? "should"]} :** ${resolveLinks(item.statement ?? "")}${checks}`;
      });
      return `## ${title}\n\n${lines.join("\n")}`;
    });
  const traits = (entry.traits ?? []).map((trait) => {
    const values = (trait.values ?? []).map(
      (value) => `  - \`${value.id}\` : ${resolveLinks(value.description)}`,
    );
    return [`- \`${trait.id}\` : ${resolveLinks(trait.description)}`, ...values].join("\n");
  });
  if (traits.length) {
    guidelines.push(`## Sens des valeurs\n\n${traits.join("\n")}`);
  }
  return guidelines.join("\n\n");
}
