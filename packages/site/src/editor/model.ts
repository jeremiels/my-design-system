/**
 * A DSDS entry as one ProseMirror document (ADR 0041, D9): a page as in
 * Notion, whose blocks map to the entry's fields. Titles, text, lists,
 * quotes and code are its `freeform`; a group of rules is a `guidelines`
 * section; the text before the first title is its `description`. What the
 * editor does not show stays in each block's `orig`, and comes back as is.
 */
import MarkdownIt from "markdown-it";
import {
  MarkdownParser,
  MarkdownSerializer,
  defaultMarkdownParser,
  defaultMarkdownSerializer,
  schema as markdownSchema,
} from "prosemirror-markdown";
import { Fragment, Schema, type Node, type NodeSpec } from "prosemirror-model";
import { tableNodes } from "prosemirror-tables";

/** A DSDS object, as YAML reads it. */
export type Fields = Record<string, unknown>;

const LIST_ATTRS = { tight: { default: true }, bullet: { default: "-" } };
const markdownNode = (name: string): NodeSpec => markdownSchema.spec.nodes.get(name)!;

/** The alignment of a column of a GFM table: `left`, `center`, `right`, or none. */
export type Alignment = "left" | "center" | "right" | null;

// A GFM table: one header row, then rows of cells; a cell holds one line of text.
const table = tableNodes({
  tableGroup: "block",
  cellContent: "(text | ref)*",
  cellAttributes: {
    align: {
      default: null,
      getFromDOM: (dom) => dom.style.textAlign || null,
      setDOMAttr: (value, attrs) => {
        if (value) {
          attrs.style = `text-align: ${value as string}`;
        }
      },
    },
  },
});

export const schema = new Schema({
  nodes: {
    doc: { content: "block+" },
    paragraph: markdownNode("paragraph"),
    heading: {
      // `orig`: the freeform block's other fields; `section`: those of the
      // `kind: section` this title opens, when it opens one.
      attrs: { level: { default: 2 }, orig: { default: null }, section: { default: null } },
      content: "inline*",
      group: "block",
      defining: true,
      toDOM: (node) => [`h${node.attrs.level}`, 0],
      parseDOM: [
        { tag: "h1", attrs: { level: 2 } },
        { tag: "h2", attrs: { level: 2 } },
        { tag: "h3", attrs: { level: 3 } },
        { tag: "h4", attrs: { level: 4 } },
        { tag: "h5", attrs: { level: 4 } },
        { tag: "h6", attrs: { level: 4 } },
      ],
    },
    blockquote: {
      ...markdownNode("blockquote"),
      content: "(paragraph | bullet_list | ordered_list)+",
    },
    code_block: markdownNode("code_block"),
    horizontal_rule: markdownNode("horizontal_rule"),
    bullet_list: { ...markdownNode("bullet_list"), attrs: LIST_ATTRS, parseDOM: [{ tag: "ul" }] },
    ordered_list: {
      ...markdownNode("ordered_list"),
      attrs: { order: { default: 1 }, tight: { default: true } },
      parseDOM: [
        { tag: "ol", getAttrs: (dom) => ({ order: Number(dom.getAttribute("start") ?? 1) }) },
      ],
    },
    list_item: { ...markdownNode("list_item"), content: "paragraph (bullet_list | ordered_list)*" },
    // An image of a body. A pasted image is dropped: an image comes from `media/`.
    image_block: {
      group: "block",
      atom: true,
      draggable: true,
      attrs: { src: {}, alt: { default: "" } },
      toDOM: (node) => ["figure", ["img", { src: node.attrs.src, alt: node.attrs.alt }]],
    },
    // An example of a freeform block: shown, moved, removed; not edited yet.
    example: {
      group: "block",
      atom: true,
      draggable: true,
      attrs: { orig: {} },
      toDOM: () => ["div", { class: "editor-example" }],
    },
    // A body the editor cannot edit yet, like a table: its Markdown, kept as is.
    raw_body: {
      group: "block",
      atom: true,
      attrs: { markdown: {} },
      toDOM: (node) => ["pre", { class: "editor-raw" }, node.attrs.markdown],
    },
    rule_group: {
      content: "group_title? rule+",
      group: "block",
      attrs: { orig: { default: null } },
      toDOM: () => ["section", 0],
    },
    group_title: {
      content: "text*",
      marks: "",
      defining: true,
      toDOM: () => ["h3", { class: "editor-group-title" }, 0],
    },
    rule: {
      content: "inline*",
      attrs: { level: { default: "must" }, orig: { default: null } },
      draggable: true,
      toDOM: (node) => ["div", { class: "editor-rule", "data-level": node.attrs.level }, 0],
      parseDOM: [
        {
          tag: "div.editor-rule",
          getAttrs: (dom) => ({ level: dom.getAttribute("data-level") ?? "must" }),
        },
      ],
    },
    ...table,
    // A section the editor does not edit (steps, definitions): kept as is.
    raw_section: {
      group: "block",
      atom: true,
      attrs: { orig: {} },
      toDOM: () => ["div", { class: "editor-raw-section" }],
    },
    // A block outside DSDS that the site draws (`dev.unicorne.callout`): its section, edited by its fields.
    custom_block: {
      group: "block",
      atom: true,
      draggable: true,
      attrs: { orig: {} },
      toDOM: () => ["div", { class: "editor-custom-block" }],
    },
    text: { group: "inline" },
    // A link to another entry, `<dsds:button>`: removed as a whole.
    ref: {
      group: "inline",
      inline: true,
      atom: true,
      attrs: { id: {} },
      toDOM: (node) => ["span", { class: "editor-ref", "data-ref": node.attrs.id }, node.attrs.id],
      parseDOM: [
        { tag: "span[data-ref]", getAttrs: (dom) => ({ id: dom.getAttribute("data-ref") }) },
      ],
    },
    hard_break: markdownNode("hard_break"),
    // Only while Markdown is parsed: a paragraph of one image becomes an `image_block`.
    image: { ...markdownNode("image"), parseDOM: [] },
  },
  marks: {
    em: { parseDOM: [{ tag: "i" }, { tag: "em" }], toDOM: () => ["em", 0] },
    strong: { parseDOM: [{ tag: "b" }, { tag: "strong" }], toDOM: () => ["strong", 0] },
    code: { parseDOM: [{ tag: "code" }], toDOM: () => ["code", 0], excludes: "_" },
    link: {
      attrs: { href: {} },
      inclusive: false,
      parseDOM: [{ tag: "a[href]", getAttrs: (dom) => ({ href: dom.getAttribute("href") }) }],
      toDOM: (mark) => ["a", { href: mark.attrs.href }, 0],
    },
  },
});

