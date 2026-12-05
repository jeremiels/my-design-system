/**
 * `unicorne-site dev` (ADR 0041, D9): the site, built then served on this
 * machine, with an editor on the files of the repository. The editor reads
 * and writes them through `LOCAL_API`, without signing in, as Decap CMS's
 * local backend; git then commits them. Each save rebuilds the site.
 *
 * The server answers on `localhost` only. It writes a file of the
 * repository only, outside `.git` and `node_modules`, for a request of its
 * own pages: a JSON body, from its own origin.
 */
import { createHash } from "node:crypto";
import { mkdir, mkdtemp, readdir, readFile, rm, stat, writeFile } from "node:fs/promises";
import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import type { AddressInfo } from "node:net";
import { tmpdir } from "node:os";
import { dirname, extname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { buildSite } from "./build.ts";
import { LOCAL_API, LOCAL_BRANCH } from "./editor/local.ts";
import { createSite, type Site } from "./site.ts";

export interface DevOptions {
  /** The port: `4321` by default, `0` for a free one. */
  readonly port?: number;
  /** The path the site is served under: `/` by default. */
  readonly base?: string;
  /** What the server says: each build, and its address. */
  readonly log?: (message: string) => void;
}

export interface DevServer {
  /** The address of the site: `http://localhost:4321/`. */
  readonly url: string;
  /** Waits for the build under way, if any. */
  built(): Promise<void>;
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

/** Builds the site in a new folder, its editor on the repository on disk. */
async function buildInto(site: Site, root: string, base: string): Promise<string> {
  const outDir = await mkdtemp(join(tmpdir(), "unicorne-site-"));
  const { editor } = site.options;
  // A new site: its documentation is read again from the files.
  await buildSite(
    createSite({
      ...site.options,
      editor: { ...editor, repository: editor?.repository ?? LOCAL_BRANCH, root, local: true },
    }),
    { outDir, base },
  );
  return outDir;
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

/** Builds the site, then serves it on `localhost`, with its editor on the files of the repository. */
export async function serveSite(site: Site, options: DevOptions = {}): Promise<DevServer> {
  const { base = "/", log = () => {} } = options;
  const editorRoot = site.options.editor?.root ?? process.cwd();
  const root = resolve(editorRoot instanceof URL ? fileURLToPath(editorRoot) : editorRoot);
  const prefix = `/${base.replace(/^\/+|\/+$/g, "")}/`.replace(/^\/\/$/, "/");

  let served = await buildInto(site, root, prefix);
  let building: Promise<void> = Promise.resolve();
  let pending = false;
  /** Rebuilds after a save: one build at a time, the last save included. */
  const rebuild = () => {
    if (pending) {
      return;
    }
    pending = true;
    building = building.then(async () => {
      pending = false;
      const started = Date.now();
      try {
        const previous = served;
        served = await buildInto(site, root, prefix);
        await rm(previous, { recursive: true, force: true });
        log(`Site reconstruit en ${((Date.now() - started) / 1000).toFixed(1)} s.`);
      } catch (error) {
        log(`La reconstruction a échoué : ${(error as Error).message}`);
      }
    });
  };

  async function page(response: ServerResponse, url: URL) {
    // The folder of the site holds what is served under the base.
    const path = decodeURIComponent(url.pathname);
    const inside = path.startsWith(prefix) ? `/${path.slice(prefix.length)}` : "/..";
    const file = resolve(served, `.${inside.endsWith("/") ? `${inside}index.html` : inside}`);
    const found =
      file.startsWith(served + sep) && (await stat(file).catch(() => undefined))?.isFile();
    if (found) {
      response.writeHead(200, {
        "content-type": TYPES[extname(file)] ?? "application/octet-stream",
      });
      response.end(await readFile(file));
      return;
    }
    // A folder without its slash: the page of that folder.
    if ((await stat(file).catch(() => undefined))?.isDirectory()) {
      response.writeHead(302, { location: `${url.pathname}/${url.search}` }).end();
      return;
    }
    response
      .writeHead(404, { "content-type": "text/plain; charset=utf-8" })
      .end(`${path} : introuvable.`);
  }

  const files = localFiles(root, (paths) => {
    log(`Écrit : ${paths.join(", ")}`);
    rebuild();
  });
  const server = createServer(async (request, response) => {
    try {
      const url = new URL(request.url ?? "/", "http://localhost");
      await (url.pathname === LOCAL_API ? files(request, response, url) : page(response, url));
    } catch (error) {
      if (!response.headersSent) {
        response
          .writeHead(error instanceof Refused ? 403 : 500, {
            "content-type": "text/plain; charset=utf-8",
          })
          .end((error as Error).message);
      }
    }
  });
  await new Promise<void>((done) => server.listen(options.port ?? 4321, "localhost", done));
  const { port } = server.address() as AddressInfo;
  const url = `http://localhost:${port}${prefix}`;
  log(`Site : ${url} · éditeur : ${url}editeur/`);
  return {
    url,
    built: () => building,
    async close() {
      await new Promise<void>((done) => server.close(() => done()));
      await building;
      await rm(served, { recursive: true, force: true });
    },
  };
}
