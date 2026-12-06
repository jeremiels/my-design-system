# Architecture cible du site de documentation

**Proposition du 6 décembre 2026.** Ce document décrit l'architecture de départ de `@unicorne/site` pour le second POC, et le chemin pour y mener le premier. Il part d'une revue du package faite le même jour, sur le code de la branche `feat/socle-vagues`.

Le critère est l'architecture la meilleure pour la suite. L'effort de migration et les changements pour ACME ne comptent pas : ACME et l'application Vue sont des montages de test.

## Ce que le site doit faire

Les exigences viennent de l'[ADR 0041](../adr/0041-site-de-documentation-et-edition.mdx) :

- un site par design system, à ses couleurs, rendu avec ses composants (D2, D8) ;
- les pages générées depuis la documentation, et les pages éditoriales de `navigation.yaml` (D3, D6, D7) ;
- un éditeur à blocs, dont l'aperçu est le rendu du site (D9) ;
- une marque qui ajoute, remplace ou retire une page et un bloc (D2, D10) ;
- un dossier par version, et `docs.json` pour la commande et le serveur MCP (D12) ;
- ce qui reste à construire : le bloc d'exemple avec ses propriétés, CodeMirror et son `iframe` isolée (D4), la recherche par Pagefind (D2) et l'aperçu par PR.

L'architecture cible porte aussi ce qui reste à construire, sans le construire.

## Ce qui reste

- **Le moteur maison, en Lit SSR (D8).** Les gabarits doivent aussi tourner dans le navigateur, pour l'aperçu de l'éditeur et pour le bloc d'exemple. Le langage des gabarits est donc Lit.
  - Web Awesome construit son site avec Eleventy, des gabarits Nunjucks et `@lit-labs/eleventy-plugin-lit`. Ses gabarits ne tournent pas dans le navigateur.
  - Le plugin Lit d'Eleventy est un projet Lit Labs, que son npm dit non prêt pour la production.
  - Autour des gabarits, le moteur se réduit à une table des routes, à l'écriture des fichiers et au serveur de `dev`. Un générateur tiers n'apporte pas assez pour justifier un second modèle de pages.
- **Le contenu vient de `@unicorne/catalog` seul.** Le package du site n'écrit aucun contenu.
- **L'extension par nom**, comme `createCli({ commands })` : `null` retire.
- **Les versions** : un dossier par version, la racine `versions.json`, et le workflow réutilisable `publish-site.yml`.
- **Les modules purs de l'éditeur** : `model.ts`, `yaml.ts`, `drafts.ts`, `navigation-model.ts` et `new-page.ts`, testés dans Node.
- **Les gardes du serveur de `dev`** : `localhost` seulement, l'origine vérifiée, rien hors du dépôt (`dev.ts:65-77`, `113-160`).

## Ce qui bloque

