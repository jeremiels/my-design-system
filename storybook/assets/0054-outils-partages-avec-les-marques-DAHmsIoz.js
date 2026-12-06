import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t}from"./chunk-W22LQPXL-2iraCNOQ.js";import{C as n,S as r,x as i,y as a}from"./iframe-Dk-EjHG6.js";function o(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,ul:`ul`,...n(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(a,{title:`Documentation/ADR/0054 Outils partagés avec les marques`}),`
`,(0,c.jsx)(t.h1,{id:`adr-0054--outils-partagés-avec-les-marques`,children:`ADR 0054 — Outils partagés avec les marques`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Statut :`}),` accepté · `,(0,c.jsx)(t.strong,{children:`Date :`}),` 29 novembre 2026`]}),`
`,(0,c.jsx)(t.h2,{id:`contexte`,children:`Contexte`}),`
`,(0,c.jsx)(t.p,{children:`Une marque reçoit les briques de build du socle :`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`cssImportAttributes()`}),` (`,(0,c.jsx)(t.code,{children:`@unicorne/components/vite-plugin`}),`) ;`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`tokensManifest()`}),` (`,(0,c.jsx)(t.code,{children:`@unicorne/components/cem-plugin`}),`) ;`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`tokensCss()`}),` et `,(0,c.jsx)(t.code,{children:`brandResolver()`}),` (`,(0,c.jsx)(t.code,{children:`@unicorne/tokens/terrazzo-plugin`}),`) ;`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`createCli()`}),` et `,(0,c.jsx)(t.code,{children:`createMcpServer()`}),` (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0039-outils-de-documentation--docs`,children:`ADR 0039`}),`).`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[`Les autres outils du socle restent à sa racine : TypeScript, oxlint, oxfmt, browserslist, Vite, Vitest, Storybook, la validation DSDS, `,(0,c.jsx)(t.code,{children:`compat`}),` et la CI. Une marque les recopie, ou s'en passe. ACME recopie son `,(0,c.jsx)(t.code,{children:`tsconfig.json`}),` et son `,(0,c.jsx)(t.code,{children:`vite.config.ts`}),`. Elle n'a ni lint, ni format, ni Vitest, ni Storybook.`]}),`
`,(0,c.jsx)(t.p,{children:`Le besoin : une marque hérite de chaque outil du socle, l'étend, et en remplace une partie.`}),`
`,(0,c.jsx)(t.p,{children:`Chaque design system de la DSI a son propre dépôt. Une autre équipe que celle du socle peut le maintenir.`}),`
`,(0,c.jsxs)(t.p,{children:[`L'`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0003-packages-tokens-et-composants--docs`,children:`ADR 0003`}),` (option C) et l'`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0001-architecture-multi-marque--docs`,children:`ADR 0001`}),` (D6) réservent un package d'outillage au cas où d'autres projets en ont besoin. Ce cas existe.`]}),`
`,(0,c.jsx)(t.h3,{id:`critères-de-décision`,children:`Critères de décision`}),`
`,(0,c.jsxs)(t.ol,{children:[`
`,(0,c.jsx)(t.li,{children:`La marque étend un outil par le mécanisme de cet outil. Elle n'apprend pas un format du socle.`}),`
`,(0,c.jsx)(t.li,{children:`La marque remplace ou retire n'importe quelle partie.`}),`
`,(0,c.jsx)(t.li,{children:`Le socle consomme ce qu'il publie : il n'a aucune config qu'une marque ne peut pas obtenir.`}),`
`,(0,c.jsx)(t.li,{children:`Les stories du socle testent les composants de la marque, sous son préfixe.`}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d1--emplacement-des-configs`,children:`D1 — Emplacement des configs`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option A — Un package par outil`}),`, comme `,(0,c.jsx)(t.code,{children:`@company/eslint-config`}),`. Sept packages pour un socle qui n'est pas publié.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[`Option B — Un package `,(0,c.jsx)(t.code,{children:`@unicorne/config`})]}),`, avec une entrée par outil.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option C — Un modèle de dépôt`}),` que la marque copie. Une copie diverge, et rien ne la met à jour.`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:(0,c.jsx)(t.strong,{children:`Décision : B.`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Les plugins restent dans le package de ce qu'ils traitent : `,(0,c.jsx)(t.code,{children:`components/plugins`}),`, `,(0,c.jsx)(t.code,{children:`tokens/plugins`}),`. `,(0,c.jsx)(t.code,{children:`@unicorne/config`}),` les importe par leur nom.`]}),`
`,(0,c.jsxs)(t.li,{children:[`browserslist accepte le nom `,(0,c.jsx)(t.code,{children:`@unicorne/config/browserslist-config`}),` (`,(0,c.jsx)(t.code,{children:`@scope/pkg/browserslist-config`}),`) : aucun package de plus.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d2--mécanisme-dextension`,children:`D2 — Mécanisme d'extension`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:(0,c.jsx)(t.strong,{children:`Option A — Le mécanisme de chaque outil.`})}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[`Option B — Un fichier unique, `,(0,c.jsx)(t.code,{children:`unicorne.config.ts`}),`,`]}),` dont le socle déduit chaque config. La marque apprend un format de plus, et chaque option d'un outil doit y passer.`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Décision : A,`}),` avec `,(0,c.jsx)(t.code,{children:`unicorne.config.ts`}),` pour ce qu'aucun outil ne configure.`]}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Outil`}),(0,c.jsx)(`th`,{children:`Mécanisme`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`TypeScript, oxlint, browserslist`}),(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`extends`})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`oxfmt`}),(0,c.jsxs)(`td`,{children:[`Un objet que la marque étale : oxfmt 0.78 n'a pas d'`,(0,c.jsx)(t.code,{children:`extends`})]})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Vite, Vitest`}),(0,c.jsxs)(`td`,{children:[`Des fonctions qui rendent une config, puis `,(0,c.jsx)(t.code,{children:`mergeConfig()`})]})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Storybook`}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`unicorneMain()`}),` et `,(0,c.jsx)(t.code,{children:`unicornePreview()`}),`, étalées dans `,(0,c.jsx)(t.code,{children:`defineMain()`}),` et `,(0,c.jsx)(t.code,{children:`definePreview()`})]})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`CI`}),(0,c.jsxs)(`td`,{children:[`Un workflow réutilisable (`,(0,c.jsx)(t.code,{children:`workflow_call`}),`)`]})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsxs)(`td`,{children:[`DSDS, compatibilité CSS, fichiers sans `,(0,c.jsx)(t.code,{children:`extends`})]}),(0,c.jsxs)(`td`,{children:[`La commande `,(0,c.jsx)(t.code,{children:`unicorne-config`}),`, réglée par `,(0,c.jsx)(t.code,{children:`unicorne.config.ts`})]})]})]})]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Une liste sans fusion propre à l'outil s'étend par nom, comme `,(0,c.jsx)(t.code,{children:`createCli({ commands })`}),` : un nouveau nom ajoute, un nom connu remplace, `,(0,c.jsx)(t.code,{children:`null`}),` retire. Ce sont les projets Vitest, les fichiers de stories, les addons, les documents DSDS et les constats de `,(0,c.jsx)(t.code,{children:`compat`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`defineMain()`}),` et `,(0,c.jsx)(t.code,{children:`definePreview()`}),` reçoivent un objet littéral : Storybook lit aussi ces fichiers sans les exécuter.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d3--fichiers-quaucun-outil-nétend`,children:`D3 — Fichiers qu'aucun outil n'étend`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`.editorconfig`}),`, `,(0,c.jsx)(t.code,{children:`.nvmrc`}),` et l'appel du workflow de CI n'ont pas d'`,(0,c.jsx)(t.code,{children:`extends`}),`.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:(0,c.jsx)(t.strong,{children:`Option A — La marque les écrit.`})}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[`Option B — `,(0,c.jsx)(t.code,{children:`unicorne-config sync`}),` les écrit`]}),`, avec un verrou de hash. Un fichier que la marque modifie est son override, et `,(0,c.jsx)(t.code,{children:`sync --check`}),` signale un fichier en retard.`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Décision : A.`}),` La revue du 29 novembre 2026 retire l'option B, d'abord implémentée.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Ces fichiers font quelques lignes. Un verrou, un format de modèle et une notion d'override coûtent plus qu'ils ne rapportent.`}),`
`,(0,c.jsxs)(t.li,{children:[`La CI d'une marque appelle le workflow réutilisable du socle par `,(0,c.jsx)(t.code,{children:`uses:`}),` : elle n'a rien à copier.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Le guide `,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-guides-cr%C3%A9er-un-design-system-de-marque--docs`,children:`Créer un design system de marque`}),` donne ces fichiers.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d4--stories-du-socle-dans-le-storybook-dune-marque`,children:`D4 — Stories du socle dans le Storybook d'une marque`}),`
`,(0,c.jsxs)(t.p,{children:[`L'`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0041-site-de-documentation-et-%C3%A9dition--docs`,children:`ADR 0041`}),` (D2) réserve Storybook aux développeurs du socle.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option A — La marque écrit toutes ses stories.`}),` Elle recopie celles du socle.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[`Option B — La composition par `,(0,c.jsx)(t.code,{children:`refs`}),`.`]}),` Le Storybook du socle s'affiche dans celui de la marque, en `,(0,c.jsx)(t.code,{children:`u-`}),` et avec le thème du socle : rien n'y teste la marque.`]}),`
`,(0,c.jsx)(t.li,{children:(0,c.jsx)(t.strong,{children:`Option C — Les stories du socle sont rejouées sous le préfixe de la marque.`})}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Décision : C.`}),` Cette décision amende l'ADR 0041 (D2) : le Storybook d'une marque rejoue celui du socle. Le site de documentation reste `,(0,c.jsx)(t.code,{children:`@unicorne/site`}),`.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Les stories écrivent `,(0,c.jsx)(t.code,{children:`<u-button>`}),`. `,(0,c.jsx)(t.code,{children:`html`}),` de `,(0,c.jsx)(t.code,{children:`@unicorne/config/storybook/stories`}),` réécrit les seules positions de balise : `,(0,c.jsx)(t.code,{children:`(<\\/?)u-`}),` devient le préfixe de la marque.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Les tokens `,(0,c.jsx)(t.code,{children:`--u-*`}),`, les événements `,(0,c.jsx)(t.code,{children:`u-close`}),` et les classes `,(0,c.jsx)(t.code,{children:`u-text-*`}),` ne changent pas : chaque design system les partage.`]}),`
`,(0,c.jsxs)(t.li,{children:[`La réécriture garde un tableau par template, dans une `,(0,c.jsx)(t.code,{children:`WeakMap`}),` : Lit met un template en cache par ses chaînes. Le tableau porte `,(0,c.jsx)(t.code,{children:`raw`}),`, comme ceux de `,(0,c.jsx)(t.code,{children:`lit/static-html.js`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`tag()`}),` donne la balise d'un composant, pour `,(0,c.jsx)(t.code,{children:`meta.component`}),`. `,(0,c.jsx)(t.code,{children:`css()`}),` réécrit un sélecteur, pour les play functions. `,(0,c.jsx)(t.code,{children:`has()`}),` dit si la marque a un composant.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Une story compare un texte à la propriété du composant (`,(0,c.jsx)(t.code,{children:`loadingLabel`}),`, `,(0,c.jsx)(t.code,{children:`removeMessage()`}),`), jamais à un texte anglais. Les textes de la marque passent donc ses tests.`]}),`
`,(0,c.jsx)(t.li,{children:`Le preview fusionne les manifests : les déclarations du socle sous le préfixe de la marque, puis celles de la marque, qui les remplacent par balise.`}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`unicorneMain({ dsds })`}),` sert les documents DSDS du socle et de la marque par le module `,(0,c.jsx)(t.code,{children:`virtual:unicorne/dsds`}),`. Un document de la marque remplace celui du socle par `,(0,c.jsx)(t.code,{children:`id`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Les stories du socle sont publiées en TypeScript (`,(0,c.jsx)(t.code,{children:`src/components/*/*.stories.ts`}),`). Vite les compile dans le Storybook de la marque.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Les stories d'un composant hors du catalogue de la marque sont exclues. `,(0,c.jsx)(t.code,{children:`stories: { "toggle-button": null }`}),` en retire d'autres.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d5--outils-dune-marque-dans-son-dépôt`,children:`D5 — Outils d'une marque dans son dépôt`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[`Option A — `,(0,c.jsx)(t.code,{children:`@unicorne/config`}),` dépend des outils.`]}),` Une marque installe un seul package. Mais npm ne relie pas les commandes d'une dépendance indirecte : `,(0,c.jsx)(t.code,{children:`oxlint`}),` ou `,(0,c.jsx)(t.code,{children:`storybook`}),` manquent dans `,(0,c.jsx)(t.code,{children:`node_modules/.bin`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[`Option B — Les outils sont des peer dependencies optionnelles de `,(0,c.jsx)(t.code,{children:`@unicorne/config`}),`.`]}),` La marque déclare ceux qu'elle utilise. npm signale une version incompatible.`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:(0,c.jsx)(t.strong,{children:`Décision : B.`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Les peer dependencies donnent les versions des outils du socle : oxlint, oxfmt, TypeScript, Vite, Vitest, Playwright, Storybook et ses addons, React, les outils DSDS.`}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`npm run example`}),` copie ACME hors du dépôt, puis l'installe, le construit et le vérifie. ACME n'y trouve que les outils qu'il déclare, comme dans son propre dépôt.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d6--chargement-des-configs-dans-le-monorepo`,children:`D6 — Chargement des configs dans le monorepo`}),`
`,(0,c.jsxs)(t.p,{children:[`Les configs de la racine importent `,(0,c.jsx)(t.code,{children:`@unicorne/config`}),` sans `,(0,c.jsx)(t.code,{children:`dist/`}),` : la CI de `,(0,c.jsx)(t.code,{children:`check`}),` ne construit pas les packages.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Le chargeur par défaut de Vite résout les imports de `,(0,c.jsx)(t.code,{children:`vite.config.ts`}),` sans la condition `,(0,c.jsx)(t.code,{children:`@unicorne/source`}),`. Il lit le `,(0,c.jsx)(t.code,{children:`dist/`}),` d'un package s'il existe, même ancien.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`.npmrc`}),` passe `,(0,c.jsx)(t.code,{children:`--conditions=@unicorne/source`}),` à Node pour chaque script npm.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Les commandes du monorepo chargent `,(0,c.jsx)(t.code,{children:`vite.config.ts`}),` avec Node : `,(0,c.jsx)(t.code,{children:`--configLoader native`}),`, et `,(0,c.jsx)(t.code,{children:`configLoader: "native"`}),` pour Storybook.`]}),`
`,(0,c.jsx)(t.li,{children:`Une marque installe des archives construites : le chargeur par défaut lui suffit.`}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`conséquences`,children:`Conséquences`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Code :`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`le package `,(0,c.jsx)(t.code,{children:`packages/config/`}),`, et ses tests ;`]}),`
`,(0,c.jsx)(t.li,{children:`les configs de la racine sur ce package ;`}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`.storybook/actions.ts`}),`, `,(0,c.jsx)(t.code,{children:`dsds.ts`}),` et `,(0,c.jsx)(t.code,{children:`DocumentationTemplate.mdx`}),` dans `,(0,c.jsx)(t.code,{children:`packages/config/src/storybook/`}),` ;`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`scripts/check-css-compat.mjs`}),` dans `,(0,c.jsx)(t.code,{children:`unicorne-config compat`}),` ;`]}),`
`,(0,c.jsx)(t.li,{children:`les 44 stories sur les helpers ;`}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`readDsdsEntries()`}),` dans `,(0,c.jsx)(t.code,{children:`@unicorne/catalog`}),` ;`]}),`
`,(0,c.jsxs)(t.li,{children:[`la condition `,(0,c.jsx)(t.code,{children:`@unicorne/source`}),` sur `,(0,c.jsx)(t.code,{children:`./vite-plugin`}),` et `,(0,c.jsx)(t.code,{children:`./cem-plugin`}),`.`]}),`
`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Garde-fous :`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`packages/config/src/coverage.test.ts`}),` échoue pour une config de la racine qui ne passe pas par le package ;`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`packages/config/src/stories.test.ts`}),` échoue pour une balise de story écrite hors des helpers.`]}),`
`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`ACME :`}),` chaque outil. Ses outils sont dans ses `,(0,c.jsx)(t.code,{children:`devDependencies`}),`. `,(0,c.jsx)(t.code,{children:`npm run example`}),` le copie hors du dépôt, lance son `,(0,c.jsx)(t.code,{children:`check`}),`, construit son Storybook et le teste (`,(0,c.jsx)(t.code,{children:`test/storybook.mjs`}),`).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Coût :`}),` environ 1 500 lignes d'outillage deviennent une API pour les marques. Une story, un addon ou une règle de lint du socle change la CI de chaque marque. Les marques suivent les versions de Storybook et de Vitest du socle.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Limites :`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`la prose des stories nomme les balises du socle (`,(0,c.jsx)(t.code,{children:`u-button`}),`) dans le Storybook d'une marque ;`]}),`
`,(0,c.jsx)(t.li,{children:`le workflow d'une marque cite le dépôt du socle : la DSI choisit son adresse sur GitHub Enterprise.`}),`
`]}),`
`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[`Le détail des entrées est dans la référence `,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-r%C3%A9f%C3%A9rence-outils-partag%C3%A9s--docs`,children:`Outils partagés`}),`.`]}),`
`,(0,c.jsx)(t.h2,{id:`sources`,children:`Sources`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://github.com/browserslist/browserslist#shareable-configs`,rel:`nofollow`,children:`browserslist, configs partagées`}),` : le motif `,(0,c.jsx)(t.code,{children:`@scope/pkg/browserslist-config`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.a,{href:`https://oxc.rs/docs/guide/usage/linter/config.html`,rel:`nofollow`,children:[`oxlint, `,(0,c.jsx)(t.code,{children:`extends`})]}),` : `,(0,c.jsx)(t.code,{children:`oxlint.config.ts`}),` et `,(0,c.jsx)(t.code,{children:`defineConfig()`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.a,{href:`https://vite.dev/guide/cli.html`,rel:`nofollow`,children:[`Vite, `,(0,c.jsx)(t.code,{children:`--configLoader`})]}),` : `,(0,c.jsx)(t.code,{children:`bundle`}),`, `,(0,c.jsx)(t.code,{children:`runner`}),` et `,(0,c.jsx)(t.code,{children:`native`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://docs.github.com/en/actions/sharing-automations/reusing-workflows`,rel:`nofollow`,children:`GitHub Actions, workflows réutilisables`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),r(),i()})))()}l();export{s as default};