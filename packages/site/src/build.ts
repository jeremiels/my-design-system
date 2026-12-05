/**
 * Builds a site into a folder of static files (ADR 0041, D8): Vite bundles
 * the script of its pages, which hydrates the design system's components;
 * Lit SSR renders each page in Node with the same components.
 */
import { copyFile, mkdir, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
// First: it installs the DOM the components need in Node.
import { renderSite } from "./render.ts";
import { mergeBlocks, type SiteBlocks } from "./blocks.ts";
import { editorData } from "./editor-data.ts";
import type { Site } from "./site.ts";
import { rootOf } from "./versions.ts";
import type { Rollup } from "vite";

type PluginContext = Rollup.PluginContext;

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

const ENTRY = "virtual:unicorne-site";
const EDITOR_ENTRY = "virtual:unicorne-site-editor";

/** Lit's hydration support: resolved by Vite from this package, with the browser's conditions. */
const HYDRATE_SUPPORT = "@lit-labs/ssr-client/lit-element-hydrate-support.js";

/** A module of this package, as a path Vite bundles from any root. */
const ownModule = (specifier: string) => fileURLToPath(import.meta.resolve(specifier));

export async function buildSite(site: Site, options: BuildOptions): Promise<BuildResult> {
  const vite = await import("vite");
  const { define, styles } = site.options;
  const root = options.root ?? process.cwd();
  const versionsRoot = rootOf(options.base);
  const version = options.version ? { name: options.version, root: versionsRoot } : undefined;
  const base = version ? `${versionsRoot}${version.name}/` : versionsRoot;
  await rm(options.outDir, { recursive: true, force: true });

  // The script of every page: Lit's hydration support, before any component.
  const entry = [
    HYDRATE_SUPPORT,
    ...define,
    ownModule("@unicorne/site/client"),
    ...styles,
    ownModule("@unicorne/site/site.css"),
  ]
    .map((module) => `import ${JSON.stringify(module)};`)
    .join("\n");
  // The editor's script, for its page only (ADR 0041, D9). It imports the
  // hydration support first too: the chunk the two scripts share then
  // evaluates it before Lit, which reads it once.
  // Then the editor's blocks: the design system's over the base's.
  const blocks = site.options.blocks ?? [];
  const editor = [
    `import ${JSON.stringify(HYDRATE_SUPPORT)};`,
    `import { defineEditor } from ${JSON.stringify(ownModule("@unicorne/site/editor/define"))};`,
    ...blocks.map((module, i) => `import { blocks as b${i} } from ${JSON.stringify(module)};`),
    `defineEditor([${blocks.map((_, i) => `b${i}`).join(", ")}]);`,
  ].join("\n");
  const output = await vite.build(
    vite.mergeConfig(
      {
        configFile: false,
        root,
        base,
        logLevel: "warn",
        plugins: [
          {
            name: "unicorne-site-entry",
            async resolveId(this: PluginContext, id: string, importer: string | undefined) {
              if (id === ENTRY || id === EDITOR_ENTRY) {
                return `\0${id}`;
              }
              return (importer === `\0${ENTRY}` || importer === `\0${EDITOR_ENTRY}`) &&
                id === HYDRATE_SUPPORT
                ? this.resolve(id, fileURLToPath(import.meta.url), { skipSelf: true })
                : undefined;
            },
            load: (id: string) =>
              id === `\0${ENTRY}` ? entry : id === `\0${EDITOR_ENTRY}` ? editor : undefined,
          },
        ],
        build: {
          outDir: options.outDir,
          emptyOutDir: true,
          rolldownOptions: {
            input: { site: ENTRY, ...(site.options.editor ? { editor: EDITOR_ENTRY } : {}) },
            output: { entryFileNames: "assets/[name]-[hash].js" },
          },
        },
      },
      site.options.vite ?? {},
    ),
  );
  const chunks = (Array.isArray(output) ? output : [output]).flatMap((result) =>
    "output" in result ? result.output : [],
  );
  const entryOf = (name: string) =>
    chunks.find((chunk) => chunk.type === "chunk" && chunk.isEntry && chunk.name === name);
  const script = entryOf("site");
  const editorScript = entryOf("editor");
  const stylesheets = chunks.filter(
    (chunk) => chunk.type === "asset" && chunk.fileName.endsWith(".css"),
  );
  if (!script) {
    throw new Error("unicorne-site: Vite n'a écrit aucun script.");
  }
  const url = (file: string) => `${base.replace(/\/?$/, "/")}${file}`;

  // The components, registered in Node: from their sources through Vite.
  const server = await vite.createServer(
    vite.mergeConfig(
      {
        configFile: false,
        root,
        logLevel: "warn",
        appType: "custom",
        server: { middlewareMode: true, hmr: false, ws: false },
        optimizeDeps: { noDiscovery: true, include: [] },
      },
      site.options.vite ?? {},
    ),
  );
  try {
    for (const module of define) {
      await server.ssrLoadModule(module);
    }
    const layers: SiteBlocks[] = [];
    for (const module of blocks) {
      layers.push(((await server.ssrLoadModule(module)) as { blocks: SiteBlocks }).blocks);
    }
    const data =
      site.options.editor &&
      editorData(await site.docs(), site.options.editor, site.options.navigation, base, site.texts);
    const rendered = await renderSite(site, {
      ...(data ? { editable: new Set(data.documents.map(({ id }) => id)) } : {}),
      blocks: mergeBlocks(...layers),
      base,
      ...(version ? { version } : {}),
      stylesheets: stylesheets.map(({ fileName }) => url(fileName)),
      scripts: [url(script.fileName)],
      pageScripts: new Map(editorScript ? [["editeur/", [url(editorScript.fileName)]]] : []),
    });
    if (data) {
      await mkdir(join(options.outDir, "editeur"), { recursive: true });
      await writeFile(join(options.outDir, "editeur", "editor.json"), JSON.stringify(data));
    }
    for (const [path, html] of rendered.pages) {
      const file = join(options.outDir, path, "index.html");
      await mkdir(dirname(file), { recursive: true });
      await writeFile(file, html);
    }
    for (const [path, file] of rendered.assets) {
      const target = join(options.outDir, path);
      await mkdir(dirname(target), { recursive: true });
      await copyFile(file, target);
    }
    return { pages: [...rendered.pages.keys()] };
  } finally {
    await server.close();
  }
}
