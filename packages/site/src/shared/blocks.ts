/**
 * The blocks of a page outside DSDS (ADR 0041, D9): a section of a
 * namespaced kind, as `dev.unicorne.callout`, that the site draws and the
 * editor edits by its fields. The command and the MCP server leave it out.
 *
 * A design system adds a block, replaces one by its name, or removes one
 * with `null`, as `createCli({ commands })`, in a module the site loads
 * (`SiteOptions.blocks`). Without Node API: the site draws a block in Node,
 * the editor's preview in the browser.
 */
import { nothing, type TemplateResult } from "lit";
import { html, unsafeStatic, type StaticValue } from "lit/static-html.js";
import type { SiteContext } from "./templates.ts";

/** A field of a block: a value of the first item of its DSDS section. */
export interface BlockField {
  /** Its key in the item: `body`. */
  readonly name: string;
  /** Its label in the editor: « Texte ». */
  readonly label: string;
  /** `text`: one line; `markdown`: several, in Markdown; `choice`: one of `options`. */
  readonly type: "text" | "markdown" | "choice";
  /** The values of a `choice`, and their labels. */
  readonly options?: readonly { readonly value: string; readonly label: string }[];
  /** Whether the editor saves the block without it. */
  readonly required?: boolean;
  /** Its value in a new block; the first option of a `choice` by default. */
  readonly default?: string;
  /** What to write, under its label. */
  readonly hint?: string;
}

/** What a block's template draws with: the site's own Lit, and the design system's tags. */
export interface BlockTools {
  /** Lit's static `html`, for the tags `tag()` gives: the module of a block imports types only. */
  readonly html: typeof html;
  /** The tag of a component of the design system: `tag("card")` is `acme-card`. */
  tag(name: string): StaticValue;
  /** Markdown, as the site renders a body: its links and its images. */
  markdown(source: string): TemplateResult;
  readonly context: SiteContext;
}

/** A block outside DSDS. */
export interface SiteBlock {
  /** The kind of its DSDS section, namespaced: `dev.unicorne.callout`, `acme.highlight`. */
  readonly kind: string;
  /** Its name in the editor's `/` menu: « Encadré ». */
  readonly label: string;
  readonly fields: readonly BlockField[];
  /** The block in a page, from the values of its fields. */
  render(values: Readonly<Record<string, string>>, tools: BlockTools): TemplateResult;
  /**
   * The scripts a page that shows the block loads in the browser, by package
   * specifier: `@acme/design-system/site-carousel`. Its components need none:
   * the page registers those of its tags.
   */
  readonly scripts?: readonly string[];
}

/** Blocks by name: a block to add or to replace, `null` to remove one. */
export type SiteBlocks = Readonly<Record<string, SiteBlock | null>>;

/** The base's blocks. */
export const socleBlocks = {
  /** A box of important information: a `notice`, read as content, not announced. */
  callout: {
    kind: "dev.unicorne.callout",
    label: "Encadré",
    fields: [
      {
        name: "tone",
        label: "Nature",
        type: "choice",
        options: [
          { value: "information", label: "Information" },
          { value: "warning", label: "Avertissement" },
          { value: "danger", label: "Danger" },
        ],
      },
      {
        name: "body",
        label: "Texte",
        type: "markdown",
        required: true,
        hint: "Sa nature d'abord : « Information : », « Attention : ».",
      },
    ],
    render: (values, { html, tag, markdown }) =>
      html`<${tag("notice")} class="site-callout" variant=${values.tone || "information"}
        >${markdown(values.body ?? "")}</${tag("notice")}
      >`,
  },
} satisfies SiteBlocks;

/** The blocks of a site, by kind: the base's, then each layer over them, by name. */
export function mergeBlocks(...layers: readonly SiteBlocks[]): ReadonlyMap<string, SiteBlock> {
  const byName = new Map<string, SiteBlock>(Object.entries(socleBlocks));
  for (const layer of layers) {
    for (const [name, block] of Object.entries(layer)) {
      if (block) {
        byName.set(name, block);
      } else {
        byName.delete(name);
      }
    }
  }
  return new Map([...byName.values()].map((block) => [block.kind, block]));
}

/** The values of a block, from the first item of its section: a field it lacks is empty. */
export function blockValues(
  block: SiteBlock,
  item: Readonly<Record<string, unknown>> | undefined,
): Record<string, string> {
  return Object.fromEntries(
    block.fields.map(({ name }) => {
      const value = item?.[name];
      return [name, typeof value === "string" ? value : String(value ?? "")];
    }),
  );
}

/** The first item of a new block: the default of each field that has one. */
export function newBlockItem(block: SiteBlock): Record<string, string> {
  return Object.fromEntries(
    block.fields.flatMap((field) => {
      const value = field.default ?? (field.type === "choice" ? field.options?.[0]?.value : "");
      return value ? [[field.name, value]] : [];
    }),
  );
}

/**
 * A block section of a page, drawn by the block of its kind. A kind no
 * block draws shows nothing: the page stays readable.
 */
export function renderBlock(
  context: SiteContext,
  section: { readonly type: string; readonly items: readonly Readonly<Record<string, unknown>>[] },
  file?: string,
): TemplateResult | typeof nothing {
  const block = context.blocks.get(section.type);
  if (!block) {
    return nothing;
  }
  for (const script of block.scripts ?? []) {
    context.use?.(script);
  }
  return block.render(blockValues(block, section.items[0]), {
    html,
    tag: (name) => unsafeStatic(`${context.docs.prefix}-${name}`),
    markdown: (source) => html`${unsafeStatic(context.markdown(file).block(source))}`,
    context,
  });
}
