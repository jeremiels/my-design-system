// `unicorne-site dev`: the files of the repository, as it serves them to its
// editor (read, listed, written, and nothing outside the repository), and
// the pages, rendered on request and again after a change.
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { createServer, request, type Server } from "node:http";
import type { AddressInfo } from "node:net";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { localFiles } from "./dev.ts";
import { LOCAL_API } from "../shared/contracts.ts";

let root: string;
let server: Server;
let origin: string;
let written: string[][];

beforeEach(async () => {
  root = await mkdtemp(join(tmpdir(), "unicorne-dev-"));
  await mkdir(join(root, "pages"));
  await writeFile(join(root, "pages/offre.dsds.yaml"), "name: Offre\n");
  await mkdir(join(root, ".git"));
  await writeFile(join(root, ".git/config"), "[core]\n");
  written = [];
  const files = localFiles(root, (paths) => written.push([...paths]));
  server = createServer((request, response) =>
    files(request, response, new URL(request.url!, "http://localhost")),
  );
  await new Promise<void>((done) => server.listen(0, "localhost", done));
  origin = `http://localhost:${(server.address() as AddressInfo).port}`;
});

afterEach(async () => {
  await new Promise((done) => server.close(done));
  await rm(root, { recursive: true, force: true });
});

const get = (query: string, value: string) =>
  fetch(`${origin}${LOCAL_API}?${query}=${encodeURIComponent(value)}`);

const post = (files: unknown, headers: Record<string, string> = {}) =>
  fetch(`${origin}${LOCAL_API}`, {
    method: "POST",
    headers: { "content-type": "application/json", origin, ...headers },
    body: JSON.stringify({ files }),
  });

describe("the files of the repository (unicorne-site dev)", () => {
  it("reads a file, its bytes, and the entries of a folder", async () => {
    const file = (await (await get("path", "pages/offre.dsds.yaml")).json()) as {
      text: string;
      sha: string;
    };
    expect(file.text).toBe("name: Offre\n");
    expect(file.sha).toMatch(/^[0-9a-f]{40}$/);
    expect(await (await get("raw", "pages/offre.dsds.yaml")).text()).toBe("name: Offre\n");
    expect(await (await get("folder", "pages")).json()).toEqual([
      { name: "offre.dsds.yaml", path: "pages/offre.dsds.yaml", type: "file" },
    ]);
    expect(await (await get("folder", "")).json()).toContainEqual({
      name: "pages",
      path: "pages",
      type: "dir",
    });
    expect((await get("path", "pages/absente.dsds.yaml")).status).toBe(404);
    expect(await (await get("folder", "absent")).json()).toEqual([]);
  });

  it("writes texts and images, then says which files", async () => {
    const response = await post([
      { path: "pages/offre.dsds.yaml", text: "name: Offre d'été\n" },
      { path: "pages/media/point.png", base64: btoa("PNG") },
    ]);
    expect(response.status).toBe(204);
    expect(await readFile(join(root, "pages/offre.dsds.yaml"), "utf8")).toBe("name: Offre d'été\n");
    expect(await readFile(join(root, "pages/media/point.png"), "utf8")).toBe("PNG");
    expect(written).toEqual([["pages/offre.dsds.yaml", "pages/media/point.png"]]);
  });

  it("touches nothing outside the repository, nor in .git or node_modules", async () => {
    for (const path of ["../dehors.txt", ".git/config", "node_modules/x/index.js"]) {
      expect((await get("path", path)).status).toBe(403);
      expect((await post([{ path, text: "x" }])).status).toBe(403);
    }
    expect(await readFile(join(root, ".git/config"), "utf8")).toBe("[core]\n");
    expect(written).toEqual([]);
  });

  it("writes for its own pages only: a JSON body, from its own origin and host", async () => {
    const change = [{ path: "pages/offre.dsds.yaml", text: "name: Piratée\n" }];
    expect((await post(change, { origin: "https://example.com" })).status).toBe(403);
    expect((await post(change, { "content-type": "text/plain" })).status).toBe(403);
    // A name of another site that points here (DNS rebinding): fetch() keeps its own Host.
    const rebound = await new Promise<number | undefined>((done) =>
      request(`${origin}${LOCAL_API}?path=pages/offre.dsds.yaml`, {
        headers: { host: "attaquant.example" },
      })
        .on("response", (response) => done(response.resume().statusCode))
        .end(),
    );
    expect(rebound).toBe(403);
    expect(await readFile(join(root, "pages/offre.dsds.yaml"), "utf8")).toBe("name: Offre\n");
  });
});

