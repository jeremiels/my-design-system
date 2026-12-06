/**
 * The documentation a site publishes, for the tools of its version (ADR
 * 0039, ADR 0041): a correction of a DSDS document, edited on the site,
 * reaches the command line and the MCP server without a new package.
 *
 * Each version of the site publishes `docs.json`: the data its DSDS
 * documents give, its components, tokens, icons and pages. The tools read
 * the file of their installed version, keep it in a cache, and lay it over
 * the documentation of the package, whose rules of `check` and code stay.
 * Offline, or when the site doesn't answer, they read the package's.
 */
import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { homedir } from "node:os";
import { join } from "node:path";
import type { DesignSystemDocs } from "./model.ts";
import {
  isPublished,
  PUBLISHED_FILE,
  withPublished,
  type PublishedDocs,
} from "./published-docs.ts";

export * from "./published-docs.ts";

/** Whether a file is the documentation of this design system, in a format this tool reads. */
const isPublishedFor = (value: unknown, bundled: DesignSystemDocs): value is PublishedDocs =>
  isPublished(value) &&
  value.name === bundled.name &&
  value.prefix === bundled.prefix &&
  value.package === bundled.package;

/**
 * The folder of a version of the site: `2.3` for the package `2.3.1`.
 * A version before its release, `2.4.0-beta.1` or `0.0.0`, reads `next`.
 */
export function versionFolder(version: string): string {
  const match = /^(\d+)\.(\d+)\.(\d+)(-.*)?$/.exec(version);
  if (!match || match[4] || version === "0.0.0") {
    return "next";
  }
  return `${match[1]}.${match[2]}`;
}

/** Where the documentation of a design system is published. */
export interface PublishedDocsOptions {
  /** The address of its site, the root of its versions: `https://acme.github.io/acme-design-system/`. */
  readonly site: string | URL;
  /** The version of its package, installed: `2.3.1`. Its site's folder is `2.3`. */
  readonly version: string;
  /** Whether the site has a folder per version (ADR 0041, D12): `true` by default. */
  readonly versioned?: boolean;
  /** How long a file read stays fresh, in milliseconds: one hour by default. */
  readonly ttl?: number;
  /** How long the site has to answer, in milliseconds: three seconds by default. */
  readonly timeout?: number;
  /** The folder of the cache: `~/.cache/unicorne-docs` by default, or `$XDG_CACHE_HOME`. */
  readonly cacheDir?: string;
  /**
   * `UNICORNE_DOCS=bundled` reads the package's documentation only: offline,
   * in a CI. `UNICORNE_DOCS_SITE` replaces `site`: a copy of the site, a test.
   */
  readonly env?: Readonly<Record<string, string | undefined>>;
  readonly fetch?: typeof fetch;
  readonly now?: () => number;
}

/** Where the documentation came from. */
export type DocsOrigin = "published" | "cache" | "bundled";

/** The documentation, and where it came from. */
export interface LoadedDocs {
  readonly docs: DesignSystemDocs;
  readonly origin: DocsOrigin;
  /** The address of `docs.json` read. */
  readonly url: string;
}

interface CachedFile {
  readonly fetchedAt: number;
  readonly etag?: string;
  readonly body: unknown;
}

/** The address of the documentation of a version: `<site><folder>/docs.json`. */
export function publishedUrl(
  options: Pick<PublishedDocsOptions, "site" | "version" | "versioned">,
): string {
  const site = String(options.site).replace(/\/?$/, "/");
  const folder = options.versioned === false ? "" : `${versionFolder(options.version)}/`;
  return new URL(`${folder}${PUBLISHED_FILE}`, site).href;
}

/**
 * The documentation of a design system: the package's, with what its site
 * published for the installed version. Fresh in the cache, the file is not
 * read again; past its `ttl`, the site says whether it changed. A site that
 * doesn't answer leaves the cache, else the package's documentation.
 */
export async function loadPublishedDocs(
  bundled: DesignSystemDocs,
  options: PublishedDocsOptions,
): Promise<LoadedDocs> {
  const env = options.env ?? process.env;
  const url = publishedUrl({ ...options, site: env.UNICORNE_DOCS_SITE || options.site });
  if (env.UNICORNE_DOCS === "bundled") {
    return { docs: bundled, origin: "bundled", url };
  }
  const now = options.now ?? Date.now;
  const ttl = options.ttl ?? 60 * 60 * 1000;
  const folder =
    options.cacheDir ?? join(env.XDG_CACHE_HOME ?? join(homedir(), ".cache"), "unicorne-docs");
  const file = join(folder, `${createHash("sha256").update(url).digest("hex").slice(0, 32)}.json`);
  const cached = await readFile(file, "utf8")
    .then((text) => JSON.parse(text) as CachedFile)
    .catch(() => undefined);
  const usable = cached && isPublishedFor(cached.body, bundled) ? cached : undefined;
  if (usable && now() - usable.fetchedAt < ttl) {
    return { docs: withPublished(bundled, usable.body as PublishedDocs), origin: "cache", url };
  }
  const save = (entry: CachedFile) =>
    mkdir(folder, { recursive: true })
      .then(() => writeFile(file, JSON.stringify(entry)))
      .catch(() => {});
  try {
    const response = await (options.fetch ?? fetch)(url, {
      headers: usable?.etag ? { "if-none-match": usable.etag } : {},
      signal: AbortSignal.timeout(options.timeout ?? 3000),
    });
    if (response.status === 304 && usable) {
      await save({ ...usable, fetchedAt: now() });
      return {
        docs: withPublished(bundled, usable.body as PublishedDocs),
        origin: "published",
        url,
      };
    }
    if (response.ok) {
      const body: unknown = await response.json();
      if (isPublishedFor(body, bundled)) {
        const etag = response.headers.get("etag");
        await save({ fetchedAt: now(), ...(etag ? { etag } : {}), body });
        return { docs: withPublished(bundled, body), origin: "published", url };
      }
    }
  } catch {
    // Offline, or the site is slow: the cache, else the package.
  }
  return usable
    ? { docs: withPublished(bundled, usable.body as PublishedDocs), origin: "cache", url }
    : { docs: bundled, origin: "bundled", url };
}
