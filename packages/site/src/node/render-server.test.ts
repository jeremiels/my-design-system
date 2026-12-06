// The render server of the build and of `dev`: the modules the pages render
// with, loaded by Vite's module runner, and loaded again after a change.
import { loadSocleDocs } from "@unicorne/catalog/socle";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { expect, it } from "vitest";
import { readSite } from "./build.ts";
import { PageEntries } from "./page-entries.ts";
import { createRenderServer } from "./render-server.ts";
import { createSite } from "./site.ts";

const socle = await loadSocleDocs();
const repository = fileURLToPath(new URL("../../../../", import.meta.url));

const blockOf = (words: string) => `export const blocks = {
  "test.salut": {
    kind: "test.salut",
    label: "Salut",
    fields: [],
    render: (_, { html }) => html\`<p>${words}</p>\`,
  },
};\n`;

it("renders a changed module at once, before Vite's watcher forgets its old transform", async () => {
  const folder = await mkdtemp(join(tmpdir(), "unicorne-render-server-"));
  const block = join(folder, "blocks.js");
  await writeFile(block, blockOf("Bonjour"));
  const site = createSite({
    docs: {
      ...socle,
      pages: [
        ...socle.pages,
        {
          id: "essai",
          name: "Essai",
          description: "Un essai.",
          sections: [{ kind: "block", type: "test.salut", items: [{}] }],
        },
      ],
    },
    navigation: fileURLToPath(import.meta.resolve("@unicorne/components/navigation.yaml")),
    styles: [],
    blocks: [block],
    // The sources of the packages, as the base's own site reads them: CI has no dist/.
    vite: { configFile: join(repository, "vite.config.ts"), configLoader: "native" },
  });
  const render = await createRenderServer(site, {
    root: repository,
    base: "/",
    entries: new PageEntries(),
  });
  try {
    const { input } = await readSite(site, "/");
    const page = async () => (await render.renderer(input)).render("essai/");
    expect(await page()).toContain("<p>Bonjour</p>");
    await writeFile(block, blockOf("Salut"));
    // At once, as `dev` does when its watcher reports the change: Vite itself
    // forgets the file's transform only after its plugins' watchChange hooks.
    expect(render.loads(block)).toBe(true);
    render.invalidate(block);
    expect(await page()).toContain("<p>Salut</p>");
  } finally {
    await render.close();
    await rm(folder, { recursive: true, force: true });
  }
}, 60_000);
