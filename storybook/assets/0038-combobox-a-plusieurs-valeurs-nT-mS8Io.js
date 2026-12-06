import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t}from"./chunk-W22LQPXL-2iraCNOQ.js";import{C as n,S as r,x as i,y as a}from"./iframe-Dk-EjHG6.js";function o(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...n(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(a,{title:`Documentation/ADR/0038 Combobox à plusieurs valeurs`}),`
`,(0,c.jsx)(t.h1,{id:`adr-0038--combobox-à-plusieurs-valeurs`,children:`ADR 0038 — Combobox à plusieurs valeurs`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Statut :`}),` accepté · `,(0,c.jsx)(t.strong,{children:`Date :`}),` 21 novembre 2026 · Répond à une question ouverte de l'`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0025-combobox-%C3%A0-valeur-impos%C3%A9e--docs`,children:`ADR 0025`})]}),`
`,(0,c.jsx)(t.h2,{id:`contexte`,children:`Contexte`}),`
`,(0,c.jsx)(t.p,{children:`Une enquête porte sur plusieurs communes, une demande sur plusieurs dispositifs : l'usager en choisit plusieurs parmi des centaines, en tapant leur nom.`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`select`}),` avec `,(0,c.jsx)(t.code,{children:`multiple`}),` choisit plusieurs options, sans saisie (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0018-select--docs`,children:`ADR 0018`}),`).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`combobox`}),` filtre ses options par le texte, et sa valeur est une seule d'entre elles (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0025-combobox-%C3%A0-valeur-impos%C3%A9e--docs`,children:`ADR 0025`}),`).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`tag-group`}),` liste des tags retirables, et déplace le focus après un retrait (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0027-indicateurs-et-tags--docs`,children:`ADR 0027`}),`). `,(0,c.jsx)(t.code,{children:`file-field`}),` liste ainsi ses fichiers, sous l'input.`]}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`ce-que-font-les-bibliothèques`,children:`Ce que font les bibliothèques`}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Bibliothèque`}),(0,c.jsx)(`th`,{children:`Composant`}),(0,c.jsx)(`th`,{children:`Choix affichés`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`UI5`}),(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`ui5-multi-combobox`}),` : l'usager tape pour filtrer, et choisit plusieurs options.`]}),(0,c.jsxs)(`td`,{children:[`Des tokens dans le champ, avant le texte (`,(0,c.jsx)(t.code,{children:`Tokenizer`}),`), et « n de plus » au-delà.`]})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Carbon`}),(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`cds-multi-select`}),` avec `,(0,c.jsx)(t.code,{children:`filterable`}),`.`]}),(0,c.jsx)(`td`,{children:`Le nombre de choix dans un tag, qui les efface tous.`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Web Awesome`}),(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`wa-select`}),` avec `,(0,c.jsx)(t.code,{children:`multiple`}),`, sans saisie.`]}),(0,c.jsxs)(`td`,{children:[`Des `,(0,c.jsx)(t.code,{children:`wa-tag`}),` dans le champ, et « +n » au-delà de `,(0,c.jsx)(t.code,{children:`max-options-visible`}),`.`]})]})]})]}),`
`,(0,c.jsxs)(t.h2,{id:`d1--multiple-sur-combobox`,children:[`D1 — `,(0,c.jsx)(t.code,{children:`multiple`}),` sur `,(0,c.jsx)(t.code,{children:`combobox`})]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option A — Un composant`}),`, comme UI5 et Carbon. Il refait la saisie, le filtre et le chargement de `,(0,c.jsx)(t.code,{children:`EditableComboboxBase`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[`Option B — `,(0,c.jsx)(t.code,{children:`multiple`}),` sur `,(0,c.jsx)(t.code,{children:`combobox`})]}),`, comme `,(0,c.jsx)(t.code,{children:`select`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:(0,c.jsx)(t.strong,{children:`Décision : B.`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`values`}),` donne les valeurs choisies, dans l'ordre des choix ; `,(0,c.jsx)(t.code,{children:`value`}),` en donne la première. Le formulaire reçoit une entrée par valeur, comme d'un `,(0,c.jsx)(t.code,{children:`select`}),` à choix multiples.`]}),`
`,(0,c.jsxs)(t.li,{children:[`La liste porte `,(0,c.jsx)(t.code,{children:`aria-multiselectable`}),`, et chaque option une case, comme dans `,(0,c.jsx)(t.code,{children:`select`}),`.`]}),`
`,(0,c.jsx)(t.li,{children:`Un choix ajoute l'option, ou la retire si elle l'était. Le texte se vide, et la liste reste ouverte pour le choix suivant.`}),`
`,(0,c.jsxs)(t.li,{children:[`Un champ `,(0,c.jsx)(t.code,{children:`required`}),` n'est valide qu'avec une valeur au moins.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d2--les-tags-sous-le-champ`,children:`D2 — Les tags sous le champ`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option A — Des tags dans le champ, avant le texte`}),`, comme UI5 et Web Awesome. Le champ grandit à chaque choix, et le texte se décale.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option B — Des tags sous le champ`}),`, comme `,(0,c.jsx)(t.code,{children:`file-field`}),`.`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Décision : B.`}),` Un `,(0,c.jsx)(t.code,{children:`tag-group`}),`, nommé par `,(0,c.jsx)(t.code,{children:`values-label`}),`, liste les options choisies, la part `,(0,c.jsx)(t.code,{children:`values`}),`.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Chaque tag montre le libellé de son option, même après un nouveau chargement d'options.`}),`
`,(0,c.jsxs)(t.li,{children:[`Son bouton retire l'option : le champ émet `,(0,c.jsx)(t.code,{children:`input`}),` et `,(0,c.jsx)(t.code,{children:`change`}),`, et `,(0,c.jsx)(t.code,{children:`tag-group`}),` déplace le focus.`]}),`
`,(0,c.jsx)(t.li,{children:`Un champ en lecture seule, ou désactivé, montre des tags sans bouton.`}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`conséquences`,children:`Conséquences`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Code :`}),` `,(0,c.jsx)(t.code,{children:`multiple`}),`, `,(0,c.jsx)(t.code,{children:`values`}),` et `,(0,c.jsx)(t.code,{children:`valuesLabel`}),` de `,(0,c.jsx)(t.code,{children:`Combobox`}),`. `,(0,c.jsx)(t.code,{children:`listboxMultiple`}),` et `,(0,c.jsx)(t.code,{children:`isOptionSelected()`}),` dans `,(0,c.jsx)(t.code,{children:`EditableComboboxBase`}),`, pour une marque. `,(0,c.jsx)(t.code,{children:`renderControl()`}),` de `,(0,c.jsx)(t.code,{children:`ComboboxBase`}),` renvoie `,(0,c.jsx)(t.code,{children:`unknown`}),`, comme celui de `,(0,c.jsx)(t.code,{children:`FieldBase`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Tests :`}),` `,(0,c.jsx)(t.code,{children:`combobox.test.ts`}),` avec le vrai clavier, la story `,(0,c.jsx)(t.code,{children:`Multiple`}),` dans trois moteurs.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Limites :`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`La liste ouverte couvre les tags : Échap, ou un clic ailleurs, la ferme.`}),`
`,(0,c.jsx)(t.li,{children:`Retour arrière dans un texte vide ne retire pas la dernière option.`}),`
`]}),`
`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`questions-ouvertes`,children:`Questions ouvertes`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Beaucoup de choix :`}),` « n de plus » au-delà d'un nombre de tags, comme UI5 et Web Awesome.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Tout effacer :`}),` un bouton qui retire toutes les options, comme Carbon.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`sources`,children:`Sources`}),`
`,(0,c.jsx)(t.p,{children:`Consultées le 21 novembre 2026.`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://github.com/SAP/ui5-webcomponents/blob/main/packages/main/src/MultiComboBox.ts`,rel:`nofollow`,children:`MultiComboBox.ts`}),` (SAP, UI5 Web Components).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://github.com/carbon-design-system/carbon/blob/main/packages/web-components/src/components/multi-select/multi-select.ts`,rel:`nofollow`,children:`multi-select.ts`}),` (IBM, Carbon).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://github.com/shoelace-style/webawesome/blob/next/packages/webawesome/src/components/select/select.ts`,rel:`nofollow`,children:`select.ts`}),` (Web Awesome).`]}),`
`]})]})}function s(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),r(),i()})))()}l();export{s as default};