| Constat                                                                                                                                                          | Preuve                                                                                                             | Ce qu'il empêche                                                                                                                                   |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| Un module ne déclare pas son environnement. Node, le navigateur et les deux se mêlent dans un seul `tsconfig` (`types: ["node"]`, `lib` DOM).                    | `packages/site/tsconfig.build.json` ; `versions.ts:29-72` contre `93-129`                                          | Le compilateur ne voit pas un import de `node:` dans un gabarit que l'aperçu charge.                                                               |
| Les URL ont plusieurs sources. Une page éditoriale peut prendre l'URL d'une rubrique générée.                                                                    | `routes.ts:23-35` ; `build.ts:160`, `168-169` ; `routes.ts:24`, `versions.ts:29`, `dev.ts:189` ; `site.ts:172-178` | Une page « Tokens » remplace la rubrique des tokens sans erreur.                                                                                   |
| Les URL des images dépendent de l'ordre de rendu.                                                                                                                | `render.ts:65-71` (`media/<n>/`)                                                                                   | Ajouter une page change l'URL des images des pages suivantes.                                                                                      |
| Deux formats sérialisés de la documentation : `docs.json` et la doc d'`editor.json`.                                                                             | `catalog/src/published.ts:25` contre `site/src/editor/data.ts:14`                                                  | Deux contrats à tenir. `editor.json` réécrit les chemins par heuristique (`editor-data.ts:22-48`).                                                 |
| Un contrat JSON qui contient une fonction.                                                                                                                       | `texts.ts:129` (`count`) ; `editor-data.ts:143`                                                                    | `texts.count` est `undefined` dans le navigateur, et le typage ne le dit pas.                                                                      |
| Le dialecte Markdown est défini deux fois.                                                                                                                       | `markdown.ts:34` ; `editor/model.ts:174`                                                                           | L'éditeur et le site peuvent lire un texte de deux façons.                                                                                         |
| Le build et le `dev` sont deux chemins. Le build lance deux Vite et charge les gabarits hors de Vite. Le `dev` reconstruit tout le site à chaque enregistrement. | `build.ts:78-112`, `129-149` ; `dev.ts:88-100`, `195-212`                                                          | Le retour du `dev` croît avec le site. L'ordre des imports porte un commentaire (`build.ts:10`).                                                   |
| Le build lit les `dist/` des packages.                                                                                                                           | `build.ts:80-110` (aucune condition `@unicorne/source`) ; `bin.ts:3`                                               | Un site construit sans `npm run build` montre des composants périmés.                                                                              |
| Chaque page charge tous les composants, et le CSS de l'éditeur.                                                                                                  | `build.ts:58-66` ; `site.css:246-705`                                                                              | Le site ne suit pas la règle du socle : une application charge ce qu'elle utilise.                                                                 |
| `site-editor` porte tout l'éditeur. `LocalRepository` hérite du client HTTP de GitHub.                                                                           | `editor/element.ts` (1 115 lignes) ; `editor/local.ts:33`                                                          | Chaque fonction de l'éditeur touche le même fichier. Un dépôt local n'est pas un client GitHub.                                                    |
| Une marque écrit un script pour son site.                                                                                                                        | `examples/acme-design-system/bin/acme-site.js`                                                                     | Une marque a déjà un fichier de configuration de ses outils : `unicorne.config.ts` ([ADR 0054](../adr/0054-outils-partages-avec-les-marques.mdx)). |
| Des textes contournent `SiteTexts`, et les segments d'URL sont figés en français.                                                                                | `templates.ts:181-187`, `412`, `476-480` ; `routes.ts:28-31`                                                       | Une marque ne traduit pas tout son site.                                                                                                           |

## Principes

Chaque principe se vérifie, et chacun a un coût.

1. **Chaque module déclare son environnement, et le compilateur le vérifie.**
   - Il existe trois environnements : partagé (Node et navigateur), Node, navigateur. Chacun est une couche du package, dans son dossier, avec son `tsconfig`.
   - Les `tsconfig` sont des projets TypeScript liés par leurs références. Une couche n'importe que les couches qu'elle référence.
   - Le code partagé et le code du navigateur compilent sans `@types/node`. Un import de `node:` y échoue.
   - Le code partagé se charge dans Node sans le shim de DOM de Lit SSR. Un test le vérifie.
   - _Coût :_ une frontière à respecter pour chaque fichier, et `tsc -b` dans `npm run check`.
2. **Une URL a une seule définition.**
   - `routes.ts` définit chaque route, et la liste des noms réservés.
   - Aucun autre module n'écrit de segment d'URL.
   - L'URL d'une image vient de son document : `media/<id du document>/<chemin relatif>`.
   - _Coût :_ chaque nouvelle rubrique générée allonge la liste des noms réservés.
3. **Le build publie un seul format de la documentation, en JSON, avec un numéro de format.**
   - `docs.json` sert la commande, le serveur MCP, l'aperçu de l'éditeur et le bloc d'exemple.
   - `editor.json` ne porte que la configuration de l'éditeur.
   - Un type `Json<T>` refuse toute fonction dans ces contrats.
   - _Coût :_ `docs.json` grossit du code d'import de chaque composant et de la source de chaque document.
4. **Un document sait d'où il vient.**
   - Le catalogue garde la source de chaque document : son package et son chemin dans ce package.
   - L'éditeur ouvre les documents du package du dépôt. Il ne devine rien d'un chemin.
   - _Coût :_ le modèle de `@unicorne/catalog` change, et chaque lecteur de DSDS remplit la source.
5. **Le build et le `dev` sont le même rendu.**
   - Une fonction `renderPage(route)` rend une page.
   - Le build l'appelle pour chaque route. Le `dev` l'appelle à chaque requête.
   - Tout passe par un seul graphe de modules Vite : composants, gabarits et blocs.
   - Dans le monorepo, Vite lit les sources (`@unicorne/source`).
   - _Coût :_ le site dépend de l'Environment API de Vite, que sa documentation dit encore en release candidate.