// The Markdown of DSDS: CommonMark, GFM tables, and `<dsds:id>` as a `ref`.
const md = new MarkdownIt("commonmark", { html: false }).enable("table");
md.core.ruler.push("dsds_ref", (state) => {
  for (const block of state.tokens) {
    const children = block.children;
    if (block.type !== "inline" || !children) {
      continue;
    }
    const tokens = [];
    for (let i = 0; i < children.length; i++) {
      const token = children[i]!;
      const href =
        token.type === "link_open" && token.markup === "autolink"
          ? String(token.attrGet("href") ?? "")
          : "";
      if (href && href.startsWith("dsds:") && children[i + 2]?.type === "link_close") {
        const ref = new state.Token("dsds_ref", "", 0);
        ref.attrSet("id", href.slice("dsds:".length));
        tokens.push(ref);
        i += 2;
      } else {
        tokens.push(token);
      }
    }
    block.children = tokens;
  }
});

const tokens = defaultMarkdownParser.tokens;
const parser = new MarkdownParser(schema, md, {
  ...tokens,
  heading: {
    block: "heading",
    getAttrs: (token) => ({ level: Math.min(4, Math.max(2, Number(token.tag.slice(1)))) }),
  },
  bullet_list: {
    block: "bullet_list",
    getAttrs: (token, all, index) => ({
      ...tokens.bullet_list!.getAttrs!(token, all, index),
      bullet: token.markup,
    }),
  },
  dsds_ref: { node: "ref", getAttrs: (token) => ({ id: token.attrGet("id") }), noCloseToken: true },
  table: { block: "table" },
  thead: { ignore: true },
  tbody: { ignore: true },
  tr: { block: "table_row" },
  th: {
    block: "table_header",
    getAttrs: (token) => ({ align: alignOf(String(token.attrGet("style") ?? "")) }),
  },
  td: {
    block: "table_cell",
    getAttrs: (token) => ({ align: alignOf(String(token.attrGet("style") ?? "")) }),
  },
});

/** The alignment of a cell, from the style markdown-it gives it. */
function alignOf(style: string | null): Alignment {
  return (/text-align:\s*(left|center|right)/.exec(style ?? "")?.[1] as Alignment) ?? null;
}

