import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t}from"./chunk-W22LQPXL-2iraCNOQ.js";import{C as n,S as r,x as i,y as a}from"./iframe-Dk-EjHG6.js";function o(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,ul:`ul`,...n(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(a,{title:`Documentation/ADR/0002 Tokens au format DTCG`}),`
`,(0,c.jsx)(t.h1,{id:`adr-0002--tokens-au-format-dtcg`,children:`ADR 0002 — Tokens au format DTCG`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Statut :`}),` accepté · `,(0,c.jsx)(t.strong,{children:`Date :`}),` 12 novembre 2026`]}),`
`,(0,c.jsx)(t.h2,{id:`contexte`,children:`Contexte`}),`
`,(0,c.jsxs)(t.p,{children:[`L'`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0001-architecture-multi-marque--docs`,children:`ADR 0001`}),` (D4) reporte la production des tokens à un ADR dédié. Il fixe seulement deux contraintes :`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`les composants lisent des custom properties `,(0,c.jsx)(t.code,{children:`--u-*`}),`, sur trois niveaux : primitives, tokens sémantiques, tokens de composant ;`]}),`
`,(0,c.jsx)(t.li,{children:`un thème de marque est une feuille CSS chargée après celle du socle, sans recompiler les composants.`}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[`Avant cet ADR, les tokens sont du CSS écrit à la main. Les tokens de composant vivent dans la feuille de chaque composant. Le thème sombre redéfinit les primitives. Le survol et l'appui sont calculés par `,(0,c.jsx)(t.code,{children:`color-mix()`}),`.`]}),`
`,(0,c.jsx)(t.p,{children:`Les tokens des marques viennent de Figma. L'export depuis Figma reste hors du périmètre de cet ADR. Cet ADR fixe la forme des sources et leur usage dans le socle et chez une marque. Rien n'est publié : les noms des tokens peuvent changer.`}),`
`,(0,c.jsx)(t.h3,{id:`critères-de-décision`,children:`Critères de décision`}),`
`,(0,c.jsxs)(t.ol,{children:[`
`,(0,c.jsx)(t.li,{children:`Un format qu'un outil de design exporte, sans transformation maison.`}),`
`,(0,c.jsx)(t.li,{children:`Les trois niveaux de l'ADR 0001, vérifiés à chaque build.`}),`
`,(0,c.jsx)(t.li,{children:`Une marque change ses valeurs, jamais les noms, et ne recompile pas les composants.`}),`
`,(0,c.jsx)(t.li,{children:`Une marque n'écrit que ce qu'elle change.`}),`
`,(0,c.jsxs)(t.li,{children:[`Le CSS produit reste celui que les composants lisent : des `,(0,c.jsx)(t.code,{children:`var()`}),` en cascade.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d1--format-des-sources`,children:`D1 — Format des sources`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option A — CSS écrit à la main (statu quo).`}),` Aucun outil de design ne l'exporte. Les règles des niveaux ne sont vérifiées par rien.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option B — JSON propre au socle.`}),` Il faut un convertisseur pour chaque outil.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option C — DTCG 2025.10, avec son module Resolver.`}),` Le format est stable depuis octobre 2025. Le resolver décrit les sets et les modifiers : thèmes, modes, variantes. Figma, Tokens Studio, Terrazzo et Style Dictionary le lisent ou l'écrivent.`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Décision : C.`}),` Les sources vivent dans `,(0,c.jsx)(t.code,{children:`tokens/`}),`, publiées avec le package. Une couleur est un objet `,(0,c.jsx)(t.code,{children:`srgb`}),` avec `,(0,c.jsx)(t.code,{children:`components`}),` et `,(0,c.jsx)(t.code,{children:`hex`}),`, la forme qu'exporte Figma.`]}),`
`,(0,c.jsx)(t.h2,{id:`d2--outil-de-génération`,children:`D2 — Outil de génération`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option A — Style Dictionary 5.`}),` C'est l'outil le plus répandu. Sa prise en charge du resolver 2025.10 n'est pas confirmée à la date de cette décision.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option B — Terrazzo 2.`}),` Il prend en charge tout le DTCG 2025.10, resolver compris. Son API de plugin donne les tokens résolus pour chaque combinaison de contextes, et sa transformation CSS sort les alias en `,(0,c.jsx)(t.code,{children:`var()`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option C — Script maison.`}),` Il faudrait réécrire la validation du format et la résolution des alias.`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Décision : B`}),`, avec un plugin du socle (`,(0,c.jsx)(t.code,{children:`plugins/terrazzo-plugin.ts`}),`, exporté en `,(0,c.jsx)(t.code,{children:`my-design-system/terrazzo-plugin`}),`). Le plugin choisit les sélecteurs et les fichiers. Terrazzo lit le format et calcule les valeurs.`]}),`
`,(0,c.jsx)(t.p,{children:`Le plugin lit lui-même le resolver et ses fichiers, pour savoir quel fichier déclare quel token. Terrazzo 2.10 donne le resolver comme source de chaque token, pas son fichier.`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Amendement du 13 novembre 2026 :`}),` les sources et le plugin vivent dans `,(0,c.jsx)(t.code,{children:`@unicorne/tokens`}),`, exporté en `,(0,c.jsx)(t.code,{children:`@unicorne/tokens/terrazzo-plugin`}),` (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0003-packages-tokens-et-composants--docs`,children:`ADR 0003`}),`). `,(0,c.jsx)(t.code,{children:`@unicorne/tokens`}),` génère la feuille de page. `,(0,c.jsx)(t.code,{children:`@unicorne/components`}),` génère les feuilles des composants, depuis le même resolver.`]}),`
`,(0,c.jsx)(t.h2,{id:`d3--les-trois-niveaux-en-dtcg`,children:`D3 — Les trois niveaux en DTCG`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option A — Primitives et sémantiques en DTCG, tokens de composant dans le CSS du composant.`}),` Aucun outillage de plus. Mais les tokens de composant échappent à Figma et au contrôle des niveaux.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option B — Les trois niveaux en DTCG.`}),` Chaque composant a son groupe DTCG. Le plugin génère sa feuille `,(0,c.jsx)(t.code,{children:`:host`}),`. Un plugin de l'analyseur génère sa documentation (`,(0,c.jsx)(t.code,{children:`@cssprop`}),`) depuis les `,(0,c.jsx)(t.code,{children:`$description`}),`.`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Décision : B.`}),` Les tokens de composant peuvent venir de Figma, comme les autres. Le niveau d'un token est le set du resolver qui le déclare : `,(0,c.jsx)(t.code,{children:`primitive`}),`, `,(0,c.jsx)(t.code,{children:`semantic`}),` ou `,(0,c.jsx)(t.code,{children:`component`}),`. Le plugin fait échouer le build quand un token enfreint la règle de son niveau.`]}),`
`,(0,c.jsxs)(t.p,{children:[`La JSDoc d'une classe nomme son groupe : `,(0,c.jsx)(t.code,{children:`@tokens button`}),`. Le plugin `,(0,c.jsx)(t.code,{children:`plugins/cem-plugin.ts`}),` (exporté en `,(0,c.jsx)(t.code,{children:`my-design-system/cem-plugin`}),`) remplit les `,(0,c.jsx)(t.code,{children:`cssProperties`}),` du manifest.`]}),`
`,(0,c.jsx)(t.h2,{id:`d4--où-vivent-les-thèmes-le-survol-et-lappui`,children:`D4 — Où vivent les thèmes, le survol et l'appui`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option A — Dans les primitives (statu quo).`}),` Le thème sombre redéfinit les primitives. Une marque écrit chaque couleur deux fois, dans deux sélecteurs. Le survol reste en `,(0,c.jsx)(t.code,{children:`color-mix()`}),`, que ni le DTCG ni Figma n'expriment.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option B — Dans les sémantiques.`}),` Les primitives sont des palettes par rôle, en pas de clarté, communes aux deux thèmes. Les tokens sémantiques choisissent un pas par thème, survol et appui compris. C'est le modèle de Material 3 et de Primer.`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Décision : B.`}),` Une marque fournit ses palettes avec les mêmes pas, et hérite des deux thèmes. Le survol et l'appui sont des pas plus éloignés du texte : le contraste ne peut qu'augmenter. `,(0,c.jsx)(t.code,{children:`contrastFailures()`}),` vérifie chaque marque dans les deux thèmes.`]}),`
`,(0,c.jsx)(t.h2,{id:`d5--variantes-des-composants`,children:`D5 — Variantes des composants`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option A — Tokens nommés par variante`}),` (`,(0,c.jsx)(t.code,{children:`button.danger.background-color`}),`). La correspondance avec l'attribut se code dans le nom.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option B — Un modifier par attribut`}),` (`,(0,c.jsx)(t.code,{children:`button-variant`}),`), un contexte par valeur (`,(0,c.jsx)(t.code,{children:`danger`}),`). Figma représente les variantes ainsi : des modes d'une collection de variables.`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Décision : B.`}),` Chaque contexte devient une règle `,(0,c.jsx)(t.code,{children:`:host([variant="danger"])`}),`, avec les seuls tokens qu'il change. La configuration du plugin associe chaque modifier à son attribut.`]}),`
`,(0,c.jsx)(t.h2,{id:`d6--sortie-générée`,children:`D6 — Sortie générée`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option A — Générée au build, non commitée.`}),` Vitest et Storybook dépendraient d'une étape de plus. Une revue ne verrait pas les valeurs changer.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option B — Générée et commitée`}),`, comme `,(0,c.jsx)(t.code,{children:`custom-elements.json`}),`. `,(0,c.jsx)(t.code,{children:`npm run tokens:check`}),` échoue si elle diffère des sources.`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Décision : B`}),` pour le socle. ACME génère sa sortie à son build et ne la commite pas : seules ses sources servent d'exemple.`]}),`
`,(0,c.jsx)(t.h2,{id:`d7--parcours-dune-marque`,children:`D7 — Parcours d'une marque`}),`
`,(0,c.jsxs)(t.p,{children:[`Une marque écrit son propre resolver. Il référence les fichiers du socle (`,(0,c.jsx)(t.code,{children:`node_modules/my-design-system/tokens/…`}),`), puis les siens, dans les mêmes sets. Ses fichiers viennent après ceux du socle : ses valeurs gagnent.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Le plugin de la marque ne sort que les tokens de ses fichiers (option `,(0,c.jsx)(t.code,{children:`emit`}),`). Les feuilles du socle portent les autres.`]}),`
`,(0,c.jsx)(t.li,{children:`Un token que la marque change dans un contexte sort aussi dans les autres contextes qui le changent. Sinon, sa valeur unique, dans la couche de la marque, l'emporterait sur la valeur sombre du socle.`}),`
`,(0,c.jsxs)(t.li,{children:[`Les tokens de la marque vont dans `,(0,c.jsx)(t.code,{children:`u.tokens.brand`}),`. La marque importe sa feuille après celle du socle.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Un composant propre à la marque prend le préfixe de la marque : `,(0,c.jsx)(t.code,{children:`--acme-card-padding`}),`.`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Amendement du 13 novembre 2026 :`}),` les fichiers du socle sont dans `,(0,c.jsx)(t.code,{children:`node_modules/@unicorne/tokens/src/…`}),`. La marque importe sa feuille après `,(0,c.jsx)(t.code,{children:`@unicorne/tokens/tokens.css`}),`.`]}),`
`,(0,c.jsxs)(t.p,{children:[`Une déclaration `,(0,c.jsx)(t.code,{children:`@layer u.tokens.base, u.tokens.brand;`}),` dans le socle rendrait l'ordre d'import indifférent. Elle a été retirée : Lightning CSS la découpe à la minification, puis postcss-import en remonte une partie quand une marque bundle la feuille. La marque perdait alors contre le socle (voir `,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-explication-architecture-css--docs`,children:`Architecture CSS`}),`).`]}),`
`,(0,c.jsx)(t.h2,{id:`récapitulatif`,children:`Récapitulatif`}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Décision`}),(0,c.jsx)(`th`,{children:`Choix`}),(0,c.jsx)(`th`,{children:`Pourquoi`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`D1 — Format`}),(0,c.jsx)(`td`,{children:`DTCG 2025.10 et son resolver`}),(0,c.jsx)(`td`,{children:`Le format d'échange des outils de design, Figma compris`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`D2 — Outil`}),(0,c.jsx)(`td`,{children:`Terrazzo, avec un plugin du socle`}),(0,c.jsx)(`td`,{children:`Prise en charge complète du resolver ; le socle garde la main sur le CSS`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`D3 — Niveaux`}),(0,c.jsx)(`td`,{children:`Les trois en DTCG, vérifiés au build`}),(0,c.jsx)(`td`,{children:`Une source pour tous les tokens ; la règle des niveaux tient face à un export`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`D4 — Thèmes`}),(0,c.jsx)(`td`,{children:`Palettes communes aux deux thèmes, thèmes dans les sémantiques`}),(0,c.jsxs)(`td`,{children:[`Une marque n'écrit pas de valeur sombre ; aucun `,(0,c.jsx)(t.code,{children:`color-mix()`})]})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`D5 — Variantes`}),(0,c.jsx)(`td`,{children:`Un modifier par attribut`}),(0,c.jsx)(`td`,{children:`La forme des modes de Figma`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`D6 — Sortie`}),(0,c.jsx)(`td`,{children:`CSS généré et commité`}),(0,c.jsx)(`td`,{children:`Changements visibles en revue ; aucune étape de plus pour les tests`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`D7 — Marque`}),(0,c.jsx)(`td`,{children:`Resolver de la marque sur les fichiers du socle ; sortie limitée aux siens`}),(0,c.jsx)(`td`,{children:`La marque n'écrit et ne publie que ce qu'elle change`})]})]})]}),`
`,(0,c.jsx)(t.h2,{id:`conséquences`,children:`Conséquences`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Noms :`}),` les tokens sémantiques changent de nom (`,(0,c.jsx)(t.code,{children:`--u-color-action-bg`}),` devient `,(0,c.jsx)(t.code,{children:`--u-color-action-background`}),`). `,(0,c.jsx)(t.code,{children:`--u-button-border`}),` disparaît. `,(0,c.jsx)(t.code,{children:`--u-button-transition-timing-function`}),` et les tokens `,(0,c.jsx)(t.code,{children:`--acme-card-*`}),` de mise en page apparaissent.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Navigateurs :`}),` le socle n'utilise plus `,(0,c.jsx)(t.code,{children:`color-mix()`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Outillage :`}),` Terrazzo en devDependency, et en peer dependency optionnelle pour les marques. Deux exports de plus : `,(0,c.jsx)(t.code,{children:`terrazzo-plugin`}),` et `,(0,c.jsx)(t.code,{children:`cem-plugin`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Documentation :`}),` `,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-r%C3%A9f%C3%A9rence-tokens-et-couches-css--docs`,children:`Tokens et couches CSS`}),`, `,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-explication-architecture-css--docs`,children:`Architecture CSS`}),`, le guide de marque, et le skill `,(0,c.jsx)(t.code,{children:`design-tokens`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`questions-ouvertes`,children:`Questions ouvertes`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Export Figma :`}),` API REST des variables (plan Enterprise) ou plugin (Tokens Studio, export natif). Le resolver doit garder ses sets et modifiers, ou l'export doit les produire.
`,(0,c.jsx)(t.strong,{children:`Amendement du 13 novembre 2026 :`}),` l'`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0004-plateformes-natives-et-figma--docs`,children:`ADR 0004`}),` (D2) tranche cette question. Git est la source, et Figma reçoit les tokens. Une valeur venue de Figma arrive par une PR.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Bug de postcss-import :`}),` il remonte les `,(0,c.jsx)(t.code,{children:`@layer`}),` sans bloc qui suivent un bloc `,(0,c.jsx)(t.code,{children:`@layer`}),`. Corrigé en amont, il permettrait de déclarer les sous-couches dans `,(0,c.jsx)(t.code,{children:`order.css`}),`. Le même bug inverse `,(0,c.jsx)(t.code,{children:`u.utilities`}),` et `,(0,c.jsx)(t.code,{children:`u.shame`}),`, vide, dans le bundle d'une marque.`]}),`
`]})]})}function s(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),r(),i()})))()}l();export{s as default};