/**
 * The site through Vite (ADR 0041, D8): its entries, and the server whose
 * module runner loads the renderer, the design system's components and its
 * blocks, as one graph of modules. The build renders every page through
 * it; `dev` renders the page a request asks for, and serves the scripts of
 * the pages from the same server.
 */
import { extname } from "node:path";
import { fileURLToPath } from "node:url";
import { CustomElementRegistry } from "@lit-labs/ssr-dom-shim";
import type { InlineConfig, Plugin, Rollup, ViteDevServer } from "vite";
import type { SiteBlock } from "../shared/blocks.ts";
import { componentExports, pageEntrySource, PageEntries } from "./page-entries.ts";
import type { Renderer, RendererInput } from "./render.ts";
import type { Site } from "./site.ts";

/** The style sheets of every page, built; and the editor's script. */
export const STYLES_ENTRY = "virtual:unicorne-site-styles";
export const EDITOR_ENTRY = "virtual:unicorne-site-editor";
/** The renderer, with the components registered and the blocks merged: for the module runner. */
const RENDER_ENTRY = "virtual:unicorne-site-render";

/** Lit's hydration support: resolved by Vite from this package, with the browser's conditions. */
const HYDRATE_SUPPORT = "@lit-labs/ssr-client/lit-element-hydrate-support.js";

/** A module of this package, as a path Vite bundles from any root. */
export const ownModule = (specifier: string) => fileURLToPath(import.meta.resolve(specifier));

/** This package's renderer, as a file: `.ts` in its sources, `.js` once built. */
const RENDERER = fileURLToPath(
  new URL(`./render${extname(fileURLToPath(import.meta.url))}`, import.meta.url),
);

/** The event `dev` sends its pages after a change of their documentation. */
export const RELOAD_EVENT = "unicorne-site:reload";

/** A script of a page, as its entry imports it: this package's own from this package. */
const scriptOf = (specifier: string) =>
  specifier.startsWith("@unicorne/site/") ? ownModule(specifier) : specifier;

/**
 * The entries of the site, as virtual modules. A page's entry registers the
 * components of its tags, then loads its scripts (`page-entries.ts`). Built,
 * the styles' entry gathers the style sheets, for Vite to bundle them. In
 * `dev`, the pages link them, and a page's entry reloads its page when
 * `dev` says: the editor's page keeps what is being edited.
 */
function siteEntries(site: Site, { dev, entries }: { dev: boolean; entries: PageEntries }): Plugin {
  const { components } = site.options;
  const blocks = site.options.blocks ?? [];
  const json = JSON.stringify;
  const reload = dev
    ? [
        `import.meta.hot?.on(${json(RELOAD_EVENT)}, () => {`,
        `  if (!document.querySelector("site-editor")) location.reload();`,
        `});`,
      ]
    : [];
  const styles = [...site.options.styles, ownModule("@unicorne/site/site.css")]
    .map((module) => `import ${json(module)};`)
    .join("\n");
  // The editor's script, for its page only (D9). It imports the hydration
  // support first too: the chunk the two scripts share then evaluates it
  // before Lit, which reads it once. Then the editor's blocks: the design
  // system's over the base's. Built, it imports the editor's style sheet.
  const editor = [
    `import ${json(HYDRATE_SUPPORT)};`,
    ...(dev ? [] : [`import ${json(ownModule("@unicorne/site/editor.css"))};`]),
    `import { defineEditor } from ${json(ownModule("@unicorne/site/editor/define"))};`,
    ...blocks.map((module, i) => `import { blocks as b${i} } from ${json(module)};`),
    `defineEditor([${blocks.map((_, i) => `b${i}`).join(", ")}]);`,
  ].join("\n");
  // The renderer first: it installs the DOM the components need in Node.
  // The render server registers the components (`createRenderServer()`).
  const render = [
    `import { createRenderer, mergeBlocks } from ${json(RENDERER)};`,
    components ? `import * as components from ${json(components)};` : `const components = {};`,
    ...blocks.map((module, i) => `import { blocks as b${i} } from ${json(module)};`),
    `export const blocks = mergeBlocks(${blocks.map((_, i) => `b${i}`).join(", ")});`,
    `export { createRenderer, components };`,
  ].join("\n");
  const sources: Record<string, string> = {
    [STYLES_ENTRY]: styles,
    [EDITOR_ENTRY]: editor,
    [RENDER_ENTRY]: render,
  };
  const load = (id: string) => {
    if (id in sources) {
      return sources[id];
    }
    const needs = entries.needs(id);
    if (!needs) {
      return undefined;
    }
    if (components && !entries.exports) {
      throw new Error(`unicorne-site : ${id} est demandé avant le chargement de ${components}.`);
    }
    return pageEntrySource(needs, {
      ...(components ? { components } : {}),
      ...(entries.exports ? { exports: entries.exports } : {}),
      hydrate: HYDRATE_SUPPORT,
      script: scriptOf,
      tail: reload,
    });
  };
  return {
    name: "unicorne-site-entries",
    async resolveId(this: Rollup.PluginContext, id: string, importer: string | undefined) {
      if (id in sources || entries.needs(id)) {
        return `\0${id}`;
      }
      return importer?.startsWith("\0virtual:unicorne-site") && id === HYDRATE_SUPPORT
        ? this.resolve(id, fileURLToPath(import.meta.url), { skipSelf: true })
        : undefined;
    },
    load: (id: string) => (id.startsWith("\0") ? load(id.slice(1)) : undefined),
  };
}

