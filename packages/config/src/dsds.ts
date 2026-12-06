/**
 * `unicorne-config dsds`: validates the DSDS documents of a design system
 * against the schema, and checks their format, with the tools of the DSDS
 * project (`dsds-validate`, `dsds-format`). The documents are its root
 * documents and every document their `refs` with `rel: file` point at: no
 * glob to keep in sync with the folders (ADR 0054).
 */
import { readFile } from "node:fs/promises";
import { dirname, relative, resolve } from "node:path";
import { parse } from "yaml";
import { settingPath } from "./settings.ts";

interface Document {
  refs?: { href?: string; rel?: string }[];
}

/**
 * The files of the root documents, by path or in a package, and of the
 * documents they point at, relative to `root`, in order.
 */
export async function dsdsFiles(root: string, documents: readonly string[]): Promise<string[]> {
  const files: string[] = [];
  const visit = async (path: string) => {
    if (files.includes(path)) {
      return;
    }
    files.push(path);
    const document = parse(await readFile(path, "utf8")) as Document;
    for (const ref of document.refs ?? []) {
      if (ref.rel === "file" && ref.href) {
        await visit(resolve(dirname(path), ref.href));
      }
    }
  };
  for (const document of documents) {
    await visit(settingPath(document, root));
  }
  return files.map((file) => relative(root, file));
}
