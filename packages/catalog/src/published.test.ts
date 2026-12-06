// The documentation a site publishes, read by the tools of its version: a
// correction reaches them without a new package (ADR 0039, ADR 0041). Node.
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import {
  checkMarkup,
  docsOfPublished,
  findComponent,
  isPublished,
  loadPublishedDocs,
  publishDocs,
  publishedUrl,
  versionFolder,
  type PublishedDocs,
  type PublishedDocsOptions,
} from "./index.ts";
import { loadSocleDocs } from "./socle.ts";

const bundled = await loadSocleDocs();

/** The published documentation, with the summary of `button` corrected. */
const corrected: PublishedDocs = JSON.parse(
  JSON.stringify({
    ...publishDocs(bundled, "2.3"),
    components: bundled.components.map((component) =>
      component.name === "button" ? { ...component, summary: "Un bouton, corrigé." } : component,
    ),
  }),
);

let cacheDir: string;
let calls: { url: string; headers: Record<string, string> }[];
let now: number;

beforeEach(async () => {
  cacheDir = await mkdtemp(join(tmpdir(), "unicorne-docs-"));
  calls = [];
  now = 0;
});

afterEach(() => rm(cacheDir, { recursive: true, force: true }));

/** A site that answers with `respond`, and counts its calls. */
const site = (respond: (headers: Record<string, string>) => Response): PublishedDocsOptions => ({
  site: "https://dsi.example/socle/",
  version: "2.3.1",
  cacheDir,
  env: {},
  now: () => now,
  fetch: async (input, init) => {
    const headers = (init?.headers ?? {}) as Record<string, string>;
    calls.push({ url: String(input), headers });
    return respond(headers);
  },
});

const json = (body: unknown, etag = '"v1"') =>
  new Response(JSON.stringify(body), { headers: { etag } });

describe("the documentation a site publishes", () => {
  it("is plain data: its components, tokens, icons and pages, without code", () => {
    const published = publishDocs(bundled, "2.3");
    expect(JSON.parse(JSON.stringify(published))).toEqual(published);
    expect(published).toMatchObject({
      format: 2,
      version: "2.3",
      name: "Unicorne",
      prefix: "u",
      package: "@unicorne/components",
    });
    expect(isPublished(JSON.parse(JSON.stringify(published)))).toBe(true);
  });

  it("names each document by its package and its path, never by a file of the machine", () => {
    const published = publishDocs(bundled);
    const text = JSON.stringify(published);
    expect(text).not.toContain(process.cwd());
    expect(text).not.toMatch(/"file":/);
    expect(published.pages.find(({ id }) => id === "principes-de-la-couleur")?.source).toEqual({
      package: "@unicorne/components",
      path: "pages/principes-de-la-couleur.dsds.yaml",
    });
    expect(published.components.find(({ name }) => name === "button")?.source).toEqual({
      package: "@unicorne/components",
      path: "src/components/button/button.dsds.yaml",
    });
  });

  it("gives the code that imports each component, and the editor's documentation", () => {
    const published = publishDocs(bundled);
    const button = bundled.components.find(({ name }) => name === "button")!;
    expect(published.imports.button).toBe(bundled.importCode(button));
    const docs = docsOfPublished(JSON.parse(JSON.stringify(published)));
    expect(docs.importCode(button)).toBe(bundled.importCode(button));
    expect(docs.pages.map(({ id }) => id)).toEqual(bundled.pages.map(({ id }) => id));
  });

  it("is read in the folder of the installed version", () => {
    expect(versionFolder("2.3.1")).toBe("2.3");
    expect(versionFolder("10.0.0")).toBe("10.0");
    expect(versionFolder("2.4.0-beta.1")).toBe("next");
    expect(versionFolder("0.0.0")).toBe("next");
    expect(publishedUrl({ site: "https://dsi.example/socle", version: "2.3.1" })).toBe(
      "https://dsi.example/socle/2.3/docs.json",
    );
    expect(
      publishedUrl({ site: "https://dsi.example/socle/", version: "2.3.1", versioned: false }),
    ).toBe("https://dsi.example/socle/docs.json");
  });

  it("lays its data over the package's documentation, whose rules of check stay", async () => {
    const { docs, origin } = await loadPublishedDocs(
      bundled,
      site(() => json(corrected)),
    );
    expect(origin).toBe("published");
    expect(calls.map(({ url }) => url)).toEqual(["https://dsi.example/socle/2.3/docs.json"]);
    expect(findComponent(docs, "button")?.summary).toBe("Un bouton, corrigé.");
    expect(docs.rules).toBe(bundled.rules);
    expect(docs.importCode).toBe(bundled.importCode);
    expect(docs.pages.map(({ file }) => file)).toEqual(bundled.pages.map(({ file }) => file));
    expect(docs.components.map(({ file }) => file)).toEqual(
      bundled.components.map(({ file }) => file),
    );
    expect(checkMarkup(docs, "<u-buton></u-buton>")[0]?.message).toMatch(/u-button/);
  });

  it("keeps the file in a cache: fresh, it isn't read again; stale, the site says whether it changed", async () => {
    const options = site((headers) =>
      headers["if-none-match"] === '"v1"' ? new Response(null, { status: 304 }) : json(corrected),
    );
    await loadPublishedDocs(bundled, options);
    now = 30 * 60 * 1000;
    expect((await loadPublishedDocs(bundled, options)).origin).toBe("cache");
    expect(calls).toHaveLength(1);
    now = 2 * 60 * 60 * 1000;
    const stale = await loadPublishedDocs(bundled, options);
    expect(stale.origin).toBe("published");
    expect(calls[1]!.headers).toEqual({ "if-none-match": '"v1"' });
    expect(findComponent(stale.docs, "button")?.summary).toBe("Un bouton, corrigé.");
  });

  it("reads the cache when the site doesn't answer, else the package", async () => {
    const down = site(() => {
      throw new TypeError("fetch failed");
    });
    expect((await loadPublishedDocs(bundled, down)).origin).toBe("bundled");
    await loadPublishedDocs(
      bundled,
      site(() => json(corrected)),
    );
    now = 2 * 60 * 60 * 1000;
    const offline = await loadPublishedDocs(bundled, down);
    expect(offline.origin).toBe("cache");
    expect(findComponent(offline.docs, "button")?.summary).toBe("Un bouton, corrigé.");
  });

  it("ignores the file of another design system, or of another format", async () => {
    for (const body of [{ ...corrected, name: "ACME" }, { ...corrected, format: 1 }, "<html>"]) {
      const { docs, origin } = await loadPublishedDocs(
        bundled,
        site(() => json(body)),
      );
      expect(origin).toBe("bundled");
      expect(docs).toBe(bundled);
    }
  });

  it("reads the package's documentation only with UNICORNE_DOCS=bundled", async () => {
    const options = { ...site(() => json(corrected)), env: { UNICORNE_DOCS: "bundled" } };
    expect((await loadPublishedDocs(bundled, options)).origin).toBe("bundled");
    expect(calls).toEqual([]);
  });
});
