import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t}from"./chunk-W22LQPXL-2iraCNOQ.js";import{C as n,S as r,x as i,y as a}from"./iframe-Dk-EjHG6.js";function o(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,ul:`ul`,...n(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(a,{title:`Documentation/ADR/0003 Packages tokens et composants`}),`
`,(0,c.jsx)(t.h1,{id:`adr-0003--packages-tokens-et-composants`,children:`ADR 0003 — Packages tokens et composants`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Statut :`}),` accepté · `,(0,c.jsx)(t.strong,{children:`Date :`}),` 13 novembre 2026`]}),`
`,(0,c.jsx)(t.h2,{id:`contexte`,children:`Contexte`}),`
`,(0,c.jsxs)(t.p,{children:[`Avant cet ADR, le socle est un seul package, `,(0,c.jsx)(t.code,{children:`my-design-system`}),`. Il contient les composants Lit, les sources DTCG, le CSS généré et l'outillage des marques.`]}),`
`,(0,c.jsx)(t.p,{children:`Le socle prévoit des implémentations iOS et Android. Elles suivent les mêmes thèmes que le web. Elles n'utilisent ni Lit ni les composants web.`}),`
`,(0,c.jsx)(t.p,{children:`Le code fixe déjà la frontière entre tokens et composants :`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Les composants compilent des noms de tokens, jamais leurs valeurs. `,(0,c.jsx)(t.code,{children:`button.tokens.css`}),` ne contient que des alias : `,(0,c.jsx)(t.code,{children:`--u-button-background-color: var(--u-color-action-background)`}),`.`]}),`
`,(0,c.jsx)(t.li,{children:`Les valeurs arrivent par la feuille de page, chargée par l'application.`}),`
`,(0,c.jsxs)(t.li,{children:[`Ce qui est propre au web est la liaison : les feuilles `,(0,c.jsx)(t.code,{children:`:host`}),`, l'attribut qui choisit chaque contexte (`,(0,c.jsx)(t.code,{children:`variant`}),`), les couches `,(0,c.jsx)(t.code,{children:`u.*`}),`, `,(0,c.jsx)(t.code,{children:`[data-brand]`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:`Rien n'est publié : les noms des packages et leurs exports peuvent changer.`}),`
`,(0,c.jsx)(t.h3,{id:`critères-de-décision`,children:`Critères de décision`}),`
`,(0,c.jsxs)(t.ol,{children:[`
`,(0,c.jsx)(t.li,{children:`Le web, iOS et Android suivent les mêmes thèmes, depuis une seule source.`}),`
`,(0,c.jsx)(t.li,{children:`Une application, web ou native, utilise les tokens sans Lit ni composants.`}),`
`,(0,c.jsx)(t.li,{children:`Un changement de valeur de token ne demande aucune version des composants.`}),`
`,(0,c.jsxs)(t.li,{children:[`Une marque garde le parcours de l'`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0001-architecture-multi-marque--docs`,children:`ADR 0001`}),` : dépendre du socle, l'étendre, le republier.`]}),`
`,(0,c.jsx)(t.li,{children:`Le développement du socle ne demande aucun build intermédiaire.`}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d1--découpage`,children:`D1 — Découpage`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option A — Un seul package (statu quo).`}),` Une application native installe des composants Lit pour lire des tokens. Une version de tokens est une version de composants.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[`Option B — Deux packages : `,(0,c.jsx)(t.code,{children:`@unicorne/tokens`}),` et `,(0,c.jsx)(t.code,{children:`@unicorne/components`}),`.`]}),` Chacun publie aussi l'outillage de ce qu'il contient.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option C — B, plus un package d'outillage`}),` (plugins Vite, Terrazzo et analyseur). L'ADR 0001 (D6) réserve cette extraction au cas où d'autres projets en ont besoin.`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Décision : B.`}),` `,(0,c.jsx)(t.code,{children:`@unicorne/tokens`}),` n'a aucune dépendance d'exécution. Il publie les sources DTCG, leur resolver, `,(0,c.jsx)(t.code,{children:`tokens.css`}),`, le plugin Terrazzo et `,(0,c.jsx)(t.code,{children:`contrastFailures()`}),`. `,(0,c.jsx)(t.code,{children:`@unicorne/components`}),` publie les composants, leurs feuilles, le plugin Vite et le plugin de l'analyseur. Il déclare `,(0,c.jsx)(t.code,{children:`@unicorne/tokens`}),` et Lit en peer dependencies.`]}),`
`,(0,c.jsxs)(t.p,{children:[`Les icônes relèvent d'un autre package, `,(0,c.jsx)(t.code,{children:`@unicorne/icons`}),`, et d'un autre ADR.`]}),`
`,(0,c.jsx)(t.h2,{id:`d2--où-vivent-les-tokens-de-composant`,children:`D2 — Où vivent les tokens de composant`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[`Option A — Dans `,(0,c.jsx)(t.code,{children:`@unicorne/components`})]}),`, à côté du composant. Les implémentations natives n'ont pas les tokens de leurs composants.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[`Option B — Dans `,(0,c.jsx)(t.code,{children:`@unicorne/tokens`})]}),`, avec les primitives et les tokens sémantiques. Material 3 (`,(0,c.jsx)(t.code,{children:`md.comp.*`}),`), Spectrum et Primer publient ainsi leurs tokens de composant, pour toutes leurs plateformes.`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Décision : B.`}),` Un bouton iOS lit `,(0,c.jsx)(t.code,{children:`button.background-color`}),`, comme le bouton web. Un modifier de variante (`,(0,c.jsx)(t.code,{children:`button-variant`}),`) reste un fait de design, sans lien avec le web.`]}),`
`,(0,c.jsxs)(t.p,{children:[`La liaison web reste dans `,(0,c.jsx)(t.code,{children:`@unicorne/components`}),`. Sa configuration Terrazzo lit le resolver de `,(0,c.jsx)(t.code,{children:`@unicorne/tokens`}),`, associe chaque modifier à un attribut et écrit les feuilles `,(0,c.jsx)(t.code,{children:`:host`}),`. Un composant touche donc les deux packages : ses tokens, puis sa classe.`]}),`
`,(0,c.jsx)(t.h2,{id:`d3--feuille-de-page`,children:`D3 — Feuille de page`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[`Option A — `,(0,c.jsx)(t.code,{children:`@unicorne/components/styles.css`}),` inclut les valeurs des tokens.`]}),` Une seule feuille à charger. Mais chaque build des composants fige une version des tokens, en double avec `,(0,c.jsx)(t.code,{children:`@unicorne/tokens/tokens.css`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option B — Deux feuilles.`}),` `,(0,c.jsx)(t.code,{children:`@unicorne/components/styles.css`}),` contient l'ordre des couches et les utilitaires. `,(0,c.jsx)(t.code,{children:`@unicorne/tokens/tokens.css`}),` contient les valeurs.`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Décision : B.`}),` L'application charge `,(0,c.jsx)(t.code,{children:`styles.css`}),`, puis `,(0,c.jsx)(t.code,{children:`tokens.css`}),`. Une marque republie les deux dans sa propre feuille.`]}),`
`,(0,c.jsx)(t.h2,{id:`d4--versions`,children:`D4 — Versions`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option A — Une version commune`}),`, comme Spectrum Web Components. Un changement de valeur publie aussi les composants.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option B — Une version par package.`}),` iOS, Android et le web suivent chacun leur rythme.`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Décision : B`}),`, à la première publication. Le nom d'un token est son API : le renommer ou le retirer est une version majeure de `,(0,c.jsx)(t.code,{children:`@unicorne/tokens`}),`. Changer sa valeur n'est pas une rupture. `,(0,c.jsx)(t.code,{children:`@unicorne/components`}),` déclare une plage majeure de `,(0,c.jsx)(t.code,{children:`@unicorne/tokens`}),`.`]}),`
`,(0,c.jsxs)(t.p,{children:[`Aujourd'hui, les deux packages sont en `,(0,c.jsx)(t.code,{children:`0.0.0`}),`, sans outil de version.`]}),`
`,(0,c.jsx)(t.h2,{id:`d5--dépôt`,children:`D5 — Dépôt`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option A — Deux dépôts.`}),` Un changement de token et sa liaison web demandent deux revues et deux publications.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option B — Un dépôt, avec les workspaces de npm.`}),` Les packages vivent dans `,(0,c.jsx)(t.code,{children:`packages/`}),`. Storybook, la documentation et l'exemple de marque restent à la racine.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option C — B, avec Turborepo ou Nx.`}),` Leur cache sert de grands dépôts. Deux packages n'en ont pas besoin.`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Décision : B.`}),` Un package importe l'autre depuis ses sources TypeScript, par la condition d'export `,(0,c.jsx)(t.code,{children:`@unicorne/source`}),`. TypeScript, Vite et Node la lisent pendant le développement. Les builds l'ignorent : un package construit lit les fichiers `,(0,c.jsx)(t.code,{children:`dist/`}),` de l'autre.`]}),`
`,(0,c.jsx)(t.h2,{id:`d6--sorties-par-plateforme`,children:`D6 — Sorties par plateforme`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option A — Chaque plateforme lit les sources DTCG avec son propre outil.`}),` Trois chaînes de génération, qui divergent.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[`Option B — `,(0,c.jsx)(t.code,{children:`@unicorne/tokens`}),` génère la sortie de chaque plateforme`]}),`, depuis ses sources, dans un seul build.`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Décision : B.`}),` Les sources DTCG et leur resolver sont le contrat entre les plateformes. Aujourd'hui, `,(0,c.jsx)(t.code,{children:`@unicorne/tokens`}),` génère le CSS. Les sorties iOS et Android sont une question ouverte.`]}),`
`,(0,c.jsx)(t.p,{children:`Sur le web, une marque ne génère que ses tokens : la cascade applique les autres. Une plateforme native n'a pas de cascade : elle lit l'ensemble résolu, socle et marque.`}),`
`,(0,c.jsx)(t.h2,{id:`récapitulatif`,children:`Récapitulatif`}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Décision`}),(0,c.jsx)(`th`,{children:`Choix`}),(0,c.jsx)(`th`,{children:`Pourquoi`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`D1 — Découpage`}),(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`@unicorne/tokens`}),` et `,(0,c.jsx)(t.code,{children:`@unicorne/components`})]}),(0,c.jsx)(`td`,{children:`Les tokens servent sans Lit ni composants`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`D2 — Tokens de composant`}),(0,c.jsxs)(`td`,{children:[`Dans `,(0,c.jsx)(t.code,{children:`@unicorne/tokens`}),` ; la liaison web dans `,(0,c.jsx)(t.code,{children:`@unicorne/components`})]}),(0,c.jsx)(`td`,{children:`Les composants natifs lisent les mêmes tokens`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`D3 — Feuille de page`}),(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`styles.css`}),` sans valeurs, `,(0,c.jsx)(t.code,{children:`tokens.css`}),` à part`]}),(0,c.jsx)(`td`,{children:`Aucune version de tokens figée dans les composants`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`D4 — Versions`}),(0,c.jsx)(`td`,{children:`Une par package ; le nom d'un token est son API`}),(0,c.jsx)(`td`,{children:`Chaque plateforme suit son rythme`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`D5 — Dépôt`}),(0,c.jsxs)(`td`,{children:[`Workspaces de npm, condition `,(0,c.jsx)(t.code,{children:`@unicorne/source`})]}),(0,c.jsx)(`td`,{children:`Un changement, une revue ; aucun build en développement`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`D6 — Plateformes`}),(0,c.jsx)(`td`,{children:`Le resolver comme contrat ; CSS aujourd'hui`}),(0,c.jsx)(`td`,{children:`Une source pour le web, iOS et Android`})]})]})]}),`
`,(0,c.jsx)(t.h2,{id:`conséquences`,children:`Conséquences`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Code :`}),` `,(0,c.jsx)(t.code,{children:`tokensCss()`}),` génère seulement les feuilles qu'on lui donne : `,(0,c.jsx)(t.code,{children:`page`}),` et `,(0,c.jsx)(t.code,{children:`components`}),` sont optionnels. `,(0,c.jsx)(t.code,{children:`cem-plugin`}),` lit le resolver de `,(0,c.jsx)(t.code,{children:`@unicorne/tokens`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Exports :`}),` `,(0,c.jsx)(t.code,{children:`terrazzo-plugin`}),`, `,(0,c.jsx)(t.code,{children:`testing`}),` et les sources DTCG passent dans `,(0,c.jsx)(t.code,{children:`@unicorne/tokens`}),`, avec `,(0,c.jsx)(t.code,{children:`tokens.css`}),`, `,(0,c.jsx)(t.code,{children:`resolver.json`}),` et `,(0,c.jsx)(t.code,{children:`dtcg-sources`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Marques :`}),` elles dépendent des deux packages. Leur resolver référence `,(0,c.jsx)(t.code,{children:`node_modules/@unicorne/tokens/src/…`}),`. Leur feuille importe `,(0,c.jsx)(t.code,{children:`styles.css`}),`, puis `,(0,c.jsx)(t.code,{children:`tokens.css`}),`, puis leur thème.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Documentation :`}),` amendements de l'ADR 0001 (D6) et de l'`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0002-tokens-au-format-dtcg--docs`,children:`ADR 0002`}),` (D2, D7), le guide de marque, `,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-premiers-pas--docs`,children:`Premiers pas`}),`, `,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-r%C3%A9f%C3%A9rence-tokens-et-couches-css--docs`,children:`Tokens et couches CSS`}),`, `,(0,c.jsx)(t.code,{children:`AGENTS.md`}),` et les skills.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`questions-ouvertes`,children:`Questions ouvertes`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Générateurs natifs :`}),` `,(0,c.jsx)(t.code,{children:`@terrazzo/plugin-swift`}),` produit un catalogue d'assets Xcode, et il est expérimental. Aucun plugin Terrazzo pour Android n'est confirmé. Le choix se fait avec les équipes iOS et Android.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Distribution native :`}),` Swift Package Manager, Maven, ou lecture du package npm.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Unités :`}),` les sources utilisent `,(0,c.jsx)(t.code,{children:`rem`}),`, une unité du web. Des sources en `,(0,c.jsx)(t.code,{children:`px`}),`, converties en `,(0,c.jsx)(t.code,{children:`rem`}),` dans la sortie CSS, donneraient le même CSS.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Tokens propres au web :`}),` l'anneau de focus (`,(0,c.jsx)(t.code,{children:`focus-ring`}),`) et les familles de polices génériques (`,(0,c.jsx)(t.code,{children:`sans-serif`}),`).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Contraste :`}),` `,(0,c.jsx)(t.code,{children:`contrastFailures()`}),` mesure le CSS dans un navigateur. Un contrôle des valeurs résolues couvrirait toutes les plateformes.`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Amendement du 13 novembre 2026 :`}),` l'`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0004-plateformes-natives-et-figma--docs`,children:`ADR 0004`}),` tranche les unités (D3), les générateurs natifs (D4) et la distribution native (D6). Les tokens propres au web et le contraste restent ouverts.`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Amendement du 13 novembre 2026 :`}),` l'`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0005-ic%C3%B4nes--docs`,children:`ADR 0005`}),` crée `,(0,c.jsx)(t.code,{children:`@unicorne/icons`}),`, le troisième package du socle. `,(0,c.jsx)(t.code,{children:`@unicorne/components`}),` le déclare en peer dependency, comme `,(0,c.jsx)(t.code,{children:`@unicorne/tokens`}),`.`]})]})}function s(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),r(),i()})))()}l();export{s as default};