/**
 * `unicorne-site dev` (ADR 0041, D9): the site served on this machine, with
 * an editor on the files of the repository. The editor reads and writes
 * them through `LOCAL_API`, without signing in, as Decap CMS's local
 * backend; git then commits them.
 *
 * One Vite server renders the page a request asks for, with the module
 * runner the build renders through (`render-server.ts`), and serves the
 * scripts of the pages. A change of a document is read again at the next
 * request; a change of a module the pages render with loads them again.
 * Nothing is built: the pages reload.
 *
 * The server answers on `localhost` only. It writes a file of the
 * repository only, outside `.git` and `node_modules`, for a request of its
 * own pages: a JSON body, from its own origin.
 */
import { createHash } from "node:crypto";
import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import type { AddressInfo } from "node:net";
import { dirname, extname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { publishDocs } from "@unicorne/catalog";
import { LOCAL_API, LOCAL_BRANCH } from "../shared/contracts.ts";
import { toJson } from "../shared/json.ts";
import { createRoutes, normalizeBase } from "../shared/routes.ts";
import { readSite } from "./build.ts";
import type { Renderer } from "./render.ts";
import { PageEntries } from "./page-entries.ts";
import { createRenderServer, EDITOR_ENTRY, ownModule, RELOAD_EVENT } from "./render-server.ts";
import { createSite, type Site } from "./site.ts";

export interface DevOptions {
  /** The port: `4321` by default, `0` for a free one. */
  readonly port?: number;
  /** The path the site is served under: `/` by default. */
  readonly base?: string;
  /** What the server says: its address, each write, each error. */
  readonly log?: (message: string) => void;
  /** The root of Vite: the folder whose `node_modules` hold the design system. */
  readonly root?: string;
}

export interface DevServer {
  /** The address of the site: `http://localhost:4321/`. */
  readonly url: string;
  close(): Promise<void>;
}

const TYPES: Readonly<Record<string, string>> = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".woff2": "font/woff2",
};

const HOSTS = new Set(["localhost", "127.0.0.1", "[::1]"]);

/** A hash of a file's bytes: the editor compares it to say whether the file changed. */
const hashOf = (bytes: Uint8Array) => createHash("sha1").update(bytes).digest("hex");

class Refused extends Error {}

/**
 * The file of a path of the repository: inside it, outside `.git` and
 * `node_modules`. A folder may be the root itself: `""`.
 */
function fileIn(root: string, path: string | undefined, folder = false): string {
  const file = resolve(root, path ?? "");
  const inside = file.startsWith(root + sep) || (folder && file === root);
  const parts = relative(root, file).split(sep);
  if (
    path === undefined ||
    !inside ||
    parts.some((part) => part === ".git" || part === "node_modules")
  ) {
    throw new Refused(`${path} : hors du dépôt.`);
  }
  return file;
}

async function body(request: IncomingMessage): Promise<string> {
  const chunks: Buffer[] = [];
  for await (const chunk of request) {
    chunks.push(chunk as Buffer);
  }
  return Buffer.concat(chunks).toString("utf8");
}

/**
 * The files of the repository, at `LOCAL_API`: `?path=` a text and its
 * hash, `?raw=` the bytes, `?folder=` the entries of a folder; `POST` writes
 * files. `written` hears each write.
 */
