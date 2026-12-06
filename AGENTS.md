# Instructions pour les agents — My Design System

Ce dépôt est un **socle marque blanche** pour design systems. Il contient neuf packages ([ADR 0003](docs/adr/0003-packages-tokens-et-composants.mdx), [ADR 0005](docs/adr/0005-icones.mdx), [ADR 0039](docs/adr/0039-outils-de-documentation.mdx), [ADR 0041](docs/adr/0041-site-de-documentation-et-edition.mdx), [ADR 0052](docs/adr/0052-interfaces-generees-par-un-agent.mdx), [ADR 0054](docs/adr/0054-outils-partages-avec-les-marques.mdx)) :

- `@unicorne/tokens` : les tokens DTCG à trois niveaux, la source des thèmes du web, d'iOS et d'Android. Ils sont générés en custom properties `--u-`, en classes de styles de texte, et en manifest de tokens pour les outils de documentation.
- `@unicorne/icons` : les icônes SVG, optimisées, un module par icône chargé à la demande, leur générateur `unicorne-icons` et leur manifest pour les outils de documentation.
- `@unicorne/components` : des composants Lit (`button`, `button-link`, `alert`, `modal`, `icon`, `text-field`, `textarea`, `autocomplete`, `combobox`, `checkbox`, `switch`, `radio-group`, `radio`, `checkbox-group`, `select`, `number-field`, `date-field`, `slider`, `tabs`, `tab`, `tab-panel`, `details`, `breadcrumb`, `breadcrumb-item`, `pagination`, `toolbar`, `menu`, `menu-item`, `drawer`, `popover`, `tooltip`, `toaster`, `calendar`, `date-picker`, `tree`, `tree-item`, `spinner`, `progress`, `badge`, `tag`, `tag-group`, `file-field`, `stepper`, `step`, `table`, `table-row`, `table-cell`, `table-header-cell`, `toggle-button`, `page`, `header`, `footer`, `side-nav`, `side-nav-item`, `link`, `notice`), leurs mixins, leurs contrôleurs, leurs fonctions d'état et l'outillage pour les étendre.
- `@unicorne/catalog` : la documentation d'un design system pour ses outils : son manifest et ses documents DSDS fusionnés, ses tokens, ses icônes, `extendDocs()` pour une marque, la recherche, et la vérification du markup et du CSS.
- `@unicorne/cli` : la commande de cette documentation, `unicorne` (`list`, `show`, `search`, `check`, `tokens`, `token`, `icons`), et `createCli()` pour celle d'une marque.
- `@unicorne/mcp` : le serveur MCP de cette documentation, `unicorne-mcp`, et `createMcpServer()` pour celui d'une marque.
- `@unicorne/site` : le site de documentation d'un design system, construit depuis sa documentation et dessiné par ses composants, et son éditeur des documents DSDS : `createSite()`, et `unicorne-site`, qui lit la déclaration du site dans `unicorne.config.ts`.
- `@unicorne/a2ui` : l'interface qu'un agent envoie avec A2UI, dessinée par les composants d'un design system : son catalogue A2UI, généré depuis sa documentation, et les adaptateurs qui le rendent. Une marque étend les correspondances du socle.
- `@unicorne/config` : les outils du socle pour chaque marque. Ce sont les configs de TypeScript, oxlint, oxfmt, browserslist, Vite, Vitest et Storybook. Il contient aussi les stories du socle rejouées sous le préfixe d'une marque, et `unicorne-config` (`dsds`, `compat`). Les outils eux-mêmes sont ses peer dependencies. Le socle les utilise aussi.

Chaque marque dépend du socle, l'étend, l'enregistre sous son préfixe et le republie ([ADR 0001](docs/adr/0001-architecture-multi-marque.mdx)). Le socle est une preuve de concept : il n'est pas publié et n'a pas de versions.

Stack : workspaces npm · Lit 3 (peer dependency, jamais embarqué) · Vite 8 · TypeScript strict avec les décorateurs historiques de Lit · Terrazzo 2 (tokens DTCG) · SVGO 4 (icônes) · Floating UI 1 (repli de CSS anchor positioning, chargé à la demande) · A2UI 0.15 (`@a2ui/web_core`, peer dependency facultative) · Vitest, Storybook 10 et Playwright · oxlint et oxfmt · Node ≥ 26 et npm ≥ 11.12 (`.nvmrc`).

Ce fichier est un index. Les détails sont dans la documentation et dans les skills du projet (`.claude/skills/`). Chargez le skill de la tâche avant de la commencer.

## Skills

