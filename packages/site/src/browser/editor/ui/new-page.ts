/**
 * The form of a new page (ADR 0041, D9): its title, and its place in the
 * navigation. `show()` opens it; it fires `page-create` with the page.
 */
import { nothing } from "lit";
import { html, unsafeStatic } from "lit/static-html.js";
import type { Navigation } from "../../../shared/navigation.ts";
import { canHoldItems, type EntryPath } from "../state/navigation.ts";
import { EditorPanel, valueOf } from "./panel.ts";

export interface NewPageDetail {
  readonly title: string;
  /** The entry it goes under, `[]` for the top of the navigation; none outside it. */
  readonly under: EntryPath | undefined;
}

interface Form {
  readonly navigation: Navigation;
  title: string;
  under: string;
}

export class SiteEditorNewPage extends EditorPanel {
  static override properties = {
    ...EditorPanel.properties,
    placing: { type: Boolean },
    pageNames: { attribute: false },
    form: { state: true },
  };

  /** Whether the site has a navigation to place the page in. */
  declare placing: boolean;
  /** The names of the site's pages, by `id`: an entry of a page is named after it. */
  declare pageNames: ReadonlyMap<string, string>;
  declare form: Form | undefined;

  constructor() {
    super();
    this.placing = false;
    this.pageNames = new Map();
  }

  /** Opens the form, with the navigation the page can go in. */
  show(navigation: Navigation) {
    this.form = { navigation, title: "", under: "" };
  }

  #create() {
    const form = this.form!;
    const title = form.title.trim();
    if (!title) {
      return;
    }
    this.form = undefined;
    this.emit<NewPageDetail>("page-create", {
      title,
      under: form.under ? (JSON.parse(form.under) as EntryPath) : undefined,
    });
  }

  protected override render() {
    const { texts, form } = this;
    const modal = this.tag("modal");
    const field = this.tag("text-field");
    const select = this.tag("select");
    const button = this.tag("button");
    const placements = [
      { value: "", label: texts.nowhere },
      { value: "[]", label: texts.header },
      ...(form?.navigation ?? []).flatMap((entry, index) =>
        canHoldItems(entry)
          ? [
              {
                value: JSON.stringify([index]),
                label:
                  ("label" in entry && entry.label) ||
                  ("page" in entry && this.pageNames.get(entry.page)) ||
                  String(index + 1),
              },
            ]
          : [],
      ),
    ];
    return html`<${modal}
      label=${texts.newPage}
      close-label=${texts.cancel}
      ?open=${!!form}
      @${unsafeStatic(`${this.prefix}-close`)}=${() => (this.form = undefined)}
    >
      ${
        form
          ? html`<form
              class="site-editor-form"
              @submit=${(event: Event) => {
                event.preventDefault();
                this.#create();
              }}
            >
              <${field}
                label=${texts.newPageTitle}
                required
                autofocus
                .value=${form.title}
                @input=${(event: Event) => (form.title = valueOf(event))}
              ></${field}>
              ${
                this.placing
                  ? html`<${select}
                      label=${texts.placement}
                      hint=${texts.placementHint}
                      .options=${placements}
                      .value=${form.under}
                      @change=${(event: Event) => (form.under = valueOf(event))}
                    ></${select}>`
                  : nothing
              }
              <div class="site-editor-actions">
                <${button} type="submit">${texts.createPage}</${button}>
                <${button}
                  variant="neutral"
                  appearance="outlined"
                  @click=${() => (this.form = undefined)}
                  >${texts.cancel}</${button}
                >
              </div>
            </form>`
          : nothing
      }
    </${modal}>`;
  }
}