export function localFiles(
  root: string,
  written: (paths: readonly string[]) => void = () => {},
): (request: IncomingMessage, response: ServerResponse, url: URL) => Promise<void> {
  const serve = async (request: IncomingMessage, response: ServerResponse, url: URL) => {
    // A name that only points here: no other site's page reaches the files through it.
    const host = (request.headers.host ?? "").replace(/:\d+$/, "");
    if (!HOSTS.has(host)) {
      throw new Refused(`${host} : hôte refusé.`);
    }
    if (request.method === "GET") {
      const [query, path] = [...url.searchParams][0] ?? [];
      if (query === "folder") {
        const folder = fileIn(root, path ?? "", true);
        const entries = await readdir(folder, { withFileTypes: true }).catch(() => []);
        const list = entries
          .filter((entry) => entry.isFile() || entry.isDirectory())
          .map((entry) => ({
            name: entry.name,
            path: relative(root, join(folder, entry.name)).split(sep).join("/"),
            type: entry.isFile() ? "file" : "dir",
          }));
        response.writeHead(200, { "content-type": TYPES[".json"] }).end(JSON.stringify(list));
        return;
      }
      const file = fileIn(root, path);
      const bytes = await readFile(file).catch(() => undefined);
      if (!bytes || (query !== "path" && query !== "raw")) {
        response.writeHead(404).end();
      } else if (query === "raw") {
        response
          .writeHead(200, {
            "content-type": TYPES[extname(file).toLowerCase()] ?? "application/octet-stream",
          })
          .end(bytes);
      } else {
        response
          .writeHead(200, { "content-type": TYPES[".json"] })
          .end(JSON.stringify({ text: bytes.toString("utf8"), sha: hashOf(bytes) }));
      }
      return;
    }
    if (request.method !== "POST") {
      response.writeHead(405).end();
      return;
    }
    // A JSON body from the site's own pages: a page of another site can't send it.
    const origin = request.headers.origin;
    if (
      !request.headers["content-type"]?.startsWith("application/json") ||
      (origin !== undefined && new URL(origin).host !== request.headers.host)
    ) {
      throw new Refused("Requête refusée.");
    }
    const { files: changes } = JSON.parse(await body(request)) as {
      files: ({ path: string; text: string } | { path: string; base64: string })[];
    };
    const writes = changes.map((change) => ({ file: fileIn(root, change.path), change }));
    for (const { file, change } of writes) {
      await mkdir(dirname(file), { recursive: true });
      await writeFile(file, "text" in change ? change.text : Buffer.from(change.base64, "base64"));
    }
    response.writeHead(204).end();
    written(changes.map(({ path }) => path));
  };
  return async (request, response, url) => {
    try {
      await serve(request, response, url);
    } catch (error) {
      if (!(error instanceof Refused)) {
        throw error;
      }
      response.writeHead(403, { "content-type": "text/plain; charset=utf-8" }).end(error.message);
    }
  };
}

/** The documents, and the files and media of their pages: read again after a change. */
interface Served {
  readonly renderer: Renderer;
  /** `docs.json` and `editor.json`, by their path under the base. */
  readonly files: ReadonlyMap<string, string>;
}

/** Documents a page shows, beside the modules: a change of one reloads the pages. */
const DOCUMENT = /\.(ya?ml|json|html|md|svg|png|jpe?g|gif|webp|avif)$/i;