6. **Une page charge ce qu'elle utilise.**
   - Le build relève les balises de chaque page et ne charge que leurs composants.
   - Une page charge les scripts de ses blocs : la recherche d'icônes, le choix de version, puis le bloc d'exemple.
   - Seule la page de l'éditeur charge son script et son CSS.
   - _Coût :_ une entrée de bundle par jeu de composants. Une marque doit enregistrer une partie de son catalogue avec ses surcharges.
7. **L'éditeur suit l'architecture des composants du socle** ([ADR 0010](../adr/0010-etat-controleurs-et-mixins.mdx)).
   - Il a son état en fonctions pures, des contrôleurs qui relient cet état au DOM, et des éléments par panneau.
   - Un dépôt est une interface, avec deux implémentations : GitHub et local.
   - _Coût :_ plus de fichiers, et des événements entre les éléments.
8. **Une marque déclare son site dans `unicorne.config.ts`.**
   - `unicorne-site` lit cette déclaration.
   - Une marque n'écrit aucun script et ne publie aucune commande de site.
   - _Coût :_ une configuration qui contient des fonctions (le chargement de la documentation, les pages ajoutées), chargée par Node.

Les textes suivent la même règle : tout texte affiché, et chaque segment d'URL, vient de `SiteTexts` ou de `EditorTexts`. Cette règle ne compte que si une marque publie dans une autre langue que le français (voir les questions ouvertes).

## Architecture cible

### Un package, trois couches

Le site reste un seul package, `@unicorne/site`. Il outille une marque : un seul package à installer et à versionner. Ses trois couches sont trois dossiers de `src/`.

```
                    @unicorne/catalog
                 (modèle, docs.json, check)
                   ▲            ▲
@unicorne/site     │            │
┌──────────────────┼────────────┼──────────────────────┐
│  ┌───────────────┴──┐     ┌───┴──────────────────┐   │
│  │ src/shared/       │◄────│ src/browser/          │   │
│  │ Node et navigateur│     │ scripts des pages,    │   │
│  │ routes, gabarits, │     │ bloc d'exemple,       │   │
│  │ blocs, Markdown   │     │ éditeur               │   │
│  └────────▲──────────┘     └──────────▲───────────┘   │
│           │                           │ (entrées à     │
│  ┌────────┴───────────────────────────┴──┐  bundler)   │
│  │ src/node/                              │             │
│  │ config, build, dev, versions, CLI      │             │
│  └────────────────────────────────────────┘             │
└──────────────────────────▲──────────────────────────────┘
                           │
          unicorne.config.ts d'une marque (site: { … })
```