/** The delimiter of a column: `---`, `:---`, `:---:`, `---:`. */
const DELIMITERS: Record<string, string> = {
  left: ":---",
  center: ":---:",
  right: "---:",
};

/** The lines of a GFM table: its first row is its header. */
function tableLines(node: Node): string[] {
  const rows: string[][] = [];
  const aligns: Alignment[] = [];
  node.forEach((row, _, index) => {
    const cells: string[] = [];
    row.forEach((cell) => {
      if (index === 0) {
        aligns.push(cell.attrs.align as Alignment);
      }
      // One line: the Markdown of the cell's text, its pipes escaped.
      const text = statementOf(cell.content).replace(/\n/g, " ").replace(/\|/g, "\\|");
      cells.push(text);
    });
    rows.push(cells);
  });
  const line = (cells: readonly string[]) => `| ${cells.join(" | ")} |`;
  const [header = [], ...body] = rows;
  return [
    line(header),
    line(aligns.map((align) => (align ? DELIMITERS[align]! : "---"))),
    ...body.map((cells) => line(header.map((_, i) => cells[i] ?? ""))),
  ];
}

const serializer = new MarkdownSerializer(
  {
    ...defaultMarkdownSerializer.nodes,
    bullet_list: (state, node) =>
      state.renderList(node, "  ", () => `${node.attrs.bullet as string} `),
    image_block: (state, node) => {
      state.write(`![${state.esc(node.attrs.alt as string)}](${node.attrs.src as string})`);
      state.closeBlock(node);
    },
    ref: (state, node) => state.text(`<dsds:${node.attrs.id as string}>`, false),
    raw_body: (state, node) => {
      state.write(node.attrs.markdown as string);
      state.closeBlock(node);
    },
    table: (state, node) => {
      tableLines(node).forEach((line, index) => {
        if (index > 0) {
          state.ensureNewLine();
        }
        state.write(line);
      });
      state.closeBlock(node);
    },
  },
  defaultMarkdownSerializer.marks,
);

/** The blocks of a Markdown body. A paragraph of one image is an image block. */
function blocksOf(markdown: string): Node[] {
  const blocks: Node[] = [];
  parser.parse(markdown).forEach((block) => {
    const image = block.childCount === 1 ? block.firstChild : null;
    blocks.push(
      block.type.name === "paragraph" && image?.type.name === "image"
        ? schema.node("image_block", { src: image.attrs.src, alt: image.attrs.alt ?? "" })
        : block,
    );
  });
  return blocks;
}

const markdownOf = (blocks: readonly Node[]) =>
  serializer.serialize(schema.node("doc", null, blocks as Node[]));

/** The blocks of a body: one raw block when its Markdown would not come back as is. */
function bodyOf(markdown: string): Node[] {
  const blocks = blocksOf(markdown);
  return markdownOf(blocks) === markdown.trim()
    ? blocks
    : [schema.node("raw_body", { markdown: markdown.trim() })];
}

/** The text of a rule, from the Markdown of its statement. */
export function inlineOf(markdown: string): Fragment {
  const paragraph = parser.parse(markdown).firstChild;
  return paragraph?.type.name === "paragraph" ? paragraph.content : Fragment.empty;
}

/** The Markdown of a rule's text. */
export function statementOf(content: Fragment): string {
  return markdownOf([schema.node("paragraph", null, content)]);
}

/** Whether a statement comes back as is from the editor. */
export const editableStatement = (markdown: string) =>
  statementOf(inlineOf(markdown)) === markdown.trim();

/**
 * `orig` with `changes` over it, in the key order of `orig`. A key it lacks
 * comes after the change before it, else after `after`, else last. An
 * `undefined` change removes the key.
 */
export function rebuild(orig: Fields | null, changes: Fields, after?: string): Fields {
  const pairs: [string, unknown][] = Object.entries(orig ?? {}).map(([key, value]) => [
    key,
    key in changes ? changes[key] : value,
  ]);
  const keys = Object.keys(changes);
  keys.forEach((key, index) => {
    if (pairs.some(([k]) => k === key)) {
      return;
    }
    let at = -1;
    for (let j = index - 1; j >= 0 && at < 0; j--) {
      at = pairs.findIndex(([k]) => k === keys[j]);
    }
    if (at < 0 && after) {
      at = pairs.findIndex(([k]) => k === after);
    }
    pairs.splice(at < 0 ? pairs.length : at + 1, 0, [key, changes[key]]);
  });
  return Object.fromEntries(pairs.filter(([, value]) => value !== undefined));
}

