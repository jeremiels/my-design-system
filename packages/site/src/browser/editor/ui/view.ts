/**
 * The editing surface (ADR 0041, D9): one ProseMirror view of the whole
 * entry. `/` opens the menu of blocks; beside a block, `+` adds one after
 * it and `⋮⋮` drags it or opens its actions; Alt+Arrow moves it; Tab nests a list item; Backspace at the
 * start of a title makes it text. The level of a rule is the design
 * system's `select`.
 */
import type { GuidelineLevel } from "@unicorne/catalog/entries";
import {
  baseKeymap,
  chainCommands,
  lift,
  setBlockType,
  splitBlockAs,
  toggleMark,
  wrapIn,
} from "prosemirror-commands";
import { history, redo, undo } from "prosemirror-history";
import {
  InputRule,
  inputRules,
  textblockTypeInputRule,
  wrappingInputRule,
} from "prosemirror-inputrules";
import { keymap } from "prosemirror-keymap";
import { Fragment, type MarkType, type Node } from "prosemirror-model";
import { liftListItem, sinkListItem, splitListItem, wrapInList } from "prosemirror-schema-list";
import {
  addColumnAfter,
  addRowAfter,
  deleteColumn,
  deleteRow,
  goToNextCell,
  isInTable,
  nextCell,
  selectionCell,
  tableEditing,
} from "prosemirror-tables";
import { EditorState, NodeSelection, Plugin, TextSelection, type Command } from "prosemirror-state";
import {
  Decoration,
  DecorationSet,
  EditorView,
  type NodeView,
  type ViewMutationRecord,
} from "prosemirror-view";
import { blockValues, newBlockItem, type SiteBlock } from "../../../shared/blocks.ts";
import type { RepositoryFiles } from "../repository/files.ts";
import { resolvePath } from "../state/paths.ts";
import { formatBarPlugin } from "./format-bar.ts";
import { rebuild, schema, type Fields, type Problem } from "../state/model.ts";
import type { BlockChoice, EditorTexts } from "../texts.ts";

export interface ViewOptions {
  /** The element the view goes in: its parent places the menu and the handle. */
  readonly mount: HTMLElement;
  readonly doc: Node;
  /** The prefix of the design system's tags: `acme`. */
  readonly prefix: string;
  readonly texts: EditorTexts;
  /** The names of the levels of a rule: « Doit ». */
  readonly levels: Readonly<Record<GuidelineLevel, string>>;
  /** The files of the document's examples and images, and its path. */
  readonly files: RepositoryFiles;
  readonly path: string;
  /** The blocks to fix, marked in the view. */
  problems(doc: Node): readonly Problem[];
  /** Asks for an image, from `media/` or added: its URL from the document, or `undefined`. */
  pickImage(): Promise<string | undefined>;
  /** A new example: its fields, its fragment written empty. */
  newExample(): Fields;
  /** The errors `check` finds in a fragment, one line each: `Ligne 2 : …`. */
  checkFragment(markup: string): readonly string[];
  /** The blocks outside DSDS the `/` menu offers, by kind: none in a component's document. */
  readonly blocks: ReadonlyMap<string, SiteBlock>;
  /** After each change of the document. */
  onChange(doc: Node): void;
}

const LEVELS: readonly GuidelineLevel[] = ["must", "should", "may", "should-not", "must-not"];

/** The depth of the closest node of one of `names` around a position, or -1. */
function depthOf(state: EditorState, names: readonly string[]): number {
  const { $from } = state.selection;
  for (let depth = $from.depth; depth > 0; depth--) {
    if (names.includes($from.node(depth).type.name)) {
      return depth;
    }
  }
  return -1;
}

// **bold**, *italic*, `code`: the mark replaces its delimiters.
const markRule = (pattern: RegExp, mark: MarkType) =>
  new InputRule(pattern, (state, match, start, end) => {
    const from = start + match[1]!.length;
    return state.tr
      .replaceWith(from, end, schema.text(match[2]!, [mark.create()]))
      .removeStoredMark(mark);
  });

/** Enter in a rule: a new rule of the same level, without the fields of the first. */
const splitRule = splitBlockAs((node) =>
  node.type === schema.nodes.rule
    ? { type: schema.nodes.rule, attrs: { level: node.attrs.level, orig: null } }
    : null,
);

/** Enter in the title of a group: to its first rule, when that rule is empty. */
const leaveGroupTitle: Command = (state, dispatch) => {
  const { $from } = state.selection;
  if ($from.parent.type !== schema.nodes.group_title) {
    return false;
  }
  const next = state.doc.resolve($from.after()).nodeAfter;
  if (!next || next.content.size > 0) {
    return false;
  }
  dispatch?.(state.tr.setSelection(TextSelection.create(state.doc, $from.after() + 1)));
  return true;
};

/** Backspace at the start of a title: the title becomes text, as in Notion. */
const untitle: Command = (state, dispatch) => {
  const { $from, empty } = state.selection;
  if (!empty || $from.parentOffset > 0 || $from.parent.type !== schema.nodes.heading) {
    return false;
  }
  return setBlockType(schema.nodes.paragraph)(state, dispatch);
};

/** Alt+Arrow: moves the rule, the list item or the block past its neighbour. */
const move =
  (direction: -1 | 1): Command =>
  (state, dispatch) => {
    const selection = state.selection;
    let start: number;
    let node: Node;
    let parent: Node;
    let index: number;
    if (selection instanceof NodeSelection) {
      start = selection.from;
      node = selection.node;
      parent = selection.$from.parent;
      index = selection.$from.index();
    } else {
      const { $from } = selection;
      let depth = depthOf(state, ["rule", "list_item"]);
      if (depth < 0) {
        depth = 1;
      }
      start = $from.before(depth);
      node = $from.node(depth);
      parent = $from.node(depth - 1);
      index = $from.index(depth - 1);
    }
    const sibling = parent.maybeChild(index + direction);
    if (!sibling || sibling.type === schema.nodes.group_title) {
      return false;
    }
    if (dispatch) {
      const offset = selection.from - start;
      const tr = state.tr.delete(start, start + node.nodeSize);
      const at = direction < 0 ? start - sibling.nodeSize : start + sibling.nodeSize;
      tr.insert(at, node);
      tr.setSelection(
        selection instanceof NodeSelection
          ? NodeSelection.create(tr.doc, at)
          : TextSelection.near(tr.doc.resolve(at + offset)),
      );
      dispatch(tr.scrollIntoView());
    }
    return true;
  };

