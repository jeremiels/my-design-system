import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t}from"./chunk-W22LQPXL-2iraCNOQ.js";import{C as n,S as r,x as i,y as a}from"./iframe-Dk-EjHG6.js";function o(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...n(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(a,{title:`Documentation/ADR/0045 Corrections de check`}),`
`,(0,c.jsx)(t.h1,{id:`adr-0045--corrections-de-check`,children:`ADR 0045 — Corrections de check`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Statut :`}),` accepté · `,(0,c.jsx)(t.strong,{children:`Date :`}),` 22 novembre 2026`]}),`
`,(0,c.jsx)(t.h2,{id:`contexte`,children:`Contexte`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`check`}),` signale une valeur brute qu'un token porte, et donne le token (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0043-tokens-v%C3%A9rifi%C3%A9s-dans-le-css--docs`,children:`ADR 0043`}),`). Une application qui adopte le design system en compte des centaines : `,(0,c.jsx)(t.code,{children:`padding: 16px`}),` devient `,(0,c.jsx)(t.code,{children:`padding: var(--u-spacing-md)`}),`, un par un.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Le remplacement est mécanique quand un seul token porte la valeur.`}),`
`,(0,c.jsx)(t.li,{children:`Il change ce que la page montre quand le token suit un contexte : une couleur en thème sombre, une durée en mouvement réduit. C'est voulu, mais une personne relit.`}),`
`,(0,c.jsx)(t.li,{children:`Quand deux tokens portent la valeur, l'intention décide. Aucun outil ne la connaît.`}),`
`,(0,c.jsxs)(t.li,{children:[`Un agent qui écrit du CSS appelle `,(0,c.jsx)(t.code,{children:`check_markup`}),`. Il réécrit lui-même chaque valeur.`]}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`ce-qui-existe`,children:`Ce qui existe`}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Outil`}),(0,c.jsx)(`th`,{children:`Corrections`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`ESLint`}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[`Une règle donne un `,(0,c.jsx)(t.code,{children:`fix`}),`, que `,(0,c.jsx)(t.code,{children:`--fix`}),` applique, ou une suggestion, qu'un éditeur propose.
Une suggestion sert quand la correction peut changer le comportement, ou quand plusieurs
sont valides. `,(0,c.jsx)(t.code,{children:`--fix`}),` repasse jusqu'à 10 fois ; deux corrections qui se chevauchent ne
s'appliquent pas dans la même passe.`]})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Biome`}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[`Une correction sûre ne change pas le sens du code : `,(0,c.jsx)(t.code,{children:`--write`}),` l'applique. Une correction non
sûre peut le changer : `,(0,c.jsx)(t.code,{children:`--write --unsafe`}),` l'applique, et une personne relit.`]})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Stylelint`}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`--fix`}),` applique les corrections des règles qui en ont, en passes, jusqu'à 10. Aucune
distinction entre sûre et non sûre.`]})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsxs)(`td`,{children:[`Primer (`,(0,c.jsx)(t.code,{children:`primer/spacing`}),`)`]}),(0,c.jsx)(`td`,{children:`Corrige une marge ou un padding quand une variable a la même valeur.`})]})]})]}),`
`,(0,c.jsx)(t.h2,{id:`d1--une-correction-par-problème-sûre-ou-non`,children:`D1 — Une correction par problème, sûre ou non`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option A — Aucune correction.`}),` Les messages donnent le token ; l'application le recopie.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[`Option B — Des corrections, toutes appliquées par `,(0,c.jsx)(t.code,{children:`--fix`}),`.`]}),` Une couleur change en thème sombre sans relecture.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option C — Des corrections sûres et non sûres`}),`, comme Biome.`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:(0,c.jsx)(t.strong,{children:`Décision : C.`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Un diagnostic porte sa correction : un intervalle du texte et son remplacement, sûr ou non.`}),`
`,(0,c.jsx)(t.li,{children:`Une correction est sûre quand la page reste la même dans chaque contexte : le token a la même valeur en thème clair et sombre, et avec le mouvement réduit.`}),`
`,(0,c.jsx)(t.li,{children:`Une correction est non sûre quand le token suit un contexte : une couleur, une durée.`}),`
`,(0,c.jsxs)(t.li,{children:[`Il n'y a aucune correction quand plusieurs tokens conviennent : `,(0,c.jsx)(t.code,{children:`#fff`}),` dans `,(0,c.jsx)(t.code,{children:`color`}),` est le texte de quatre fonds.`]}),`
`]}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Règle`}),(0,c.jsx)(`th`,{children:`Correction`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`raw-value`}),`, une dimension, une graisse, une ombre`]}),(0,c.jsx)(`td`,{children:`Le seul token de la famille qui porte la valeur : sûre`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`raw-value`}),`, une durée`]}),(0,c.jsx)(`td`,{children:`Le seul token qui porte la valeur : non sûre, il vaut 0 en mouvement réduit`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`raw-value`}),`, une couleur`]}),(0,c.jsx)(`td`,{children:`Le seul token du rôle de la propriété qui porte la couleur : non sûre`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`primitive-token`})}),(0,c.jsx)(`td`,{children:`Le seul token sémantique alias de la primitive : non sûre`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`unknown-token`}),`, `,(0,c.jsx)(t.code,{children:`unknown-icon`}),`, les règles du markup`]}),(0,c.jsx)(`td`,{children:`Aucune : le nom voulu reste une supposition`})]})]})]}),`
`,(0,c.jsx)(t.h2,{id:`d2--appliquer-les-corrections`,children:`D2 — Appliquer les corrections`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`check --fix`}),` écrit les corrections sûres dans les fichiers. `,(0,c.jsx)(t.code,{children:`check --fix --unsafe`}),` écrit aussi les autres.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`fixMarkup()`}),` repasse jusqu'à 10 fois, comme ESLint : deux corrections qui se chevauchent attendent la passe suivante.`]}),`
`,(0,c.jsx)(t.li,{children:`La commande donne le nombre de problèmes corrigés, puis ceux qui restent.`}),`
`,(0,c.jsxs)(t.li,{children:[`Chaque diagnostic montre sa correction : `,(0,c.jsx)(t.code,{children:`[fix]`}),` ou `,(0,c.jsx)(t.code,{children:`[unsafe fix]`}),`. Le décompte final les compte.`]}),`
`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{children:"src/app.css:2:3 warning `16px` in padding: use `var(--u-spacing-md)`. (raw-value) [fix]\nsrc/app.css:3:3 warning `150ms` in transition: use `var(--u-motion-duration-fast)`. (raw-value) [unsafe fix]\n0 errors, 2 warnings. Fixes: 1 safe, 1 unsafe.\n"})}),`
`,(0,c.jsx)(t.h2,{id:`d3--le-serveur-rend-le-texte-corrigé`,children:`D3 — Le serveur rend le texte corrigé`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`check_markup`}),` prend `,(0,c.jsx)(t.code,{children:`fix: "safe"`}),` ou `,(0,c.jsx)(t.code,{children:`fix: "all"`}),`. Il rend le texte corrigé, puis les problèmes qui restent.`]}),`
`,(0,c.jsx)(t.li,{children:`Le serveur n'écrit aucun fichier : l'agent écrit le texte rendu.`}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`conséquences`,children:`Conséquences`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[(0,c.jsx)(t.code,{children:`@unicorne/catalog`}),` :`]}),` `,(0,c.jsx)(t.code,{children:`Fix`}),` et `,(0,c.jsx)(t.code,{children:`Diagnostic.fix`}),`, `,(0,c.jsx)(t.code,{children:`CssDeclaration.valueStart`}),`, `,(0,c.jsx)(t.code,{children:`fixMarkup()`}),` et `,(0,c.jsx)(t.code,{children:`applyFixes()`}),`. Les trois règles CSS donnent leur correction.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Commande :`}),` `,(0,c.jsx)(t.code,{children:`check --fix [--unsafe]`}),`. `,(0,c.jsx)(t.strong,{children:`Serveur :`}),` `,(0,c.jsx)(t.code,{children:`fix`}),` de `,(0,c.jsx)(t.code,{children:`check_markup`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`ACME :`}),` son test corrige un fichier CSS.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Limites :`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Un attribut `,(0,c.jsx)(t.code,{children:`style`}),` et une valeur avec un commentaire ne se corrigent pas : leur position dans le fichier n'est pas connue.`]}),`
`,(0,c.jsx)(t.li,{children:`Les règles du markup n'ont pas de correction.`}),`
`]}),`
`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`questions-ouvertes`,children:`Questions ouvertes`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Suggestions :`}),` un nom proche pour `,(0,c.jsx)(t.code,{children:`unknown-token`}),` ou `,(0,c.jsx)(t.code,{children:`unknown-icon`}),`, proposé à l'agent sans être appliqué, comme une suggestion d'ESLint.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Éditeur :`}),` les corrections dans un serveur de langage (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0039-outils-de-documentation--docs`,children:`ADR 0039`}),`).`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`sources`,children:`Sources`}),`
`,(0,c.jsx)(t.p,{children:`Consultées le 22 novembre 2026.`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://eslint.org/docs/latest/extend/custom-rules`,rel:`nofollow`,children:`Custom Rules`}),` (ESLint) : `,(0,c.jsx)(t.code,{children:`fix`}),`, suggestions, corrections en conflit, passes.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://biomejs.dev/linter/#safe-fixes`,rel:`nofollow`,children:`Linter`}),` (Biome) : corrections sûres et non sûres, `,(0,c.jsx)(t.code,{children:`--write`}),` et `,(0,c.jsx)(t.code,{children:`--unsafe`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://stylelint.io/user-guide/options#fix`,rel:`nofollow`,children:`Options`}),` et `,(0,c.jsx)(t.a,{href:`https://stylelint.io/developer-guide/rules`,rel:`nofollow`,children:`Writing rules`}),` (Stylelint) : `,(0,c.jsx)(t.code,{children:`--fix`}),`, passes.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://raw.githubusercontent.com/primer/stylelint-config/main/plugins/spacing.js`,rel:`nofollow`,children:`spacing.js`}),` (Primer) : correction d'une marge ou d'un padding.`]}),`
`]})]})}function s(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),r(),i()})))()}l();export{s as default};