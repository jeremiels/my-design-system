# Comparaison avec bella et chip

**Date :** 24 novembre 2026 · **Périmètre :** deux dépôts publics, [bella](https://github.com/emcdanie/bella) et [chip](https://github.com/emcdanie/chip), comparés au socle. La piste Figma est détaillée, car elle est l'étape 1 du second POC ([bilan](bilan-du-premier-poc.md#ordre-proposé-pour-le-second-poc)).

## Les deux dépôts

- **bella** est le design system d'une seule personne et d'une seule marque. Il a 44 composants React en CSS Modules, 370 tokens par mode et un site Storybook.
- **chip** est un outil local qui pilote bella. Il relance les vérifications de bella, compare Figma au code et propose le travail suivant. Un LLM local (Ollama) répond sur la documentation et sur Notion.
- Les deux dépôts sont écrits en grande partie par des agents, sous la direction de leur autrice. Leurs fichiers `AGENTS.md` et `CLAUDE.md` le montrent.

## Méthode

- **Lecture :** les deux dépôts, clonés le 24 novembre 2026. bella au commit `9414885` (17 novembre), chip au commit `d9c8464` (24 novembre).
- **Fichiers lus :** les règles des agents, les plans, les scripts de vérification, le pipeline de tokens et les modules de comparaison avec Figma.
- **Limite :** les specs de composants de bella vivent dans une copie locale qui n'est pas publiée (`bella-chip-theme`). Leur format vient des tests de chip (`server/test/drift.test.mjs`).
- **Limite :** aucun des deux dépôts n'a été construit ni lancé.

## Ce que le socle fait déjà mieux

| Sujet                | bella et chip                                                                          | Le socle                                                                         |
| -------------------- | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| Marques              | Une marque. La seconde (chip) est un mode Figma du même fichier                        | Un package par marque, un préfixe, `extendDocs()` (ADR 0001, 0006)               |
| Technologie          | Des composants React                                                                   | Des web components, SSR, Vue (ADR 0014)                                          |
| API publique         | `tokens/contracts.json`, comparé au code par des regex (`scripts/contract-parity.mjs`) | `custom-elements.json`, généré par l'analyseur                                   |
| Règles d'usage       | `bella.dsds.yaml`, généré depuis le contrat, sans vérification du markup               | Des documents DSDS écrits, dont les règles sont vérifiées par `check` (ADR 0040) |
| Outils pour agents   | `@storybook/addon-mcp`, pour React seulement                                           | La CLI, le serveur MCP, `check --fix` sur le markup et le CSS                    |
| Interface d'un agent | Aucune                                                                                 | A2UI (ADR 0052)                                                                  |

## La piste Figma

### Ce que fait bella : Figma est la source des tokens

Le pipeline date du 17 novembre 2026 (`tokens/build.mjs`). Il a une semaine.

- Les variables du fichier Figma Foundations sont exportées en DTCG dans `tokens/figma/`. Personne n'édite ce dossier : une valeur change dans Figma, puis l'export est relancé.
- L'export suit le format multi-fichiers de Tokens Studio. `$themes.json` liste les modes et leurs fichiers, `$metadata.json` leur ordre.
- Les trois niveaux sont trois familles de fichiers : `primitive.json`, `semantic/<mode>.json` et `component/<mode>.json`.
- Les breakpoints sont leurs propres fichiers : `breakpoints/large.json`, `small.json` et `chip.json`.
- Les quatre modes sont BELLA clair, BELLA sombre, Chip clair et Chip sombre. La marque et le thème forment un seul axe : chaque combinaison est un mode.
- Les ombres sont des styles d'effet Figma. Elles sont exportées à part, dans `shadow.json`, identiques dans tous les modes.
- Style Dictionary construit le CSS, un JSON à plat pour les outils, et la référence des tokens en Markdown.

Chaque token porte `$extensions.figma` : sa clé Figma, ses `scopes` et son `codeSyntax`. Le build vérifie trois choses :

| Contrôle                                                      | Ce qu'il garantit                  |
| ------------------------------------------------------------- | ---------------------------------- |
| Le `codeSyntax` Figma est égal au chemin du token             | Le nom CSS est fixé dans Figma     |
| Chaque mode a les mêmes noms de tokens que le mode par défaut | Aucun token ne manque dans un mode |
| Aucun nom CSS n'est en double                                 | Deux tokens ne se masquent pas     |

Le build corrige aussi deux limites de Figma :

- **Durées :** Figma exporte un nombre. Le build ajoute `ms`.
- **Familles de polices :** Figma exporte un seul nom. Le build ajoute les guillemets et la famille générique. C'est une réponse à la question « Polices » de l'[ADR 0004](../adr/0004-plateformes-natives-et-figma.mdx).

Je n'ai pas trouvé de contrôle des niveaux : rien ne vérifie qu'un token sémantique ne cite que des primitives. Le contraste est mesuré après le build, sur le CSS des quatre modes (`scripts/contrast-pairs.mjs`).

### Ce que fait chip : comparer chaque composant à Figma

- **Une spec par composant :** `specs/components/<Name>.spec.yaml`. Un script la construit depuis une lecture du composant Figma et depuis le code.
- **Son contenu :** les propriétés, le nœud Figma (`figma.nodeId`), et une liste `mismatch` des écarts, champ par champ, avec la valeur du code et celle de Figma.
- **Un écart toléré :** `sameValueInChip: true` marque un nom de token différent pour une valeur identique. Il ne compte pas comme une dérive.
- **Un instantané daté :** les pages lisent la dernière lecture et son âge. Aucune page n'appelle Figma à son ouverture.
- **La lecture :** par l'API REST quand un jeton existe, sinon par un plugin du poste (Desktop Bridge). Chaque lecture vise un fichier par sa clé, jamais le fichier ouvert (`docs/plans/figma-bridge.md`).
- **Une liste blanche :** seules les clés de fichiers connues sont lues. chip ne liste jamais les fichiers ouverts, pour ne pas lire le nom d'un fichier client.

Une lecture à la main, le 8 novembre, donne une idée de ce que la comparaison montre :

- 27 composants sur 37 ont un composant Figma ;
- les 30 variantes de Button correspondent au contrat ;
- 68 rôles de couleur sur 71 sont identiques.

chip n'utilise pas Code Connect : il demande un plan Figma Organization ou Enterprise. La spec garde la correspondance entre la clé Figma et le composant du code.

### Le coût de Figma en premier

Le plan de chip du 18 novembre compte les composants des écrans approuvés (`docs/plans/code-build-2026-11.md`) :

| État                    | Composants |
| ----------------------- | ---------- |
| Dans le code            | 17         |
| Avec une spec seulement | 15         |
| Dans Figma seulement    | 20         |
| Total                   | 52         |

Quand Figma avance seul, l'écart avec le code grandit vite. Sa mesure est ce qui le rend visible.

### Ce que ça change pour le socle

L'[ADR 0004](../adr/0004-plateformes-natives-et-figma.mdx) (D2) fait de git la source et écarte Figma pour trois raisons. bella répond à une seule :

| Raison de l'ADR 0004        | La réponse de bella                                                                     |
| --------------------------- | --------------------------------------------------------------------------------------- |
| Pas de variable d'ombre     | Résolue : les styles d'effet sont exportés à part                                       |
| Pas de contrôle des niveaux | Non résolue                                                                             |
| Pas de resolver             | En partie : `$themes.json` liste les modes, mais chaque mode est une combinaison à plat |

L'axe à plat est la vraie limite pour le socle. Le resolver du socle croise des modifiers : `theme`, `motion` et les variantes. Le bilan ajoute `density`. Une marque par mode multiplie encore ce produit, alors que le socle met une marque par package.

Trois options sont à comparer avec la designer :

| Option                      | Source des noms | Source des valeurs | Ce qu'il faut construire                                                 |
| --------------------------- | --------------- | ------------------ | ------------------------------------------------------------------------ |
| A — Git (ADR 0004)          | Git             | Git                | L'import vers Figma après le merge                                       |
| B — Figma pour les valeurs  | Git             | Figma              | Un script qui lit l'export, ouvre une PR, et refuse un nom inconnu       |
| C — Figma pour tout (bella) | Figma           | Figma              | Le contrôle des niveaux, et une traduction des modes à plat en modifiers |

**Ma recommandation :** tester B sur une famille, les couleurs sémantiques, pendant l'étape 1 du second POC.

- B garde le resolver et les contrôles de la CI.
- B laisse la designer changer une valeur dans Figma, son outil.
- Le contrôle `codeSyntax` de bella s'applique tel quel : le nom de la variable Figma doit être celui du token.

Pour les composants, la spec de chip s'applique au socle. Le socle a déjà les deux côtés de la comparaison :

- le code, dans `custom-elements.json` : attributs, valeurs de `variant`, slots ;
- les noms partagés, dans l'[ADR 0016](../adr/0016-api-partagee-code-et-figma.mdx).

Une règle `check figma`, ou un `api-diff` contre Figma, compare ces données aux propriétés du composant Figma. Elle écrit un instantané daté. La clé du composant Figma va dans son document DSDS, dans `$extensions.dev.unicorne`, sans Code Connect.

### Questions pour la designer

1. **Plan Figma :** Enterprise ouvre l'API REST des variables et les collections étendues. Organization ou Enterprise ouvre Code Connect.
2. **Marques :** un mode par marque dans une bibliothèque, ou une bibliothèque par marque ?
3. **Export :** l'export natif ou Tokens Studio ? Tokens Studio lit les variables Timing et Easing (ADR 0004).
4. **Noms :** qui crée et renomme un token ? Avec l'option B, c'est git.
5. **Écart toléré :** un composant Figma qui n'existe pas encore dans le code est-il permis ? Combien de temps ?

## Les autres pistes

| Piste                             | Ce que font bella ou chip                                                                                                                                        | Ce qu'a le socle                                                                                  | Proposition                                                                                                                   |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| Mesurer l'effet sur les agents    | Quatre variantes d'`AGENTS.md`, 10 tâches, 3 essais chacune, un modèle fixé. La mesure principale est le respect des règles (`docs/plans/november-benchmark.md`) | Aucune mesure                                                                                     | Mesurer la CLI, le MCP et les documents DSDS avant de les reprendre. Compter à part l'agent qui demande au lieu de construire |
| Adoption progressive              | Un compte des écarts par fichier, qui peut baisser et jamais monter (`scripts/on-system-guard.mjs`)                                                              | `check` échoue sur toute violation                                                                | `unicorne check --baseline`, pour une application qui adopte le socle petit à petit                                           |
| Confiance des corrections         | Un type de correction devient automatique après 10 acceptations de suite. Un refus le fait redescendre (`CLAUDE.md`, _Earned trust_)                             | `check --fix` et ses suggestions (ADR 0045, 0047)                                                 | Donner à chaque correction un niveau de risque, et laisser l'application choisir ce qu'elle applique seule                    |
| Contraste                         | Des paires qui doivent rester en échec, une couleur translucide calculée sur son fond, la règle du pire fond (`scripts/contrast-pairs.mjs`)                      | `contrastFailures()`, sur des paires qui doivent passer                                           | Ajouter les paires interdites et le calcul `X over Y`                                                                         |
| Héritage des règles               | Une application peut durcir une règle, jamais l'assouplir                                                                                                        | `withoutRules` dans `extendDocs()` retire toute règle de `check` du socle, accessibilité comprise | Décider si une marque peut retirer une règle d'accessibilité du socle                                                         |
| Doc d'usage pour les applications | Un `AGENTS.md` de 70 lignes au plus : quel composant pour quel besoin, et ce qui manque. Un script le compare aux composants (`scripts/agents-md-check.mjs`)     | `AGENTS.md` s'adresse aux contributeurs. Les applications passent par la CLI et le MCP            | Générer ce fichier, ou un `llms.txt`, depuis le catalogue d'une marque                                                        |
| Tests de comportement             | `expectKeyboardOperable`, `expectVisibleFocus`, `expectAriaStates`, `expectTouchTarget`, et une story `Behavior` par composant (`src/testing/behavioral.ts`)     | Aucun helper partagé : chaque test écrit ses vérifications                                        | Écrire ces helpers pour les composants de base du second POC                                                                  |
| Couleurs en OKLCH                 | Une valeur hex, et une valeur OKLCH à côté. Le build échoue au-delà d'un écart ΔE2000 de 1 (`docs/decisions/2026-10-05-oklch-primitives.md`)                     | Des couleurs en hex                                                                               | Écrire les primitives avec l'objet couleur DTCG, et laisser Terrazzo écrire le repli hex                                      |
| Audit du rendu                    | Des contrôles sur la page rendue : taille de texte minimale, aucune couleur littérale dans un style en ligne (`.storybook/test-runner.ts`)                       | `check` lit le markup et le CSS sans les rendre                                                   | Ajouter les contrôles qui demandent un rendu, comme la taille des cibles                                                      |

## À ne pas reprendre

- **Des règles écrites comme un journal.** Les règles de bella citent chaque décision avec sa date. Elles se contredisent : le texte courant fait 16 px dans `AGENTS.md`, 20 px dans `README.md` et dans `docs/agents/maintaining.md`. La [charte de rédaction](../reference/charte-de-redaction.mdx) du socle évite ce problème.
- **Une comparaison par regex.** `contract-parity.mjs` et `agents-md-check.mjs` lisent le code par des regex et des exceptions écrites à la main. Le manifest du socle est généré.
- **Une vérification par erreur passée.** chip a plus de 30 scripts de vérification sur mesure (`card-align`, `drawer-inset`, `scroll-chain`…). Une règle générique de `check` couvre plus de cas pour moins d'entretien.
- **Des captures jamais comparées.** bella commite 788 captures, faites sur macOS, que sa CI ne compare pas. Le socle attend Chromatic, dans la version finale.
- **Renommer sans alias.** bella renomme un token partout, sans période de dépréciation. Une marque qui dépend du socle a besoin de l'[ADR 0015](../adr/0015-versions-et-contrat-api.mdx).

## Où chaque piste entre dans le second POC

| Étape du [bilan](bilan-du-premier-poc.md#ordre-proposé-pour-le-second-poc) | Pistes                                                                                                                           |
| -------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| 1. Source des tokens, noms partagés, modes Figma                           | La piste Figma, option B. Les couleurs en OKLCH                                                                                  |
| 2. Guide d'API, surface minimale, `api-diff`                               | La comparaison des composants avec Figma                                                                                         |
| 3. Composants de base et de mise en page                                   | Les tests de comportement, le contraste, l'audit du rendu                                                                        |
| 4. Densité, composites                                                     | La densité comme modifier, plutôt qu'un mode à plat de plus                                                                      |
| 5. Outils de documentation                                                 | La mesure sur les agents, la baseline, la confiance des corrections, la doc d'usage pour les applications, l'héritage des règles |