/** Enter in a cell: to the cell below, in a new row after the last one. */
const enterInCell: Command = (state, dispatch) => {
  if (!isInTable(state)) {
    return false;
  }
  const below = nextCell(selectionCell(state), "vert", 1);
  if (below) {
    dispatch?.(state.tr.setSelection(TextSelection.create(state.doc, below.pos + 1)));
    return true;
  }
  return addRowAfter(state, (tr) => {
    const after = state.apply(tr);
    const cell = nextCell(selectionCell(after), "vert", 1);
    if (cell) {
      tr.setSelection(TextSelection.create(tr.doc, cell.pos + 1));
    }
    dispatch?.(tr.scrollIntoView());
  });
};

/** A GFM table has one header row, its first: the cells of the other rows are plain. */
function headerRowPlugin(): Plugin {
  return new Plugin({
    appendTransaction(transactions, _, state) {
      if (!transactions.some((tr) => tr.docChanged)) {
        return null;
      }
      const tr = state.tr;
      state.doc.descendants((node, pos) => {
        if (node.type !== schema.nodes.table) {
          return node.isBlock && !node.isTextblock;
        }
        node.forEach((row, rowOffset, rowIndex) => {
          row.forEach((cell, cellOffset) => {
            const type = rowIndex === 0 ? schema.nodes.table_header! : schema.nodes.table_cell!;
            if (cell.type !== type) {
              tr.setNodeMarkup(pos + 1 + rowOffset + 1 + cellOffset, type, cell.attrs);
            }
          });
        });
        return false;
      });
      return tr.docChanged ? tr : null;
    },
  });
}

/** An element of the design system: `acme-badge`. */
const element = <T extends HTMLElement>(prefix: string, name: string) =>
  document.createElement(`${prefix}-${name}`) as T;

/** A part of a node view the user does not edit as text. */
function fixed(className: string): HTMLElement {
  const part = document.createElement("div");
  part.className = className;
  part.contentEditable = "false";
  return part;
}

class RuleView implements NodeView {
  readonly dom: HTMLElement;
  readonly contentDOM: HTMLElement;
  private readonly tools: HTMLElement;
  private readonly select: HTMLElement & { value: string; options?: unknown };
  private node: Node;

  constructor(
    node: Node,
    view: EditorView,
    getPos: () => number | undefined,
    options: ViewOptions,
  ) {
    this.node = node;
    this.dom = document.createElement("div");
    this.dom.className = "site-editor-rule";
    this.dom.dataset.level = node.attrs.level as string;
    this.tools = fixed("site-editor-rule-tools");
    this.select = element(options.prefix, "select");
    this.select.setAttribute("label", options.texts.ruleLevel);
    this.select.setAttribute("label-hidden", "");
    this.select.options = LEVELS.map((level) => ({ value: level, label: options.levels[level] }));
    this.select.value = node.attrs.level as string;
    this.select.addEventListener("change", () => {
      const pos = getPos();
      if (pos !== undefined && this.select.value !== this.node.attrs.level) {
        view.dispatch(
          view.state.tr.setNodeMarkup(pos, undefined, {
            ...this.node.attrs,
            level: this.select.value,
          }),
        );
      }
    });
    this.tools.append(this.select);
    const orig = node.attrs.orig as Fields | null;
    const checks = (orig?.checks ?? []) as ({ role?: string } | string)[];
    if (checks.some((check) => typeof check === "object" && check.role === "lint-rule")) {
      const badge = element(options.prefix, "badge");
      badge.setAttribute("variant", "information");
      badge.textContent = options.texts.checked;
      this.tools.append(badge);
    }
    this.contentDOM = document.createElement("p");
    this.contentDOM.className = "site-editor-rule-text";
    this.dom.append(this.tools, this.contentDOM);
  }

  update(node: Node): boolean {
    if (node.type !== this.node.type) {
      return false;
    }
    this.node = node;
    this.dom.dataset.level = node.attrs.level as string;
    if (this.select.value !== node.attrs.level) {
      this.select.value = node.attrs.level as string;
    }
    return true;
  }

  stopEvent(event: Event): boolean {
    return this.tools.contains(event.target as globalThis.Node);
  }

  ignoreMutation(mutation: ViewMutationRecord): boolean {
    return mutation.type !== "selection" && !this.contentDOM.contains(mutation.target);
  }
}

class GroupView implements NodeView {
  readonly dom: HTMLElement;
  readonly contentDOM: HTMLElement;

  constructor(node: Node, options: ViewOptions) {
    const { texts } = options;
    const orig = (node.attrs.orig ?? {}) as Fields;
    this.dom = document.createElement("section");
    this.dom.className = "site-editor-group";
    const label = fixed("site-editor-group-label");
    label.textContent = `${texts.rules} · ${orig.framing === "when-to-use" ? texts.whenToUse : texts.howToUse}`;
    if (orig.for === "agent") {
      const badge = element(options.prefix, "badge");
      badge.textContent = texts.forAgents;
      label.append(" ", badge);
    }
    this.contentDOM = document.createElement("div");
    this.dom.append(label, this.contentDOM);
  }

  ignoreMutation(mutation: ViewMutationRecord): boolean {
    return mutation.type !== "selection" && !this.contentDOM.contains(mutation.target);
  }
}

/** An atom block: drawn by `draw`, again when a file it shows arrives. */
class AtomView implements NodeView {
  readonly dom: HTMLElement;
  private readonly stop: () => void;

  constructor(className: string, draw: (dom: HTMLElement) => void, files: RepositoryFiles) {
    this.dom = fixed(className);
    draw(this.dom);
    this.stop = files.listen(() => draw(this.dom));
  }

  ignoreMutation(): boolean {
    return true;
  }

  destroy() {
    this.stop();
  }
}

/** A field of the design system, for a node view: its value read on each input. */
function field(
  options: ViewOptions,
  name: "text-field" | "textarea",
  label: string,
  onInput: (value: string) => void,
): HTMLElement & { value: string } {
  const control = element<HTMLElement & { value: string }>(options.prefix, name);
  control.setAttribute("label", label);
  control.addEventListener("input", () => onInput(control.value));
  return control;
}

/** A button of the design system that keeps the editor's selection: it acts on it. */
function toolButton(options: ViewOptions, label: string, act: () => void): HTMLElement {
  const button = element(options.prefix, "button");
  button.setAttribute("size", "small");
  button.setAttribute("variant", "neutral");
  button.setAttribute("appearance", "outlined");
  button.textContent = label;
  button.addEventListener("mousedown", (event) => event.preventDefault());
  button.addEventListener("click", act);
  return button;
}

/** A node view with parts the user does not edit as text: fields, buttons. */
abstract class FixedView implements NodeView {
  abstract readonly dom: HTMLElement;
  protected node: Node;
  protected readonly view: EditorView;
  protected readonly getPos: () => number | undefined;
  protected readonly options: ViewOptions;
  private stopFiles: (() => void) | undefined;