| Couche         | Environnement | Contenu                                                                                                                                                                                                                                          | Ce qu'elle importe                                                             |
| -------------- | ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| `src/shared/`  | partagé       | `routes.ts` (routes, noms réservés), `navigation.ts`, `texts.ts`, `markdown.ts` (le dialecte unique), `blocks.ts`, `pages.ts` (la table des pages), `templates/`, `versions.ts` (l'ordre des versions), `contracts.ts` (`EditorData`, `Json<T>`) | `lit`, `markdown-it`, `@unicorne/catalog/entries`                              |
| `src/browser/` | navigateur    | `pages/` : un module par script de page (`icon-search`, `version-select`, puis `example`) ; `editor/` : l'éditeur ; `editor.css`                                                                                                                 | `src/shared/`, `@unicorne/catalog/check`, ProseMirror, `yaml`, puis CodeMirror |
| `src/node/`    | Node          | `config.ts` (la déclaration du site), `render-server.ts` (le rendu par Vite), `build.ts`, `dev.ts` (avec l'API de fichiers locale), `outputs/` (pages, `media/`, `docs.json`, `editor.json`, index de recherche), `write-versions.ts`, `cli.ts`  | `src/shared/`, `@unicorne/catalog`, `@lit-labs/ssr`, `vite`                    |

- **Les frontières.** Chaque couche a son `tsconfig.json`, un projet TypeScript `composite`. `browser` et `node` référencent `shared`. `shared` ne référence rien. TypeScript refuse un import vers un projet non référencé.
- **Les entrées du package** suivent les couches : `.` (Node), `./blocks` et `./site.css` (partagés), `./client/*` et `./editor` (navigateur), `./testing`. Une entrée ne mêle jamais deux environnements, comme `./entries` et `./check` de `@unicorne/catalog`.
- **Le build Node ne charge pas le navigateur.** `src/node/` nomme les entrées de `src/browser/` par leur spécificateur, et Vite les bundle. Il ne les importe pas.
- Le module des blocs d'une marque importe ses types de `@unicorne/site/blocks`.
- `site.css` va dans `src/shared/` : il sert au site et à l'aperçu. `editor.css` va dans `src/browser/editor/`.
- `FakeGitHub` et un dépôt en mémoire vont dans `./testing`.

Plusieurs packages donneraient la même frontière, avec des dépendances séparées. Aucune application n'installe une couche seule : le site est un outil de la marque, et ProseMirror n'atteint que le bundle de l'éditeur. Un seul package garde une version et une installation.

### Contrats de données

| Fichier               | Écrit par                          | Lu par                                                     | Contenu                                                                                                                                                                                                                   |
| --------------------- | ---------------------------------- | ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `docs.json`           | `@unicorne/site` (`publishDocs()`) | commande, serveur MCP, aperçu de l'éditeur, bloc d'exemple | La documentation sans fonctions, `format` compris. Au format actuel s'ajoutent `imports` (le code d'import de chaque composant) et `source` (le package et le chemin de chaque document).                                 |
| `editeur/editor.json` | `@unicorne/site`                   | éditeur                                                    | Le dépôt, la branche, l'échange OAuth, le préfixe de maintenance, le dossier de chaque package, l'emplacement d'une page à créer, les textes. Aucune documentation, et pas de `format` : le même build l'écrit et le lit. |
| `versions.json`       | `unicorne-site versions`           | script des pages                                           | `latest` et `versions`, sans changement.                                                                                                                                                                                  |

- Le dialecte Markdown est un module de `src/shared/`. Le rendu du site et le modèle de l'éditeur le partagent.
- `SiteTexts` ne contient que des chaînes. Un pluriel s'écrit `{count} composant|{count} composants`.

### Rendu, build et dev

```
unicorne.config.ts ─► loadSite()  (@unicorne/site/config)
                          │
                          ▼
        serveur Vite : environnements client et ssr
                          │
   ssr : runner.import(render-entry) ─► renderPage(route) ─► HTML
          (composants, blocs, gabarits : un seul graphe de modules)
                          │
        ┌─────────────────┴──────────────────┐
        ▼                                    ▼
  dev : une requête ─► une page        build : chaque route ─► un fichier
  HMR du CSS, rechargement             client : entrées par page
  l'API de fichiers locale             puis docs.json, editor.json,
  documents surveillés                 media/, index Pagefind
```

- **Un seul rendu.** `renderPage(route)` reçoit la route, rend la page par Lit SSR, et renvoie le HTML avec les URL de ses scripts.
- **Le `dev`** est un serveur Vite. Une modification d'un composant, d'un gabarit ou d'un document recharge la page, sans reconstruire le site.
- **Le build** construit d'abord les entrées du navigateur, puis rend chaque route, puis écrit les sorties : pages, `media/`, `docs.json`, `editor.json`, et l'index de recherche.
- **Les sources du monorepo.** La déclaration du site du socle passe la condition `@unicorne/source` à Vite. Une marque lit les `dist/` de ses dépendances, comme toute application.

### Chargement par page

- Le rendu relève les balises de la marque dans le HTML de chaque page.
- Le build écrit une entrée par jeu de balises. Elle enregistre ces seuls composants par `designSystem().define()`, avec les surcharges de la marque.
- Une page charge aussi les scripts de ses blocs. Un bloc les déclare avec ses champs.
- La page de l'éditeur charge `site-editor`, `editor.css` et tous les composants. L'aperçu peut rendre toute page.

### Éditeur

| Couche      | Fichiers                                                                                                                                                                  | Rôle                                                                                                  |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| État        | `editor/state/` : `document.ts` (ouvert, modifié, enregistrement, conflit), `navigation.ts`, `new-page.ts`, `model.ts`, `yaml.ts`                                         | Fonctions pures, testées dans Node                                                                    |
| Dépôt       | `editor/repository/` : l'interface `Repository`, `github.ts`, `local.ts`, `auth.ts`, `drafts.ts`                                                                          | Lire, lister, enregistrer, proposer. GitHub par branches et PR, le dépôt local par l'API de fichiers. |
| Contrôleurs | `editor/controllers/` : session, document, aperçu, `check`                                                                                                                | Relient l'état et le dépôt à un élément                                                               |
| Interface   | `editor/ui/` : `site-editor` (la composition), un élément par panneau (connexion, document, navigation, nouvelle page, image), `view.ts` et `format-bar.ts` (ProseMirror) | Dessine avec les composants de la marque                                                              |

- `site-editor` compose les panneaux. Il ne contient pas de logique.
- Le bloc d'exemple (D4) réutilise l'aperçu, `check` et l'`iframe` isolée de l'éditeur.

### Déclaration d'une marque

```ts
// unicorne.config.ts d'ACME
import { defineConfig } from "@unicorne/config";
import { site } from "@unicorne/site/config";

export default defineConfig({
  site: site({
    docs: () => import("./dist/docs.js").then((module) => module.loadAcmeDocs()),
    navigation: "navigation.yaml",
    components: "./dist/index.js", // le design system et ses classes
    styles: ["./dist/styles.css"],
    blocks: ["./dist/site-blocks.js"],
    brand: "acme",
  }),
});
```

- `npx unicorne-site build`, `dev` et `versions` lisent cette déclaration.
- `publish-site.yml` appelle `unicorne-site` par défaut. Son entrée `site` disparaît.
- Le site du socle se déclare dans le `unicorne.config.ts` de la racine.

## Ce qui change pour une marque

L'effort ne compte pas, mais une marque doit savoir ce qui bouge :

- `bin/acme-site.js` et la commande `acme-site` disparaissent. Le site se déclare dans `unicorne.config.ts`.
- `define` devient `components` : le module qui exporte le design system et ses classes.
- Les URL des images changent une fois : `media/<id du document>/…`.

Le contrat de lecture reste : les URL des pages, `docs.json` (avec deux champs de plus), `versions.json`, la racine versionnée, le lien « Modifier cette page » et les entrées de `publish-site.yml`, sauf `site`.

## Plan de migration dans ce POC

Chaque étape se livre seule et laisse le site en état de marche. Les étapes 1 à 8 sont faites le 6 décembre 2026, sans commit. À l'étape 4, les tests des trois couches forment un quatrième projet, `src/tsconfig.test.json` : les tests de l'éditeur lisent les fichiers du dépôt dans Node. `./client` reste une entrée jusqu'à l'étape 8. À l'étape 5, `createRenderer()` joue le rôle de `renderPage()`, et le build minifie le CSS que les composants rendent : Vite ne le minifie pas quand il sert. À l'étape 6, la déclaration garde `define` : `components` vient avec le chargement par page, à l'étape 8. Elle n'a pas d'`editor` : la commande l'allume. ACME installe le site dans ses `devDependencies`. À l'étape 7, les champs du nom et du groupe restent dans `site-editor`, et les blocs et l'aperçu deviennent deux panneaux de plus : la surface ProseMirror place ses menus dans sa colonne. Le thème et la direction de l'aperçu sont l'état de son panneau. À l'étape 8, le module de `components` exporte le design system et ses classes : le socle exporte `unicorne`, de préfixe `u`. Une page enregistre les composants documentés de ses balises, celles du shadow DOM rendu comprises. `define()` ajoute leurs dépendances. Les scripts du site, la recherche d'icônes et le choix d'une version, sont deux entrées, `./client/*`, que les gabarits déclarent comme un bloc. La vérification de chaque étape s'ajoute au filet commun ci-dessous.

| #   | Étape                                 | Ce qu'elle change                                                                                                                                           | Vérification propre                                                                                                                                                   |
| --- | ------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Routes réservées                      | Une page éditoriale ne prend pas l'URL d'une rubrique générée. L'éditeur évite ces noms.                                                                    | Tests de collision.                                                                                                                                                   |
| 2   | Une seule source des URL              | `routes.ts` donne `editeur/`, la normalisation du `base`, et `media/<id>/<chemin>`. Un seul `escapeHtml()`.                                                 | Diff de sortie vide, sauf les URL des images.                                                                                                                         |
| 3   | Contrats de données                   | `docs.json` gagne `imports` et `source`. `editor.json` perd la documentation. L'aperçu lit `docs.json`. `Json<T>` sur les contrats. `SiteTexts` en chaînes. | Tests du catalogue sur `source`. Test de type de `Json<T>`. Tests de l'éditeur et scénario d'ACME.                                                                    |
| 4   | Trois couches                         | `src/shared/`, `src/browser/`, `src/node/`, chacune un projet TypeScript. Les entrées du package par couche. Un seul dialecte Markdown.                     | `npm run check` sans `dist/`, avec `tsc -b`. Test : `src/shared/` se charge dans Node sans shim. Test : un import interdit entre couches échoue. Diff de sortie vide. |
| 5   | Un seul rendu sur Vite                | `renderPage()`, le module runner, le `dev` sans reconstruction, les sources du monorepo.                                                                    | Diff de sortie vide. Test du `dev` : une page modifiée se sert sans reconstruction.                                                                                   |
| 6   | Déclaration dans `unicorne.config.ts` | `unicorne-site` lit la déclaration. ACME perd son script. `publish-site.yml` perd l'entrée `site`.                                                          | `npm run example`. Simulation du workflow sur un dépôt local.                                                                                                         |
| 7   | Éditeur en couches                    | `Repository`, l'état, les contrôleurs, les panneaux. `editor.css` dans l'entrée de l'éditeur.                                                               | Tests de l'éditeur dans le navigateur, sans changement. Tests unitaires de l'état et des dépôts.                                                                      |
| 8   | Chargement par page                   | Une entrée par jeu de balises, les scripts par bloc.                                                                                                        | Test : une page ne charge que les composants de ses balises. Mesure du poids d'une page avant et après.                                                               |

Les fonctions à construire viennent ensuite, chacune dans sa couche : l'index Pagefind dans les sorties du build, le bloc d'exemple dans `src/browser/`, l'aperçu par PR dans le workflow.

**Filet commun :**

- `npm run check`, et `npm run example` pour le site d'ACME : statut, hydratation, axe, balises, fuite du socle, liens, parcours de l'éditeur.
- Le diff de sortie : le site du socle construit avant et après l'étape, avec et sans `--repository`. Les hash des assets sont normalisés.
- Un instantané de la liste des pages du socle.

## À vérifier par un spike

- **Les couches en projets TypeScript** : un import de `src/node/` depuis `src/shared/` échoue-t-il sous `tsc -b` ? Le `tsconfig.json` de la racine inclut tout le dépôt : il doit exclure le site, ou le référencer.
- **Environment API de Vite 8** : rendre une page par `runner.import()`, puis l'hydrater, avec le module runner en `dev` et au build. Mesurer le temps d'un rendu en `dev`. Vérifié à l'étape 5 : une page se rend en 0,3 s, et un module modifié se recharge par `runner.clearCache()` dans un nouveau registre de custom elements.
- **Chargement par page** : une entrée qui importe `designSystem` et quelques classes d'un package de marque garde-t-elle les autres classes hors du bundle ? Le sous-ensemble enregistré garde-t-il les surcharges de la marque ? L'[ADR 0005](../adr/0005-icones.mdx) note une limite sur ce point. Vérifié à l'étape 8 : une page de contenu du site du socle passe de 228 Ko de JavaScript à 106 à 131 Ko, et les pages d'ACME gardent ses surcharges, `acme-button` compris.
- **Une configuration qui contient des fonctions** : `loadSettings()` de `@unicorne/config` charge `unicorne.config.ts` par Node. Vérifier qu'il charge la déclaration du site sans charger les composants. Vérifié à l'étape 6 : `@unicorne/site/config` ne charge aucun autre module, et `docs` est une fonction.

## Questions ouvertes

- **Langues** : une marque publie-t-elle son site dans une autre langue que le français ? Si oui, les segments d'URL deviennent des textes du site.
- **Commande de marque** : une marque a-t-elle besoin d'une commande de site à son nom ? Le contenu du site ne nomme pas le socle, mais la commande ne sert qu'à l'équipe de la marque et à sa CI.
- **Décision** : cette architecture révise D2 et D8 de l'ADR 0041. Une fois validée, elle s'écrit dans un ADR.

## Sources

Consultées le 6 décembre 2026.

- [`.eleventy.js`](https://github.com/shoelace-style/webawesome/blob/next/packages/webawesome/docs/.eleventy.js) (Web Awesome, branche `next`) : Eleventy, Nunjucks, `@lit-labs/eleventy-plugin-lit`, et une chaîne de transformations du HTML (titres, exemples de code, recherche).
- [`@lit-labs/eleventy-plugin-lit`](https://www.npmjs.com/package/@lit-labs/eleventy-plugin-lit) (npm) et [Lit Labs](https://lit.dev/docs/libraries/labs/) (lit.dev) : un projet Labs, en développement.
- [Environment API for Frameworks](https://vite.dev/guide/api-environment-frameworks) et [SSR using ModuleRunner API](https://main.vite.dev/changes/ssr-using-modulerunner) (Vite) : `RunnableDevEnvironment` et `runner.import()` remplacent `server.ssrLoadModule()`, dont la dépréciation est prévue. `builder.buildApp` orchestre le build des environnements.
