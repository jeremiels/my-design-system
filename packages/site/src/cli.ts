/**
 * The command of a site: `unicorne-site`, `acme-site`. It builds the site
 * into a folder: `--out site` by default, served under `--base /`. With
 * `--repository`, the site has its editor (ADR 0041, D9), on the documents
 * of the current folder. With `--version`, it is one version of the site,
 * under `<base><version>/`; `versions` then writes the root of the versions
 * built in the folder (D12).
 */
import { parseArgs } from "node:util";
import { buildSite } from "./build.ts";
import { createSite, type Site } from "./site.ts";
import { writeVersions } from "./write-versions.ts";

const USAGE = `Usage: <commande> [--out <dossier>] [--base <chemin>] [--version <nom>] [--repository <propriétaire/nom>] [--maintenance <préfixe>]
       <commande> versions [--out <dossier>] [--base <chemin>] [--latest <nom>]

Construit le site de documentation dans un dossier de fichiers statiques.

  --out         Le dossier du site, vidé d'abord. Par défaut : site.
  --base        Le chemin sous lequel le site est servi. Par défaut : /.
  --version     La version construite : 2.3, ou next pour la branche principale. Le site est servi sous <base><version>/.
  --repository  Le dépôt GitHub des documents : le site a son éditeur, à editeur/.
  --api         La racine de l'API REST de GitHub Enterprise : https://github.example/api/v3.
  --branch      La branche des documents. Par défaut : main.
  --auth        Le service d'échange OAuth, celui de Sveltia CMS. Sans lui, un jeton connecte.
  --maintenance Le préfixe des branches de maintenance : release/. L'éditeur corrige ces versions.

versions écrit la racine des versions construites dans --out : versions.json, index.html et 404.html.

  --latest      La dernière version publiée. Par défaut : la plus récente.`;

/** Runs the command with its arguments, and returns its exit code. */
export async function runSite(site: Site, argv: readonly string[]): Promise<number> {
  if (argv[0] === "versions") {
    return runVersions(site, argv.slice(1));
  }
  let values: {
    out?: string;
    base?: string;
    repository?: string;
    api?: string;
    branch?: string;
    auth?: string;
    maintenance?: string;
    version?: string;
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
        version: { type: "string" },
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
  const { version } = values;
  const { pages } = await buildSite(built, {
    outDir: values.out!,
    base: values.base!,
    ...(version ? { version } : {}),
  });
  console.log(`${pages.length} pages → ${values.out}`);
  return 0;
}

/** `versions`: the root of the versions built in the folder. */
async function runVersions(site: Site, argv: readonly string[]): Promise<number> {
  let values: { out?: string; base?: string; latest?: string };
  try {
    ({ values } = parseArgs({
      args: [...argv],
      options: {
        out: { type: "string", default: "site" },
        base: { type: "string", default: "/" },
        latest: { type: "string" },
      },
    }));
    const { latest } = values;
    const list = await writeVersions({
      outDir: values.out!,
      base: values.base!,
      name: (await site.docs()).name,
      texts: site.texts,
      ...(site.options.lang ? { lang: site.options.lang } : {}),
      ...(latest ? { latest } : {}),
    });
    console.log(`${list.versions.join(", ")} → ${values.out} (dernière : ${list.latest})`);
    return 0;
  } catch (error) {
    console.error(`${(error as Error).message}\n\n${USAGE}`);
    return 2;
  }
}
