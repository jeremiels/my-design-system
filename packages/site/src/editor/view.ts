/**
 * The editing surface (ADR 0041, D9): one ProseMirror view of the whole
 * entry. `/` opens the menu of blocks; a handle beside the hovered block
 * drags it; Alt+Arrow moves it; Tab nests a list item; Backspace at the
 * start of a title makes it text. The level of a rule is the design
 * system's `select`.
 */
import type { GuidelineLevel } from "@unicorne/catalog";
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
import type { MarkType, Node } from "prosemirror-model";
import { liftListItem, sinkListItem, splitListItem, wrapInList } from "prosemirror-schema-list";
import { EditorState, NodeSelection, Plugin, TextSelection, type Command } from "prosemirror-state";
import {
  Decoration,
  DecorationSet,
  EditorView,
  type NodeView,
  type ViewMutationRecord,
} from "prosemirror-view";
import { resolvePath, type RepositoryFiles } from "./files.ts";
import { schema, type Fields, type Problem } from "./model.ts";
import type { BlockChoice, EditorTexts } from "./texts.ts";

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

function exampleView(node: Node, options: ViewOptions): NodeView {
  const example = node.attrs.orig as {
    title?: string;
    showcase?: { kind?: string; url?: string; alt?: string };
  };
  return new AtomView(
    "site-editor-example",
    (dom) => {
      const title = document.createElement("strong");
      title.textContent = example.title ?? options.texts.example;
      const canvas = document.createElement("div");
      canvas.className = "site-editor-example-canvas";
      const url = example.showcase?.url;
      const markup =
        example.showcase?.kind === "html" && url
          ? options.files.text(resolvePath(options.path, url))
          : undefined;
      // The fragment of a file of the repository, as the site renders it.
      canvas.innerHTML = markup ?? "";
      dom.replaceChildren(title, canvas);
    },
    options.files,
  );
}

function imageView(node: Node, options: ViewOptions): NodeView {
  return new AtomView(
    "site-editor-image",
    (dom) => {
      const image = document.createElement("img");
      image.alt = node.attrs.alt as string;
      image.src = options.files.url(resolvePath(options.path, node.attrs.src as string)) ?? "";
      dom.replaceChildren(image);
    },
    options.files,
  );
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
          .filter(([id]) => id !== "rules" || state.selection.$from.depth === 1)
          .map(([id, label]) => ({ id, label }));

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
            empty && $from.parent.isTextblock && $from.parent.type !== schema.nodes.code_block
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

/** One handle, beside the hovered rule or block, as in Notion: it drags it. */
function handlePlugin(wrap: HTMLElement): Plugin {
  return new Plugin({
    view(view) {
      const handle = document.createElement("span");
      handle.className = "site-editor-handle";
      handle.textContent = "⋮⋮";
      handle.draggable = true;
      handle.setAttribute("aria-hidden", "true");
      handle.hidden = true;
      wrap.append(handle);
      let current: { pos: number; dom: HTMLElement } | undefined;
      const show = (event: MouseEvent) => {
        let target = event.target as HTMLElement | null;
        while (
          target &&
          target.parentElement !== view.dom &&
          !target.classList.contains("site-editor-rule")
        ) {
          target = target.parentElement;
        }
        if (!target) {
          return;
        }
        let found: number | undefined;
        view.state.doc.descendants((_, pos) => {
          if (found === undefined && view.nodeDOM(pos) === target) {
            found = pos;
          }
          return found === undefined;
        });
        if (found === undefined) {
          return;
        }
        current = { pos: found, dom: target };
        handle.style.top = `${target.getBoundingClientRect().top - wrap.getBoundingClientRect().top}px`;
        handle.hidden = false;
      };
      view.dom.addEventListener("mousemove", show);
      handle.addEventListener("dragstart", (event) => {
        if (!current || !event.dataTransfer) {
          return;
        }
        const selection = NodeSelection.create(view.state.doc, current.pos);
        view.dispatch(view.state.tr.setSelection(selection));
        event.dataTransfer.setData("text/plain", selection.node.textContent);
        event.dataTransfer.effectAllowed = "move";
        event.dataTransfer.setDragImage(current.dom, 0, 0);
        view.dragging = { slice: selection.content(), move: true };
      });
      return {
        destroy() {
          view.dom.removeEventListener("mousemove", show);
          handle.remove();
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
      handlePlugin(wrap),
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
        Enter: chainCommands(leaveGroupTitle, splitRule, splitListItem(nodes.list_item!)),
        Backspace: untitle,
        Tab: sinkListItem(nodes.list_item!),
        "Shift-Tab": liftListItem(nodes.list_item!),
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
      example: (node) => exampleView(node, options),
      image_block: (node) => imageView(node, options),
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
