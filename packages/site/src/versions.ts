/**
 * The versions of a site (ADR 0041, D12): one site per published version
 * of the design system, built from its tag, and one for its main branch,
 * `next`. Each is served under its own path, `/2.3/`, `/next/`; the root
 * holds `versions.json`, which lists them, as mike does for MkDocs. Without
 * Node API: the page script reads the list in the browser.
 */

/** The version built from the main branch: the next one. */
export const NEXT = "next";

/** `versions.json`, at the root of the site. */
export interface VersionList {
  /** The latest published version: the root leads to it. `next` while none is published. */
  readonly latest: string;
  /** Every version, `next` first, then the newest first. */
  readonly versions: readonly string[];
}

/** The version a site is built for, and the root its versions share. */
export interface SiteVersion {
  /** Its name: `2.3`, `next`. */
  readonly name: string;
  /** The path of the root of the versions, with its slashes: `/`, `/docs/`. */
  readonly root: string;
}

/** A path with its slashes: `/docs/`, `/`. */
export const rootOf = (base = "/") => `/${base.replace(/^\/+|\/+$/g, "")}/`.replace(/^\/\/$/, "/");

/** The numbers of a version, `2.10` → `[2, 10]`; none for a name that holds none. */
const numbersOf = (name: string) =>
  /^v?\d+(\.\d+)*$/.test(name) ? name.replace(/^v/, "").split(".").map(Number) : undefined;

/** Two versions in their order: `next` first, then the newest, then the other names. */
export function compareVersions(a: string, b: string): number {
  if (a === NEXT || b === NEXT) {
    return a === b ? 0 : a === NEXT ? -1 : 1;
  }
  const x = numbersOf(a);
  const y = numbersOf(b);
  if (x && y) {
    for (let i = 0; i < Math.max(x.length, y.length); i++) {
      const diff = (y[i] ?? 0) - (x[i] ?? 0);
      if (diff !== 0) {
        return diff;
      }
    }
    return 0;
  }
  return x ? -1 : y ? 1 : a.localeCompare(b);
}

/** The list of `versions.json`, from the names of the versions built. */
export function versionList(names: readonly string[], latest?: string): VersionList {
  const versions = [...new Set(names)].sort(compareVersions);
  const published = versions.filter((name) => name !== NEXT);
  if (latest && !versions.includes(latest)) {
    throw new Error(`La version ${latest} n'est pas construite : ${versions.join(", ")}.`);
  }
  return { latest: latest ?? published[0] ?? NEXT, versions };
}

/**
 * The same page in another version: `/2.3/composants/button/` becomes
 * `/next/composants/button/`. The home of that version when the path is
 * not in one.
 */
export function versionTarget(path: string, root: string, from: string, to: string): string {
  const prefix = `${root}${from}/`;
  return path.startsWith(prefix) ? `${root}${to}/${path.slice(prefix.length)}` : `${root}${to}/`;
}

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
  const response = await deps.fetch(`${root}versions.json`).catch(() => undefined);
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
