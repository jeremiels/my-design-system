/**
 * ACME's documentation, for its tools (ADR 0039 of the base): the
 * components of its catalog, its own and its overrides, their usage rules,
 * its tokens (ADR 0042), its icons (ADR 0044), its pages (ADR 0041) and its
 * texts. `acme` and `acme-mcp` (bin/) consult it, and its site
 * (`unicorne.config.ts`). Node only.
 */
import { readFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  extendDocs,
  readIconManifest,
  readPages,
  readTokenManifest,
  readUsage,
  type CustomElementsManifest,
  type DesignSystemDocs,
  type PublishedDocsOptions,
} from "@unicorne/catalog";
import { loadSocleDocs } from "@unicorne/catalog/socle";
import { catalog, labels } from "./brand.js";

// Its A2UI catalog (ADR 0052 of the base): `acme a2ui` writes its document.
export { acmeCatalogId, acmeMappings } from "./a2ui-mappings.js";

/**
 * A file of the package, from src/ or dist/: at its root. Not `new URL(…,
 * import.meta.url)`: Vite would inline the file in the build.
 */
const fileOf = (path: string) => join(dirname(fileURLToPath(import.meta.url)), "..", path);

/** The texts of ACME, for its tools: those that are plain text. */
export const texts: Readonly<Record<string, string>> = Object.fromEntries(
  Object.entries(labels).filter((entry): entry is [string, string] => typeof entry[1] === "string"),
);

/**
 * Where ACME's site publishes its documentation, for the installed version:
 * `acme` and `acme-mcp` read its corrections without a new package (ADR 0041
 * of the base). The version `0.0.0` reads `next`.
 */
export async function acmePublished(): Promise<PublishedDocsOptions> {
  const { version } = JSON.parse(await readFile(fileOf("package.json"), "utf8")) as {
    version: string;
  };
  return { site: "https://acme.github.io/acme-design-system/", version };
}

/** ACME's documentation: what `acme` and `acme-mcp` consult. */
export async function loadAcmeDocs(): Promise<DesignSystemDocs> {
  const manifest = JSON.parse(
    await readFile(fileOf("custom-elements.json"), "utf8"),
  ) as CustomElementsManifest;
  return extendDocs(await loadSocleDocs(), {
    name: "ACME",
    prefix: "acme",
    package: "@acme/design-system",
    description: "Le design system d'ACME : ses composants, en français, aux couleurs d'ACME.",
    catalog,
    labels,
    manifest,
    usage: await readUsage(fileOf("design-system.dsds.yaml")),
    // Its editorial pages, over the base's (ADR 0041 of the base).
    pages: await readPages(fileOf("design-system.dsds.yaml")),
    // Its tokens, with its values: its Terrazzo build writes the manifest.
    tokens: await readTokenManifest(fileOf("token-manifest.json")),
    // Its own icons, over the base's: `unicorne-icons --manifest` writes them.
    icons: await readIconManifest(fileOf("icon-manifest.json")),
    importCode: (component) =>
      [
        `import { acme, ${component.className} } from "@acme/design-system";`,
        `await acme.define(${component.className});`,
      ].join("\n"),
  });
}