/** An object with each of `keys` emptied: their place is kept, their value comes later. */
const placeholders = (fields: Fields, keys: readonly string[]): Fields =>
  Object.fromEntries(
    Object.entries(fields).map(([key, value]) => [key, keys.includes(key) ? null : value]),
  );

const without = (fields: Fields, keys: readonly string[]): Fields =>
  Object.fromEntries(Object.entries(fields).filter(([key]) => !keys.includes(key)));

interface Freeform extends Fields {
  title?: string;
  body?: string;
  examples?: Fields[];
  items?: Freeform[];
}
interface Section extends Fields {
  kind?: string;
  title?: string;
  items?: Fields[];
  freeform?: Freeform[];
}

function freeformBlocks(block: Freeform, depth: number, section: Fields | null, out: Node[]) {
  out.push(
    schema.node(
      "heading",
      {
        level: depth + 2,
        orig: placeholders(block, ["title", "body", "examples", "items"]),
        section,
      },
      block.title ? schema.text(block.title) : undefined,
    ),
  );
  if (block.body) {
    out.push(...bodyOf(block.body));
  }
  for (const example of block.examples ?? []) {
    out.push(schema.node("example", { orig: example }));
  }
  for (const child of block.items ?? []) {
    freeformBlocks(child, depth + 1, null, out);
  }
}

/** Whether a section is one the editor opens: free content under titles, or rules. */
function editable(section: Section): boolean {
  if (section.kind === "guidelines") {
    return (section.items ?? []).every(
      (item) => typeof item.statement === "string" && editableStatement(item.statement),
    );
  }
  // Up to three levels of titles: a deeper block stays as is.
  const shallow = (blocks: Freeform[] = [], depth = 0): boolean =>
    blocks.every((block) => depth < 3 && shallow(block.items, depth + 1));
  return (
    section.kind === "section" &&
    Array.isArray(section.freeform) &&
    section.freeform.length > 0 &&
    !section.items &&
    !section.title &&
    shallow(section.freeform)
  );
}

/** Whether a section is a block the editor edits: of a kind in `kinds`, with one item. */
const isCustomBlock = (section: Section, kinds: ReadonlySet<string>) =>
  !!section.kind &&
  kinds.has(section.kind) &&
  !section.freeform &&
  Array.isArray(section.items) &&
  section.items.length === 1;

/**
 * The document of an entry. A section of one of `blocks`' kinds, the
 * blocks outside DSDS of the site, is a block the editor edits.
 */
export function toDoc(entry: Fields, blocks: ReadonlySet<string> = new Set()): Node {
  const nodes: Node[] = typeof entry.description === "string" ? bodyOf(entry.description) : [];
  for (const section of (entry.sections ?? []) as Section[]) {
    if (isCustomBlock(section, blocks)) {
      nodes.push(schema.node("custom_block", { orig: section }));
    } else if (!editable(section)) {
      nodes.push(schema.node("raw_section", { orig: section }));
    } else if (section.kind === "guidelines") {
      nodes.push(
        schema.node("rule_group", { orig: section }, [
          ...(section.title ? [schema.node("group_title", null, schema.text(section.title))] : []),
          ...(section.items ?? []).map((item) =>
            schema.node(
              "rule",
              { level: item.level, orig: item },
              inlineOf(item.statement as string),
            ),
          ),
        ]),
      );
    } else {
      const fields = without(section, ["freeform"]);
      section.freeform!.forEach((block, index) =>
        freeformBlocks(block, 0, index === 0 ? fields : null, nodes),
      );
    }
  }
  if (nodes.length === 0) {
    nodes.push(schema.node("paragraph"));
  }
  return schema.node("doc", null, nodes);
}

/** A block DSDS cannot hold where it is, and why. */
export interface Problem {
  /** The position of the block in the document. */
  readonly pos: number;
  readonly message: string;
}

/** The texts of the problems, from the editor's texts. */
export interface ProblemTexts {
  headingWithoutParent(level: number): string;
  emptyHeading: string;
  emptyRule: string;
  noTitleAbove: string;
  noIntroduction: string;
  imageWithoutAlt: string;
}

export const frenchProblems: ProblemTexts = {
  headingWithoutParent: (level) =>
    `Ce titre ${level} n'a pas de titre ${level - 1} au-dessus de lui.`,
  emptyHeading: "Ce titre est vide.",
  emptyRule: "Cette règle est vide.",
  noTitleAbove: "Ce bloc n'a pas de titre au-dessus de lui : ajoutez un titre.",
  noIntroduction: "La page n'a pas d'introduction : écrivez un paragraphe avant le premier titre.",
  imageWithoutAlt: "Cette image n'a pas de texte alternatif.",
};

