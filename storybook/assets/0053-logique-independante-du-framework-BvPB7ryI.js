import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t}from"./chunk-W22LQPXL-2iraCNOQ.js";import{C as n,S as r,x as i,y as a}from"./iframe-Dk-EjHG6.js";function o(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,ul:`ul`,...n(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(a,{title:`Documentation/ADR/0053 Logique indépendante du framework`}),`
`,(0,c.jsx)(t.h1,{id:`adr-0053--logique-indépendante-du-framework`,children:`ADR 0053 — Logique indépendante du framework`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Statut :`}),` proposé · `,(0,c.jsx)(t.strong,{children:`Date :`}),` 27 novembre 2026`]}),`
`,(0,c.jsx)(t.h2,{id:`contexte`,children:`Contexte`}),`
`,(0,c.jsxs)(t.p,{children:[`Les composants du socle sont des web components. Une application Vue, React ou Angular les rend tels quels (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0014-vue-et-rendu-serveur--docs`,children:`ADR 0014`}),`). La question est la suivante : faut-il aussi publier, sans Lit ni custom elements, ce qui n'est pas un composant ? Une équipe construirait alors ses propres composants dans son framework, sur la même logique.`]}),`
`,(0,c.jsx)(t.p,{children:`Cet ADR prépare le second POC. Il ne change pas le premier.`}),`
`,(0,c.jsx)(t.h3,{id:`ce-qui-ne-dépend-déjà-daucun-framework`,children:`Ce qui ne dépend déjà d'aucun framework`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`@unicorne/tokens`}),` : les sources DTCG, la source des thèmes du web, d'iOS et d'Android (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0004-plateformes-natives-et-figma--docs`,children:`ADR 0004`}),`).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`@unicorne/icons`}),` : des SVG et un module JavaScript par icône.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`@unicorne/catalog`}),`, `,(0,c.jsx)(t.code,{children:`@unicorne/cli`}),`, `,(0,c.jsx)(t.code,{children:`@unicorne/mcp`}),` et l'entrée `,(0,c.jsx)(t.code,{children:`./document`}),` de `,(0,c.jsx)(t.code,{children:`@unicorne/a2ui`}),` : du code Node.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`packages/components/src/state/`}),` : 10 modules de fonctions pures, sans Lit ni DOM, testés dans Node (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0010-%C3%A9tat-contr%C3%B4leurs-et-mixins--docs`,children:`ADR 0010`}),`, D1).`]}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`ce-qui-dépend-de-lit`,children:`Ce qui dépend de Lit`}),`
`,(0,c.jsx)(t.p,{children:`Faits vérifiés le 27 novembre 2026 dans le dépôt.`}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Brique`}),(0,c.jsx)(`th`,{children:`Ce qu'elle prend à Lit`}),(0,c.jsx)(`th`,{children:`Ce qu'elle fait sans Lit`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`LoadController`})}),(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`addController()`}),`, `,(0,c.jsx)(t.code,{children:`requestUpdate()`})]}),(0,c.jsxs)(`td`,{children:[`Des timers et un `,(0,c.jsx)(t.code,{children:`AbortController`}),`, sans DOM`]})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`DismissController`}),`, `,(0,c.jsx)(t.code,{children:`HoverIntentController`}),`, `,(0,c.jsx)(t.code,{children:`RovingFocusController`}),`, `,(0,c.jsx)(t.code,{children:`CommandsController`})]})}),(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`addController()`}),`, `,(0,c.jsx)(t.code,{children:`hostConnected()`}),`, `,(0,c.jsx)(t.code,{children:`hostDisconnected()`})]}),(0,c.jsx)(`td`,{children:`Des écouteurs d'événements sur l'hôte et sur le document`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`OverflowController`}),`, `,(0,c.jsx)(t.code,{children:`DirectionController`}),`, `,(0,c.jsx)(t.code,{children:`AnchoredPopoverController`})]}),(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`addController()`}),`, `,(0,c.jsx)(t.code,{children:`hostUpdated()`}),`, `,(0,c.jsx)(t.code,{children:`requestUpdate()`})]}),(0,c.jsxs)(`td`,{children:[`Des mesures du DOM : `,(0,c.jsx)(t.code,{children:`ResizeObserver`}),`, `,(0,c.jsx)(t.code,{children:`getComputedStyle()`}),`, `,(0,c.jsx)(t.code,{children:`showPopover()`})]})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`AnnounceController`}),`, `,(0,c.jsx)(t.code,{children:`ListboxController`})]}),(0,c.jsxs)(`td`,{children:[`Des templates `,(0,c.jsx)(t.code,{children:`html`}),`, `,(0,c.jsx)(t.code,{children:`updateComplete`}),`, `,(0,c.jsx)(t.code,{children:`hasUpdated`})]}),(0,c.jsx)(`td`,{children:`Peu : ils rendent une partie du shadow root`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`withDisabled`}),`, `,(0,c.jsx)(t.code,{children:`withInternals`}),`, `,(0,c.jsx)(t.code,{children:`withFormControl`}),`, `,(0,c.jsx)(t.code,{children:`withInvoker`})]}),(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`LitElement`}),`, les propriétés réactives`]}),(0,c.jsxs)(`td`,{children:[`Rien : ils reposent sur `,(0,c.jsx)(t.code,{children:`ElementInternals`}),` et les form-associated custom elements`]})]})]})]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`exit-transition.ts`}),` exporte trois fonctions sur un `,(0,c.jsx)(t.code,{children:`HTMLElement`}),`, sans Lit.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`packages/components/src/index.ts`}),` exporte les fonctions d'état et les contrôleurs, à côté des classes des composants.`]}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`ce-que-les-applications-en-font`,children:`Ce que les applications en font`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Les applications des marques sont surtout en Vue (ADR 0014).`}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`examples/acme-vue-app/src/Requests.vue`}),` importe `,(0,c.jsx)(t.code,{children:`sortRows()`}),` de `,(0,c.jsx)(t.code,{children:`@acme/design-system`}),` : il trie ses lignes comme `,(0,c.jsx)(t.code,{children:`table`}),` les annonce.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Le même fichier formate ses montants et ses dates avec `,(0,c.jsx)(t.code,{children:`Intl`}),` (lignes 31 à 33). Il n'utilise ni `,(0,c.jsx)(t.code,{children:`formatNumber()`}),`, que `,(0,c.jsx)(t.code,{children:`number-field`}),` utilise, ni `,(0,c.jsx)(t.code,{children:`parseDate()`}),`, que `,(0,c.jsx)(t.code,{children:`date-picker`}),` utilise.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Il lit une date `,(0,c.jsx)(t.code,{children:`AAAA-MM-JJ`}),` par `,(0,c.jsx)(t.code,{children:"new Date(`${value}T00:00`)"}),`. `,(0,c.jsx)(t.code,{children:`calendar.ts`}),` la lit en `,(0,c.jsx)(t.code,{children:`PlainDate`}),`, sans fuseau horaire.`]}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`ce-qui-existe-ailleurs`,children:`Ce qui existe ailleurs`}),`
`,(0,c.jsx)(t.p,{children:`Faits vérifiés le 27 novembre 2026, avec leurs sources en fin de page :`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`React Spectrum :`}),` `,(0,c.jsx)(t.code,{children:`react-stately`}),` (état), `,(0,c.jsx)(t.code,{children:`react-aria`}),` (comportement et accessibilité) et les composants. Adobe publie à part Spectrum Web Components, avec ses propres reactive controllers (ADR 0010).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Zag.js :`}),` une machine par composant et un adaptateur par framework. Aucun adaptateur Lit (ADR 0010).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`TanStack Table :`}),` un cœur, `,(0,c.jsx)(t.code,{children:`@tanstack/table-core`}),`, et un adaptateur par framework. L'adaptateur Lit est un `,(0,c.jsx)(t.code,{children:`TableController`}),`. La documentation conseille d'écrire son adaptateur sur le cœur, pour un framework sans adaptateur officiel.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`React 19 :`}),` il passe les tests de Custom Elements Everywhere. Il donne une prop comme propriété si l'élément a cette propriété, comme attribut sinon. Il écoute un événement `,(0,c.jsx)(t.code,{children:`incremented`}),` par la prop `,(0,c.jsx)(t.code,{children:`onIncremented`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Références ARIA entre shadow roots :`}),` Reference Target n'est livré que dans Chrome et Edge (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0007-champs-de-formulaire--docs`,children:`ADR 0007`}),`).`]}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`ce-que-le-socle-règle-et-ce-quil-laisse`,children:`Ce que le socle règle, et ce qu'il laisse`}),`
`,(0,c.jsx)(t.p,{children:`Faits vérifiés le 27 novembre 2026, dans le dépôt et par un essai.`}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Sujet`}),(0,c.jsx)(`th`,{children:`Réglé`}),(0,c.jsx)(`th`,{children:`Laissé`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Rendu serveur`}),(0,c.jsx)(`td`,{children:(0,c.jsx)(t.p,{children:`Lit SSR rend le catalogue dans Node, et chaque composant s'hydrate dans les trois moteurs
(ADR 0014, D2)`})}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[`Les limites du `,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-guides-rendre-une-marque-sur-un-serveur--docs`,children:`guide`}),` :
`,(0,c.jsx)(t.code,{children:`icon`}),`, les enfants `,(0,c.jsx)(t.code,{children:`option`}),`, `,(0,c.jsx)(t.code,{children:`modal`}),`. Nuxt n'est pas essayé`]})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Libellés des champs`}),(0,c.jsx)(`td`,{children:(0,c.jsx)(t.p,{children:`Le libellé, l'indice et l'erreur sont dans le shadow root du champ, avec son contrôle
(ADR 0007, D1)`})}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[`Une référence de la page vers le contrôle d'un composant : `,(0,c.jsx)(t.code,{children:`tooltip`}),` ne décrit pas le
`,(0,c.jsx)(t.code,{children:`<button>`}),` de `,(0,c.jsx)(t.code,{children:`button`})]})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Vue`}),(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`v-model`}),` sur `,(0,c.jsx)(t.code,{children:`value`}),`, et les types des balises pour `,(0,c.jsx)(t.code,{children:`vue-tsc`}),` (ADR 0014, D1)`]}),(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`v-model`}),` sur une autre propriété que `,(0,c.jsx)(t.code,{children:`value`})]})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`React`}),(0,c.jsx)(`td`,{children:`Rien n'est essayé`}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[`Aucune application d'exemple ni entrée de types. Selon la règle de React 19, `,(0,c.jsx)(t.code,{children:`u-sort`}),`
s'écoute par la prop `,(0,c.jsx)(t.code,{children:`onu-sort`})]})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Tests d'une application`}),(0,c.jsx)(`td`,{children:`Playwright traverse les shadow roots : l'application Vue d'exemple se teste ainsi`}),(0,c.jsx)(`td`,{children:`Les tests dans un DOM émulé, détaillés ci-dessous`})]})]})]}),`
`,(0,c.jsxs)(t.p,{children:[`Essai du 27 novembre 2026 : `,(0,c.jsx)(t.code,{children:`u-text-field`}),` et `,(0,c.jsx)(t.code,{children:`u-button`}),`, des archives du socle, avec `,(0,c.jsx)(t.code,{children:`@testing-library/dom`}),` 10.4.2.`]}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`DOM émulé`}),(0,c.jsx)(`th`,{children:`Résultat`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`jsdom 31.0.1`}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[`Le premier rendu de `,(0,c.jsx)(t.code,{children:`text-field`}),` lève une erreur : l'`,(0,c.jsx)(t.code,{children:`ElementInternals`}),` de jsdom n'a ni
`,(0,c.jsx)(t.code,{children:`setFormValue()`}),` ni `,(0,c.jsx)(t.code,{children:`setValidity()`})]})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`happy-dom 21.0.4`}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[`Le rendu marche. `,(0,c.jsx)(t.code,{children:`checkValidity()`}),` lève une erreur : happy-dom n'a pas `,(0,c.jsx)(t.code,{children:`attachInternals()`})]})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Testing Library, dans happy-dom`}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`getByRole`}),` et `,(0,c.jsx)(t.code,{children:`getByLabelText`}),` ne trouvent ni le champ « Nom » ni le bouton « Envoyer »
depuis `,(0,c.jsx)(t.code,{children:`document.body`}),`. Ils les trouvent dans le shadow root`]})})]})]})]}),`
`,(0,c.jsx)(t.h3,{id:`critères-de-décision`,children:`Critères de décision`}),`
`,(0,c.jsxs)(t.ol,{children:[`
`,(0,c.jsx)(t.li,{children:`Une application formate, trie et lit les dates comme les composants qu'elle affiche.`}),`
`,(0,c.jsx)(t.li,{children:`Le comportement et l'accessibilité d'un composant ont une seule implémentation.`}),`
`,(0,c.jsx)(t.li,{children:`Une application ne télécharge que ce qu'elle utilise.`}),`
`,(0,c.jsxs)(t.li,{children:[`Une marque étend toujours un composant par sous-classe et membres `,(0,c.jsx)(t.code,{children:`protected`}),` (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0001-architecture-multi-marque--docs`,children:`ADR 0001`}),`, D3).`]}),`
`,(0,c.jsx)(t.li,{children:`Chaque API publique a un utilisateur connu : une application, une marque ou un composant du socle.`}),`
`,(0,c.jsx)(t.li,{children:`C'est simple pour les équipes de marque comme pour les agents.`}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d1--que-publier-sans-framework`,children:`D1 — Que publier sans framework`}),`
`,(0,c.jsx)(t.h3,{id:`option-a--statu-quo`,children:`Option A — Statu quo`}),`
`,(0,c.jsxs)(t.p,{children:[`Les fonctions d'état restent dans `,(0,c.jsx)(t.code,{children:`@unicorne/components`}),`, à côté des composants.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Pour :`}),` aucun package de plus.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Contre :`}),` une application qui veut `,(0,c.jsx)(t.code,{children:`formatNumber()`}),` dépend d'un package qui déclare Lit en peer dependency.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Contre :`}),` rien ne dit à l'application que ces fonctions sont pour elle. L'application d'exemple réécrit le formatage : le critère 1 échoue.`]}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`option-b--une-bibliothèque-headless-avec-un-adaptateur-par-framework`,children:`Option B — Une bibliothèque headless, avec un adaptateur par framework`}),`
`,(0,c.jsx)(t.p,{children:`Les fonctions d'état, un cœur DOM de chaque comportement, et des adaptateurs : un contrôleur Lit, un composable Vue, un hook React. C'est la forme de Zag.js et de TanStack.`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Pour :`}),` une équipe construit ses composants dans son framework, sur le comportement du socle.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Contre :`}),` une équipe qui rend ses propres composants réécrit leur markup, leur ARIA et leurs styles. Deux implémentations d'un `,(0,c.jsx)(t.code,{children:`select`}),` divergent : le critère 2 échoue.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Contre :`}),` aucune application ni aucune marque connue ne construit ses propres composants. Le critère 5 échoue.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Contre :`}),` chaque adaptateur est une API à documenter et à tester, dans chaque framework.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Contre :`}),` les web components marchent déjà dans React 19 et Vue. Les limites qui restent viennent du shadow DOM et des DOM émulés : les tests d'une application, les références de la page vers un composant. Un cœur headless n'en règle aucune pour les composants du socle.`]}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`option-c--la-logique-des-applications-dans-un-package-sans-dom`,children:`Option C — La logique des applications dans un package sans DOM`}),`
`,(0,c.jsxs)(t.p,{children:[`Un package, `,(0,c.jsx)(t.code,{children:`@unicorne/state`}),`, publie les fonctions d'état. Il ne dépend ni de Lit ni du DOM, et s'exécute dans Node comme dans le navigateur. `,(0,c.jsx)(t.code,{children:`@unicorne/components`}),` en dépend, et les marques le republient.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Pour :`}),` une application formate un nombre, lit une date et trie des lignes comme les composants. Le critère 1 est rempli.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Pour :`}),` le package sert aussi un serveur Node, qui prépare les données d'un tableau.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Pour :`}),` un seul comportement par composant : le critère 2 est rempli.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Contre :`}),` les fonctions d'état deviennent une API publique, avec ses règles de rupture (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0015-versions-et-contrat-api--docs`,children:`ADR 0015`}),`).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Contre :`}),` un package de plus à construire et à republier.`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Décision : C.`}),` Les comportements DOM et les adaptateurs ne sont pas publiés sans Lit.`]}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Module`}),(0,c.jsx)(`th`,{children:`Utile à une application`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`number.ts`})}),(0,c.jsxs)(`td`,{children:[`Oui : formater et lire un nombre, comme `,(0,c.jsx)(t.code,{children:`number-field`})]})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`calendar.ts`})}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[`Oui : `,(0,c.jsx)(t.code,{children:`PlainDate`}),`, lire et formater une date ou une période, comme `,(0,c.jsx)(t.code,{children:`calendar`}),` et
`,(0,c.jsx)(t.code,{children:`date-picker`})]})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`table.ts`}),`, `,(0,c.jsx)(t.code,{children:`selection.ts`}),`, `,(0,c.jsx)(t.code,{children:`pagination.ts`}),`, `,(0,c.jsx)(t.code,{children:`tree.ts`})]}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[`Oui : trier, sélectionner et paginer les données que `,(0,c.jsx)(t.code,{children:`table`}),`, `,(0,c.jsx)(t.code,{children:`pagination`}),` et `,(0,c.jsx)(t.code,{children:`tree`}),`
montrent`]})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`toast.ts`})}),(0,c.jsxs)(`td`,{children:[`Rarement : `,(0,c.jsx)(t.code,{children:`toaster`}),` tient sa file`]})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`collection.ts`}),`, `,(0,c.jsx)(t.code,{children:`typeahead.ts`}),`, `,(0,c.jsx)(t.code,{children:`combobox.ts`})]}),(0,c.jsx)(`td`,{children:`Non : ils servent les composants. Ils sont publiés pour les composants des marques`})]})]})]}),`
`,(0,c.jsx)(t.h2,{id:`d2--le-cœur-des-contrôleurs`,children:`D2 — Le cœur des contrôleurs`}),`
`,(0,c.jsx)(t.h3,{id:`option-a--statu-quo-1`,children:`Option A — Statu quo`}),`
`,(0,c.jsx)(t.p,{children:`Chaque contrôleur mêle son comportement et son lien à l'hôte Lit.`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Pour :`}),` une seule classe par comportement.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Contre :`}),` passer à l'option B de D1 demande de réécrire chaque contrôleur.`]}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`option-b--un-cœur-dom-interne-et-un-contrôleur-lit-autour`,children:`Option B — Un cœur DOM interne, et un contrôleur Lit autour`}),`
`,(0,c.jsxs)(t.p,{children:[`Chaque comportement est une classe DOM : `,(0,c.jsx)(t.code,{children:`connect(element)`}),`, `,(0,c.jsx)(t.code,{children:`disconnect()`}),` et une fonction de rappel `,(0,c.jsx)(t.code,{children:`onChange`}),`. Le contrôleur Lit la crée, la relie au cycle de vie de l'hôte et appelle `,(0,c.jsx)(t.code,{children:`requestUpdate()`}),`. Le cœur n'est pas exporté.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Pour :`}),` le cœur se teste sans hôte Lit.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Pour :`}),` un adaptateur Vue ou React s'écrit sur le cœur, si un utilisateur le demande.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Contre :`}),` deux classes par comportement, pour un seul utilisateur : le contrôleur Lit.`]}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`option-c--seulement-là-où-le-cœur-na-pas-de-dom`,children:`Option C — Seulement là où le cœur n'a pas de DOM`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`LoadController`}),` devient une fonction d'état asynchrone de `,(0,c.jsx)(t.code,{children:`@unicorne/state`}),`, et un contrôleur Lit autour. Les autres contrôleurs gardent leur forme.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Pour :`}),` une application Vue charge ses données comme `,(0,c.jsx)(t.code,{children:`autocomplete`}),` et `,(0,c.jsx)(t.code,{children:`table`}),`, avec le même délai et la même annulation.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Pour :`}),` aucune couche sans utilisateur.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Contre :`}),` les comportements DOM restent à découper le jour où un adaptateur est demandé.`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Décision : C.`}),` L'option B devient le choix quand une application ou une marque demande un adaptateur.`]}),`
`,(0,c.jsx)(t.h2,{id:`d3--les-frameworks-des-applications`,children:`D3 — Les frameworks des applications`}),`
`,(0,c.jsx)(t.h3,{id:`option-a--des-wrappers-par-framework`,children:`Option A — Des wrappers par framework`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`@lit/react`}),` génère un composant React par composant du socle.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Pour :`}),` des props et des événements typés, comme ceux d'un composant React.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Contre :`}),` React 19 rend les custom elements sans wrapper. Un wrapper par composant et par marque est à générer et à tester.`]}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`option-b--des-types-par-framework`,children:`Option B — Des types par framework`}),`
`,(0,c.jsxs)(t.p,{children:[`Comme `,(0,c.jsx)(t.code,{children:`@unicorne/components/vue`}),` (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0014-vue-et-rendu-serveur--docs`,children:`ADR 0014`}),`, D1) : une entrée de types seulement, qui déclare chaque balise au compilateur du framework.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Pour :`}),` rien ne s'exécute, et le comportement reste celui du composant.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Contre :`}),` une entrée par framework à maintenir.`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Décision : B.`}),` Une entrée `,(0,c.jsx)(t.code,{children:`./react`}),` s'ajoute le jour où une application React utilise une marque.`]}),`
`,(0,c.jsx)(t.h2,{id:`récapitulatif`,children:`Récapitulatif`}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Décision`}),(0,c.jsx)(`th`,{children:`Choix`}),(0,c.jsx)(`th`,{children:`Pourquoi`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`D1 — Publier sans framework`}),(0,c.jsxs)(`td`,{children:[`Les fonctions d'état dans `,(0,c.jsx)(t.code,{children:`@unicorne/state`}),`, sans bibliothèque headless`]}),(0,c.jsx)(`td`,{children:(0,c.jsx)(t.p,{children:`Les applications formatent et trient comme les composants ; une seule implémentation du
comportement`})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`D2 — Cœur des contrôleurs`}),(0,c.jsxs)(`td`,{children:[`Seul le chargement passe dans `,(0,c.jsx)(t.code,{children:`@unicorne/state`})]}),(0,c.jsx)(`td`,{children:`Aucune couche sans utilisateur`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`D3 — Frameworks`}),(0,c.jsx)(`td`,{children:`Des types par framework, pas de wrappers`}),(0,c.jsx)(`td`,{children:`React 19 et Vue rendent les custom elements`})]})]})]}),`
`,(0,c.jsx)(t.h2,{id:`conséquences`,children:`Conséquences`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Code :`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`packages/state/`}),` (`,(0,c.jsx)(t.code,{children:`@unicorne/state`}),`) : les modules de `,(0,c.jsx)(t.code,{children:`packages/components/src/state/`}),`, et le chargement de `,(0,c.jsx)(t.code,{children:`LoadController`}),` ;`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`@unicorne/components`}),` dépend de `,(0,c.jsx)(t.code,{children:`@unicorne/state`}),`, et l'importe par son nom ;`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`packages/components/src/index.ts`}),` réexporte `,(0,c.jsx)(t.code,{children:`@unicorne/state`}),`, pour les composants des marques.`]}),`
`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Marques :`}),` ACME republie `,(0,c.jsx)(t.code,{children:`@unicorne/state`}),`. `,(0,c.jsx)(t.code,{children:`examples/acme-vue-app`}),` formate ses montants et lit ses dates avec lui.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Tests :`}),` le projet Vitest `,(0,c.jsx)(t.code,{children:`unit`}),` couvre `,(0,c.jsx)(t.code,{children:`packages/state/`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Documentation :`}),` la référence `,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-r%C3%A9f%C3%A9rence-contr%C3%B4leurs-et-%C3%A9tat--docs`,children:`Contrôleurs et état`}),`, l'`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0003-packages-tokens-et-composants--docs`,children:`ADR 0003`}),` (un package de plus), `,(0,c.jsx)(t.code,{children:`AGENTS.md`}),` et le skill `,(0,c.jsx)(t.code,{children:`lit-mixin`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`questions-ouvertes`,children:`Questions ouvertes`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Une équipe qui construit ses composants :`}),` une application qui ne peut pas rendre de custom elements fait revenir l'option B de D1, puis l'option B de D2.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Reference Target dans toute la matrice :`}),` il règle les références ARIA de la page vers un composant. Une raison de construire ses propres composants disparaît.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Tests dans un DOM émulé :`}),` les champs du socle supportent un `,(0,c.jsx)(t.code,{children:`ElementInternals`}),` absent ou incomplet, ou un guide envoie les tests des applications dans un navigateur. Une requête de Testing Library qui traverse les shadow roots est à choisir.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`React :`}),` une application d'exemple React fixe les props, les événements `,(0,c.jsx)(t.code,{children:`u-`}),` et les formulaires contrôlés, avant une entrée `,(0,c.jsx)(t.code,{children:`./react`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Nom du package :`}),` `,(0,c.jsx)(t.code,{children:`@unicorne/state`}),` contient aussi le formatage. `,(0,c.jsx)(t.code,{children:`@unicorne/core`}),` est plus large, et moins précis.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Formatage des montants et des dates :`}),` `,(0,c.jsx)(t.code,{children:`number.ts`}),` et `,(0,c.jsx)(t.code,{children:`calendar.ts`}),` formatent pour les champs. Une application affiche aussi des montants en devise et des dates longues. Le package les couvre, ou les laisse à `,(0,c.jsx)(t.code,{children:`Intl`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`sources`,children:`Sources`}),`
`,(0,c.jsx)(t.p,{children:`Consultées le 27 novembre 2026.`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://tanstack.com/table/latest/docs/framework/lit/lit-table`,rel:`nofollow`,children:`TanStack Table, Lit`}),` et `,(0,c.jsx)(t.a,{href:`https://tanstack.com/table/latest/docs/framework/lit/reference/classes/TableController`,rel:`nofollow`,children:`TableController`}),` (TanStack) : l'adaptateur Lit sur `,(0,c.jsx)(t.code,{children:`@tanstack/table-core`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://tanstack.com/table/latest/docs/installation`,rel:`nofollow`,children:`TanStack Table, installation`}),` (TanStack) : « you can always just use the @tanstack/table-core package and build your own adapter ».`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://custom-elements-everywhere.com/`,rel:`nofollow`,children:`Custom Elements Everywhere`}),` : les tests des frameworks.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://frontendmasters.com/blog/react-19-and-web-component-examples/`,rel:`nofollow`,children:`React 19 and Web Component Examples`}),` (Frontend Masters) : propriétés, attributs et événements dans React 19.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://github.com/react/react/pull/35474`,rel:`nofollow`,children:`Pull request #35474`}),` (React) : les props d'un custom element pendant l'hydratation.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Pour Zag.js et React Spectrum, les sources de l'`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0010-%C3%A9tat-contr%C3%B4leurs-et-mixins--docs`,children:`ADR 0010`}),`. Pour Reference Target, celles de l'`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0007-champs-de-formulaire--docs`,children:`ADR 0007`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),r(),i()})))()}l();export{s as default};