  constructor(
    node: Node,
    view: EditorView,
    getPos: () => number | undefined,
    options: ViewOptions,
  ) {
    this.node = node;
    this.view = view;
    this.getPos = getPos;
    this.options = options;
  }

  /** Draws the parts that show a file, again when one arrives. */
  protected watchFiles(draw: () => void) {
    draw();
    this.stopFiles = this.options.files.listen(draw);
  }

  /** Changes the attributes of the node. */
  protected setAttrs(attrs: Fields) {
    const pos = this.getPos();
    if (pos !== undefined) {
      this.view.dispatch(
        this.view.state.tr.setNodeMarkup(pos, undefined, { ...this.node.attrs, ...attrs }),
      );
    }
  }

  update(node: Node): boolean {
    if (node.type !== this.node.type) {
      return false;
    }
    this.node = node;
    this.updated();
    return true;
  }

  protected updated() {}

  // The fields and the code keep their events; a click elsewhere selects the block.
  stopEvent(event: Event): boolean {
    const target = event.target as Element | null;
    const { prefix } = this.options;
    return !!target?.closest?.(
      `${prefix}-text-field, ${prefix}-textarea, ${prefix}-select, details`,
    );
  }

  ignoreMutation(): boolean {
    return true;
  }

  destroy() {
    this.stopFiles?.();
  }
}

/** Sets a field's value unless it is the one being typed in. */
function show(control: HTMLElement & { value: string }, value: string) {
  if (control.value !== value && !control.matches(":focus-within")) {
    control.value = value;
  }
}

class ImageView extends FixedView {
  readonly dom: HTMLElement;
  private readonly image: HTMLImageElement;
  private readonly alt: HTMLElement & { value: string };

  constructor(
    node: Node,
    view: EditorView,
    getPos: () => number | undefined,
    options: ViewOptions,
  ) {
    super(node, view, getPos, options);
    this.dom = fixed("site-editor-image");
    this.image = document.createElement("img");
    this.image.alt = "";
    this.alt = field(options, "text-field", options.texts.imageAlt, (alt) =>
      this.setAttrs({ alt }),
    );
    this.alt.setAttribute("hint", options.texts.imageAltHint);
    this.alt.value = node.attrs.alt as string;
    this.dom.append(this.image, this.alt);
    this.watchFiles(() => {
      const src = this.node.attrs.src as string;
      this.image.src = options.files.url(resolvePath(options.path, src)) ?? "";
    });
  }

  protected override updated() {
    show(this.alt, this.node.attrs.alt as string);
    this.image.src =
      this.options.files.url(resolvePath(this.options.path, this.node.attrs.src as string)) ?? "";
  }
}

interface Showcase extends Fields {
  kind?: string;
  url?: string;
  alt?: string;
}

class ExampleView extends FixedView {
  readonly dom: HTMLElement;
  private readonly canvas: HTMLElement;
  private readonly title: HTMLElement & { value: string };
  private readonly alt: (HTMLElement & { value: string }) | undefined;
  private readonly code: (HTMLElement & { value: string }) | undefined;
  private readonly errors: HTMLElement;

  constructor(
    node: Node,
    view: EditorView,
    getPos: () => number | undefined,
    options: ViewOptions,
  ) {
    super(node, view, getPos, options);
    const { texts } = options;
    this.dom = fixed("site-editor-example");
    this.title = field(options, "text-field", texts.exampleTitle, (title) =>
      this.setOrig({ title: title || undefined }),
    );
    this.canvas = document.createElement("div");
    this.canvas.className = "site-editor-example-canvas";
    this.errors = document.createElement("ul");
    this.errors.className = "site-editor-example-errors";
    this.dom.append(this.title, this.canvas);
    if (this.showcase?.kind === "html" && this.showcase.url) {
      this.alt = field(options, "text-field", texts.exampleAlt, (alt) =>
        this.setOrig({ showcase: rebuild(this.showcase ?? null, { alt: alt || undefined }) }),
      );
      const path = resolvePath(options.path, this.showcase.url);
      this.code = field(options, "textarea", texts.exampleCode, (code) =>
        options.files.write(path, code.endsWith("\n") || !code ? code : `${code}\n`),
      );
      this.code.setAttribute("rows", "6");
      this.code.setAttribute("hint", path);
      this.code.classList.add("site-editor-code");
      const details = document.createElement("details");
      const summary = document.createElement("summary");
      summary.textContent = texts.exampleCode;
      details.append(summary, this.code, this.errors);
      this.dom.append(this.alt, details);
    }
    this.updated();
    this.watchFiles(() => this.draw());
  }

  private get orig(): Fields {
    return this.node.attrs.orig as Fields;
  }

  private get showcase(): Showcase | undefined {
    return this.orig.showcase as Showcase | undefined;
  }

  /** Changes fields of the example; a title comes first, as DSDS orders it. */
  private setOrig(changes: Fields) {
    const orig =
      "title" in changes && !("title" in this.orig) ? { title: null, ...this.orig } : this.orig;
    this.setAttrs({ orig: rebuild(orig, changes) });
  }

  protected override updated() {
    show(this.title, String(this.orig.title ?? ""));
    if (this.alt) {
      show(this.alt, String(this.showcase?.alt ?? ""));
    }
  }

  private draw() {
    const url = this.showcase?.url;
    const markup =
      this.showcase?.kind === "html" && url
        ? this.options.files.text(resolvePath(this.options.path, url))
        : undefined;
    // The fragment of a file of the repository, as the site renders it.
    if (this.canvas.innerHTML !== (markup ?? "")) {
      this.canvas.innerHTML = markup ?? "";
    }
    if (this.code && markup !== undefined) {
      show(this.code, markup);
      const errors = this.options.checkFragment(markup);
      this.errors.replaceChildren(
        ...errors.map((error) => {
          const item = document.createElement("li");
          item.textContent = error;
          return item;
        }),
      );
    }
  }
}

/** A block outside DSDS: its name, then a field of the design system for each of its fields. */
class CustomBlockView extends FixedView {
  readonly dom: HTMLElement;
  private readonly block: SiteBlock;
  private readonly controls = new Map<string, HTMLElement & { value: string }>();

