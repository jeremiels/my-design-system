/**
 * The formatting bar of the editor (ADR 0041, D9): above a selected text,
 * bold, italic, code and link, as in Notion. The bar is the design system's
 * `toolbar`, its buttons `toggle-button`s, pressed when the selection has
 * the mark.
 *
 * Alt+F10 reaches it from the text, as in Gutenberg, TinyMCE and CKEditor;
 * Escape goes back. Mod-K opens the address of the link. The address field
 * sits below the toolbar, outside it: its arrow keys move the caret.
 */
import { toggleMark } from "prosemirror-commands";
import type { MarkType } from "prosemirror-model";
import { Plugin, TextSelection, type Command, type EditorState } from "prosemirror-state";
import type { EditorView } from "prosemirror-view";
import { schema } from "../state/model.ts";
import type { EditorTexts } from "../texts.ts";

export interface FormatBarOptions {
  /** The prefix of the design system's tags: `acme`. */
  readonly prefix: string;
  readonly texts: EditorTexts;
}

/** The address of the first link in the selection. */
function linkIn(state: EditorState): string | undefined {
  const { from, to } = state.selection;
  let href: string | undefined;
  state.doc.nodesBetween(from, to, (node) => {
    href ??= schema.marks.link!.isInSet(node.marks)?.attrs.href as string | undefined;
  });
  return href;
}

/** A text selected, in a block whose text takes marks. */
function formattable(state: EditorState): boolean {
  const { selection } = state;
  return (
    selection instanceof TextSelection &&
    !selection.empty &&
    (toggleMark(schema.marks.link!, { href: "" })(state) ||
      [schema.marks.strong!, schema.marks.em!, schema.marks.code!].some((type) =>
        toggleMark(type)(state),
      ))
  );
}

/** Puts the link on the selection, or takes it away with an empty address. */
const setLink =
  (href: string): Command =>
  (state, dispatch) => {
    const { from, to } = state.selection;
    const link = schema.marks.link!;
    const tr = state.tr.removeMark(from, to, link);
    if (href) {
      tr.addMark(from, to, link.create({ href }));
    }
    dispatch?.(tr);
    return true;
  };