describe("the site on this machine (unicorne-site dev)", async () => {
  const { loadSocleDocs } = await import("@unicorne/catalog/socle");
  const { serveSite } = await import("./dev.ts");
  const { createSite } = await import("./site.ts");
  const socle = await loadSocleDocs();

  it("renders a page on request, and again after a change, without building", async () => {
    const folder = await mkdtemp(join(tmpdir(), "unicorne-dev-site-"));
    const text = join(folder, "essai.txt.md");
    const block = join(folder, "blocks.js");
    const blockOf = (words: string) => `export const blocks = {
      "test.salut": {
        kind: "test.salut",
        label: "Salut",
        fields: [],
        render: (_, { html }) => html\`<p>${words}</p>\`,
      },
    };\n`;
    await writeFile(text, "Un texte à relire.");
    await writeFile(block, blockOf("Bonjour"));
    const site = createSite({
      docs: async () => ({
        ...socle,
        pages: [
          ...socle.pages,
          {
            id: "essai",
            name: "Essai",
            description: await readFile(text, "utf8"),
            sections: [{ kind: "block", type: "test.salut", items: [{}] }],
            file: join(folder, "essai.dsds.yaml"),
          },
        ],
      }),
      navigation: fileURLToPath(import.meta.resolve("@unicorne/components/navigation.yaml")),
      styles: [],
      blocks: [block],
      editor: { repository: "local", root: folder },
      // The sources of the packages, as the base's own site reads them: CI has no dist/.
      vite: {
        configFile: fileURLToPath(new URL("../../../../vite.config.ts", import.meta.url)),
        configLoader: "native",
      },
    });
    const dev = await serveSite(site, { port: 0 });
    const page = async () => (await fetch(`${dev.url}essai/`)).text();
    try {
      const first = await page();
      expect(first).toContain("Un texte à relire.");
      expect(first).toContain("<p>Bonjour</p>");
      // Vite serves the script of the pages, and reloads them after a change.
      expect(first).toContain("/@vite/client");
      // The page's own entry: what it needs, served by Vite.
      const entry = /src="\/(@id\/virtual:unicorne-site-page\/[0-9a-f]{8})"/.exec(first)?.[1];
      expect(entry).toBeDefined();
      const script = await fetch(`${dev.url}${entry}`);
      expect(script.status).toBe(200);
      expect(await script.text()).toContain("unicorne-site:reload");
      expect((await fetch(`${dev.url}docs.json`)).status).toBe(200);
      expect((await fetch(`${dev.url}editeur/editor.json`)).status).toBe(200);
      // The editor's style sheet: linked by its page only.
      const sheet = /<link rel="stylesheet" href="([^"]*\/editor\.css)">/.exec(
        await (await fetch(`${dev.url}editeur/`)).text(),
      )?.[1];
      expect(sheet).toBeDefined();
      expect((await fetch(new URL(sheet!, dev.url))).status).toBe(200);
      expect(first).not.toContain("editor.css");
      expect((await fetch(`${dev.url}essai`, { redirect: "manual" })).status).toBe(302);
      expect((await fetch(`${dev.url}absente/`)).status).toBe(404);

      // A document: read again at the next request.
      await writeFile(text, "Un texte relu.");
      await vi.waitFor(async () => expect(await page()).toContain("Un texte relu."), {
        timeout: 5000,
      });
      // A module the pages render with: loaded again.
      await writeFile(block, blockOf("Salut"));
      await vi.waitFor(async () => expect(await page()).toContain("<p>Salut</p>"), {
        timeout: 5000,
      });
    } finally {
      await dev.close();
      await rm(folder, { recursive: true, force: true });
    }
    // A Vite server, a render, and two reloads: slower than a unit test under the load of CI.
  }, 30_000);
});
