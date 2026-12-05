/**
 * The script of the site's pages, in the browser (ADR 0041, D7): the search
 * of the icons page, and the choice of a version (D12). The components
 * hydrate on their own: the site's entry loads Lit's hydration support,
 * then the design system's components.
 */
import { setUpVersions } from "./versions.ts";

const versions = document.querySelector<Parameters<typeof setUpVersions>[0]>("[data-site-version]");
if (versions) {
  void setUpVersions(versions);
}

const search = document.querySelector<HTMLElement & { value: string }>("[data-site-icon-search]");
const status = document.querySelector<HTMLElement>("[data-site-icon-count]");
const icons = [...document.querySelectorAll<HTMLElement>("[data-site-icon]")];

search?.addEventListener("input", () => {
  const words = search.value.toLowerCase().split(/\s+/).filter(Boolean);
  let shown = 0;
  for (const icon of icons) {
    const keys = icon.dataset.siteIcon ?? "";
    icon.hidden = !words.every((word) => keys.includes(word));
    shown += icon.hidden ? 0 : 1;
  }
  if (status) {
    const format = shown === icons.length ? status.dataset.all : status.dataset.shown;
    status.textContent = (format ?? "")
      .replace("{shown}", String(shown))
      .replace("{total}", String(icons.length));
  }
});