export function formatBarPlugin(options: FormatBarOptions, wrap: HTMLElement): Plugin {
  const { prefix, texts } = options;
  let bar: HTMLElement | undefined;
  let openLink: (() => void) | undefined;
  let focusBar: (() => void) | undefined;
  return new Plugin({
    props: {
      handleKeyDown(view, event) {
        if (!bar || !formattable(view.state)) {
          return false;
        }
        if (event.altKey && event.key === "F10") {
          focusBar?.();
          return true;
        }
        if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
          openLink?.();
          return true;
        }
        return false;
      },
    },
    view(view: EditorView) {
      const element = <T extends HTMLElement>(name: string) =>
        document.createElement(`${prefix}-${name}`) as T;
      bar = document.createElement("div");
      bar.className = "site-editor-format";
      bar.hidden = true;
      const toolbar = element("toolbar");
      toolbar.setAttribute("label", texts.formatting);

      const marks: { type: MarkType; button: HTMLElement }[] = [];
      const toggle = (label: string, glyph: HTMLElement | string) => {
        const button = element("toggle-button");
        button.setAttribute("appearance", "plain");
        button.setAttribute("size", "small");
        if (typeof glyph === "string") {
          button.textContent = glyph;
        } else {
          button.setAttribute("label", label);
          button.append(glyph);
        }
        toolbar.append(button);
        return button;
      };
      const glyph = (tag: string, text: string) => {
        const part = document.createElement(tag);
        part.textContent = text;
        part.setAttribute("aria-hidden", "true");
        return part;
      };
      for (const [type, label, tag, text] of [
        [schema.marks.strong!, texts.bold, "b", "G"],
        [schema.marks.em!, texts.italic, "i", "I"],
        [schema.marks.code!, texts.inlineCode, "code", "</>"],
      ] as const) {
        marks.push({ type, button: toggle(label, glyph(tag, text)) });
      }
      const linkButton = toggle(texts.link, texts.link);

      // The address of the link: a form, so that Enter in its field applies it.
      const form = document.createElement("form");
      form.className = "site-editor-link";
      form.hidden = true;
      const address = element<HTMLElement & { value: string }>("text-field");
      address.setAttribute("label", texts.linkAddress);
      address.setAttribute("type", "url");
      const apply = element("button");
      apply.setAttribute("type", "submit");
      apply.setAttribute("size", "small");
      apply.textContent = texts.applyLink;
      const unlink = element("button");
      unlink.setAttribute("type", "button");
      unlink.setAttribute("size", "small");
      unlink.setAttribute("variant", "neutral");
      unlink.setAttribute("appearance", "outlined");
      unlink.textContent = texts.removeLink;
      form.append(address, apply, unlink);
      bar.append(toolbar, form);
      wrap.append(bar);

      let selecting = false;
      let destroyed = false;
      const holdsFocus = () => bar!.contains(document.activeElement);
      /** Shows the bar above the selection, below it at the top of the page. */
      const refresh = () => {
        const { state } = view;
        const visible = !selecting && formattable(state) && (view.hasFocus() || holdsFocus());
        if (!visible) {
          bar!.hidden = true;
          form.hidden = true;
          return;
        }
        for (const { type, button } of marks) {
          button.toggleAttribute(
            "pressed",
            state.doc.rangeHasMark(state.selection.from, state.selection.to, type),
          );
          button.toggleAttribute("disabled", !toggleMark(type)(state));
        }
        linkButton.toggleAttribute("pressed", linkIn(state) !== undefined);
        bar!.hidden = false;
        const box = wrap.getBoundingClientRect();
        const start = view.coordsAtPos(state.selection.from);
        const end = view.coordsAtPos(state.selection.to);
        const above = start.top - box.top - bar!.offsetHeight - 8;
        const top = above >= 0 ? above : end.bottom - box.top + 8;
        const left = Math.min(start.left - box.left, wrap.clientWidth - bar!.offsetWidth);
        bar!.style.top = `${top}px`;
        bar!.style.left = `${Math.max(0, left)}px`;
      };
      const later = () => setTimeout(() => destroyed || refresh());
      const back = () => {
        form.hidden = true;
        view.focus();
        refresh();
      };

      focusBar = () => {
        refresh();
        const items = [...toolbar.children] as HTMLElement[];
        (
          items.find((item) => item.tabIndex === 0 && !item.hasAttribute("disabled")) ??
          items.find((item) => !item.hasAttribute("disabled"))
        )?.focus();
      };
      openLink = () => {
        refresh();
        const href = linkIn(view.state);
        address.value = href ?? "";
        unlink.hidden = href === undefined;
        form.hidden = false;
        refresh();
        address.focus();
      };

      // A click keeps the focus, and the selection, in the text.
      toolbar.addEventListener("mousedown", (event) => event.preventDefault());
      for (const { type, button } of marks) {
        button.addEventListener("click", (event) => {
          toggleMark(type)(view.state, view.dispatch);
          // From the keyboard, the focus stays in the bar: the next mark is one arrow away.
          if ((event as MouseEvent).detail > 0) {
            view.focus();
          }
          refresh();
        });
      }
      linkButton.addEventListener("click", () => (form.hidden ? openLink!() : back()));
      form.addEventListener("submit", (event) => {
        event.preventDefault();
        setLink(address.value.trim())(view.state, view.dispatch);
        back();
      });
      unlink.addEventListener("click", () => {
        setLink("")(view.state, view.dispatch);
        back();
      });
      // Enter submits the form, then gives the text the focus: the key itself goes nowhere.
      form.addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
          event.preventDefault();
        }
      });
      bar.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
          event.preventDefault();
          back();
        }
      });

      const onDown = () => {
        selecting = true;
        refresh();
        document.addEventListener(
          "mouseup",
          () => {
            selecting = false;
            later();
          },
          { once: true },
        );
      };
      view.dom.addEventListener("mousedown", onDown);
      view.dom.addEventListener("focusout", later);
      view.dom.addEventListener("focusin", later);
      bar.addEventListener("focusout", later);
      return {
        update: refresh,
        destroy() {
          destroyed = true;
          view.dom.removeEventListener("mousedown", onDown);
          view.dom.removeEventListener("focusout", later);
          view.dom.removeEventListener("focusin", later);
          bar?.remove();
          bar = undefined;
        },
      };
    },
  });
}
