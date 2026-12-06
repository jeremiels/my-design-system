/**
 * The search of the icons page (ADR 0041, D7): it hides the icons whose
 * name, keywords, categories and aliases don't hold every word typed.
 */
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