  constructor(
    node: Node,
    view: EditorView,
    getPos: () => number | undefined,
    options: ViewOptions,
    block: SiteBlock,
  ) {
    super(node, view, getPos, options);
    this.block = block;
    this.dom = fixed("site-editor-custom-block");
    const title = document.createElement("span");
    title.className = "site-editor-custom-block-name";
    title.textContent = block.label;
    this.dom.append(title);
    for (const spec of block.fields) {
      const onInput = (value: string) => this.setValue(spec.name, value);
      let control: HTMLElement & { value: string; options?: unknown };
      if (spec.type === "choice") {
        control = element(options.prefix, "select");
        control.setAttribute("label", spec.label);
        control.options = (spec.options ?? []).map(({ value, label }) => ({ value, label }));
        control.addEventListener("change", () => onInput(control.value));
      } else {
        control = field(
          options,
          spec.type === "markdown" ? "textarea" : "text-field",
          spec.label,
          onInput,
        );
        if (spec.type === "markdown") {
          control.setAttribute("rows", "3");
        }
      }
      if (spec.required) {
        control.setAttribute("required", "");
      }
      if (spec.hint) {
        control.setAttribute("hint", spec.hint);
      }
      this.controls.set(spec.name, control);
      this.dom.append(control);
    }
    this.updated();
  }

  private get section(): Fields {
    return this.node.attrs.orig as Fields;
  }

  /** Changes a field of the block's item: an empty one leaves it. */
  private setValue(name: string, value: string) {
    const [item, ...rest] = (this.section.items ?? []) as Fields[];
    this.setAttrs({
      orig: rebuild(this.section, {
        items: [rebuild(item ?? null, { [name]: value || undefined }), ...rest],
      }),
    });
  }

  protected override updated() {
    const values = blockValues(this.block, ((this.section.items ?? []) as Fields[])[0]);
    for (const [name, control] of this.controls) {
      show(control, values[name] ?? "");
    }
  }
}

/** A new block outside DSDS: its section, with the defaults of its fields. */
export function newCustomBlock(block: SiteBlock): Node {
  return schema.nodes.custom_block!.create({
    orig: { kind: block.kind, for: "all", items: [newBlockItem(block)] },
  });
}

class TableView implements NodeView {
  readonly dom: HTMLElement;
  readonly contentDOM: HTMLElement;
  private readonly tools: HTMLElement;
  private node: Node;

  constructor(
    node: Node,
    view: EditorView,
    getPos: () => number | undefined,
    options: ViewOptions,
  ) {
    this.node = node;
    const { texts } = options;
    this.dom = document.createElement("div");
    this.dom.className = "site-editor-table";
    this.tools = fixed("site-editor-table-tools");
    this.tools.setAttribute("role", "toolbar");
    this.tools.setAttribute("aria-label", texts.table);
    // A command acts on the selected cell, in the first cell when the selection is elsewhere.
    const act = (command: Command) => () => {
      const pos = getPos();
      if (pos === undefined) {
        return;
      }
      const { from } = view.state.selection;
      if (!isInTable(view.state) || from < pos || from > pos + this.node.nodeSize) {
        view.dispatch(view.state.tr.setSelection(TextSelection.create(view.state.doc, pos + 3)));
      }
      command(view.state, view.dispatch);
      view.focus();
    };
    this.tools.append(
      toolButton(options, texts.addRow, act(addRowAfter)),
      toolButton(options, texts.addColumn, act(addColumnAfter)),
      toolButton(options, texts.deleteRow, act(deleteRow)),
      toolButton(options, texts.deleteColumn, act(deleteColumn)),
    );
    const table = document.createElement("table");
    this.contentDOM = document.createElement("tbody");
    table.append(this.contentDOM);
    this.dom.append(this.tools, table);
  }

  update(node: Node): boolean {
    if (node.type !== this.node.type) {
      return false;
    }
    this.node = node;
    return true;
  }

  stopEvent(event: Event): boolean {
    return this.tools.contains(event.target as globalThis.Node);
  }

  ignoreMutation(mutation: ViewMutationRecord): boolean {
    return mutation.type !== "selection" && !this.contentDOM.contains(mutation.target);
  }
}

function rawView(label: string, content: string | undefined, options: ViewOptions): NodeView {
  return new AtomView(
    "site-editor-raw",
    (dom) => {
      const title = document.createElement("span");
      title.textContent = label;
      dom.replaceChildren(title);
      if (content) {
        const pre = document.createElement("pre");
        pre.textContent = content;
        dom.append(pre);
      }
    },
    options.files,
  );
}

interface MenuItem {
  readonly id: string;
  readonly label: string;
}

