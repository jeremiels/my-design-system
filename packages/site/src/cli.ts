/**
 * The command of a site: `unicorne-site`, `acme-site`. It builds the site
 * into a folder: `--out site` by default, served under `--base /`.
 */
import { parseArgs } from "node:util";
import { buildSite } from "./build.ts";
import type { Site } from "./site.ts";

const USAGE = `Usage: <commande> [--out <dossier>] [--base <chemin>]

Construit le site de documentation dans un dossier de fichiers statiques.

  --out   Le dossier du site, vidé d'abord. Par défaut : site.
  --base  Le chemin sous lequel le site est servi. Par défaut : /.`;

/** Runs the command with its arguments, and returns its exit code. */
export async function runSite(site: Site, argv: readonly string[]): Promise<number> {
  let values: { out?: string; base?: string; help?: boolean };
  try {
    ({ values } = parseArgs({
      args: [...argv],
      options: {
        out: { type: "string", default: "site" },
        base: { type: "string", default: "/" },
        help: { type: "boolean", short: "h" },
      },
    }));
  } catch (error) {
    console.error(`${(error as Error).message}\n\n${USAGE}`);
    return 2;
  }
  if (values.help) {
    console.log(USAGE);
    return 0;
  }
  const { pages } = await buildSite(site, { outDir: values.out!, base: values.base! });
  console.log(`${pages.length} pages → ${values.out}`);
  return 0;
}
