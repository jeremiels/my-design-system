import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t}from"./chunk-W22LQPXL-2iraCNOQ.js";import{C as n,S as r,x as i,y as a}from"./iframe-Dk-EjHG6.js";function o(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...n(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(a,{title:`Documentation/ADR/0048 Templates Lit dans check`}),`
`,(0,c.jsx)(t.h1,{id:`adr-0048--templates-lit-dans-check`,children:`ADR 0048 — Templates Lit dans check`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Statut :`}),` accepté · `,(0,c.jsx)(t.strong,{children:`Date :`}),` 22 novembre 2026`]}),`
`,(0,c.jsx)(t.h2,{id:`contexte`,children:`Contexte`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`check`}),` lit le HTML, les fichiers Vue et le CSS (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0039-outils-de-documentation--docs`,children:`ADR 0039`}),`, `,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0043-tokens-v%C3%A9rifi%C3%A9s-dans-le-css--docs`,children:`ADR 0043`}),`). Il ne lit pas le markup écrit en Lit : les templates `,(0,c.jsx)(t.code,{children:`html`}),` et `,(0,c.jsx)(t.code,{children:`css`}),` d'un fichier TypeScript ou JavaScript.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Les stories du socle, les composants d'une marque et une application écrite en Lit écrivent leur markup dans ces templates.`}),`
`,(0,c.jsx)(t.li,{children:`Les ADR 0039, 0040, 0043 et 0047 laissaient cette question ouverte.`}),`
`,(0,c.jsxs)(t.li,{children:[`Un template contient des expressions : `,(0,c.jsx)(t.code,{children:"${…}"}),` dans une valeur, une propriété, un événement, un enfant, et à la place d'une balise avec `,(0,c.jsx)(t.code,{children:`lit/static-html.js`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`ce-qui-existe`,children:`Ce qui existe`}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Outil`}),(0,c.jsx)(`th`,{children:`Comment il lit un template`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`lit-analyzer 2.0.3`}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[`Un plugin du compilateur TypeScript. Il lit les composants par web-component-analyzer et
`,(0,c.jsx)(t.code,{children:`HTMLElementTagNameMap`}),`, et vérifie le CSS par vscode-css-languageservice. Aucune règle
d'usage, aucun design system de marque.`]})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`eslint-plugin-lit 2.3.1`}),(0,c.jsx)(`td`,{children:(0,c.jsx)(t.p,{children:`Il remplace chaque expression par un marqueur, puis lit le template avec parse5. Ses règles
portent sur le HTML et les liaisons, pas sur un design system.`})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Lit`}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[`Une expression va dans un enfant, une valeur d'attribut, une propriété (`,(0,c.jsx)(t.code,{children:`.`}),`), un attribut
booléen (`,(0,c.jsx)(t.code,{children:`?`}),`), un écouteur (`,(0,c.jsx)(t.code,{children:`@`}),`) ou un élément. Pas dans un nom de balise ou d'attribut,
sauf avec `,(0,c.jsx)(t.code,{children:`literal`}),` et `,(0,c.jsx)(t.code,{children:`unsafeStatic`}),`. Un template `,(0,c.jsx)(t.code,{children:`css`}),` n'accepte que du `,(0,c.jsx)(t.code,{children:`css`}),` ou des
nombres.`]})})]})]})]}),`
`,(0,c.jsx)(t.h2,{id:`d1--lire-un-template-sans-le-compilateur`,children:`D1 — Lire un template sans le compilateur`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option A — Le compilateur TypeScript`}),`, comme lit-analyzer. `,(0,c.jsx)(t.code,{children:`@unicorne/catalog`}),` en dépend alors, avec toute application qui lance `,(0,c.jsx)(t.code,{children:`check`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option B — Un lecteur des littéraux de gabarit, et des marqueurs`}),`, comme eslint-plugin-lit : il trouve chaque template `,(0,c.jsx)(t.code,{children:`html`}),` et `,(0,c.jsx)(t.code,{children:`css`}),`, et remplace chaque expression.`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:(0,c.jsx)(t.strong,{children:`Décision : B.`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`scriptTemplates()`}),` parcourt le fichier : chaînes, commentaires, expressions régulières et littéraux de gabarit, imbriqués compris. Il garde les templates dont la balise est `,(0,c.jsx)(t.code,{children:`html`}),` ou `,(0,c.jsx)(t.code,{children:`css`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Chaque expression devient un marqueur de la même longueur : `,(0,c.jsx)(t.code,{children:"${____}"}),` dans un template `,(0,c.jsx)(t.code,{children:`html`}),`, `,(0,c.jsx)(t.code,{children:`/*__*/`}),` dans un template `,(0,c.jsx)(t.code,{children:`css`}),`. Les positions du fichier restent justes, pour un diagnostic, une correction ou une suggestion.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Un template imbriqué, comme celui d'un `,(0,c.jsx)(t.code,{children:`map()`}),`, se lit à part.`]}),`
`]}),`
`,(0,c.jsxs)(t.h2,{id:`d2--ce-que-check-fait-dun-marqueur`,children:[`D2 — Ce que `,(0,c.jsx)(t.code,{children:`check`}),` fait d'un marqueur`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Une valeur liée (`,(0,c.jsx)(t.code,{children:'variant="${v}"'}),`, `,(0,c.jsx)(t.code,{children:".variant=${v}"}),`) est une liaison : sa valeur ne se vérifie pas.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Une expression d'élément (`,(0,c.jsx)(t.code,{children:"<div ${ref(box)}>"}),`) n'est pas un attribut.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Une balise dynamique (`,(0,c.jsx)(t.code,{children:"<${tag}>"}),`) n'est pas un élément : `,(0,c.jsx)(t.code,{children:`check`}),` ne la lit pas.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Dans un template `,(0,c.jsx)(t.code,{children:`css`}),`, une expression devient un commentaire : la déclaration qui la contient ne se vérifie pas.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d3--les-fichiers-lus`,children:`D3 — Les fichiers lus`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`check`}),` lit les fichiers `,(0,c.jsx)(t.code,{children:`.ts`}),`, `,(0,c.jsx)(t.code,{children:`.mts`}),`, `,(0,c.jsx)(t.code,{children:`.cts`}),`, `,(0,c.jsx)(t.code,{children:`.tsx`}),`, `,(0,c.jsx)(t.code,{children:`.js`}),`, `,(0,c.jsx)(t.code,{children:`.mjs`}),`, `,(0,c.jsx)(t.code,{children:`.cjs`}),` et `,(0,c.jsx)(t.code,{children:`.jsx`}),` d'un dossier, sauf les fichiers de déclaration (`,(0,c.jsx)(t.code,{children:`.d.ts`}),`).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`check_markup`}),` lit un script quand son `,(0,c.jsx)(t.code,{children:`file`}),` en a l'extension.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Les corrections et les suggestions s'appliquent dans le fichier, comme pour le HTML (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0045-corrections-de-check--docs`,children:`ADR 0045`}),`, `,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0047-suggestions-de-check--docs`,children:`ADR 0047`}),`).`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d4--ce-que-la-première-lecture-du-socle-a-changé`,children:`D4 — Ce que la première lecture du socle a changé`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`unicorne check packages/components/src`}),` lit les stories et les feuilles des composants du socle. Trois règles signalaient du code voulu :`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Couleurs forcées :`}),` une feuille écrit des couleurs système et des épaisseurs brutes sous `,(0,c.jsx)(t.code,{children:`@media (forced-colors: active)`}),`. `,(0,c.jsx)(t.code,{children:`raw-value`}),` ne lit plus ces blocs.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[`Repli d'un `,(0,c.jsx)(t.code,{children:`var()`}),` :`]}),` `,(0,c.jsx)(t.code,{children:`var(--u-modal-backdrop-color, hsl(…))`}),` donne une couleur à `,(0,c.jsx)(t.code,{children:`::backdrop`}),`, qui n'hérite de rien avant Chrome 122, Firefox 120 et Safari 17.4. `,(0,c.jsx)(t.code,{children:`raw-value`}),` ne lit plus la couleur de repli d'un `,(0,c.jsx)(t.code,{children:`var()`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Événement qui remonte :`}),` `,(0,c.jsx)(t.code,{children:`u-tag-group`}),` écoute le `,(0,c.jsx)(t.code,{children:`u-remove`}),` de ses `,(0,c.jsx)(t.code,{children:`u-tag`}),`. `,(0,c.jsx)(t.code,{children:`unknown-event`}),` ne signale plus un événement qu'un composant du design system émet.`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[`Il reste 21 avertissements dans les stories : des espaces bruts dans des attributs `,(0,c.jsx)(t.code,{children:`style`}),`, et des `,(0,c.jsx)(t.code,{children:`spinner`}),` sans `,(0,c.jsx)(t.code,{children:`label`}),`.`]}),`
`,(0,c.jsx)(t.h2,{id:`conséquences`,children:`Conséquences`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[(0,c.jsx)(t.code,{children:`@unicorne/catalog`}),` :`]}),` `,(0,c.jsx)(t.code,{children:`templates.ts`}),` (`,(0,c.jsx)(t.code,{children:`scriptTemplates()`}),`, `,(0,c.jsx)(t.code,{children:`positionOf()`}),`), `,(0,c.jsx)(t.code,{children:`checkHtml()`}),` pour une région d'un fichier, l'option `,(0,c.jsx)(t.code,{children:`column`}),` de `,(0,c.jsx)(t.code,{children:`checkCss()`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Commande :`}),` `,(0,c.jsx)(t.code,{children:`check`}),` lit les scripts d'un dossier.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`ACME :`}),` son test vérifie un template Lit, avec la suggestion d'une balise.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Limites :`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Un template dont la balise a un autre nom (`,(0,c.jsx)(t.code,{children:`const h = html`}),`) n'est pas lu.`]}),`
`,(0,c.jsx)(t.li,{children:`Une expression régulière après un mot que le lecteur ne connaît pas peut passer pour une division. Le lecteur peut alors mal lire la suite du fichier.`}),`
`,(0,c.jsx)(t.li,{children:`Une valeur calculée en TypeScript, avant le template, n'est pas connue.`}),`
`]}),`
`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`questions-ouvertes`,children:`Questions ouvertes`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Stories du socle :`}),` lancer `,(0,c.jsx)(t.code,{children:`check`}),` sur les stories dans la CI, une fois leurs avertissements corrigés.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`sources`,children:`Sources`}),`
`,(0,c.jsx)(t.p,{children:`Consultées le 22 novembre 2026.`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://github.com/runem/lit-analyzer`,rel:`nofollow`,children:`README`}),` et `,(0,c.jsx)(t.a,{href:`https://raw.githubusercontent.com/runem/lit-analyzer/master/docs/readme/rules.md`,rel:`nofollow`,children:`rules`}),` (lit-analyzer) : analyse, métadonnées des composants, règles.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://github.com/43081j/eslint-plugin-lit`,rel:`nofollow`,children:`README`}),` et `,(0,c.jsx)(t.a,{href:`https://raw.githubusercontent.com/43081j/eslint-plugin-lit/master/src/template-analyzer.ts`,rel:`nofollow`,children:`template-analyzer.ts`}),` (eslint-plugin-lit) : parse5, marqueurs.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://lit.dev/docs/templates/expressions/`,rel:`nofollow`,children:`Expressions`}),` et `,(0,c.jsx)(t.a,{href:`https://lit.dev/docs/components/styles/`,rel:`nofollow`,children:`Styles`}),` (Lit) : positions des expressions, `,(0,c.jsx)(t.code,{children:`literal`}),`, `,(0,c.jsx)(t.code,{children:`unsafeStatic`}),`, expressions d'un `,(0,c.jsx)(t.code,{children:`css`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),r(),i()})))()}l();export{s as default};