/** The `/` menu: a listbox the focus never enters, as a combobox's. */
function menuPlugin(options: ViewOptions, wrap: HTMLElement): Plugin {
  const { texts } = options;
  const list = document.createElement("ul");
  list.id = `site-editor-menu-${Math.random().toString(36).slice(2)}`;
  list.className = "site-editor-menu";
  list.setAttribute("role", "listbox");
  list.setAttribute("aria-label", texts.insertBlock);
  list.hidden = true;
  wrap.append(list);
  let items: MenuItem[] = [];
  let index = 0;
  let closedFor: string | undefined;

  const choices = (state: EditorState): MenuItem[] =>
    state.selection.$from.parent.type === schema.nodes.rule
      ? LEVELS.map((level) => ({ id: `level:${level}`, label: options.levels[level] }))
      : (Object.entries(texts.blockChoices) as [BlockChoice, string][])
          .filter(
            ([id]) =>
              !["rules", "image", "example", "table"].includes(id) ||
              state.selection.$from.depth === 1,
          )
          .map(([id, label]): MenuItem => ({ id, label }))
          .concat(
            state.selection.$from.depth === 1
              ? [...options.blocks.values()].map(({ kind, label }) => ({
                  id: `block:${kind}`,
                  label,
                }))
              : [],
          );

  const close = (view: EditorView) => {
    list.hidden = true;
    items = [];
    view.dom.removeAttribute("aria-controls");
    view.dom.removeAttribute("aria-activedescendant");
  };

  const apply = (view: EditorView, id: string) => {
    const { $from } = view.state.selection;
    view.dispatch(view.state.tr.delete($from.start(), $from.end()));
    // A title, a code block or a group of rules leaves the list or the quote it is typed in.
    if (!id.startsWith("level:") && !["bullets", "numbers", "quote"].includes(id)) {
      while (depthOf(view.state, ["list_item", "blockquote"]) > 0) {
        const lifted =
          liftListItem(schema.nodes.list_item!)(view.state, view.dispatch) ||
          lift(view.state, view.dispatch);
        if (!lifted) {
          break;
        }
      }
    }
    const state = view.state;
    const pos = state.selection.$from.before();
    const nodes = schema.nodes;
    const commands: Partial<Record<string, Command>> = {
      h2: setBlockType(nodes.heading!, { level: 2 }),
      h3: setBlockType(nodes.heading!, { level: 3 }),
      h4: setBlockType(nodes.heading!, { level: 4 }),
      paragraph: setBlockType(nodes.paragraph!),
      code: setBlockType(nodes.code_block!),
      bullets: wrapInList(nodes.bullet_list!),
      numbers: wrapInList(nodes.ordered_list!),
      quote: wrapIn(nodes.blockquote!),
    };
    const command = commands[id];
    if (command) {
      command(state, view.dispatch);
    } else if (id.startsWith("level:")) {
      const parent = state.selection.$from.parent;
      view.dispatch(
        state.tr.setNodeMarkup(pos, undefined, { ...parent.attrs, level: id.slice(6) }),
      );
    } else if (id === "table") {
      const cell = (type: "table_header" | "table_cell") => nodes[type]!.create();
      const row = (type: "table_header" | "table_cell") =>
        nodes.table_row!.create(null, [cell(type), cell(type)]);
      const table = nodes.table!.create(null, [
        row("table_header"),
        row("table_cell"),
        row("table_cell"),
      ]);
      const tr = state.tr.replaceWith(pos, pos + state.selection.$from.parent.nodeSize, table);
      view.dispatch(tr.setSelection(TextSelection.create(tr.doc, pos + 3)));
    } else if (id.startsWith("block:")) {
      const block = options.blocks.get(id.slice("block:".length))!;
      const node = newCustomBlock(block);
      const tr = state.tr.replaceWith(pos, pos + state.selection.$from.parent.nodeSize, node);
      if (!tr.doc.resolve(pos + node.nodeSize).nodeAfter) {
        tr.insert(pos + node.nodeSize, nodes.paragraph!.create());
      }
      view.dispatch(tr);
      // Its first field is the next thing to fill, once it has rendered.
      const first = (view.nodeDOM(pos) as HTMLElement | null)?.querySelector<
        HTMLElement & { updateComplete?: Promise<unknown> }
      >(`${options.prefix}-select, ${options.prefix}-text-field, ${options.prefix}-textarea`);
      void (first?.updateComplete ?? Promise.resolve()).then(() => first?.focus());
      return;
    } else if (id === "example") {
      const example = nodes.example!.create({ orig: options.newExample() });
      view.dispatch(
        state.tr.replaceWith(pos, pos + state.selection.$from.parent.nodeSize, example),
      );
    } else if (id === "image") {
      const size = state.selection.$from.parent.nodeSize;
      void options.pickImage().then((src) => {
        const at = view.state.doc.nodeAt(pos);
        if (!src || !at || at.nodeSize !== size) {
          view.focus();
          return;
        }
        view.dispatch(
          view.state.tr.replaceWith(pos, pos + size, nodes.image_block!.create({ src })),
        );
        // The text alternative is the next thing to write, once its field has rendered.
        const alt = (view.nodeDOM(pos) as HTMLElement | null)?.querySelector<
          HTMLElement & { updateComplete?: Promise<unknown> }
        >(`${options.prefix}-text-field`);
        void (alt?.updateComplete ?? Promise.resolve()).then(() => alt?.focus());
      });
      return;
    } else if (id === "rules") {
      const group = nodes.rule_group!.create(null, [
        nodes.group_title!.create(),
        nodes.rule!.create(),
      ]);
      const tr = state.tr.replaceWith(pos, pos + state.selection.$from.parent.nodeSize, group);
      if (!tr.doc.resolve(pos + group.nodeSize).nodeAfter) {
        tr.insert(pos + group.nodeSize, nodes.paragraph!.create());
      }
      view.dispatch(tr.setSelection(TextSelection.create(tr.doc, pos + 2)));
    }
    view.focus();
  };

  const draw = (view: EditorView) => {
    const options = items.map((item, i) => {
      const option = document.createElement("li");
      option.id = `${list.id}-${i}`;
      option.setAttribute("role", "option");
      option.setAttribute("aria-selected", String(i === index));
      option.textContent = item.label;
      option.addEventListener("mousedown", (event) => {
        event.preventDefault();
        close(view);
        apply(view, item.id);
      });
      return option;
    });
    list.replaceChildren(...options);
    view.dom.setAttribute("aria-controls", list.id);
    view.dom.setAttribute("aria-activedescendant", `${list.id}-${index}`);
  };

  return new Plugin({
    props: {
      handleKeyDown(view, event) {
        if (list.hidden) {
          return false;
        }
        if (event.key === "ArrowDown" || event.key === "ArrowUp") {
          index = (index + (event.key === "ArrowDown" ? 1 : items.length - 1)) % items.length;
          draw(view);
        } else if (event.key === "Enter") {
          const item = items[index]!;
          close(view);
          apply(view, item.id);
        } else if (event.key === "Escape") {
          closedFor = view.state.selection.$from.parent.textContent;
          close(view);
        } else {
          return false;
        }
        event.preventDefault();
        return true;
      },
    },
    view: () => {
      return {
        update(view) {
          const { $from, empty } = view.state.selection;
          const text = $from.parent.textContent;
          const query =
            empty &&
            $from.parent.isTextblock &&
            ![schema.nodes.code_block, schema.nodes.table_cell, schema.nodes.table_header].includes(
              $from.parent.type,
            )
              ? /^\/([^/]{0,30})$/.exec(text)?.[1]
              : undefined;
          if (text !== closedFor) {
            closedFor = undefined;
          }
          const found =
            query === undefined || closedFor !== undefined
              ? []
              : choices(view.state).filter((item) =>
                  item.label.toLowerCase().includes(query.toLowerCase()),
                );
          if (found.length === 0) {
            if (!list.hidden) {
              close(view);
            }
            return;
          }
          if (found.map(({ id }) => id).join() !== items.map(({ id }) => id).join()) {
            index = 0;
          }
          items = found;
          const block = view.nodeDOM($from.before()) as HTMLElement | null;
          if (block) {
            const box = wrap.getBoundingClientRect();
            const rect = block.getBoundingClientRect();
            list.style.top = `${rect.bottom - box.top + 4}px`;
            list.style.left = `${rect.left - box.left}px`;
          }
          list.hidden = false;
          draw(view);
        },
        destroy: () => list.remove(),
      };
    },
  });
}

/** The block a side menu acts on: its position, and its element. */
interface SideTarget {
  readonly pos: number;
  readonly dom: HTMLElement;
}

/** The block of an element of the view: a top-level block, or a rule of a group. */
function blockOf(view: EditorView, element: Element | null): SideTarget | undefined {
  let target = element as HTMLElement | null;
  while (
    target &&
    target.parentElement !== view.dom &&
    !target.classList.contains("site-editor-rule")
  ) {
    target = target.parentElement;
  }
  if (!target || target === view.dom) {
    return undefined;
  }
  let pos: number | undefined;
  view.state.doc.descendants((_, at) => {
    if (pos === undefined && view.nodeDOM(at) === target) {
      pos = at;
    }
    return pos === undefined;
  });
  return pos === undefined ? undefined : { pos, dom: target };
}

