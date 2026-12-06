/**
 * The root of a versioned site (ADR 0041, D12), in Node: its
 * `versions.json`, from the folders of the versions built; `index.html`,
 * which leads to the latest version; `404.html`, which leads a page absent
 * from a version to the home of that version.
 */
import { readdir, stat, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { escapeHtml as escape } from "../shared/html.ts";
import { normalizeBase, siteFiles } from "../shared/routes.ts";
import type { SiteTexts } from "../shared/texts.ts";
import { versionList, type VersionList } from "../shared/versions.ts";

export interface VersionsOptions {
  /** The folder of the site: each version is a folder of it, with its `index.html`. */
  readonly outDir: string;
  /** The path of the root, the versions' parent: `/` by default. */
  readonly base?: string;
  /** The latest published version: the newest by default. */
  readonly latest?: string;
  /** The name of the design system, for the titles. */
  readonly name: string;
  /** The texts of the site: the root's, and its language. */
  readonly texts: SiteTexts;
}

/** The folders of `outDir` that hold a built site. */
async function builtVersions(outDir: string): Promise<string[]> {
  const names: string[] = [];
  for (const entry of await readdir(outDir, { withFileTypes: true })) {
    const built = await stat(join(outDir, entry.name, "index.html")).catch(() => undefined);
    if (entry.isDirectory() && built?.isFile()) {
      names.push(entry.name);
    }
  }
  return names;
}

/** A page of the root: a title, a text, a link, and a script that leads on at once. */
function rootPage(options: VersionsOptions, text: string, href: string, script: string) {
  const { name } = options;
  const { lang } = options.texts;
  return `<!doctype html>
<html lang="${escape(lang)}">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${escape(name)}</title>
    <script>${script}</script>
  </head>
  <body>
    <p>${escape(text)} <a href="${escape(href)}">${escape(options.texts.versionHome)}</a></p>
  </body>
</html>
`;
}

/** Writes the root of the versions built in `outDir`, and returns their list. */
export async function writeVersions(options: VersionsOptions): Promise<VersionList> {
  const root = normalizeBase(options.base);
  const list = versionList(await builtVersions(options.outDir), options.latest);
  const latest = `${root}${list.latest}/`;
  await writeFile(join(options.outDir, siteFiles.versions), `${JSON.stringify(list, null, 2)}\n`);
  await writeFile(
    join(options.outDir, "index.html"),
    rootPage(
      options,
      options.texts.versionRedirect,
      latest,
      `location.replace(${JSON.stringify(latest)});`,
    ),
  );
  // A host serves `404.html` for a path it lacks: the home of its version, else the latest.
  const lead = `const root = ${JSON.stringify(root)};
      const versions = ${JSON.stringify(list.versions)};
      const path = location.pathname.startsWith(root) ? location.pathname.slice(root.length) : "";
      const version = path.split("/")[0];
      location.replace(root + (versions.includes(version) ? version : ${JSON.stringify(list.latest)}) + "/");`;
  await writeFile(
    join(options.outDir, "404.html"),
    rootPage(options, options.texts.versionNotFound, latest, lead),
  );
  return list;
}
