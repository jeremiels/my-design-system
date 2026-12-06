/**
 * `editor.json`, written beside the editor's page (ADR 0041, D9): the
 * repository, the folders of its packages, and where a new page goes. The
 * editor finds a document of the documentation from its source.
 */
import { existsSync } from "node:fs";
import { dirname, isAbsolute, join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";
import type { DesignSystemDocs } from "@unicorne/catalog";
import type { EditorData } from "../shared/contracts.ts";
import type { PageFiles } from "../shared/contracts.ts";
import type { EditorOptions, SiteOptions } from "./site.ts";
import type { SiteTexts } from "../shared/texts.ts";

/**
 * The path of a file from the root, with a leading `/`, or `undefined`
 * outside it, or in an installed package: the base's documents, for a brand.
 */
function inside(root: string, file: string): string | undefined {
  const path = relative(root, file).split("\\").join("/");
  const outside = !path || path.startsWith("..") || isAbsolute(path);
  return outside || path.split("/").includes("node_modules") ? undefined : `/${path}`;
}

/**
 * The folder of each package of the documentation in the repository, by
 * name: the folder of a document, up as many levels as its source's path.
 * An installed package, or one outside the root, has none.
 */
function packageFolders(root: string, docs: DesignSystemDocs): Record<string, string> {
  const folders: Record<string, string> = {};
  for (const { file, source } of [...docs.pages, ...docs.components]) {
    if (!file || !source || source.package in folders) {
      continue;
    }
    let folder = file;
    for (const _ of source.path.split("/")) {
      folder = dirname(folder);
    }
    const path = relative(root, folder).split(sep).join("/");
    if (!path.startsWith("..") && !isAbsolute(path) && !path.split("/").includes("node_modules")) {
      folders[source.package] = path;
    }
  }
  return folders;
}

const pathOf = (file: string | URL) => (file instanceof URL ? fileURLToPath(file) : file);

/**
 * Where a new page goes: `pages/` beside the root DSDS document, which
 * lists it, and the navigation that places it. None when the root
 * document is not in the repository.
 */
function pageFiles(
  root: string,
  docs: DesignSystemDocs,
  packages: Readonly<Record<string, string>>,
  options: EditorOptions,
  navigation: SiteOptions["navigation"],
): PageFiles | undefined {
  // The root document: the option, else at the root of the package of a page, else of the repository.
  const folder = docs.pages
    .map(({ source }) => source && packages[source.package])
    .find((path) => path !== undefined);
  const candidates = [
    ...(options.document ? [pathOf(options.document)] : []),
    ...(folder !== undefined ? [join(root, folder, "design-system.dsds.yaml")] : []),
    join(root, "design-system.dsds.yaml"),
  ];
  const document = candidates.find((file) => existsSync(file) && inside(root, file));
  if (!document) {
    return undefined;
  }
  const pagesFolder = inside(root, join(dirname(document), "pages"))!.slice(1);
  const nav =
    typeof navigation === "string" || navigation instanceof URL
      ? inside(root, pathOf(navigation))
      : undefined;
  return {
    folder: pagesFolder,
    root: inside(root, document)!.slice(1),
    ...(nav ? { navigation: nav.slice(1) } : {}),
  };
}

export function editorData(
  docs: DesignSystemDocs,
  options: EditorOptions,
  navigation: SiteOptions["navigation"],
  base: string,
  texts: SiteTexts,
): EditorData {
  const root = pathOf(options.root);
  const packages = packageFolders(root, docs);
  const pages = pageFiles(root, docs, packages, options, navigation);
  return {
    base,
    repository: {
      repository: options.repository,
      ...(options.api ? { api: options.api } : {}),
      ...(options.branch ? { branch: options.branch } : {}),
    },
    ...(options.auth ? { auth: options.auth } : {}),
    ...(options.local ? { local: true as const } : {}),
    ...(options.maintenance ? { maintenance: options.maintenance } : {}),
    packages,
    ...(pages ? { pages } : {}),
    texts,
  };
}