/** The block that holds the caret, or the block selected. */
function selectedBlock(view: EditorView): SideTarget | undefined {
  const { selection } = view.state;
  const depth =
    selection instanceof NodeSelection ? selection.$from.depth + 1 : depthOf(view.state, ["rule"]);
  const at = depth > 0 ? depth : 1;
  if (selection.$from.depth < at && !(selection instanceof NodeSelection)) {
    return undefined;
  }
  const pos = selection instanceof NodeSelection ? selection.from : selection.$from.before(at);
  const dom = view.nodeDOM(pos);
  return dom instanceof HTMLElement ? { pos, dom } : undefined;
}

/**
 * The side menu of a block, as in Notion and Gutenberg: beside the hovered
 * block, or the one that holds the caret. `+` adds a block after it and
 * opens the `/` menu; `⋮⋮` drags it, or opens its actions: up, down,
 * duplicate, delete. Alt+Arrow moves it from the keyboard too.
 */
/** The kinds a block turns into, from the actions of its `⋮⋮`. */
type TurnChoice = Extract<
  BlockChoice,
  "paragraph" | "h2" | "h3" | "h4" | "bullets" | "numbers" | "quote" | "code"
>;
const TURN_INTO: readonly TurnChoice[] = [
  "paragraph",
  "h2",
  "h3",
  "h4",
  "bullets",
  "numbers",
  "quote",
  "code",
];

/** The kind of a block among those it turns into: none for a rule, a table, an image. */
function turnKind(node: Node): TurnChoice | undefined {
  switch (node.type.name) {
    case "paragraph":
      return "paragraph";
    case "heading":
      return `h${node.attrs.level as 2 | 3 | 4}`;
    case "bullet_list":
      return "bullets";
    case "ordered_list":
      return "numbers";
    case "blockquote":
      return "quote";
    case "code_block":
      return "code";
    default:
      return undefined;
  }
}

/** The lines of a block, in order: the content of each of its textblocks, each line of its code. */
function linesOf(node: Node): Fragment[] {
  if (node.type === schema.nodes.code_block) {
    return node.textContent
      .split("\n")
      .map((line) => (line ? Fragment.from(schema.text(line)) : Fragment.empty));
  }
  if (node.isTextblock) {
    return [node.content];
  }
  const lines: Fragment[] = [];
  node.forEach((child) => lines.push(...linesOf(child)));
  return lines;
}

/**
 * Turns the selected block into another kind. A list becomes the other list
 * as it is, nested lists included; otherwise each line of the block becomes
 * a block of the new kind, or a line of the new list, quote or code.
 */
const turnInto =
  (choice: TurnChoice): Command =>
  (state, dispatch) => {
    const { selection } = state;
    if (!(selection instanceof NodeSelection)) {
      return false;
    }
    const { node, from, to } = selection;
    const kind = turnKind(node);
    if (!kind || kind === choice) {
      return false;
    }
    const nodes = schema.nodes;
    const lists = { bullets: nodes.bullet_list!, numbers: nodes.ordered_list! };
    let blocks: Node[];
    try {
      const paragraphs = () =>
        linesOf(node).map((line) => nodes.paragraph!.createChecked(null, line));
      if (
        (kind === "bullets" || kind === "numbers") &&
        (choice === "bullets" || choice === "numbers")
      ) {
        blocks = [lists[choice].createChecked({ tight: node.attrs.tight }, node.content)];
      } else if (choice === "bullets" || choice === "numbers") {
        blocks = [
          lists[choice].createChecked(
            null,
            paragraphs().map((paragraph) => nodes.list_item!.createChecked(null, paragraph)),
          ),
        ];
      } else if (choice === "quote") {
        blocks = [nodes.blockquote!.createChecked(null, paragraphs())];
      } else if (choice === "code") {
        const text = paragraphs()
          .map((paragraph) => paragraph.textContent)
          .join("\n");
        blocks = [nodes.code_block!.createChecked(null, text ? schema.text(text) : undefined)];
      } else if (choice === "paragraph") {
        blocks = paragraphs();
      } else {
        const level = Number(choice.slice(1));
        blocks = linesOf(node).map((line) => nodes.heading!.createChecked({ level }, line));
      }
    } catch {
      return false;
    }
    const $from = state.doc.resolve(from);
    if (!$from.parent.canReplace($from.index(), $from.index() + 1, Fragment.from(blocks))) {
      return false;
    }
    if (dispatch) {
      const tr = state.tr.replaceWith(from, to, blocks);
      dispatch(tr.setSelection(NodeSelection.create(tr.doc, from)));
    }
    return true;
  };

