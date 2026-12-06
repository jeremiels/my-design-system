import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t}from"./chunk-W22LQPXL-2iraCNOQ.js";import{C as n,S as r,x as i,y as a}from"./iframe-Dk-EjHG6.js";function o(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...n(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(a,{title:`Documentation/ADR/0029 Étapes`}),`
`,(0,c.jsx)(t.h1,{id:`adr-0029--étapes`,children:`ADR 0029 — Étapes`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Statut :`}),` accepté · `,(0,c.jsx)(t.strong,{children:`Date :`}),` 21 novembre 2026`]}),`
`,(0,c.jsx)(t.h2,{id:`contexte`,children:`Contexte`}),`
`,(0,c.jsx)(t.p,{children:`Une démarche en ligne tient sur plusieurs pages : l'identité, l'adresse, les pièces, la relecture. L'usager voit où il en est, et ce qui reste.`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`aria-current="step"`}),` marque l'étape en cours d'une suite d'étapes.`]}),`
`,(0,c.jsx)(t.li,{children:`La couleur seule ne dit pas qu'une étape est finie (WCAG 1.4.1).`}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`tabs`}),` et `,(0,c.jsx)(t.code,{children:`tree`}),` posent les rôles de leurs enfants sur leurs hôtes (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0020-onglets-d%C3%A9tails-et-navigation--docs`,children:`ADR 0020`}),`, `,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0024-arbre-et-d%C3%A9bordement--docs`,children:`ADR 0024`}),`).`]}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`ce-que-font-les-bibliothèques`,children:`Ce que font les bibliothèques`}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Bibliothèque`}),(0,c.jsx)(`th`,{children:`Structure`}),(0,c.jsx)(`th`,{children:`Navigation`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`DSFR`}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[`Un titre `,(0,c.jsx)(t.code,{children:`hx`}),` avec « Étape 1 sur 3 », une barre de segments sans ARIA, « Étape suivante »
et son titre. Les autres étapes ne sont pas nommées.`]})}),(0,c.jsx)(`td`,{children:`Aucune : un indicateur.`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Web Awesome`}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`wa-stepper`}),` : un `,(0,c.jsx)(t.code,{children:`<ol>`}),` de `,(0,c.jsx)(t.code,{children:`wa-step`}),`, `,(0,c.jsx)(t.code,{children:`role="listitem"`}),` sur l'hôte, `,(0,c.jsx)(t.code,{children:`aria-current`}),` sur
l'étape active, un état caché (finie, à faire, verrouillée).`]})}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`clickable`}),` : les étapes deviennent des boutons, dans un `,(0,c.jsx)(t.code,{children:`nav`}),`. `,(0,c.jsx)(t.code,{children:`linear`}),` verrouille les
étapes après la première non finie.`]})})]})]})]}),`
`,(0,c.jsx)(t.h2,{id:`d1--une-liste-détapes`,children:`D1 — Une liste d'étapes`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option A — L'étape en cours et la suivante`}),`, comme le DSFR. Le stepper lirait les titres de ses enfants : son premier rendu dépendrait d'autre chose que ses propriétés.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option B — Toutes les étapes, en liste`}),`, comme Web Awesome.`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Décision : B.`}),` `,(0,c.jsx)(t.code,{children:`stepper`}),` contient des `,(0,c.jsx)(t.code,{children:`step`}),` ; chaque `,(0,c.jsx)(t.code,{children:`step`}),` rend sa barre et son libellé, sur le serveur aussi.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`L'hôte de `,(0,c.jsx)(t.code,{children:`stepper`}),` est une liste nommée par `,(0,c.jsx)(t.code,{children:`label`}),`, et chaque `,(0,c.jsx)(t.code,{children:`step`}),` un élément de liste.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`value`}),` est celle de l'étape en cours, qui porte `,(0,c.jsx)(t.code,{children:`aria-current="step"`}),`. Sans `,(0,c.jsx)(t.code,{children:`value`}),`, c'est la première.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Les étapes avant elle sont finies : `,(0,c.jsx)(t.code,{children:`completed-label`}),`, caché à l'écran, suit leur libellé.`]}),`
`,(0,c.jsx)(t.li,{children:`Les barres reprennent les segments du DSFR : pleines jusqu'à l'étape en cours.`}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d2--montrer-sans-naviguer`,children:`D2 — Montrer, sans naviguer`}),`
`,(0,c.jsxs)(t.p,{children:[`Le stepper ne contient aucun bouton. Les boutons « Précédent » et « Suivant » de la page changent d'étape, et l'application pose `,(0,c.jsx)(t.code,{children:`value`}),`. Un retour à une étape finie passe par ces boutons, ou par un lien du récapitulatif.`]}),`
`,(0,c.jsx)(t.h2,{id:`d3--la-direction`,children:`D3 — La direction`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`orientation="vertical"`}),` empile les étapes, pour une colonne étroite. L'application choisit, par ses propres media queries : une container query ne lit pas de token.`]}),`
`,(0,c.jsx)(t.h2,{id:`conséquences`,children:`Conséquences`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Code :`}),` `,(0,c.jsx)(t.code,{children:`Stepper`}),`, `,(0,c.jsx)(t.code,{children:`Step`}),` et le type `,(0,c.jsx)(t.code,{children:`StepStatus`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Tokens :`}),` le groupe `,(0,c.jsx)(t.code,{children:`stepper`}),`, partagé par `,(0,c.jsx)(t.code,{children:`step`}),`. La barre d'une étape à venir prend `,(0,c.jsx)(t.code,{children:`color.border.control`}),`, contrastée à 3:1.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Tests :`}),` les stories dans trois moteurs. Le rendu serveur hydrate un `,(0,c.jsx)(t.code,{children:`step`}),` dont le stepper change le statut : son gabarit reste le même dans chaque statut.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Limites :`}),` au-delà de cinq étapes à l'horizontale, les libellés se resserrent et passent à la ligne.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`questions-ouvertes`,children:`Questions ouvertes`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Étapes cliquables :`}),` des boutons vers les étapes finies, dans un `,(0,c.jsx)(t.code,{children:`nav`}),`, comme Web Awesome.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Étape en erreur :`}),` une étape finie avec des erreurs, et son texte caché.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`sources`,children:`Sources`}),`
`,(0,c.jsx)(t.p,{children:`Consultées le 21 novembre 2026.`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://github.com/GouvernementFR/dsfr/blob/main/src/dsfr/component/stepper/_part/doc/accessibility/index.md`,rel:`nofollow`,children:`Accessibilité`}),` et `,(0,c.jsx)(t.a,{href:`https://github.com/GouvernementFR/dsfr/blob/main/src/dsfr/component/stepper/_part/doc/code/index.md`,rel:`nofollow`,children:`code`}),` de l'indicateur d'étapes (DSFR).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://github.com/shoelace-style/webawesome/blob/next/packages/webawesome/src/components/stepper/stepper.ts`,rel:`nofollow`,children:`stepper.ts`}),` et `,(0,c.jsx)(t.a,{href:`https://github.com/shoelace-style/webawesome/blob/next/packages/webawesome/src/components/step/step.ts`,rel:`nofollow`,children:`step.ts`}),` (Web Awesome).`]}),`
`]})]})}function s(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),r(),i()})))()}l();export{s as default};