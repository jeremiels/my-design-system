// The skip link of a page, with the real keyboard: first Tab, Enter, then
// the next Tab enters the content. Chromium.
import { afterEach, expect, it } from "vitest";
import { userEvent } from "vitest/browser";
import "../../define.js";
import type { Page } from "./page.js";

afterEach(() => {
  document.body.replaceChildren();
});

it("skips the header and the navigation: Tab, Enter, then Tab enters the content", async () => {
  document.body.innerHTML = `
    <u-page>
      <u-header slot="header" service-name="Requests" href="#"></u-header>
      <u-side-nav slot="navigation" label="Requests">
        <u-side-nav-item label="Received" href="#received" current></u-side-nav-item>
      </u-side-nav>
      <h1>Received requests</h1>
      <button id="first">Review the first one</button>
    </u-page>`;
  const page = document.querySelector<Page>("u-page")!;
  await page.updateComplete;
  const skip = page.shadowRoot!.querySelector('[part~="skip-link"]');

  await userEvent.keyboard("{Tab}");
  expect(page.shadowRoot!.activeElement).toBe(skip);
  await userEvent.keyboard("{Enter}");
  expect(page.shadowRoot!.activeElement).toBe(page.shadowRoot!.querySelector("main"));
  await userEvent.keyboard("{Tab}");
  expect(document.activeElement).toBe(document.querySelector("#first"));
});

it("moves the focus to the content with focusContent()", async () => {
  document.body.innerHTML = `<u-page><p>Content</p></u-page>`;
  const page = document.querySelector<Page>("u-page")!;
  await page.updateComplete;
  page.focusContent();
  expect(page.shadowRoot!.activeElement).toBe(page.shadowRoot!.querySelector("main"));
});

it("names the region of its banner while a visible notice fills it", async () => {
  document.body.innerHTML = `
    <u-page banner-label="Information importante">
      <u-notice slot="banner" dismissible>Information: closed on Monday.</u-notice>
      <p>Content</p>
    </u-page>`;
  const page = document.querySelector<Page>("u-page")!;
  await page.updateComplete;
  const banner = page.shadowRoot!.querySelector('[part~="banner"]')!;
  // After its first render: the page reads its slot then.
  await expect.poll(() => banner.getAttribute("role")).toBe("region");
  expect(banner.getAttribute("aria-label")).toBe("Information importante");

  // Closed, the notice leaves an empty region: no landmark.
  const notice = document.querySelector("u-notice")!;
  await (notice as HTMLElement & { updateComplete: Promise<boolean> }).updateComplete;
  notice.shadowRoot!.querySelector<HTMLElement>('[part~="close-button"]')!.click();
  await expect.poll(() => banner.hasAttribute("role")).toBe(false);
  expect(banner.hasAttribute("aria-label")).toBe(false);
});

it("has no region without a banner", async () => {
  document.body.innerHTML = `<u-page><p>Content</p></u-page>`;
  const page = document.querySelector<Page>("u-page")!;
  await page.updateComplete;
  expect(page.shadowRoot!.querySelector('[part~="banner"]')!.hasAttribute("role")).toBe(false);
});

it("names the region once a script shows a hidden notice", async () => {
  document.body.innerHTML = `
    <u-page>
      <u-notice slot="banner" hidden>Warning: an older version.</u-notice>
      <p>Content</p>
    </u-page>`;
  const page = document.querySelector<Page>("u-page")!;
  await page.updateComplete;
  const banner = page.shadowRoot!.querySelector('[part~="banner"]')!;
  expect(banner.hasAttribute("role")).toBe(false);
  document.querySelector("u-notice")!.hidden = false;
  await expect.poll(() => banner.getAttribute("role")).toBe("region");
});