function sideMenuPlugin(options: ViewOptions, wrap: HTMLElement): Plugin {
  const { texts, prefix } = options;
  return new Plugin({
    view(view) {
      const side = document.createElement("div");
      side.className = "site-editor-side";
      side.hidden = true;
      const button = (label: string, text: string) => {
        const element = document.createElement(`${prefix}-button`);
        element.setAttribute("appearance", "plain");
        element.setAttribute("variant", "neutral");
        element.setAttribute("size", "small");
        element.setAttribute("label", label);
        element.textContent = text;
        return element;
      };
      const add = button(texts.addBlock, "+");
      const grip = button(texts.blockActions, "⋮⋮");
      grip.setAttribute("popup", "menu");
      grip.setAttribute("expandable", "");
      grip.classList.add("site-editor-grip");
      side.append(add, grip);

      const menu = document.createElement("div");
      menu.className = "site-editor-block-menu";
      menu.setAttribute("role", "menu");
      menu.setAttribute("aria-label", texts.blockActions);
      menu.hidden = true;
      const drop = document.createElement("div");
      drop.className = "site-editor-drop";
      drop.hidden = true;
      wrap.append(side, menu, drop);

      let current: SideTarget | undefined;
      let hovered = false;
      const place = (target: SideTarget | undefined) => {
        current = target;
        if (!target) {
          side.hidden = true;
          return;
        }
        side.style.top = `${target.dom.getBoundingClientRect().top - wrap.getBoundingClientRect().top}px`;
        side.hidden = false;
      };
      const follow = () => {
        if (!hovered && menu.hidden && !side.contains(document.activeElement)) {
          place(view.hasFocus() ? selectedBlock(view) : current && blockOf(view, current.dom));
        }
      };
      const onMove = (event: MouseEvent) => {
        hovered = true;
        const target = blockOf(view, event.target as Element);
        if (target) {
          place(target);
        }
      };
      const onLeave = (event: MouseEvent) => {
        if (!wrap.contains(event.relatedTarget as globalThis.Node | null)) {
          hovered = false;
        }
      };
      view.dom.addEventListener("mousemove", onMove);
      wrap.addEventListener("mouseleave", onLeave);

      /** Selects the block, then runs a command on it: the side menu follows it. */
      const run = (command: Command) => {
        if (!current) {
          return;
        }
        const selected = view.state.tr.setSelection(
          NodeSelection.create(view.state.doc, current.pos),
        );
        view.dispatch(selected);
        command(view.state, view.dispatch);
        place(selectedBlock(view));
      };
      const duplicate: Command = (state, dispatch) => {
        const { node, to } = state.selection as NodeSelection;
        const tr = state.tr.insert(to, node);
        dispatch?.(tr.setSelection(NodeSelection.create(tr.doc, to)));
        return true;
      };
      const remove: Command = (state, dispatch) => {
        const { from, to } = state.selection;
        const tr = state.tr.delete(from, to);
        if (tr.doc.childCount === 0) {
          tr.insert(0, schema.nodes.paragraph!.create());
        }
        dispatch?.(
          tr.setSelection(TextSelection.near(tr.doc.resolve(Math.min(from, tr.doc.content.size)))),
        );
        return true;
      };

      const items: { label: string; command: Command }[] = [
        { label: texts.moveUp, command: move(-1) },
        { label: texts.moveDown, command: move(1) },
        { label: texts.duplicate, command: duplicate },
        { label: texts.removeBlock, command: remove },
      ];
      const closeMenu = (focusGrip: boolean) => {
        menu.hidden = true;
        grip.removeAttribute("expanded");
        if (focusGrip) {
          grip.focus();
        }
      };
      const openMenu = () => {
        if (!current) {
          return;
        }
        // A move past the first or the last block does nothing: the item says so.
        const selected = view.state.apply(
          view.state.tr.setSelection(NodeSelection.create(view.state.doc, current.pos)),
        );
        const entry = (label: string, command: Command, role = "menuitem") => {
          const item = document.createElement("button");
          item.type = "button";
          item.setAttribute("role", role);
          item.tabIndex = -1;
          item.textContent = label;
          item.disabled = !command(selected);
          item.addEventListener("click", () => {
            closeMenu(true);
            run(command);
          });
          return item;
        };
        menu.replaceChildren(...items.map(({ label, command }) => entry(label, command)));
        // The kinds the block turns into, its own checked.
        const kind = turnKind((selected.selection as NodeSelection).node);
        if (kind) {
          const separator = document.createElement("div");
          separator.setAttribute("role", "separator");
          const group = document.createElement("div");
          group.setAttribute("role", "group");
          group.setAttribute("aria-label", texts.turnInto);
          const title = document.createElement("div");
          title.className = "site-editor-block-menu-title";
          title.setAttribute("aria-hidden", "true");
          title.textContent = texts.turnInto;
          group.append(
            title,
            ...TURN_INTO.map((choice) => {
              const item = entry(texts.blockChoices[choice], turnInto(choice), "menuitemradio");
              item.setAttribute("aria-checked", String(choice === kind));
              if (choice === kind) {
                // A mark for the eye: aria-checked says it to assistive technologies.
                const mark = document.createElement("span");
                mark.setAttribute("aria-hidden", "true");
                mark.textContent = " ✓";
                item.append(mark);
              }
              return item;
            }),
          );
          menu.append(separator, group);
        }
        const box = wrap.getBoundingClientRect();
        const rect = grip.getBoundingClientRect();
        menu.style.top = `${rect.bottom - box.top + 4}px`;
        menu.style.left = `${rect.left - box.left}px`;
        menu.hidden = false;
        grip.setAttribute("expanded", "");
        menu.querySelector<HTMLButtonElement>("button:not(:disabled)")?.focus();
      };
      menu.addEventListener("keydown", (event) => {
        const enabled = [...menu.querySelectorAll<HTMLButtonElement>("button:not(:disabled)")];
        const index = enabled.indexOf(document.activeElement as HTMLButtonElement);
        if (event.key === "ArrowDown" || event.key === "ArrowUp") {
          const step = event.key === "ArrowDown" ? 1 : enabled.length - 1;
          enabled[(index + step) % enabled.length]?.focus();
        } else if (event.key === "Home" || event.key === "End") {
          enabled.at(event.key === "Home" ? 0 : -1)?.focus();
        } else if (event.key === "Escape") {
          closeMenu(true);
        } else if (event.key === "Tab") {
          closeMenu(false);
          return;
        } else {
          return;
        }
        event.preventDefault();
      });
      menu.addEventListener("focusout", (event) => {
        if (!menu.contains(event.relatedTarget as globalThis.Node | null)) {
          menu.hidden = true;
          grip.removeAttribute("expanded");
        }
      });
      grip.addEventListener("click", () => (menu.hidden ? openMenu() : closeMenu(true)));

      // `+`: a new block after this one, and the `/` menu to choose its kind.
      add.addEventListener("click", () => {
        if (!current) {
          return;
        }
        const node = view.state.doc.nodeAt(current.pos);
        if (!node) {
          return;
        }
        const after = current.pos + node.nodeSize;
        const isRule = node.type === schema.nodes.rule;
        const block = isRule
          ? schema.nodes.rule!.create({ level: node.attrs.level, orig: null })
          : schema.nodes.paragraph!.create();
        const tr = view.state.tr.insert(after, block);
        tr.setSelection(TextSelection.create(tr.doc, after + 1));
        view.dispatch(isRule ? tr : tr.insertText("/"));
        view.focus();
        place(selectedBlock(view));
      });

      // `⋮⋮`, dragged: the block goes before the sibling under the pointer, or
      // after the last. Pointer events: a button starts no HTML drag, and a
      // finger drags too. A press without a move stays a click.
      let dragged: { pos: number; node: Node; x: number; y: number; moving: boolean } | undefined;
      let into: number | undefined;
      let dragEnded = false;
      const siblingAt = (y: number): number | undefined => {
        if (!dragged) {
          return undefined;
        }
        const $pos = view.state.doc.resolve(dragged.pos);
        const start = $pos.start();
        let end = start;
        let found: number | undefined;
        $pos.parent.forEach((child, offset) => {
          end = start + offset + child.nodeSize;
          const dom = view.nodeDOM(start + offset);
          if (found !== undefined || child.type === schema.nodes.group_title) {
            return;
          }
          if (dom instanceof HTMLElement) {
            const rect = dom.getBoundingClientRect();
            if (y < rect.top + rect.height / 2) {
              found = start + offset;
            }
          }
        });
        return found ?? end;
      };
      const showDrop = (pos: number) => {
        const $pos = view.state.doc.resolve(pos);
        const after = $pos.nodeAfter && view.nodeDOM(pos);
        const before = !after && $pos.nodeBefore && view.nodeDOM(pos - $pos.nodeBefore.nodeSize);
        const dom = after || before;
        if (!(dom instanceof HTMLElement)) {
          drop.hidden = true;
          return;
        }
        const box = wrap.getBoundingClientRect();
        const rect = dom.getBoundingClientRect();
        drop.style.top = `${(after ? rect.top : rect.bottom) - box.top - 1}px`;
        drop.style.left = `${rect.left - box.left}px`;
        drop.style.width = `${rect.width}px`;
        drop.hidden = false;
      };
      grip.addEventListener("pointerdown", (event) => {
        const node = current && view.state.doc.nodeAt(current.pos);
        if (event.button !== 0 || !current || !node) {
          return;
        }
        dragEnded = false;
        dragged = { pos: current.pos, node, x: event.clientX, y: event.clientY, moving: false };
        grip.setPointerCapture(event.pointerId);
      });
      grip.addEventListener("pointermove", (event) => {
        if (!dragged) {
          return;
        }
        if (
          !dragged.moving &&
          Math.hypot(event.clientX - dragged.x, event.clientY - dragged.y) < 4
        ) {
          return;
        }
        if (!dragged.moving) {
          dragged.moving = true;
          closeMenu(false);
          current?.dom.classList.add("site-editor-dragged");
        }
        into = siblingAt(event.clientY);
        if (into !== undefined) {
          showDrop(into);
        }
      });
      const endDrag = (commit: boolean) => {
        const drag = dragged;
        dragged = undefined;
        drop.hidden = true;
        current?.dom.classList.remove("site-editor-dragged");
        if (!drag?.moving) {
          return;
        }
        // The click that follows the release opens no menu.
        dragEnded = true;
        const { pos, node } = drag;
        if (!commit || into === undefined || into === pos || into === pos + node.nodeSize) {
          return;
        }
        const tr = view.state.tr.delete(pos, pos + node.nodeSize);
        const at = tr.mapping.map(into);
        tr.insert(at, node);
        view.dispatch(tr.setSelection(NodeSelection.create(tr.doc, at)).scrollIntoView());
        place(selectedBlock(view));
      };
      grip.addEventListener("pointerup", () => endDrag(true));
      grip.addEventListener("pointercancel", () => endDrag(false));
      grip.addEventListener(
        "click",
        (event) => {
          if (dragEnded) {
            dragEnded = false;
            event.stopImmediatePropagation();
          }
        },
        true,
      );

      return {
        update: follow,
        destroy() {
          view.dom.removeEventListener("mousemove", onMove);
          wrap.removeEventListener("mouseleave", onLeave);
          side.remove();
          menu.remove();
          drop.remove();
        },
      };
    },
  });
}