/** An esbuild target, `chrome111`, as Lightning CSS's: `{ chrome: 111 << 16 }`. */
function lightningTargets(targets: string | false | readonly string[]) {
  const names: Record<string, string> = { ios: "ios_saf", opera: "opera" };
  const result: Record<string, number> = {};
  for (const target of typeof targets === "string" ? [targets] : targets || []) {
    const [, name, major, minor = "0"] = /^([a-z_]+)(\d+)(?:\.(\d+))?/.exec(target) ?? [];
    if (name && major) {
      const browser = names[name] ?? name;
      const version = (Number(major) << 16) | (Number(minor) << 8);
      result[browser] = Math.min(result[browser] ?? version, version);
    }
  }
  return result;
}

/**
 * The style sheets the components render minified, as the build of a
 * package minifies them: the built pages carry them in each declarative
 * shadow root. Vite minifies none while it serves.
 */
function minifiedStyles(): Plugin {
  let targets: Record<string, number> = {};
  const exported = /^export default ("(?:[^"\\]|\\.)*")$/s;
  return {
    name: "unicorne-site-minified-styles",
    applyToEnvironment: (environment) => environment.name === "ssr",
    configResolved(config) {
      targets = lightningTargets(config.build.cssTarget);
    },
    transform: {
      order: "post",
      filter: { id: /\.css\?inline$/ },
      async handler(code, id) {
        const [, text] = exported.exec(code) ?? [];
        if (text === undefined) {
          return undefined;
        }
        const { transform } = await import("lightningcss");
        const css = transform({
          filename: id,
          code: Buffer.from(JSON.parse(text) as string),
          minify: true,
          targets,
        })
          .code.toString()
          .trimEnd();
        return { code: `export default ${JSON.stringify(css)}`, map: null };
      },
    },
  };
}

/** The Vite config of the site, under the design system's own (`vite` of its options). */
export async function viteConfig(
  site: Site,
  { root, base, dev, entries }: { root: string; base: string; dev: boolean; entries: PageEntries },
): Promise<InlineConfig> {
  const { mergeConfig } = await import("vite");
  return mergeConfig(
    {
      configFile: false,
      root,
      base,
      logLevel: "warn",
      plugins: [siteEntries(site, { dev, entries }), ...(dev ? [] : [minifiedStyles()])],
    },
    site.options.vite ?? {},
  ) as InlineConfig;
}

export interface RenderServer {
  readonly vite: ViteDevServer;
  /** The renderer of the site, with the modules loaded: once, and again after `invalidate()`. */
  renderer(input: Omit<RendererInput, "blocks">): Promise<Renderer>;
  /**
   * Forgets the modules of the renderer, after a change of `file`, one of
   * them: the next renderer loads them again, in a new registry of custom
   * elements, with the file as it is now.
   */
  invalidate(file: string): void;
  /** Whether a file is a module the renderer loaded: a component, a template, a block. */
  loads(file: string): boolean;
  close(): Promise<void>;
}

