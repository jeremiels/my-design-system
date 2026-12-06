/**
 * The entries of the navigation (ADR 0041, D9), each with its fields and its
 * moves. Fires `navigation-change` with the navigation changed.
 */
import { html } from "lit/static-html.js";
import type { Navigation, NavigationEntry } from "../../../shared/navigation.ts";
import {
  addEntry,
  blankEntry,
  canIndent,
  entries,
  entryKind,
  indentEntry,
  moveEntry,
  outdentEntry,
  removeEntry,
  replaceEntry,
  type EntryKind,
  type EntryPath,
} from "../state/navigation.ts";
import { EditorPanel, valueOf } from "./panel.ts";

export interface PageOption {
  readonly value: string;
  readonly label: string;
}

const KINDS: readonly EntryKind[] = ["page", "group", "link", "generated"];

export class SiteEditorNavigationPanel extends EditorPanel {
  static override properties = {
    ...EditorPanel.properties,
    navigation: { attribute: false },
    pages: { attribute: false },
    adding: { state: true },
  };

  declare navigation: Navigation;
  /** The pages an entry can show: the site's, then those that only a draft holds. */
  declare pages: readonly PageOption[];
  /** The kind of the entry to add. */
  declare adding: EntryKind;

  constructor() {
    super();
    this.navigation = [];
    this.pages = [];
    this.adding = "page";
  }

  #change(navigation: Navigation) {
    this.emit<Navigation>("navigation-change", navigation);
  }

  #fields(entry: NavigationEntry, path: EntryPath) {
    const { texts } = this;
    const select = this.tag("select");
    const field = this.tag("text-field");
    const change = (entry: NavigationEntry) =>
      this.#change(replaceEntry(this.navigation, path, entry));
    const label = (required: boolean) =>
      html`<${field}
        label=${texts.entryLabel}
        ?required=${required}
        .value=${("label" in entry && entry.label) || ""}
        @input=${(event: Event) =>
          change({ ...entry, label: valueOf(event) || undefined } as NavigationEntry)}
      ></${field}>`;
    switch (entryKind(entry)) {
      case "page":
        return html`<${select}
            label=${texts.entryPage}
            .options=${this.pages}
            .value=${(entry as { page: string }).page}
            @change=${(event: Event) => change({ ...entry, page: valueOf(event) })}
          ></${select}>
          ${label(false)}`;
      case "generated":
        return html`<${select}
            label=${texts.entrySection}
            .options=${(["components", "tokens", "icons"] as const).map((value) => ({
              value,
              label: texts.sections[value],
            }))}
            .value=${(entry as { generated: string }).generated}
            @change=${(event: Event) =>
              change({ ...entry, generated: valueOf(event) } as NavigationEntry)}
          ></${select}>
          ${label(false)}`;
      case "link":
        return html`${label(true)}
          <${field}
            label=${texts.entryHref}
            type="url"
            .value=${(entry as { href: string }).href}
            @input=${(event: Event) => change({ ...entry, href: valueOf(event) } as NavigationEntry)}
          ></${field}>`;
      default:
        return label(true);
    }
  }

  protected override render() {
    const { texts, navigation } = this;
    const button = this.tag("button");
    const select = this.tag("select");
    const tool = (label: string, disabled: boolean, act: () => Navigation) =>
      html`<${button}
        size="small"
        variant="neutral"
        appearance="outlined"
        ?disabled=${disabled}
        @click=${() => this.#change(act())}
        >${label}</${button}
      >`;
    return html`<ol class="site-editor-navigation" aria-label=${texts.navigationEntries}>
        ${entries(navigation).map(({ entry, path }) => {
          const index = path.at(-1)!;
          const siblings = path.length === 1 ? navigation.length : Infinity;
          return html`<li
            class="site-editor-navigation-entry"
            style=${`--depth: ${path.length - 1}`}
          >
            <strong>${texts.entryKinds[entryKind(entry)]}</strong>
            <div class="site-editor-navigation-fields">${this.#fields(entry, path)}</div>
            <div class="site-editor-navigation-tools">
              ${tool(texts.moveUp, index === 0, () => moveEntry(navigation, path, -1))}
              ${tool(texts.moveDown, index + 1 >= siblings, () => moveEntry(navigation, path, 1))}
              ${tool(texts.indent, !canIndent(navigation, path), () => indentEntry(navigation, path))}
              ${tool(texts.outdent, path.length < 2, () => outdentEntry(navigation, path))}
              ${tool(texts.remove, false, () => removeEntry(navigation, path))}
            </div>
          </li>`;
        })}
      </ol>
      <div class="site-editor-navigation-add">
        <${select}
          label=${texts.addEntry}
          .options=${KINDS.map((value) => ({ value, label: texts.entryKinds[value] }))}
          .value=${this.adding}
          @change=${(event: Event) => (this.adding = valueOf(event) as EntryKind)}
        ></${select}>
        <${button}
          variant="secondary"
          @click=${() =>
            this.#change(
              addEntry(navigation, [], blankEntry(this.adding, this.pages[0]?.value ?? "")),
            )}
          >${texts.addEntry}</${button}
        >
      </div>`;
  }
}
