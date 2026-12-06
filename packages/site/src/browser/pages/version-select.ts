/**
 * The choice of a version, in the header of each page (ADR 0041, D12): its
 * options come from `versions.json`, at the root of the versions.
 */
import { siteFiles } from "../../shared/routes.ts";
import { NEXT, versionTarget, type VersionList } from "../../shared/versions.ts";

/** The `select` of the versions, as the header renders it. */
type VersionSelect = HTMLElement & {
  value: string;
  options: readonly { value: string; label: string }[];
  readonly updateComplete?: Promise<unknown>;
};

/** What the choice of a version reads and does: the page's own by default. */
export interface VersionDeps {
  readonly fetch: typeof fetch;
  readonly location: Pick<Location, "pathname" | "assign">;
}

/**
 * Fills the choice of a version from `versions.json`, shows the banner of
 * an older version, and opens the same page in the version chosen: the home
 * of that version when it lacks the page. Without `versions.json`, the
 * choice keeps the site's own version.
 */
export async function setUpVersions(
  select: VersionSelect,
  deps: VersionDeps = { fetch: (...args) => fetch(...args), location },
): Promise<void> {
  const { siteVersion: current = "", siteRoot: root = "/" } = select.dataset;
  const response = await deps.fetch(`${root}${siteFiles.versions}`).catch(() => undefined);
  const list = response?.ok
    ? ((await response.json().catch(() => undefined)) as VersionList | undefined)
    : undefined;
  if (!list) {
    return;
  }
  const label = (name: string) =>
    name === NEXT
      ? (select.dataset.nextLabel ?? name)
      : name === list.latest
        ? (select.dataset.latestLabel ?? "{name}").replace("{name}", name)
        : name;
  // Hydrated first: options set before its first update would not match its server render.
  await customElements.whenDefined(select.localName);
  await select.updateComplete;
  select.options = list.versions.map((name) => ({ value: name, label: label(name) }));
  select.value = current;
  const outdated = document.querySelector<HTMLElement>("[data-site-outdated]");
  if (outdated && current !== list.latest && list.versions.includes(current)) {
    outdated.hidden = false;
  }
  select.addEventListener("change", async () => {
    const to = select.value;
    if (to === current) {
      return;
    }
    const target = versionTarget(deps.location.pathname, root, current, to);
    const found = await deps.fetch(target, { method: "HEAD" }).catch(() => undefined);
    deps.location.assign(found?.ok ? target : `${root}${to}/`);
  });
}

// The page's own choice of a version, when its header has one.
const select = document.querySelector<VersionSelect>("[data-site-version]");
if (select) {
  void setUpVersions(select);
}