interface RenderModule {
  readonly createRenderer: (input: RendererInput) => Renderer;
  readonly blocks: ReadonlyMap<string, SiteBlock>;
  /** The module of the components: the design system and its classes. */
  readonly components: Readonly<Record<string, unknown>>;
}

export interface RenderServerOptions {
  readonly root: string;
  readonly base: string;
  /** The HTTP server of `dev`: Vite tells its pages to reload through it. Without it, no client. */
  readonly server?: import("node:http").Server;
  /** The entries of the pages: the build's, or those `dev` serves. */
  readonly entries: PageEntries;
}

/** A Vite server for the site: its module runner renders, and in `dev` it serves the scripts. */
export async function createRenderServer(
  site: Site,
  options: RenderServerOptions,
): Promise<RenderServer> {
  const vite = await import("vite");
  const dev = options.server !== undefined;
  const config = vite.mergeConfig(
    await viteConfig(site, {
      root: options.root,
      base: options.base,
      dev,
      entries: options.entries,
    }),
    {
      appType: "custom",
      server: dev
        ? { middlewareMode: true, hmr: { server: options.server } }
        : { middlewareMode: true, hmr: false, ws: false },
      ...(dev ? {} : { optimizeDeps: { noDiscovery: true, include: [] } }),
      environments: {
        ssr: {
          dev: {
            // The site reloads its renderer itself, in a new registry: a
            // component defined twice in one registry throws.
            createEnvironment: (name: string, resolved: import("vite").ResolvedConfig) =>
              vite.createRunnableDevEnvironment(name, resolved, { runnerOptions: { hmr: false } }),
          },
        },
      },
    },
  );
  const server = await vite.createServer(config);
  const ssr = server.environments.ssr!;
  if (!vite.isRunnableDevEnvironment(ssr)) {
    throw new Error("unicorne-site : l'environnement ssr de Vite n'exécute pas de module.");
  }
  let loaded: Promise<RenderModule> | undefined;
  let fresh = true;
  const load = () =>
    (loaded ??= (async () => {
      if (!fresh) {
        ssr.runner.clearCache();
        globalThis.customElements = new CustomElementRegistry();
      }
      fresh = false;
      return (await ssr.runner.import(RENDER_ENTRY)) as RenderModule;
    })().catch((error: unknown) => {
      // A module that fails, mid-edit: the next request tries again.
      loaded = undefined;
      throw error;
    }));
  /**
   * Registers the documented components with the design system, in the
   * module runner's registry: the components of the design system's catalog,
   * and those they render.
   */
  const registered = new WeakMap<RenderModule, Promise<void>>();
  const register = async (module: RenderModule, docs: RendererInput["docs"]) => {
    const { components } = site.options;
    if (!components) {
      return;
    }
    const exports = componentExports(module.components, docs.prefix, components);
    options.entries.exports = exports;
    const documented = new Set(docs.components.map(({ name }) => name));
    const classes = [...exports.classes]
      .filter(([name]) => documented.has(name))
      .map(([, exported]) => module.components[exported]);
    const designSystem = module.components[exports.designSystem] as {
      define(...classes: unknown[]): Promise<unknown>;
    };
    await designSystem.define(...classes);
  };
  return {
    vite: server,
    async renderer(input) {
      const module = await load();
      let registering = registered.get(module);
      if (!registering) {
        registering = register(module, input.docs);
        registered.set(module, registering);
      }
      await registering;
      return module.createRenderer({ ...input, blocks: module.blocks });
    },
    invalidate(file) {
      // Vite forgets the file's transform only once its plugins' watchChange
      // hooks resolve: a render in between would load the old one, and keep it.
      for (const module of ssr.moduleGraph.getModulesByFile(vite.normalizePath(file)) ?? []) {
        ssr.moduleGraph.invalidateModule(module);
      }
      loaded = undefined;
    },
    loads: (file) => (ssr.moduleGraph.getModulesByFile(vite.normalizePath(file))?.size ?? 0) > 0,
    close: () => server.close(),
  };
}
