import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t}from"./chunk-W22LQPXL-2iraCNOQ.js";import{C as n,S as r,x as i,y as a}from"./iframe-Dk-EjHG6.js";function o(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...n(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(a,{title:`Documentation/ADR/0033 Retours d'un écran d'application`}),`
`,(0,c.jsx)(t.h1,{id:`adr-0033--retours-dun-écran-dapplication`,children:`ADR 0033 — Retours d'un écran d'application`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Statut :`}),` accepté · `,(0,c.jsx)(t.strong,{children:`Date :`}),` 21 novembre 2026 · Change la D4 de l'`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0030-tableau--docs`,children:`ADR 0030`}),` et le nom de la modale de l'`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0008-commandes-et-modale--docs`,children:`ADR 0008`})]}),`
`,(0,c.jsx)(t.h2,{id:`contexte`,children:`Contexte`}),`
`,(0,c.jsx)(t.p,{children:`Les stories testent chaque composant seul. L'application Vue d'exemple n'avait qu'un formulaire. Les composants d'une liste n'avaient jamais servi ensemble, dans une application.`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`examples/acme-vue-app`}),` a une deuxième page, `,(0,c.jsx)(t.code,{children:`requests.html`}),` : la liste des demandes d'un service, comme un agent l'utilise.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Des filtres : un `,(0,c.jsx)(t.code,{children:`select`}),`, un `,(0,c.jsx)(t.code,{children:`date-picker`}),`, un `,(0,c.jsx)(t.code,{children:`toggle-button`}),`, et un `,(0,c.jsx)(t.code,{children:`tag-group`}),` des filtres actifs.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Un `,(0,c.jsx)(t.code,{children:`table`}),` trié et sélectionnable, sur plusieurs pages (`,(0,c.jsx)(t.code,{children:`pagination`}),`), avec une ligne de détail par demande.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Un bouton qui accepte la sélection, puis un `,(0,c.jsx)(t.code,{children:`toaster`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Un `,(0,c.jsx)(t.code,{children:`drawer`}),` qui modifie une demande : un `,(0,c.jsx)(t.code,{children:`stepper`}),`, un `,(0,c.jsx)(t.code,{children:`select`}),`, un `,(0,c.jsx)(t.code,{children:`textarea`}),`, un `,(0,c.jsx)(t.code,{children:`file-field`}),`.`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`smoke.mjs`}),` en teste chaque tâche dans Chromium, contre les archives du socle et d'ACME. L'écran a montré six défauts du socle.`]}),`
`,(0,c.jsx)(t.h2,{id:`d1--un-parent-enregistre-ses-enfants`,children:`D1 — Un parent enregistre ses enfants`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`tabs`}),`, `,(0,c.jsx)(t.code,{children:`tree`}),`, `,(0,c.jsx)(t.code,{children:`menu`}),` et `,(0,c.jsx)(t.code,{children:`breadcrumb`}),` déclarent leurs enfants dans `,(0,c.jsx)(t.code,{children:`dependencies`}),`. `,(0,c.jsx)(t.code,{children:`table`}),`, `,(0,c.jsx)(t.code,{children:`stepper`}),` et `,(0,c.jsx)(t.code,{children:`tag-group`}),` ne le faisaient pas : `,(0,c.jsx)(t.code,{children:`acme.define(Table)`}),` laissait les lignes et les cellules sans définition.`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Décision :`}),` un composant déclare dans `,(0,c.jsx)(t.code,{children:`dependencies`}),` les composants enfants que l'application écrit en lui. `,(0,c.jsx)(t.code,{children:`table`}),` déclare `,(0,c.jsx)(t.code,{children:`table-row`}),`, `,(0,c.jsx)(t.code,{children:`table-cell`}),` et `,(0,c.jsx)(t.code,{children:`table-header-cell`}),`, `,(0,c.jsx)(t.code,{children:`stepper`}),` déclare `,(0,c.jsx)(t.code,{children:`step`}),`, `,(0,c.jsx)(t.code,{children:`tag-group`}),` déclare `,(0,c.jsx)(t.code,{children:`tag`}),`.`]}),`
`,(0,c.jsx)(t.h2,{id:`d2--un-texte-un-sens`,children:`D2 — Un texte, un sens`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`labels`}),` de `,(0,c.jsx)(t.code,{children:`designSystem()`}),` traduit un texte par le nom de sa propriété, dans chaque composant qui l'a (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0006-design-system-de-marque--docs`,children:`ADR 0006`}),`). `,(0,c.jsx)(t.code,{children:`previousLabel`}),` valait « Previous page » dans `,(0,c.jsx)(t.code,{children:`pagination`}),` et « Previous month » dans `,(0,c.jsx)(t.code,{children:`calendar`}),` : une traduction ne pouvait servir aux deux.`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Décision :`}),` le nom d'un texte dit son sens, unique dans le socle.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`pagination`}),` a `,(0,c.jsx)(t.code,{children:`previous-page-label`}),` et `,(0,c.jsx)(t.code,{children:`next-page-label`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`calendar`}),` et `,(0,c.jsx)(t.code,{children:`date-picker`}),` ont `,(0,c.jsx)(t.code,{children:`previous-month-label`}),` et `,(0,c.jsx)(t.code,{children:`next-month-label`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`api-contract.test.ts`}),` échoue quand deux composants donnent deux valeurs par défaut à une même propriété `,(0,c.jsx)(t.code,{children:`…Label`}),` ou `,(0,c.jsx)(t.code,{children:`…Message`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d3--la-sélection-dun-tableau-survit-à-ses-lignes`,children:`D3 — La sélection d'un tableau survit à ses lignes`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[`Option A — Une ligne retirée sort de `,(0,c.jsx)(t.code,{children:`values`})]}),`, comme une option retirée d'un `,(0,c.jsx)(t.code,{children:`<select multiple>`}),` (ADR 0030, D4). Une page suivante efface la sélection de la page précédente. L'application, qui garde sa copie de `,(0,c.jsx)(t.code,{children:`values`}),`, ne voit pas l'effacement.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[`Option B — `,(0,c.jsx)(t.code,{children:`values`}),` garde le choix des lignes retirées.`]}),` Une ligne revient choisie sur sa page.`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Décision : B.`}),` L'application tient la sélection, comme ses filtres et sa page.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`La case de l'en-tête choisit les lignes affichées, et garde les autres choix.`}),`
`,(0,c.jsxs)(t.li,{children:[`L'application retire de `,(0,c.jsx)(t.code,{children:`values`}),` une ligne qu'elle supprime.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d4--le-titre-dune-modale-saffiche`,children:`D4 — Le titre d'une modale s'affiche`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[`Option A — `,(0,c.jsx)(t.code,{children:`label`}),` nomme la boîte de dialogue, sans s'afficher`]}),` (ADR 0008). L'exemple « Supprimer le fichier ? » du `,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-guides-ouvrir-et-fermer-une-modale--docs`,children:`guide de la modale`}),` ne montre pas sa question.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[`Option B — `,(0,c.jsx)(t.code,{children:`label`}),` s'affiche en titre`]}),`, comme Web Awesome (`,(0,c.jsx)(t.code,{children:`without-header`}),` le cache), Carbon (`,(0,c.jsx)(t.code,{children:`cds-modal-heading`}),`) et le DSFR (un titre que vise `,(0,c.jsx)(t.code,{children:`aria-labelledby`}),`).`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Décision : B.`}),` `,(0,c.jsx)(t.code,{children:`modal`}),` et `,(0,c.jsx)(t.code,{children:`drawer`}),` rendent `,(0,c.jsx)(t.code,{children:`label`}),` dans un `,(0,c.jsx)(t.code,{children:`<h2>`}),`, la part `,(0,c.jsx)(t.code,{children:`heading`}),`, qui nomme la boîte de dialogue (`,(0,c.jsx)(t.code,{children:`aria-labelledby`}),`).`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`label-hidden`}),` cache le titre à l'écran, pour un contenu qui affiche le sien. Il nomme toujours la boîte de dialogue, comme le `,(0,c.jsx)(t.code,{children:`label-hidden`}),` des champs.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Les tokens `,(0,c.jsx)(t.code,{children:`heading-font-size`}),` et `,(0,c.jsx)(t.code,{children:`heading-font-weight`}),` de `,(0,c.jsx)(t.code,{children:`modal`}),` et de `,(0,c.jsx)(t.code,{children:`drawer`}),` le dessinent.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d5--un-nombre-sécrit-en-attribut-dans-un-template-vue`,children:`D5 — Un nombre s'écrit en attribut dans un template Vue`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`<acme-table-cell colspan="7">`}),` échouait dans `,(0,c.jsx)(t.code,{children:`vue-tsc`}),` : la propriété est un nombre. Vue accepte `,(0,c.jsx)(t.code,{children:`colspan="7"`}),` sur un `,(0,c.jsx)(t.code,{children:`<td>`}),` natif.`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Décision :`}),` `,(0,c.jsx)(t.code,{children:`VueElements`}),` accepte pour une propriété nombre son attribut, une chaîne de chiffres (`,(0,c.jsx)(t.code,{children:"`${number}`"}),`), comme le type `,(0,c.jsx)(t.code,{children:`Numberish`}),` de Vue. `,(0,c.jsx)(t.code,{children:`colspan="deux"`}),` reste refusé : `,(0,c.jsx)(t.code,{children:`src/TypeCheck.vue`}),` le vérifie.`]}),`
`,(0,c.jsx)(t.h2,{id:`d6--un-bouton-désactivé-puis-réactivé`,children:`D6 — Un bouton désactivé puis réactivé`}),`
`,(0,c.jsxs)(t.p,{children:[`Le bouton « Accepter la sélection » restait désactivé après le choix d'une ligne. Le navigateur appelle `,(0,c.jsx)(t.code,{children:`formDisabledCallback()`}),` pendant que Lit reflète `,(0,c.jsx)(t.code,{children:`disabled`}),` en attribut. Lit ignore une propriété posée à ce moment : `,(0,c.jsx)(t.code,{children:`formDisabled`}),` gardait son ancienne valeur.`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Décision :`}),` quand le navigateur l'appelle pendant une mise à jour, `,(0,c.jsx)(t.code,{children:`withDisabled`}),` pose `,(0,c.jsx)(t.code,{children:`formDisabled`}),`, puis demande un rendu après cette mise à jour. `,(0,c.jsx)(t.code,{children:`updateComplete`}),` attend ce rendu. Tout contrôle de formulaire du socle se réactive : `,(0,c.jsx)(t.code,{children:`button`}),`, les champs, les cases. `,(0,c.jsx)(t.code,{children:`button.test.ts`}),` le vérifie, avec un `,(0,c.jsx)(t.code,{children:`<fieldset disabled>`}),` aussi.`]}),`
`,(0,c.jsx)(t.h2,{id:`conséquences`,children:`Conséquences`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Code :`}),` `,(0,c.jsx)(t.code,{children:`dependencies`}),` de `,(0,c.jsx)(t.code,{children:`Table`}),`, `,(0,c.jsx)(t.code,{children:`Stepper`}),` et `,(0,c.jsx)(t.code,{children:`TagGroup`}),`. Les propriétés renommées de `,(0,c.jsx)(t.code,{children:`Pagination`}),`, `,(0,c.jsx)(t.code,{children:`Calendar`}),` et `,(0,c.jsx)(t.code,{children:`DatePicker`}),`. `,(0,c.jsx)(t.code,{children:`values`}),` de `,(0,c.jsx)(t.code,{children:`Table`}),`. `,(0,c.jsx)(t.code,{children:`labelHidden`}),` et le titre de `,(0,c.jsx)(t.code,{children:`ModalBase`}),`. Le type `,(0,c.jsx)(t.code,{children:`VueElements`}),`. `,(0,c.jsx)(t.code,{children:`withDisabled`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Exemples :`}),` le catalogue d'ACME offre les composants de l'écran, avec leurs textes en français. L'application Vue a deux pages.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Tests :`}),` onze vérifications de l'écran dans `,(0,c.jsx)(t.code,{children:`smoke.mjs`}),`, la story `,(0,c.jsx)(t.code,{children:`HiddenTitle`}),` de `,(0,c.jsx)(t.code,{children:`modal`}),`, le test des textes dans `,(0,c.jsx)(t.code,{children:`api-contract.test.ts`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Remarques d'usage`}),`, dans le `,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-guides-utiliser-une-marque-dans-une-application-vue--docs`,children:`guide Vue`}),` :`,`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Une option « Tous » de valeur `,(0,c.jsx)(t.code,{children:`""`}),` vaut « rien de choisi » dans un `,(0,c.jsx)(t.code,{children:`select`}),` : `,(0,c.jsx)(t.code,{children:`placeholder`}),` l'affiche.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Vue retire l'espace au début d'un élément : écrivez `,(0,c.jsx)(t.code,{children:`Modifier <span class="visually-hidden">R-133</span>`}),`, l'espace hors du `,(0,c.jsx)(t.code,{children:`<span>`}),`.`]}),`
`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Limites :`}),` le texte de l'input de `,(0,c.jsx)(t.code,{children:`file-field`}),` reste celui du navigateur (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0028-champ-de-fichiers--docs`,children:`ADR 0028`}),`).`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`questions-ouvertes`,children:`Questions ouvertes`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Niveau du titre :`}),` un `,(0,c.jsx)(t.code,{children:`<h2>`}),` dans toute modale. Le DSFR choisit de `,(0,c.jsx)(t.code,{children:`h2`}),` à `,(0,c.jsx)(t.code,{children:`h6`}),` selon la place de la modale dans la page.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Sélection de toutes les pages :`}),` « Sélectionner les 23 demandes », au-delà des lignes affichées.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`sources`,children:`Sources`}),`
`,(0,c.jsx)(t.p,{children:`Consultées le 21 novembre 2026.`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://github.com/shoelace-style/webawesome/blob/next/packages/webawesome/src/components/dialog/dialog.ts`,rel:`nofollow`,children:`dialog.ts`}),` (Web Awesome).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://github.com/carbon-design-system/carbon/blob/main/packages/web-components/src/components/modal/modal-heading.ts`,rel:`nofollow`,children:`modal-heading.ts`}),` (IBM, Carbon).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://github.com/GouvernementFR/dsfr/blob/main/src/dsfr/component/modal/_part/doc/accessibility/index.md`,rel:`nofollow`,children:`Accessibilité de la modale`}),` (DSFR).`]}),`
`]})]})}function s(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),r(),i()})))()}l();export{s as default};