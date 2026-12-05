/**
 * `editor.json`, written beside the editor's page (ADR 0041, D9): the
 * documents of the repository the editor opens, and the documentation its
 * preview renders with. The files of the documents become paths from the
 * root of the repository; a file outside it, a package's, is left out.
 */
import { isAbsolute, relative } from "node:path";
import { fileURLToPath } from "node:url";
import type { DesignSystemDocs } from "@unicorne/catalog";
import type { EditorData } from "./editor/data.ts";
import type { EditableDocument } from "./editor/drafts.ts";
import { componentTitle } from "./navigation.ts";
import type { EditorOptions } from "./site.ts";
import type { SiteTexts } from "./texts.ts";

/**
 * The path of a file from the root, with a leading `/`, or `undefined`
 * outside it, or in an installed package: the base's documents, for a brand.
 */
function inside(root: string, file: string): string | undefined {
  const path = relative(root, file).split("\\").join("/");
  const outside = !path || path.startsWith("..") || isAbsolute(path);
  return outside || path.split("/").includes("node_modules") ? undefined : `/${path}`;
}

/** A copy of `value` whose `file` fields are paths from the root, or gone. */
function relativeFiles<T>(root: string, value: T): T {
  if (Array.isArray(value)) {
    return value.map((item) => relativeFiles(root, item)) as T;
  }
  if (typeof value !== "object" || value === null) {
    return value;
  }
  const out: Record<string, unknown> = {};
  for (const [key, child] of Object.entries(value)) {
    if (key === "file" && typeof child === "string") {
      const path = inside(root, child);
      if (path) {
        out[key] = path;
      }
    } else {
      out[key] = relativeFiles(root, child);
    }
  }
  return out as T;
}

export function editorData(
  docs: DesignSystemDocs,
  options: EditorOptions,
  base: string,
  texts: SiteTexts,
): EditorData {
  const root = options.root instanceof URL ? fileURLToPath(options.root) : options.root;
  const documents: EditableDocument[] = [
    ...docs.pages.flatMap(({ id, name, file }) => {
      const path = inside(root, file);
      return path ? [{ id, name, kind: "entry" as const, path: path.slice(1) }] : [];
    }),
    ...docs.components.flatMap(({ name, file }) => {
      const path = file && inside(root, file);
      return path
        ? [
            {
              id: name,
              name: componentTitle(name),
              kind: "component" as const,
              path: path.slice(1),
            },
          ]
        : [];
    }),
  ];
  return {
    base,
    repository: {
      repository: options.repository,
      ...(options.api ? { api: options.api } : {}),
      ...(options.branch ? { branch: options.branch } : {}),
    },
    ...(options.auth ? { auth: options.auth } : {}),
    documents,
    docs: {
      name: docs.name,
      prefix: docs.prefix,
      package: docs.package,
      description: docs.description,
      components: relativeFiles(root, docs.components),
      pages: relativeFiles(root, docs.pages),
      imports: Object.fromEntries(docs.components.map((c) => [c.name, docs.importCode(c)])),
      tokens: [],
      tokenModifiers: [],
      tokenGroups: [],
      icons: [],
      rules: [],
      cssRules: [],
      internal: [],
    },
    texts,
  };
}