| Tâche                                                                          | Skill                     |
| ------------------------------------------------------------------------------ | ------------------------- |
| Nouveau composant, de bout en bout (fichiers, enregistrement, exports, tests)  | `create-component`        |
| TypeScript d'un composant : propriétés, rendu, événements, accessibilité       | `lit-component`           |
| CSS d'un composant ou d'un mixin : tokens, variantes, parts, états             | `component-styling`       |
| Token DTCG, à tout niveau : primitive, sémantique, composant, thème, variante  | `design-tokens`           |
| API publique : JSDoc, `custom-elements.json`, ruptures pour les marques        | `component-api-docs`      |
| Mixin, contrôleur ou fonction d'état (`src/mixins/`, `controllers/`, `state/`) | `lit-mixin`               |
| Icône SVG, du socle ou d'une marque ; icône rendue par un composant            | `icons`                   |
| Documentation : pages Storybook, `AGENTS.md`, skills                           | `storybook-documentation` |

## Documentation

Les pages sont dans `docs/` et dans Storybook. Elles suivent la [charte de rédaction](docs/reference/charte-de-redaction.mdx).

- Tutoriel : [Premiers pas](docs/premiers-pas.mdx).
- Guides : [Créer un design system de marque](docs/guides/design-system-de-marque.mdx), [Utiliser une marque dans une application Vue](docs/guides/application-vue.mdx), [Rendre une marque sur un serveur](docs/guides/rendu-serveur.mdx), [Ouvrir et fermer une modale](docs/guides/modale.mdx), [Tester avec un lecteur d'écran](docs/guides/tests-lecteurs-ecran.mdx), [Consulter la documentation en ligne de commande et par MCP](docs/guides/outils-de-documentation.mdx), [Afficher l'interface d'un agent](docs/guides/interface-d-un-agent.mdx), [Publier le site de documentation](docs/guides/site-de-documentation.mdx).
- Référence : [API des composants](docs/reference/api-des-composants.mdx), [Tokens et couches CSS](docs/reference/tokens-et-couches.mdx), [Styles de texte](docs/reference/styles-de-texte.mdx), [Support navigateurs](docs/reference/support-navigateurs.mdx), [Mixins](docs/reference/mixins.mdx), [Contrôleurs et état](docs/reference/controleurs.mdx), [Icônes](docs/reference/icones.mdx), [Outils partagés](docs/reference/outils-partages.mdx), [Site de documentation](docs/reference/site-de-documentation.mdx), [Charte de rédaction](docs/reference/charte-de-redaction.mdx). La JSDoc des composants est leur référence.
- Explication : [Architecture CSS](docs/explication/architecture-css.mdx).
- Décisions : [ADR 0001](docs/adr/0001-architecture-multi-marque.mdx), [ADR 0002](docs/adr/0002-tokens-dtcg.mdx) (tokens DTCG), [ADR 0003](docs/adr/0003-packages-tokens-et-composants.mdx) (packages tokens et composants), [ADR 0004](docs/adr/0004-plateformes-natives-et-figma.mdx) (iOS, Android et Figma), [ADR 0005](docs/adr/0005-icones.mdx) (icônes), [ADR 0006](docs/adr/0006-design-system-de-marque.mdx) (design system de marque), [ADR 0007](docs/adr/0007-champs-de-formulaire.mdx) (champs de formulaire), [ADR 0008](docs/adr/0008-commandes.mdx) (commandes et modale), [ADR 0009](docs/adr/0009-autocomplete-combobox-et-popovers.mdx) (autocomplete, combobox et popovers ancrés), [ADR 0010](docs/adr/0010-etat-controleurs-et-mixins.mdx) (état, contrôleurs et mixins), [ADR 0012](docs/adr/0012-coexistence-des-enregistrements.mdx) (coexistence des enregistrements), [ADR 0013](docs/adr/0013-portees-de-marque-et-de-theme.mdx) (portées de marque et de thème), [ADR 0014](docs/adr/0014-vue-et-rendu-serveur.mdx) (Vue et rendu serveur), [ADR 0016](docs/adr/0016-api-partagee-code-et-figma.mdx) (API partagée entre le code et Figma, proposé), [ADR 0017](docs/adr/0017-cases-interrupteurs-et-radios.mdx) (cases à cocher, interrupteurs et radios), [ADR 0018](docs/adr/0018-select.mdx) (select), [ADR 0019](docs/adr/0019-nombres-dates-et-curseurs.mdx) (nombres, dates et curseurs), [ADR 0020](docs/adr/0020-onglets-details-et-navigation.mdx) (onglets, détails et navigation), [ADR 0021](docs/adr/0021-menu-et-popups.mdx) (menu et popups), [ADR 0022](docs/adr/0022-tiroir-popover-infobulle-et-toasts.mdx) (tiroir, popover, infobulle et toasts), [ADR 0023](docs/adr/0023-calendrier-et-date-picker.mdx) (calendrier et date picker), [ADR 0024](docs/adr/0024-arbre-et-debordement.mdx) (arbre et débordement), [ADR 0025](docs/adr/0025-combobox-a-valeur-imposee.mdx) (combobox à valeur imposée), [ADR 0026](docs/adr/0026-grandes-listes-et-options-chargees.mdx) (grandes listes et options chargées), [ADR 0027](docs/adr/0027-indicateurs-et-tags.mdx) (indicateurs et tags), [ADR 0028](docs/adr/0028-champ-de-fichiers.mdx) (champ de fichiers), [ADR 0029](docs/adr/0029-etapes.mdx) (étapes), [ADR 0030](docs/adr/0030-tableau.mdx) (tableau), [ADR 0031](docs/adr/0031-composants-de-base-et-composition.mdx) (composants de base et composition), [ADR 0032](docs/adr/0032-bouton-bascule-divulgation-et-chevrons.mdx) (bouton bascule, divulgation et chevrons), [ADR 0033](docs/adr/0033-retours-d-un-ecran-d-application.mdx) (retours d'un écran d'application), [ADR 0034](docs/adr/0034-structure-de-page.mdx) (structure de page), [ADR 0035](docs/adr/0035-chargement-d-un-tableau-et-choix-d-un-menu.mdx) (chargement d'un tableau et choix d'un menu), [ADR 0036](docs/adr/0036-nombres-formates.mdx) (nombres formatés), [ADR 0037](docs/adr/0037-periodes-de-dates.mdx) (périodes de dates), [ADR 0038](docs/adr/0038-combobox-a-plusieurs-valeurs.mdx) (combobox à plusieurs valeurs), [ADR 0039](docs/adr/0039-outils-de-documentation.mdx) (outils de documentation : CLI et MCP), [ADR 0040](docs/adr/0040-regles-d-usage-verifiees.mdx) (règles d'usage vérifiées), [ADR 0041](docs/adr/0041-site-de-documentation-et-edition.mdx) (site de documentation et édition par les designers), [ADR 0042](docs/adr/0042-tokens-dans-les-outils-de-documentation.mdx) (tokens dans les outils de documentation), [ADR 0043](docs/adr/0043-tokens-verifies-dans-le-css.mdx) (tokens vérifiés dans le CSS), [ADR 0044](docs/adr/0044-icones-dans-les-outils-de-documentation.mdx) (icônes dans les outils de documentation), [ADR 0045](docs/adr/0045-corrections-de-check.mdx) (corrections de check), [ADR 0046](docs/adr/0046-regles-d-usage-des-tokens.mdx) (règles d'usage des tokens), [ADR 0047](docs/adr/0047-suggestions-de-check.mdx) (suggestions de check), [ADR 0048](docs/adr/0048-templates-lit-dans-check.mdx) (templates Lit dans check), [ADR 0049](docs/adr/0049-alias-d-icones.mdx) (alias d'icônes), [ADR 0050](docs/adr/0050-regles-d-usage-des-espaces-de-la-typographie-et-du-mouvement.mdx) (règles d'usage des espaces, de la typographie et du mouvement), [ADR 0051](docs/adr/0051-styles-de-texte.mdx) (styles de texte), [ADR 0052](docs/adr/0052-interfaces-generees-par-un-agent.mdx) (interfaces générées par un agent : A2UI), [ADR 0053](docs/adr/0053-logique-independante-du-framework.mdx) (logique indépendante du framework, proposé), [ADR 0054](docs/adr/0054-outils-partages-avec-les-marques.mdx) (outils partagés avec les marques).
- Décisions reportées à la version finale du socle : [ADR 0011](docs/adr/0011-matrice-navigateurs.mdx) (révision de la matrice, tests sur ses planchers), [ADR 0015](docs/adr/0015-versions-et-contrat-api.mdx) (Changesets, porte de rupture, dépréciation).
- Revue d'architecture du 16 novembre 2026 : [rapport](docs/revue-architecture/rapport.md) et [plan de migration](docs/revue-architecture/plan-de-migration.md).
- Bilan du premier POC, du 22 novembre 2026 : [ce qu'il faut garder et reprendre](docs/revue-architecture/bilan-du-premier-poc.md), comparé aux grandes bibliothèques.
- Comparaison avec bella et chip, du 24 novembre 2026 : [la piste Figma et les autres pistes](docs/revue-architecture/comparaison-bella-et-chip.md).
- Spike du 29 novembre 2026 : [plusieurs versions du socle sur une page](docs/revue-architecture/plusieurs-versions-du-socle.md), ce qui tient et ce qui casse.
- Proposition du 6 décembre 2026 : [l'architecture cible du site de documentation](docs/revue-architecture/architecture-cible-du-site.md), pour le second POC, et le plan pour y mener le premier.

## Emplacements

`packages/tokens/` (`@unicorne/tokens`) :

- `src/` : les sources DTCG des tokens, tokens de composant compris, et leur resolver `u.resolver.json`. `src/tokens.dsds.yaml` donne l'usage des tokens sémantiques, au format DSDS : un document par famille dans `src/semantic/`, les couleurs et leurs paires comprises ([ADR 0046](docs/adr/0046-regles-d-usage-des-tokens.mdx), [ADR 0050](docs/adr/0050-regles-d-usage-des-espaces-de-la-typographie-et-du-mouvement.mdx)). Elles sont publiées.
- `css/tokens.css` : la feuille de page, avec les classes des styles de texte (`.u-text-heading-xl`, [ADR 0051](docs/adr/0051-styles-de-texte.mdx)), générée par `terrazzo.config.ts` et commitée.
- `token-manifest.json` : chaque token, sa custom property, sa description et sa valeur dans chaque contexte, pour les outils de documentation. Généré par `terrazzo.config.ts` et commité ([ADR 0042](docs/adr/0042-tokens-dans-les-outils-de-documentation.mdx)).
- `plugins/` : `terrazzo-plugin.ts` (Terrazzo) génère le CSS des tokens, et `token-manifest.ts` le manifest de tokens. `dtcg-sources.ts` lit le resolver, vérifie les niveaux et écrit le resolver d'une marque (`brandResolver()`).
- `testing/` : `contrastFailures()` (`@unicorne/tokens/testing`), le contraste d'un thème.

`packages/icons/` (`@unicorne/icons`) :

- `src/` : les sources SVG, une par icône (`<nom>.svg`), et leurs métadonnées (`<nom>.json` : sens, mots-clés, catégories, alias). Elles ne sont pas publiées.
- `js/` et `svg/` : les icônes optimisées, générées par `npm run icons` et commitées. `js/index.js` exporte `icons`, la table des chargements.
- `icon-manifest.json` : chaque icône et ses métadonnées, pour les outils de documentation. Généré par `npm run icons` et commité ([ADR 0044](docs/adr/0044-icones-dans-les-outils-de-documentation.mdx)).
- `plugins/` : `icon-set.ts` vérifie et optimise les sources (SVGO), `cli.ts` est la commande `unicorne-icons`.

`packages/catalog/`, `packages/cli/`, `packages/mcp/` : les outils de documentation, dans Node ([ADR 0039](docs/adr/0039-outils-de-documentation.mdx)).

- `catalog/src/` : `manifest.ts` lit le manifest, `dsds.ts` les documents DSDS des composants, des tokens et des pages éditoriales (`readPages()`), `entries.ts` une entrée DSDS, sans Node (`./entries`), `docs.ts` les fusionne (`createDocs()`, `extendDocs()`), `query.ts` cherche, `tokens.ts` cherche un token, `icons.ts` cherche une icône, `manifests.ts` lit leurs manifests dans Node, `check.ts` vérifie le markup (les règles de l'API), sans Node (`./check`), `usage-rules.ts` les règles que les documents DSDS activent, `css-check.ts` les tokens dans le CSS, `colors.ts` la distance des couleurs, `fix.ts` applique les corrections, `spelling.ts` donne le nom probable d'une faute, `templates.ts` lit les templates Lit d'un script, `format.ts` écrit le Markdown, `socle.ts` charge la documentation du socle, `published-docs.ts` la documentation qu'un site publie, `docs.json`, sans Node (`./published`), `published.ts` la lit pour la version installée (`loadPublishedDocs()`).
- `cli/src/cli.ts` (`createCli()`) et `mcp/src/server.ts` (`createMcpServer()`) : les commandes et les outils, ajoutés, remplacés ou retirés par une marque, et l'option `published`, la documentation de son site. `bin.ts` : ceux du socle.

`packages/site/` (`@unicorne/site`) : le site de documentation ([ADR 0041](docs/adr/0041-site-de-documentation-et-edition.mdx), [Site de documentation](docs/reference/site-de-documentation.mdx)).

Trois couches, chacune un projet TypeScript : `tsc -b packages/site` refuse un import d'une couche non référencée, et `layers.test.ts` dit lequel.

- `src/shared/` : Node et navigateur, sans API de Node ni DOM au chargement. `pages.ts` : la table des pages et le contexte des gabarits. `templates.ts` : les pages, en templates Lit. `blocks.ts` : les blocs hors de DSDS, leurs scripts, l'encadré du socle et `mergeBlocks()` (`./blocks`). `scripts.ts` : les scripts du site que chargent ses gabarits. `markdown.ts` : le dialecte Markdown de DSDS, que le site rend et que l'éditeur lit. `navigation.ts` lit `navigation.yaml`, `routes.ts` donne les URL, `texts.ts` les textes, `versions.ts` l'ordre des versions, `documents.ts` les documents que l'éditeur ouvre, par leur source. `contracts.ts` : `editor.json` et l'API de fichiers de `dev`. `json.ts` écrit `docs.json` et `editor.json`. `site.css` : la mise en page du contenu, sur les tokens.
- `src/browser/` : le navigateur. `pages/` : les scripts des pages, un par fonction, `icon-search.ts` et `version-select.ts` (`./client/*`). `testing.ts` : `FakeGitHub`, un GitHub en mémoire (`./testing`). `editor/` : l'éditeur (`./editor`), en quatre couches. `state/` : l'état, en fonctions pures. `model.ts` lit et écrit une entrée DSDS en document ProseMirror, tableaux compris, `yaml.ts` réécrit le YAML nœud par nœud, `document.ts` donne l'entrée modifiée, ses blocs à corriger et les fichiers d'une nouvelle page, `navigation.ts` change l'arbre de la navigation, `new-page.ts` crée une page, `paths.ts` les chemins du dépôt. `repository/` : l'interface `Repository` (`repository.ts`), `GitHub` (`github.ts`), `LocalRepository` (`local.ts`, les fichiers du poste, par le serveur de `dev`), `auth.ts` la connexion, `drafts.ts` les branches `docs/<id>` et leurs PR, depuis `main` ou une branche de maintenance, `files.ts` les fichiers d'un document, gardés jusqu'à l'enregistrement. `controllers/` : la session, le document, l'aperçu et `check`. `ui/` : `site-editor.ts`, la composition, un élément par panneau (`sign-in.ts`, `navigation-panel.ts`, `new-page.ts`, `image-picker.ts`, `surface.ts`, `preview-pane.ts`), `view.ts` et `format-bar.ts` la surface ProseMirror, `preview.ts` l'aperçu par les gabarits du site. `editor.css` : la mise en page de l'éditeur, liée par sa seule page (`./editor.css`).
- `src/node/` : Node. `config.ts` : `site()`, la déclaration du site dans `unicorne.config.ts` (`./config`). `site.ts` : `createSite()` et `loadSite()`, le site que déclare un dossier. `render.ts` rend une page par Lit SSR (`createRenderer()`) et dit ce qu'elle charge : les composants de ses balises et ses scripts. `page-entries.ts` : l'entrée de chaque jeu de besoins, qui enregistre ces composants par le `define()` du design system. `render-server.ts` : le serveur Vite dont le module runner charge le rendu, les composants et les blocs, pour le build et pour `dev`. `build.ts` construit les scripts du navigateur avec Vite, rend chaque page, puis écrit le site. `editor-data.ts` écrit `editeur/editor.json`. `write-versions.ts` écrit la racine des versions : `versions.json`, `index.html` et `404.html`. `cli.ts` est la commande (`build`, `dev`, `versions`), `bin.ts` son exécutable (`./bin`), lié par `bin/unicorne-site.js` avant toute construction. `dev.ts` : `serveSite()`, le site sur `localhost`, chaque page rendue à sa demande, sans reconstruction, et son éditeur sur les fichiers du dépôt, sans connexion (`dev`). Le site du socle lit les sources des packages.
- `src/tsconfig.test.json` : les tests des trois couches, dans Node ou dans un navigateur.

`packages/a2ui/` (`@unicorne/a2ui`) : l'interface d'un agent, avec A2UI ([ADR 0052](docs/adr/0052-interfaces-generees-par-un-agent.mdx)).

- `src/mappings.ts` : les correspondances entre les composants A2UI et ceux du design system, en données pures (`socleMappings`, `mergeMappings()`).
- `src/document.ts` (entrée `./document`, Node) : `a2uiCatalogDocument()` génère le catalogue A2UI depuis la documentation, et `a2uiCommand()` est la commande `a2ui` d'une CLI de marque.
- `src/adapters.ts` et `src/catalog.ts` (entrée `.`, navigateur) : les adaptateurs, sur `A2uiLitElement`, et `a2uiCatalog()`, le catalogue du renderer. `socleComponents` donne les classes.
- `a2ui-catalog.json` : le catalogue A2UI du socle, généré par `npm run a2ui` et commité.

`packages/components/` (`@unicorne/components`) :

- `src/components/<nom>/` : les composants exposés, un dossier chacun : la classe, sa feuille `.css`, la feuille générée de ses tokens `.tokens.css`, ses types `.type.ts`, ses stories `.stories.ts` et ses tests.
- `src/bases/` : les classes de base, qu'aucune balise n'enregistre. `base-element.ts` définit `DSBaseElement` (shadow DOM, contrat d'enregistrement, `tagFor()`). Un dossier par famille, avec ses feuilles et ses tokens : `button/` (`ButtonBase`, de `button` et `button-link`), `field/` (`FieldBase`, des champs), `combobox/` (`ComboboxBase`, des champs à popup), `editable-combobox/` (`EditableComboboxBase`, d'`autocomplete` et `combobox`), `picker/` (`PickerBase`, de `select` et `date-picker`), `toggle/` (`ToggleBase`, de `checkbox` et `switch`), `choice-group/` (`ChoiceGroupBase`, des groupes de choix), `range-field/` (`RangeFieldBase`, des champs bornés), `popup/` (`PopupBase`, des popups ancrés à un déclencheur), `modal/` (`ModalBase`, de `modal` et `drawer`).
- `src/state/` : l'état des composants composites, en fonctions pures sans DOM ni Lit (`collection.ts`, `combobox.ts`, `typeahead.ts`, `pagination.ts`, `toast.ts`, `selection.ts`, `calendar.ts`, `tree.ts`, `table.ts`, `number.ts`), testées dans Node ([ADR 0010](docs/adr/0010-etat-controleurs-et-mixins.mdx)).
- `src/controllers/` : les reactive controllers, qui relient l'état au DOM, avec leurs feuilles et leurs tokens : `CommandsController` (recevoir une commande), `AnchoredPopoverController` (popover ancré sous un élément), `ListboxController` (liste d'options, ses tokens et le type `ListboxOption`), `DismissController` (fermer un popup, et dire pourquoi), `AnnounceController` (live region), `RovingFocusController` (tabindex mobile), `HoverIntentController` (survol et focus d'un déclencheur), `OverflowController` (contenu qui dépasse un conteneur), `LoadController` (un chargement à la fois, avec délai et annulation), `DirectionController` (direction du texte, pour les chevrons). `exit-transition.ts` anime la sortie du top layer.
- `src/mixins/` : les comportements qui ont une API publique : `withDisabled`, `withInternals`, `withFormControl` (contrôle de formulaire) et `withInvoker` (envoyer une commande).
- `src/polyfills/` : `invokers.ts` charge `invokers-polyfill` à la demande, là où Invoker Commands manquent ([ADR 0008](docs/adr/0008-commandes.mdx)). `anchor-positioning.ts` charge Floating UI, là où CSS anchor positioning manque ([ADR 0009](docs/adr/0009-autocomplete-combobox-et-popovers.mdx)).
- `src/events/` : une classe `Event` typée par événement (`modal-cancel.ts`, `modal-close.ts`, `listbox-select.ts`, `popup-toggle.ts`, `toast-close.ts`, `tag-remove.ts`, `table-sort.ts`, `notice-close.ts`).
- `src/registry/` : `defineComponents()`, le catalogue (`allComponents`, et ses types `Catalog` et `TagNameMap`) `designSystem()`, la déclaration d'un design system de marque ([ADR 0006](docs/adr/0006-design-system-de-marque.mdx)), et `unicorne`, celle du socle, de préfixe `u`.
- `src/vue.ts` : les types des balises pour les templates Vue, dans l'entrée `./vue` ([ADR 0014](docs/adr/0014-vue-et-rendu-serveur.mdx)).
- `src/ssr.setup.ts` et `src/ssr.test.ts` : le contrat de rendu serveur. Le catalogue est rendu par Lit SSR dans Node, puis hydraté dans trois moteurs. `src/define.ts` enregistre le catalogue avec le préfixe `u`. `src/index.ts` n'a aucun effet de bord.
- `src/styles/` : le CSS de la page. `main.css` devient `styles.css` (couches et utilitaires), `reset.css` devient le `reset.css` optionnel.
- `terrazzo.config.ts` : la liaison web des tokens de composant. Il associe chaque modifier à un attribut et génère les feuilles `:host`.
- `plugins/` : `css-import-attributes.ts` (Vite) compile les imports `with { type: "css" }`. `cem-plugin.ts` (analyseur) documente les tokens de composant.
- `custom-elements.json` : l'API publique, générée par `npm run analyze` et commitée.
- `src/components/*/*.dsds.yaml` : les règles d'usage des composants, au format [DSDS](https://designsystemdocspec.org) : un document par composant, sous-composants compris, avec son groupe (`metadata.group`). `design-system.dsds.yaml`, à la racine du package, les liste. Un exemple est un fragment HTML de `src/components/<nom>/examples/`.
- `pages/` : les pages éditoriales du socle, des documents DSDS de `kind: entry`, et leurs images dans `pages/media/`. `navigation.yaml` : la navigation du site du socle. Une règle des seuls contributeurs du socle porte `$extensions: { dev.unicorne: { audience: contributors } }`. Une règle que le markup montre cite une règle de `check` (`role: lint-rule`) et ses options ([ADR 0040](docs/adr/0040-regles-d-usage-verifiees.mdx)). Le package les publie : `@unicorne/catalog` les lit.

`packages/config/` (`@unicorne/config`) : les outils du socle, pour chaque marque et pour le socle ([ADR 0054](docs/adr/0054-outils-partages-avec-les-marques.mdx), [Outils partagés](docs/reference/outils-partages.mdx)).

- `tsconfig.base.json` et `browserslist-config.cjs` : TypeScript et la matrice des navigateurs, étendus par `extends`.
- `src/` : `oxlint.ts`, `oxfmt.ts`, `vite.ts` (`unicorneVite()`, `brandLibrary()`), `vitest.ts` (`unicorneVitest()` et ses projets), `named.ts` (ajouter, remplacer, retirer par nom).
- `src/storybook/` : `main.ts` (`unicorneMain()`, le module `virtual:unicorne/dsds`), `preview.ts` (`unicornePreview()`), `stories.ts` (`html`, `tag()`, `css()`, `has()` : une story sous le préfixe d'une marque), `actions.ts`, `guidelines.ts`, `template.ts`, `manifest.ts`.
- `src/bin.ts` : `unicorne-config` : `dsds.ts`, `compat.ts`. `settings.ts` lit `unicorne.config.ts`.
- `coverage.test.ts` vérifie que chaque config de la racine passe par le package, `stories.test.ts` que chaque story écrit ses balises par les helpers.

À la racine :

- `docs/` et `.storybook/` : la documentation et Storybook, pour les packages. `.storybook/main.ts` et `preview.ts` appellent `unicorneMain()` et `unicornePreview()`.
- `tsconfig.json`, `oxlint.config.ts`, `oxfmt.config.ts`, `vite.config.ts`, `vitest.config.ts` et `unicorne.config.ts` : les configs de `@unicorne/config`, plus ce que le monorepo ajoute. `unicorne.config.ts` déclare aussi le site du socle. `index.html` est la démo. Chaque package a sa propre configuration de build.
- `.npmrc` : passe `--conditions=@unicorne/source` à Node, pour chaque script npm.
- `examples/acme-design-system/` : une marque d'exemple, construite et testée contre les archives du socle. Elle déclare ses outils, étend chaque config de `@unicorne/config` et rejoue les stories du socle en `acme-*` (`.storybook/`, `test/storybook.mjs`). `npm run example` la construit hors du dépôt, comme dans son propre dépôt. Elle publie aussi ses outils de documentation, `acme` et `acme-mcp` (`src/docs.ts`, `bin/`), son site, déclaré dans `unicorne.config.ts` et construit par `unicorne-site`, en deux versions, `next` et `1.0` (`navigation.yaml`, `pages/`, `test/site.mjs`), son bloc de site, `acme.highlight` (`src/site-blocks.ts`), et son catalogue A2UI, avec sa carte (`src/a2ui-mappings.ts`, `src/a2ui.ts`).
- `examples/acme-vue-app/` : une application Vue d'exemple sur ACME, en trois pages : un formulaire avec un autocomplete, une liste de demandes (filtres, tableau, pagination, tiroir), et un assistant dont l'agent envoie son interface avec A2UI. Elle est construite et testée contre les archives d'ACME et du socle.
- `examples/nova-design-system/` : une seconde marque, minimale, construite sur une version 2.0.0 du socle. `examples/multi-brand-page/` affiche ACME et Nova sur une page, chacune avec sa version du socle. Ses tests disent ce qui tient et ce qui casse (`it.fails`).
- `scripts/` : `run-example.mjs`, `later-base.mjs` (dérive la version 2.0.0 des archives du socle) et `pack-manifest.mjs` (retire la condition `@unicorne/source` des archives, au `prepack`).
- `.github/workflows/ci.yml` : la CI. `design-system.yml` : le workflow réutilisable de chaque design system, que la CI appelle. `site.yml` publie le site du socle et son Storybook sur GitHub Pages par `publish-site.yml`, le workflow réutilisable de chaque design system.

## Règles pour chaque changement

- **Enregistrement :** un composant ne s'enregistre jamais lui-même (skill `lit-component`).
- **Composition :** un composant rend un composant de base (`button`, `icon`, `spinner`, `checkbox`) pour tout contrôle qui en a l'air, et `icon` pour tout chevron, jamais l'élément natif. `composition.test.ts` le vérifie ([ADR 0031](docs/adr/0031-composants-de-base-et-composition.mdx)).
- **API publique :** seul ce que la JSDoc documente est public. Ses noms suivent [API des composants](docs/reference/api-des-composants.mdx). Après un changement d'API, lancez `npm run analyze` et relisez le diff de `custom-elements.json` (skill `component-api-docs`).
- **Styles :** une feuille `.css` voisine qui lit les tokens du composant. Les tokens sont des sources DTCG à trois niveaux dans `@unicorne/tokens`, jamais du CSS écrit à la main ([Tokens et couches CSS](docs/reference/tokens-et-couches.mdx)).
- **Packages :** un package importe l'autre par son nom (`@unicorne/tokens/…`), jamais par un chemin relatif. Ajoutez la condition `@unicorne/source` à tout nouvel export TypeScript : `prepack` la retire de l'archive.
- **Navigateurs :** vérifiez toute fonctionnalité récente contre la [matrice](docs/reference/support-navigateurs.mdx).
- **Rendu serveur :** un module s'importe sans DOM, et le premier rendu d'un composant dépend de ses propriétés seulement (skill `lit-component`).
- **Thèmes :** une marque vise `[data-brand="<marque>"]`, et un thème s'applique à toute zone `[data-theme]` ([Tokens et couches CSS](docs/reference/tokens-et-couches.mdx)).
- **Accessibilité :** éléments natifs d'abord. Une violation axe fait échouer la story. Les tokens par défaut gardent un contraste AA.
- **Outils :** toute config de la racine passe par `@unicorne/config` : une marque l'obtient. Une story écrit ses balises par `html`, `tag()` et `css()` ([ADR 0054](docs/adr/0054-outils-partages-avec-les-marques.mdx)).
- **Documentation :** appliquez la [charte de rédaction](docs/reference/charte-de-redaction.mdx).

## Commandes

À la racine du dépôt :

```sh
npm run dev | storybook          # démo Vite (index.html) | Storybook sur :6006
npm run tokens                   # sources DTCG → packages/tokens/css/tokens.css, packages/tokens/token-manifest.json et les *.tokens.css de packages/components/src
npm run icons                    # sources SVG → packages/icons/js/, packages/icons/svg/ et packages/icons/icon-manifest.json
npm run analyze                  # manifest → packages/components/custom-elements.json
npm run a2ui                     # documentation du socle → packages/a2ui/a2ui-catalog.json, son catalogue A2UI
npm run build                    # les packages, tokens puis icônes d'abord → packages/*/dist/
npm run check                    # oxlint, oxfmt --check, tsc, tokens:check, icons:check, api:check, a2ui:check, dsds, Vitest : ce que la CI exige
npx vitest run --configLoader native --project browser # un projet Vitest : unit (Node), browser (Chromium), ssr et storybook (3 moteurs)
npm run coverage                 # la couverture des tests, mesurée dans Chromium → coverage/
npm run example                  # archives du socle → build et test d'ACME, puis de l'app Vue, puis d'ACME et Nova sur une page
npx unicorne show button         # la documentation d'un composant : aussi list, search, check <fichiers> [--fix], tokens, token <nom>, icons ; unicorne-mcp pour un agent
npm run dsds                     # valide et vérifie le format des documents DSDS (unicorne-config dsds)
npm run site                     # le site de documentation du socle, depuis les sources → site/, et son Storybook → site/storybook/
npm run site:dev                 # le site du socle sur localhost:4321, rendu à la demande, son éditeur sur les fichiers du dépôt
npm run compat                   # es-check et doiuse contre la matrice (unicorne-config compat)
npm run lint | fmt               # corrections automatiques
```

Un script d'un seul package se lance avec `-w` : `npm run tokens -w @unicorne/tokens`.

Lancez Vite et Vitest avec `--configLoader native` : Node charge alors les configs depuis les sources des packages. Le chargeur par défaut lit le `dist/` d'un package s'il existe, même ancien.

`tokens:check`, `icons:check`, `api:check` et `a2ui:check` comparent les fichiers régénérés avec ceux de l'index git. Indexez-les (`git add`) avant de lancer `check`.

La CI tourne sur chaque push vers `master` et sur chaque pull request. Elle lance `check`, puis `example` et `compat`.