/** Serves the site on `localhost`, with its editor on the files of the repository. */
export async function serveSite(site: Site, options: DevOptions = {}): Promise<DevServer> {
  const { base = "/", log = () => {} } = options;
  const editorRoot = site.options.editor?.root ?? process.cwd();
  const root = resolve(editorRoot instanceof URL ? fileURLToPath(editorRoot) : editorRoot);
  const viteRoot = resolve(options.root ?? process.cwd());
  const prefix = normalizeBase(base);
  const routes = createRoutes(prefix);
  const { editor } = site.options;
  const devOptions = {
    ...site.options,
    editor: { ...editor, repository: editor?.repository ?? LOCAL_BRANCH, root, local: true },
  };

  const http = createServer();
  const entries = new PageEntries();
  const render = await createRenderServer(site, {
    root: viteRoot,
    base: prefix,
    server: http,
    entries,
  });
  const { vite } = render;

  // The style sheets, linked by the pages: the design system's, then the
  // site's; the editor's by its page only.
  const client = vite.environments.client!;
  const linked = (specifiers: readonly string[]) =>
    Promise.all(
      specifiers.map(async (specifier) => {
        const resolved = await client.pluginContainer.resolveId(specifier, undefined);
        if (!resolved) {
          throw new Error(`unicorne-site : ${specifier} est introuvable.`);
        }
        return `${prefix}@fs${resolved.id.startsWith("/") ? "" : "/"}${resolved.id}`;
      }),
    );
  const stylesheets = await linked([...site.options.styles, ownModule("@unicorne/site/site.css")]);
  const editorStylesheets = await linked([ownModule("@unicorne/site/editor.css")]);
  const editorPath = routes.relative(routes.editor);

  let served: Promise<Served> | undefined;
  /** The site as its files are now: read once, and again after a change. */
  const current = () =>
    (served ??= (async () => {
      // A new site: its documentation is read again from the files.
      const { docs, data, input } = await readSite(createSite(devOptions), prefix);
      const renderer = await render.renderer({
        ...input,
        // A page's entry, by what it needs; the editor's page adds the editor.
        head: (path, needs) => {
          const editor = path === editorPath;
          return {
            stylesheets: [...stylesheets, ...(editor ? editorStylesheets : [])],
            scripts: [
              `${prefix}@id/${entries.id(needs)}`,
              ...(editor ? [`${prefix}@id/${EDITOR_ENTRY}`] : []),
            ],
          };
        },
      });
      const files = new Map([[routes.relative(routes.docsData), toJson(publishDocs(docs))]]);
      if (data) {
        files.set(routes.relative(routes.editorData), toJson(data));
      }
      return { renderer, files };
    })().catch((error: unknown) => {
      served = undefined;
      throw error;
    }));

  /** After a change of a file: the next request reads the site again; the pages reload. */
  const changed = (file: string) => {
    const module = render.loads(file);
    if (!module && !DOCUMENT.test(file)) {
      return;
    }
    if (module) {
      render.invalidate(file);
    }
    served = undefined;
    // A module of the pages' scripts: Vite reloads them itself.
    if (!client.moduleGraph.getModulesByFile(file)?.size) {
      vite.ws.send({ type: "custom", event: RELOAD_EVENT });
    }
  };
  for (const event of ["add", "change", "unlink"] as const) {
    vite.watcher.on(event, changed);
  }
  if (root !== viteRoot && !root.startsWith(viteRoot + sep)) {
    vite.watcher.add(root);
  }

  async function page(request: IncomingMessage, response: ServerResponse, url: URL) {
    const path = decodeURIComponent(url.pathname);
    const inside = path.startsWith(prefix) ? path.slice(prefix.length) : undefined;
    // A page, a file of the site, an image: not a module, which Vite serves.
    const ours =
      inside !== undefined &&
      !inside.startsWith("@") &&
      (inside === "" ||
        inside.endsWith("/") ||
        inside.startsWith("media/") ||
        !extname(inside) ||
        inside === routes.relative(routes.docsData) ||
        inside === routes.relative(routes.editorData));
    if (ours) {
      const { renderer, files } = await current();
      const file = files.get(inside);
      if (file !== undefined) {
        response.writeHead(200, { "content-type": TYPES[".json"] }).end(file);
        return;
      }
      if (inside === "" || inside.endsWith("/")) {
        const html = await renderer.render(inside);
        if (html !== undefined) {
          response
            .writeHead(200, { "content-type": TYPES[".html"] })
            .end(await vite.transformIndexHtml(url.pathname, html, request.url));
          return;
        }
      } else if (renderer.paths.includes(`${inside}/`)) {
        // A folder without its slash: the page of that folder.
        response.writeHead(302, { location: `${url.pathname}/${url.search}` }).end();
        return;
      }
      // An image a page shows: the pages render first, to say which.
      if (inside.startsWith("media/")) {
        if (!renderer.assets.has(inside)) {
          for (const path of renderer.paths) {
            await renderer.render(path);
          }
        }
        const media = renderer.assets.get(inside);
        if (media) {
          response
            .writeHead(200, {
              "content-type": TYPES[extname(media).toLowerCase()] ?? "application/octet-stream",
            })
            .end(await readFile(media));
          return;
        }
      }
    }
    // The scripts and the style sheets: Vite's.
    vite.middlewares(request, response, () => {
      response
        .writeHead(404, { "content-type": "text/plain; charset=utf-8" })
        .end(`${path} : introuvable.`);
    });
  }

  const files = localFiles(root, (paths) => {
    log(`Écrit : ${paths.join(", ")}`);
    for (const path of paths) {
      changed(resolve(root, path));
    }
  });
  http.on("request", async (request: IncomingMessage, response: ServerResponse) => {
    try {
      const url = new URL(request.url ?? "/", "http://localhost");
      await (url.pathname === LOCAL_API
        ? files(request, response, url)
        : page(request, response, url));
    } catch (error) {
      log(`${request.url} : ${(error as Error).message}`);
      if (!response.headersSent) {
        response
          .writeHead(error instanceof Refused ? 403 : 500, {
            "content-type": "text/plain; charset=utf-8",
          })
          .end((error as Error).message);
      }
    }
  });
  await new Promise<void>((done) => http.listen(options.port ?? 4321, "localhost", done));
  const { port } = http.address() as AddressInfo;
  const url = `http://localhost:${port}${prefix}`;
  log(`Site : ${url} · éditeur : http://localhost:${port}${routes.editor}`);
  return {
    url,
    async close() {
      await render.close();
      await new Promise<void>((done) => http.close(() => done()));
    },
  };
}
