import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t}from"./chunk-W22LQPXL-2iraCNOQ.js";import{C as n,S as r,x as i,y as a}from"./iframe-Dk-EjHG6.js";function o(e){let t={a:`a`,code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...n(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(a,{title:`Documentation/ADR/0040 Règles d'usage vérifiées`}),`
`,(0,c.jsx)(t.h1,{id:`adr-0040--règles-dusage-vérifiées`,children:`ADR 0040 — Règles d'usage vérifiées`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Statut :`}),` accepté · `,(0,c.jsx)(t.strong,{children:`Date :`}),` 22 novembre 2026`]}),`
`,(0,c.jsx)(t.h2,{id:`contexte`,children:`Contexte`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`check`}),` et `,(0,c.jsx)(t.code,{children:`check_markup`}),` vérifient le markup contre l'API : balises, attributs, valeurs, événements et slots (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0039-outils-de-documentation--docs`,children:`ADR 0039`}),`). Les règles d'usage vivent dans les documents DSDS, que seules les personnes et les agents lisent.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`17 composants sur 56 ont un document DSDS. Pour les autres, un agent ne reçoit que l'API.`}),`
`,(0,c.jsxs)(t.li,{children:[`Certaines règles se lisent dans le markup : une modale sans `,(0,c.jsx)(t.code,{children:`label`}),`, un bouton sans nom, un `,(0,c.jsx)(t.code,{children:`radio`}),` hors de son `,(0,c.jsx)(t.code,{children:`radio-group`}),`, un `,(0,c.jsx)(t.code,{children:`u-button`}),` dans un `,(0,c.jsx)(t.code,{children:`<a>`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Le schéma DSDS prévoit ce lien. Le champ `,(0,c.jsx)(t.code,{children:`checks`}),` d'une règle pointe vers ce qui la vérifie : un test, une règle de lint (`,(0,c.jsx)(t.code,{children:`role: lint-rule`}),`) ou une évaluation d'agent.`]}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`ce-qui-existe`,children:`Ce qui existe`}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Outil`}),(0,c.jsx)(`th`,{children:`Ce qu'il vérifie`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`eslint-plugin-primer-react`}),` (GitHub)`]}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[`Des règles écrites par composant : `,(0,c.jsx)(t.code,{children:`direct-slot-children`}),` (un sous-composant, enfant direct
de son parent), `,(0,c.jsx)(t.code,{children:`a11y-tooltip-interactive-trigger`}),` (le déclencheur d'une infobulle est
interactif). Dans du JSX.`]})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`axe-core (Deque)`}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`aria-required-parent`}),` et `,(0,c.jsx)(t.code,{children:`aria-required-children`}),` : un rôle dans son parent. Sur le DOM
rendu, pas sur le markup.`]})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`lit-analyzer`})}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[`L'API dans les templates de Lit : `,(0,c.jsx)(t.code,{children:`no-unknown-attribute`}),`, `,(0,c.jsx)(t.code,{children:`no-unknown-event`}),`,
`,(0,c.jsx)(t.code,{children:`no-incompatible-type-binding`}),`. Aucune règle d'usage.`]})})]})]})]}),`
`,(0,c.jsx)(t.p,{children:`Primer écrit le code d'une règle par composant. Le socle veut qu'une marque ajoute une règle à son composant sans écrire de code.`}),`
`,(0,c.jsx)(t.h2,{id:`d1--un-document-dsds-par-composant`,children:`D1 — Un document DSDS par composant`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Chacun des 56 composants a son document, sous-composants compris : `,(0,c.jsx)(t.code,{children:`radio`}),`, `,(0,c.jsx)(t.code,{children:`tab`}),`, `,(0,c.jsx)(t.code,{children:`table-cell`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Un sous-composant a ses propres règles : `,(0,c.jsx)(t.code,{children:`check`}),` les applique à ses éléments, et `,(0,c.jsx)(t.code,{children:`get_component radio`}),` les donne à un agent.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Le test de `,(0,c.jsx)(t.code,{children:`@unicorne/catalog`}),` vérifie qu'aucun composant du socle n'en manque.`]}),`
`]}),`
`,(0,c.jsxs)(t.h2,{id:`d2--une-règle-dusage-active-une-règle-de-check`,children:[`D2 — Une règle d'usage active une règle de `,(0,c.jsx)(t.code,{children:`check`})]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[`Option A — Une règle de `,(0,c.jsx)(t.code,{children:`check`}),` par composant, dans le code`]}),`, comme Primer. La règle et son énoncé vivent dans deux fichiers.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[`Option B — La règle d'usage nomme une règle générique de `,(0,c.jsx)(t.code,{children:`check`}),`, et lui donne ses options.`]}),` La règle et son énoncé vivent dans le document DSDS.`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:(0,c.jsx)(t.strong,{children:`Décision : B.`})}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-yaml`,children:`- level: must
  statement: "Donnez au champ un \`label\` : il s'affiche, et nomme le contrôle."
  checks:
    - href: npm:@unicorne/catalog#required-attribute
      role: lint-rule
  checkedBy: automated
  $extensions:
    dev.unicorne:
      check:
        attributes: [label]