/** The blocks to fix, highlighted. */
function problemsPlugin(options: ViewOptions): Plugin {
  const decorate = (doc: Node) =>
    DecorationSet.create(
      doc,
      options.problems(doc).flatMap(({ pos }) => {
        const node = pos >= 0 ? doc.nodeAt(pos) : null;
        return node
          ? [Decoration.node(pos, pos + node.nodeSize, { class: "site-editor-problem" })]
          : [];
      }),
    );
  const plugin: Plugin<DecorationSet> = new Plugin({
    state: {
      init: (_, state) => decorate(state.doc),
      apply: (tr, old) => (tr.docChanged ? decorate(tr.doc) : old),
    },
    props: { decorations: (state) => plugin.getState(state) },
  });
  return plugin;
}

export function createView(options: ViewOptions): EditorView {
  const wrap = options.mount.parentElement ?? options.mount;
  const nodes = schema.nodes;
  const marks = schema.marks;
  const state = EditorState.create({
    doc: options.doc,
    plugins: [
      menuPlugin(options, wrap),
      sideMenuPlugin(options, wrap),
      formatBarPlugin(options, wrap),
      tableEditing(),
      headerRowPlugin(),
      problemsPlugin(options),
      history(),
      inputRules({
        rules: [
          textblockTypeInputRule(/^(#{2,4})\s$/, nodes.heading!, (match) => ({
            level: match[1]!.length,
          })),
          wrappingInputRule(/^\s*([-*])\s$/, nodes.bullet_list!, (match) => ({ bullet: match[1] })),
          wrappingInputRule(/^(\d+)\.\s$/, nodes.ordered_list!, (match) => ({
            order: Number(match[1]),
          })),
          wrappingInputRule(/^\s*>\s$/, nodes.blockquote!),
          textblockTypeInputRule(/^```$/, nodes.code_block!),
          markRule(/(^|[^*])\*\*([^*]+)\*\*$/, marks.strong!),
          markRule(/(^|[^*])\*([^*\s][^*]*)\*$/, marks.em!),
          markRule(/(^|[^`])`([^`]+)`$/, marks.code!),
        ],
      }),
      keymap({
        "Mod-z": undo,
        "Shift-Mod-z": redo,
        "Mod-y": redo,
        "Mod-b": toggleMark(marks.strong!),
        "Mod-i": toggleMark(marks.em!),
        "Mod-e": toggleMark(marks.code!),
        Enter: chainCommands(
          enterInCell,
          leaveGroupTitle,
          splitRule,
          splitListItem(nodes.list_item!),
        ),
        Backspace: untitle,
        Tab: chainCommands(goToNextCell(1), sinkListItem(nodes.list_item!)),
        "Shift-Tab": chainCommands(goToNextCell(-1), liftListItem(nodes.list_item!)),
        "Alt-ArrowUp": move(-1),
        "Alt-ArrowDown": move(1),
      }),
      keymap(baseKeymap),
    ],
  });
  const view: EditorView = new EditorView(options.mount, {
    state,
    nodeViews: {
      rule: (node, view, getPos) => new RuleView(node, view, getPos, options),
      rule_group: (node) => new GroupView(node, options),
      example: (node, view, getPos) => new ExampleView(node, view, getPos, options),
      image_block: (node, view, getPos) => new ImageView(node, view, getPos, options),
      table: (node, view, getPos) => new TableView(node, view, getPos, options),
      custom_block: (node, view, getPos) => {
        const block = options.blocks.get(String((node.attrs.orig as Fields).kind));
        return block
          ? new CustomBlockView(node, view, getPos, options, block)
          : rawView(
              options.texts.rawSection(String((node.attrs.orig as Fields).kind)),
              undefined,
              options,
            );
      },
      raw_section: (node) =>
        rawView(
          options.texts.rawSection(String((node.attrs.orig as Fields).kind)),
          undefined,
          options,
        ),
      raw_body: (node) => rawView(options.texts.rawBody, node.attrs.markdown as string, options),
    },
    attributes: {
      role: "textbox",
      "aria-multiline": "true",
      "aria-label": options.texts.blocks,
      "aria-describedby": "site-editor-hint",
      class: "site-editor-text",
    },
    dispatchTransaction(tr) {
      view.updateState(view.state.apply(tr));
      if (tr.docChanged) {
        options.onChange(view.state.doc);
      }
    },
  });
  return view;
}
