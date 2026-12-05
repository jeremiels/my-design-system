/**
 * The command of a site: `unicorne-site`, `acme-site`. It builds the site
 * into a folder: `--out site` by default, served under `--base /`. With
 * `--repository`, the site has its editor (ADR 0041, D9), on the documents
 * of the current folder.
 */
import { parseArgs } from "node:util";
import { buildSite } from "./build.ts";
import { createSite, type Site } from "./site.ts";

const USAGE = `Usage: <commande> [--out <dossier>] [--base <chemin>] [--repository <propriétaire/nom>] [--maintenance <préfixe>]

Construit le site de documentation dans un dossier de fichiers statiques.

  --out         Le dossier du site, vidé d'abord. Par défaut : site.
  --base        Le chemin sous lequel le site est servi. Par défaut : /.
  --repository  Le dépôt GitHub des documents : le site a son éditeur, à editeur/.
  --api         La racine de l'API REST de GitHub Enterprise : https://github.example/api/v3.
  --branch      La branche des documents. Par défaut : main.
  --auth        Le service d'échange OAuth, celui de Sveltia CMS. Sans lui, un jeton connecte.
  --maintenance Le préfixe des branches de maintenance : release/. L'éditeur corrige ces versions.`;

/** Runs the command with its arguments, and returns its exit code. */
export async function runSite(site: Site, argv: readonly string[]): Promise<number> {
  let values: {
    out?: string;
    base?: string;
    repository?: string;
    api?: string;
    branch?: string;
    auth?: string;
    maintenance?: string;
    help?: boolean;
  };
  try {
    ({ values } = parseArgs({
      args: [...argv],
      options: {
        out: { type: "string", default: "site" },
        base: { type: "string", default: "/" },
        repository: { type: "string" },
        api: { type: "string" },
        branch: { type: "string" },
        auth: { type: "string" },
        maintenance: { type: "string" },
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
  const { repository, api, branch, auth, maintenance } = values;
  const built = repository
    ? createSite({
        ...site.options,
        editor: {
          ...site.options.editor,
          repository,
          root: site.options.editor?.root ?? process.cwd(),
          ...(api ? { api } : {}),
          ...(branch ? { branch } : {}),
          ...(auth ? { auth: { url: auth } } : {}),
          ...(maintenance ? { maintenance } : {}),
        },
      })
    : site;
  const { pages } = await buildSite(built, { outDir: values.out!, base: values.base! });
  console.log(`${pages.length} pages → ${values.out}`);
  return 0;
}