const PROSE = new Set([
  "paragraph",
  "bullet_list",
  "ordered_list",
  "blockquote",
  "code_block",
  "image_block",
  "horizontal_rule",
  "raw_body",
  "table",
]);

interface OpenBlock {
  orig: Fields | null;
  title: string;
  blocks: Node[];
  examples: Fields[];
  items: OpenBlock[];
}

/**
 * The entry of a document, over `orig`, and the blocks DSDS cannot hold
 * where they are. Saving waits for them to be fixed.
 */
export function fromDoc(
  doc: Node,
  orig: Fields,
  texts: ProblemTexts = frenchProblems,
): { entry: Fields; problems: Problem[] } {
  const problems: Problem[] = [];
  const intro: Node[] = [];
  const sections: ({ fields: Fields | null; freeform: OpenBlock[] } | { done: Fields })[] = [];
  let section: { fields: Fields | null; freeform: OpenBlock[] } | null = null;
  let open: OpenBlock[] = [];
  let started = false;
  doc.forEach((node, pos) => {
    const type = node.type.name;
    if (type === "heading") {
      started = true;
      const depth = (node.attrs.level as number) - 2;
      if (!section || node.attrs.section) {
        section = { fields: node.attrs.section as Fields | null, freeform: [] };
        sections.push(section);
        open = [];
      }
      const block: OpenBlock = {
        orig: node.attrs.orig as Fields | null,
        title: node.textContent,
        blocks: [],
        examples: [],
        items: [],
      };
      const parent = depth === 0 ? undefined : open[depth - 1];
      if (depth > 0 && !parent) {
        problems.push({ pos, message: texts.headingWithoutParent(node.attrs.level as number) });
      }
      (parent?.items ?? section.freeform).push(block);
      if (!node.textContent.trim()) {
        problems.push({ pos, message: texts.emptyHeading });
      }
      open = open.slice(0, depth);
      open[depth] = block;
    } else if (PROSE.has(type) || type === "example") {
      if (type === "image_block" && !node.attrs.alt) {
        problems.push({ pos, message: texts.imageWithoutAlt });
      }
      const current = open.at(-1);
      if (current) {
        if (type === "example") {
          current.examples.push(node.attrs.orig as Fields);
        } else {
          current.blocks.push(node);
        }
      } else if (!started && type !== "example") {
        intro.push(node);
      } else {
        problems.push({ pos, message: texts.noTitleAbove });
      }
    } else {
      started = true;
      section = null;
      open = [];
      if (type === "rule_group") {
        let title: string | undefined;
        const items: Fields[] = [];
        node.forEach((child, offset) => {
          if (child.type.name === "group_title") {
            title = child.textContent || undefined;
            return;
          }
          const statement = statementOf(child.content);
          if (!statement.trim()) {
            problems.push({ pos: pos + 1 + offset, message: texts.emptyRule });
          }
          const orig = child.attrs.orig as Fields | null;
          items.push(
            rebuild(
              orig,
              { level: child.attrs.level, statement, ...(orig ? {} : { checkedBy: "manual" }) },
              "level",
            ),
          );
        });
        const fields = (node.attrs.orig as Fields | null) ?? { kind: "guidelines", for: "all" };
        sections.push({ done: rebuild(fields, { title, items }, "for") });
      } else {
        sections.push({ done: node.attrs.orig as Fields });
      }
    }
  });
  const finish = (block: OpenBlock): Fields =>
    rebuild(block.orig, {
      title: block.title,
      body: block.blocks.length > 0 ? markdownOf(block.blocks) : undefined,
      examples: block.examples.length > 0 ? block.examples : undefined,
      items: block.items.length > 0 ? block.items.map(finish) : undefined,
    });
  const out = sections.map((s) =>
    "done" in s
      ? s.done
      : rebuild(s.fields ?? { kind: "section", for: "all" }, { freeform: s.freeform.map(finish) }),
  );
  const description = intro.some(
    (node) => node.textContent.trim() || node.type.name !== "paragraph",
  )
    ? markdownOf(intro)
    : undefined;
  if (!description) {
    problems.push({ pos: 0, message: texts.noIntroduction });
  }
  const entry = rebuild(orig, { description, sections: out.length > 0 ? out : undefined }, "name");
  return { entry, problems };
}
