/**
 * Builds a site into a folder of static files (ADR 0041, D8): the module
 * runner of a Vite server renders each page with the design system's
 * components, as `dev` does (`render-server.ts`), and says what each needs
 * in the browser. Vite then bundles one script per set of needs, which
 * registers the components of the page's tags (`page-entries.ts`).
 */
import { publishDocs } from "@unicorne/catalog";
import type { Rollup } from "vite";
import { copyFile, mkdir, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { editableDocuments } from "../shared/documents.ts";
import { toJson } from "../shared/json.ts";
import { createRoutes, normalizeBase, siteFiles } from "../shared/routes.ts";
import { editorData } from "./editor-data.ts";
import type { SiteVersion } from "../shared/versions.ts";
import { PAGE_ENTRY, PageEntries } from "./page-entries.ts";
import { readNavigation, type PageHead, type RendererInput } from "./render.ts";
import { createRenderServer, EDITOR_ENTRY, STYLES_ENTRY, viteConfig } from "./render-server.ts";
import type { Site } from "./site.ts";

export interface BuildOptions {
  /** The folder of the site: emptied first. */
  readonly outDir: string;
  /**
   * The path the site is served under: `/`, `/docs/`. With `version`, the
   * root of the versions: the site is served under `<base><version>/`.
   */
  readonly base?: string;
  /** The version the site is built for (ADR 0041, D12): `2.3`, `next`. */
  readonly version?: string;
  /** The root of Vite: the folder whose `node_modules` hold the design system. */
  readonly root?: string;
}

export interface BuildResult {
  /** The paths of the pages written, under the base. */
  readonly pages: readonly string[];
}

/** What the pages of a site render, read from its files: the build's, and `dev`'s on each change. */
export async function readSite(site: Site, base: string, version?: SiteVersion) {
  const docs = await site.docs();
  const data =
    site.options.editor &&
    editorData(docs, site.options.editor, site.options.navigation, base, site.texts);
  const editable = data && editableDocuments(docs, data.packages).map(({ id }) => id);
  const input: Omit<RendererInput, "blocks"> = {
    docs,
    navigation: await readNavigation(site.options.navigation),
    texts: site.texts,
    ...(site.options.brand ? { brand: site.options.brand } : {}),
    editor: Boolean(site.options.editor),
    ...(site.options.pages ? { pages: site.options.pages } : {}),
    ...(editable ? { editable: new Set(editable) } : {}),
    base,
    ...(version ? { version } : {}),
  };
  return { docs, data: data || undefined, input };
}

export async function buildSite(site: Site, options: BuildOptions): Promise<BuildResult> {
  const vite = await import("vite");
  const root = options.root ?? process.cwd();
  const versionsRoot = normalizeBase(options.base);
  const version = options.version ? { name: options.version, root: versionsRoot } : undefined;
  const base = version ? `${versionsRoot}${version.name}/` : versionsRoot;
  const routes = createRoutes(base);
  const assetsDir = siteFiles.assets.replace(/\/$/, "");
  const editorPath = routes.relative(routes.editor);
  const url = (file: string) => `${routes.base}${file}`;
  await rm(options.outDir, { recursive: true, force: true });

  const entries = new PageEntries();
  const server = await createRenderServer(site, { root, base, entries });
  try {
    // The pages first: what each needs in the browser names its entry.
    const { docs, data, input } = await readSite(site, base, version);
    let head: (path: string) => PageHead = () => ({});
    const renderer = await server.renderer({ ...input, head: (path) => head(path) });
    const entryOfPage = new Map<string, string>();
    for (const path of renderer.paths) {
      entryOfPage.set(path, entries.id((await renderer.needs(path))!));
    }
    const pageEntries = [...new Set(entryOfPage.values())];
    const nameOf = (id: string) => `page-${id.slice(PAGE_ENTRY.length)}`;

    // Their scripts, and the style sheets.
    const output = await vite.build(
      vite.mergeConfig(await viteConfig(site, { root, base, dev: false, entries }), {
        build: {
          outDir: options.outDir,
          emptyOutDir: true,
          assetsDir,
          rolldownOptions: {
            input: {
              styles: STYLES_ENTRY,
              ...Object.fromEntries(pageEntries.map((id) => [nameOf(id), id])),
              ...(site.options.editor ? { editor: EDITOR_ENTRY } : {}),
            },
            output: { entryFileNames: `${assetsDir}/[name]-[hash].js` },
          },
        },
      }),
    );
    const chunks = (Array.isArray(output) ? output : [output]).flatMap((result) =>
      "output" in result ? result.output : [],
    );
    const chunkOf = (fileName: string) =>
      chunks.find(
        (chunk): chunk is Rollup.OutputChunk =>
          chunk.type === "chunk" && chunk.fileName === fileName,
      );
    const entryOf = (name: string) =>
      chunks.find(
        (chunk): chunk is Rollup.OutputChunk =>
          chunk.type === "chunk" && chunk.isEntry && chunk.name === name,
      );
    /** The style sheets an entry imports, through the chunks it imports. */
    const stylesheetsOf = (entry: Rollup.OutputChunk | undefined, seen = new Set<string>()) => {
      if (!entry || seen.has(entry.fileName)) {
        return [];
      }
      seen.add(entry.fileName);
      const imported: string[] = entry.imports.flatMap((file) =>
        stylesheetsOf(chunkOf(file), seen),
      );
      return [...new Set([...imported, ...(entry.viteMetadata?.importedCss ?? [])])];
    };
    const stylesheets = stylesheetsOf(entryOf("styles"));
    const editorScript = entryOf("editor");
    // The editor's page links its own after the site's.
    const editorStylesheets = stylesheetsOf(editorScript).filter(
      (file) => !stylesheets.includes(file),
    );
    head = (path) => {
      const editor = editorScript && path === editorPath;
      const script = entryOf(nameOf(entryOfPage.get(path)!));
      if (!script) {
        throw new Error(`unicorne-site : Vite n'a écrit aucun script pour la page « ${path} ».`);
      }
      return {
        stylesheets: [...stylesheets, ...(editor ? editorStylesheets : [])].map(url),
        scripts: [script.fileName, ...(editor ? [editorScript.fileName] : [])].map(url),
      };
    };

    // The pages, rendered by the module runner with the components.
    for (const path of renderer.paths) {
      const file = join(options.outDir, path, "index.html");
      await mkdir(dirname(file), { recursive: true });
      await writeFile(file, (await renderer.render(path))!);
    }
    // Its documentation, for the tools of this version and for the editor's preview.
    await writeFile(
      join(options.outDir, routes.relative(routes.docsData)),
      toJson(publishDocs(docs, version?.name)),
    );
    if (data) {
      const file = join(options.outDir, routes.relative(routes.editorData));
      await mkdir(dirname(file), { recursive: true });
      await writeFile(file, toJson(data));
    }
    for (const [path, file] of renderer.assets) {
      const target = join(options.outDir, path);
      await mkdir(dirname(target), { recursive: true });
      await copyFile(file, target);
    }
    return { pages: renderer.paths };
  } finally {
    await server.close();
  }
}
