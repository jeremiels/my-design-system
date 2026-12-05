// The page both test files render: ACME's page, with a Nova zone, and an
// ACME zone inside the Nova zone, as a Nova product card would hold an ACME
// widget. Each file loads the sheets of one way to build such a page.
import { html, render } from "lit";

/** `--u-palette-brand-600` of each brand: the background of its buttons. */
export const ACME_ACTION = "rgb(122, 74, 186)";
export const NOVA_ACTION = "rgb(15, 118, 110)";

/** `--u-radius-md` in each version of the base, in rem: 2.0.0 rounds the corners. */
export const RADIUS_0 = 0.25;
export const RADIUS_2 = 0.5;

type Lit = HTMLElement & { updateComplete: Promise<boolean>; shadowRoot: ShadowRoot };

export async function renderPage() {
  document.documentElement.dataset.brand = "acme";
  render(
    html`
      <acme-button id="acme-button">ACME</acme-button>
      <acme-alert id="acme-alert">ACME</acme-alert>
      <acme-modal id="acme-modal" heading="ACME"></acme-modal>
      <section data-brand="nova">
        <nova-button id="nova-button">Nova</nova-button>
        <nova-alert id="nova-alert">Nova</nova-alert>
        <nova-modal id="nova-modal" heading="Nova"></nova-modal>
        <div data-brand="acme">
          <acme-button id="acme-in-nova">ACME in Nova</acme-button>
        </div>
      </section>
    `,
    document.body,
  );
  const tags = ["button", "alert", "modal"].flatMap((name) => [`acme-${name}`, `nova-${name}`]);
  await Promise.all(tags.map((tag) => customElements.whenDefined(tag)));
  const elements = [...document.body.querySelectorAll<Lit>("[id]")];
  await Promise.all(elements.map((element) => element.updateComplete));
  return (id: string) => document.getElementById(id) as Lit;
}

/** The base's version that registered `tag`. */
export const baseOf = (tag: string) =>
  (customElements.get(tag) as unknown as { versions: { base: string } }).versions.base;

/** The value of a custom property on an element: what its shadow root reads. */
export const token = (element: Element, name: string) =>
  getComputedStyle(element).getPropertyValue(name).trim();

/** The corner radius of an alert, in rem: a minified sheet writes `.25rem`. */
export const radius = (alert: Element) =>
  Number.parseFloat(token(alert, "--u-alert-border-radius"));

/** The background its `<button>` draws. */
export const background = (button: Lit) =>
  getComputedStyle(button.shadowRoot.querySelector('[part="button"]')!).backgroundColor;