`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Le fragment du pointeur `,(0,c.jsx)(t.code,{children:`lint-rule`}),` nomme la règle. `,(0,c.jsx)(t.code,{children:`$extensions`}),` donne ses options, sous l'espace de noms du socle.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Une marque active une règle dans ses propres documents, sans code : ACME exige le `,(0,c.jsx)(t.code,{children:`heading`}),` de sa carte.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Une règle de code reste possible : `,(0,c.jsx)(t.code,{children:`rules`}),` de `,(0,c.jsx)(t.code,{children:`extendDocs()`}),` (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0039-outils-de-documentation--docs`,children:`ADR 0039`}),`, D5).`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d3--cinq-règles-génériques`,children:`D3 — Cinq règles génériques`}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Règle`}),(0,c.jsx)(`th`,{children:`Options`}),(0,c.jsx)(`th`,{children:`Elle signale`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`required-attribute`})}),(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`attributes`})}),(0,c.jsxs)(`td`,{children:[`Aucun de ces attributs, ou un attribut vide : le `,(0,c.jsx)(t.code,{children:`label`}),` d'un champ.`]})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`accessible-name`})}),(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`attributes`})}),(0,c.jsx)(`td`,{children:`Ni texte, ni l'un de ces attributs : un bouton qui ne montre qu'une icône.`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`required-parent`})}),(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`components`})}),(0,c.jsxs)(`td`,{children:[`Un parent direct qui n'est pas l'un de ces composants : un `,(0,c.jsx)(t.code,{children:`radio`}),` dans un `,(0,c.jsx)(t.code,{children:`div`}),`.`]})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`forbidden-ancestor`})}),(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`elements`}),`, `,(0,c.jsx)(t.code,{children:`components`})]}),(0,c.jsxs)(`td`,{children:[`Un ancêtre interdit : un `,(0,c.jsx)(t.code,{children:`button`}),` dans un `,(0,c.jsx)(t.code,{children:`<a>`}),`, un champ dans un `,(0,c.jsx)(t.code,{children:`<label>`}),`.`]})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`allowed-children`})}),(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`elements`}),`, `,(0,c.jsx)(t.code,{children:`components`})]}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[`Un enfant du slot par défaut hors de cette liste : un `,(0,c.jsx)(t.code,{children:`u-button`}),` en déclencheur de
`,(0,c.jsx)(t.code,{children:`tooltip`}),`.`]})})]})]})]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`elements`}),` nomme des éléments HTML, `,(0,c.jsx)(t.code,{children:`components`}),` des composants. Une marque reçoit ses balises : `,(0,c.jsx)(t.code,{children:`acme-radio-group`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Un attribut se lit sous toutes ses formes : `,(0,c.jsx)(t.code,{children:`label="…"`}),`, `,(0,c.jsx)(t.code,{children:`:label`}),` de Vue, `,(0,c.jsx)(t.code,{children:`.label`}),` de Lit.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d4--le-diagnostic-cite-la-règle`,children:`D4 — Le diagnostic cite la règle`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Une règle `,(0,c.jsx)(t.code,{children:`must`}),` ou `,(0,c.jsx)(t.code,{children:`must-not`}),` donne une erreur, `,(0,c.jsx)(t.code,{children:`should`}),` ou `,(0,c.jsx)(t.code,{children:`should-not`}),` un avertissement. Une règle `,(0,c.jsx)(t.code,{children:`may`}),` ne vérifie rien.`]}),`
`,(0,c.jsx)(t.li,{children:`Le diagnostic porte l'énoncé de la règle d'usage, dans la vue de la marque. La commande l'écrit sous la ligne du problème.`}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`show`}),` et `,(0,c.jsx)(t.code,{children:`get_component`}),` marquent chaque règle vérifiée : `,(0,c.jsx)(t.em,{children:`Checked by check_markup.`}),` Un agent sait que l'outil la contrôle.`]}),`
`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{children:`src/Form.vue:12:5 error <acme-text-field> needs "label". (required-attribute)
  Donnez au champ un \`label\` : il s'affiche, et nomme le contrôle.
`})}),`
`,(0,c.jsx)(t.h2,{id:`d5--pas-de-faux-positif-sur-un-template-partiel`,children:`D5 — Pas de faux positif sur un template partiel`}),`
`,(0,c.jsx)(t.p,{children:`Un template de Vue rend une partie de la page. Son parent est dans un autre fichier.`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`required-parent`}),` ignore un élément en haut du markup, et un parent inconnu : `,(0,c.jsx)(t.code,{children:`<RequestRow>`}),` peut rendre `,(0,c.jsx)(t.code,{children:`<acme-table-row>`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`allowed-children`}),` ignore un enfant inconnu, un composant de Vue.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Un `,(0,c.jsx)(t.code,{children:`<template>`}),`, de `,(0,c.jsx)(t.code,{children:`v-for`}),` ou de Lit, disparaît du DOM : ses enfants comptent comme ceux de son parent.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Une balise auto-fermante de Vue (`,(0,c.jsx)(t.code,{children:`<acme-icon />`}),`) se ferme. Le HTML ne la ferme pas, et y imbriquerait la suite.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`v-bind="attrs"`}),` cache les attributs, `,(0,c.jsx)(t.code,{children:`v-html`}),` et `,(0,c.jsx)(t.code,{children:`v-text`}),` le texte : la règle ne dit rien.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`conséquences`,children:`Conséquences`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Documents :`}),` 39 documents DSDS de plus. Douze documents existants activent leurs règles vérifiables : le libellé des champs, de `,(0,c.jsx)(t.code,{children:`modal`}),`, de `,(0,c.jsx)(t.code,{children:`drawer`}),` et de `,(0,c.jsx)(t.code,{children:`table`}),`, le nom des boutons et des liens, les options de `,(0,c.jsx)(t.code,{children:`select`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Catalog :`}),` `,(0,c.jsx)(t.code,{children:`usage-rules.ts`}),` et ses cinq règles, dans `,(0,c.jsx)(t.code,{children:`defaultRules`}),`. `,(0,c.jsx)(t.code,{children:`Guideline.check`}),`, `,(0,c.jsx)(t.code,{children:`Diagnostic.guideline`}),`, `,(0,c.jsx)(t.code,{children:`MarkupElement.text`}),` et `,(0,c.jsx)(t.code,{children:`RuleContext.ancestors`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Storybook :`}),` la page d'un composant montre `,(0,c.jsxs)(t.em,{children:[`Vérifié par `,(0,c.jsx)(t.code,{children:`unicorne check`})]}),` (`,(0,c.jsx)(t.code,{children:`required-attribute`}),`).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`ACME :`}),` sa carte exige un `,(0,c.jsx)(t.code,{children:`heading`}),`. Son test lance `,(0,c.jsx)(t.code,{children:`acme check`}),` et `,(0,c.jsx)(t.code,{children:`check_markup`}),` sur des erreurs du socle et de la carte.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Application Vue :`}),` ses templates passent les règles sans changement.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Limites :`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`check`}),` lit le markup écrit. Un attribut posé par un script, ou un parent dans un autre fichier, lui échappe.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Une règle vérifie la présence d'un libellé, pas sa qualité. `,(0,c.jsx)(t.code,{children:`link`}),` vérifie un texte, et marque sa règle `,(0,c.jsx)(t.code,{children:`assisted`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Une même erreur peut donner deux diagnostics : un `,(0,c.jsx)(t.code,{children:`div`}),` dans `,(0,c.jsx)(t.code,{children:`radio-group`}),`, et le `,(0,c.jsx)(t.code,{children:`radio`}),` qu'il contient.`]}),`
`]}),`
`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`questions-ouvertes`,children:`Questions ouvertes`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Valeurs liées :`}),` le `,(0,c.jsx)(t.code,{children:`value`}),` de chaque `,(0,c.jsx)(t.code,{children:`tab`}),` et de son `,(0,c.jsx)(t.code,{children:`tab-panel`}),`, celui de chaque `,(0,c.jsx)(t.code,{children:`radio`}),` d'un groupe.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Templates de Lit :`}),` les stories et les composants d'une marque, dans `,(0,c.jsx)(t.code,{children:`check`}),`. Décidé dans l'`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0048-templates-lit-dans-check--docs`,children:`ADR 0048`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Évaluation :`}),` mesurer les erreurs d'un agent avec et sans `,(0,c.jsx)(t.code,{children:`check_markup`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`sources`,children:`Sources`}),`
`,(0,c.jsx)(t.p,{children:`Consultées le 22 novembre 2026.`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://github.com/primer/eslint-plugin-primer-react/blob/main/docs/rules/direct-slot-children.md`,rel:`nofollow`,children:`direct-slot-children`}),` et `,(0,c.jsx)(t.a,{href:`https://github.com/primer/eslint-plugin-primer-react/blob/main/docs/rules/a11y-tooltip-interactive-trigger.md`,rel:`nofollow`,children:`a11y-tooltip-interactive-trigger`}),` (GitHub, `,(0,c.jsx)(t.code,{children:`eslint-plugin-primer-react`}),`).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://dequeuniversity.com/rules/axe/4.9/aria-required-parent`,rel:`nofollow`,children:`aria-required-parent`}),` (Deque, axe-core 4.9).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://npmjs.com/package/lit-analyzer`,rel:`nofollow`,children:`lit-analyzer`}),` (Rune Mehlsen).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://github.com/somerandomdude/design-system-documentation-schema`,rel:`nofollow`,children:`Design System Documentation Schema`}),`, version 0.23.1 : `,(0,c.jsx)(t.code,{children:`checks`}),`, `,(0,c.jsx)(t.code,{children:`role: lint-rule`}),`, règle DSDS-03, `,(0,c.jsx)(t.code,{children:`$extensions`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),r(),i()})))()}l();export{s as default};