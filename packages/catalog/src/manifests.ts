/**
 * Reads the manifests of a design system in Node: its tokens (ADR 0042) and
 * its icons (ADR 0044). The modules that use them run in a browser too:
 * `check` in the site's editor (ADR 0041).
 */
import { readFile } from "node:fs/promises";
import { ICON_MANIFEST_VERSION, type IconManifest } from "./icons.ts";
import { TOKEN_MANIFEST_VERSION, type TokenManifest } from "./tokens.ts";

/** Reads a token manifest. Throws on a version this catalog doesn't read. */
export async function readTokenManifest(file: string): Promise<TokenManifest> {
  const manifest = JSON.parse(await readFile(file, "utf8")) as TokenManifest;
  if (manifest.schemaVersion !== TOKEN_MANIFEST_VERSION) {
    throw new Error(
      `${file}: token manifest version ${manifest.schemaVersion}; this catalog reads version ${TOKEN_MANIFEST_VERSION}.`,
    );
  }
  return manifest;
}

/** Reads an icon manifest. Throws on a version this catalog doesn't read. */
export async function readIconManifest(file: string): Promise<IconManifest> {
  const manifest = JSON.parse(await readFile(file, "utf8")) as IconManifest;
  if (manifest.schemaVersion !== ICON_MANIFEST_VERSION) {
    throw new Error(
      `${file}: icon manifest version ${manifest.schemaVersion}; this catalog reads version ${ICON_MANIFEST_VERSION}.`,
    );
  }
  return manifest;
}
