/**
 * What lets a story of the base play under the prefix of any design system
 * (ADR 0054): the stories write `<u-button>`, and a design system replays
 * them as `<acme-button>`, with its own classes, tokens and texts. The prefix
 * comes from the preview (`unicornePreview({ prefix })`); it is `u` in the
 * base's Storybook.
 */
import { html as litHtml, type TemplateResult } from "lit";

/** The prefix of the base's tags, as the stories write them. */
const BASE = "u";

let prefix = BASE;

/** Sets the prefix the stories render. Called by `unicornePreview()`, before any story renders. */
export function setStoryPrefix(value: string): void {
  prefix = value;
}

/** The prefix the stories render: `acme`. */
export function storyPrefix(): string {
  return prefix;
}

/**
 * The tag of a component under the current prefix: `tag("button")` →
 * `"acme-button"`. Typed as the base's tag (`"u-button"`): the element has
 * the base's API under any prefix, and Storybook types `component` by tag.
 */
export function tag<Name extends string>(name: Name): `u-${Name}` {
  return `${prefix}-${name}` as `u-${Name}`;
}

/** Whether the design system has the component: its tag is registered. A story renders its optional parts with it. */
export function has(name: string): boolean {
  return customElements.get(tag(name)) !== undefined;
}

/**
 * A tag of the base in a CSS selector: `u-button`, `u-tabs > u-tab`. Not an
 * id, a class or an attribute that contains `u-`.
 */
const SELECTOR_TAG = /(^|[\s>+~,(])u-(?=[a-z])/g;

/** A selector with the base's tags under the current prefix: `css("u-tabs > u-tab")` → `"acme-tabs > acme-tab"`. */
export function css(selector: string): string {
  return prefix === BASE ? selector : selector.replace(SELECTOR_TAG, `$1${prefix}-`);
}

/**
 * A tag of the base where markup opens or closes an element: `<u-` and
 * `</u-`. Not a token (`--u-…`), an event (`@u-close`) or a class
 * (`u-text-heading-xl`), which every design system shares.
 */
const BASE_TAG = /(<\/?)u-(?=[a-z])/g;

/** The rewritten strings of each template, by its strings: Lit caches a template by the identity of its strings. */
const rewritten = new WeakMap<TemplateStringsArray, TemplateStringsArray>();

/** `strings`, with the base's tags under the current prefix. */
function withPrefix(strings: TemplateStringsArray): TemplateStringsArray {
  let result = rewritten.get(strings);
  if (!result) {
    const replaced = strings.map((string) => string.replace(BASE_TAG, `$1${prefix}-`));
    // Lit only renders a template strings array: an array with `raw`, as
    // lit/static-html.js builds one.
    result = Object.assign(replaced, { raw: replaced }) as unknown as TemplateStringsArray;
    rewritten.set(strings, result);
  }
  return result;
}

/**
 * Lit's `html`, with the base's tags under the prefix of the design system
 * the stories play in. In the base's Storybook, it is Lit's `html`.
 */
export function html(strings: TemplateStringsArray, ...values: unknown[]): TemplateResult {
  return litHtml(prefix === BASE ? strings : withPrefix(strings), ...values);
}
