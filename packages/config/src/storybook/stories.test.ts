import { render } from "lit";
import { afterEach, describe, expect, it } from "vitest";
import { css, has, html, setStoryPrefix, tag } from "./stories.ts";

afterEach(() => setStoryPrefix("u"));

/** The markup Lit renders for a template, without its comment markers. */
function markup(template: ReturnType<typeof html>): string {
  const host = document.createElement("div");
  render(template, host);
  return host.innerHTML.replace(/<!--[^>]*-->/g, "");
}

describe("the helpers of the stories", () => {
  it("render the base's tags under the prefix, and nothing else", () => {
    setStoryPrefix("acme");
    const label = "Envoyer";
    expect(
      markup(
        html`<u-button class="u-text-body" style="--u-x: 1" @u-close=${() => {}}
          >${label}</u-button
        >`,
      ),
    ).toBe('<acme-button class="u-text-body" style="--u-x: 1">Envoyer</acme-button>');
  });

  it("leave the base's templates as Lit writes them", () => {
    const strings = ["<u-tag>", "</u-tag>"];
    const template = html(
      Object.assign(strings, { raw: strings }) as unknown as TemplateStringsArray,
      "x",
    );
    expect(template.strings).toBe(strings);
  });

  it("rewrite each template once: Lit caches it by its strings", () => {
    setStoryPrefix("acme");
    const view = () => html`<u-badge></u-badge>`;
    expect(view().strings).toBe(view().strings);
  });

  it("give the tags of selectors and of components", () => {
    setStoryPrefix("acme");
    expect(css("u-tabs > u-tab:first-child, .u-x, #u-y")).toBe(
      "acme-tabs > acme-tab:first-child, .u-x, #u-y",
    );
    expect(tag("button")).toBe("acme-button");
    expect(has("never-registered")).toBe(false);
  });
});
