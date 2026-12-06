import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t}from"./chunk-W22LQPXL-2iraCNOQ.js";import{C as n,S as r,x as i,y as a}from"./iframe-Dk-EjHG6.js";function o(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...n(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(a,{title:`Documentation/ADR/0026 Grandes listes et options chargées`}),`
`,(0,c.jsx)(t.h1,{id:`adr-0026--grandes-listes-et-options-chargées`,children:`ADR 0026 — Grandes listes et options chargées`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Statut :`}),` accepté · `,(0,c.jsx)(t.strong,{children:`Date :`}),` 21 novembre 2026`]}),`
`,(0,c.jsx)(t.h2,{id:`contexte`,children:`Contexte`}),`
`,(0,c.jsx)(t.p,{children:`Une application demande une commune parmi près de 35 000. Elle les tient dans la page, ou un serveur les cherche.`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`autocomplete`}),` et `,(0,c.jsx)(t.code,{children:`combobox`}),` rendent toutes les options qui correspondent au texte (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0025-combobox-%C3%A0-valeur-impos%C3%A9e--docs`,children:`ADR 0025`}),`). Un « a » en garde des milliers.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Avec `,(0,c.jsx)(t.code,{children:`filter="none"`}),`, l'application écoute `,(0,c.jsx)(t.code,{children:`input`}),` et pose `,(0,c.jsx)(t.code,{children:`options`}),`. Elle attend seule que l'utilisateur arrête de taper, annule seule les requêtes dépassées, et ne montre aucun chargement.`]}),`
`,(0,c.jsxs)(t.li,{children:[`L'ADR 0009 laisse ouvertes les suggestions asynchrones : un état `,(0,c.jsx)(t.code,{children:`loading`}),`, un délai avant la requête, une fonction avec un `,(0,c.jsx)(t.code,{children:`AbortSignal`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`ce-que-font-les-bibliothèques`,children:`Ce que font les bibliothèques`}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Bibliothèque`}),(0,c.jsx)(`th`,{children:`Grande liste`}),(0,c.jsx)(`th`,{children:`Options d'un serveur`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`MUI`}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`createFilterOptions({ limit })`}),` : les premières options qui correspondent, sans dire
combien il en reste. Aucune limite par défaut.`]})}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`loading`}),` posé par l'application, `,(0,c.jsx)(t.code,{children:`loadingText`}),` à la place des options quand il n'y en a
aucune. Le délai et l'annulation sont ceux de l'application.`]})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`React Aria, React Spectrum`}),(0,c.jsxs)(`td`,{children:[`Une liste virtuelle : celle de React Spectrum, `,(0,c.jsx)(t.code,{children:`Virtualizer`}),` dans React Aria.`]}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`useAsyncList`}),` : `,(0,c.jsx)(t.code,{children:`load({ signal, filterText })`}),`, qui annule le chargement précédent. Aucun
délai. React Spectrum montre un indicateur après 500 ms de chargement.`]})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Spectrum Web Components`}),(0,c.jsx)(`td`,{children:`—`}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`pending`}),` posé par l'application : un indicateur, `,(0,c.jsx)(t.code,{children:`pending-label`}),` dans le nom accessible,
la liste fermée.`]})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Vaadin`}),(0,c.jsxs)(`td`,{children:[`Une liste virtuelle, chargée par pages de 50 (`,(0,c.jsx)(t.code,{children:`pageSize`}),`).`]}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`dataProvider(params, callback)`}),` reçoit le filtre et la page. `,(0,c.jsx)(t.code,{children:`loading`}),` ouvre la liste
pendant le chargement.`]})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`GOV.UK accessible-autocomplete`}),(0,c.jsx)(`td`,{children:`—`}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`source(query, populateResults)`}),` à chaque saisie, sans délai ni annulation. La liste reste
fermée jusqu'à la réponse.`]})})]})]})]}),`
`,(0,c.jsx)(t.h2,{id:`d1--un-plafond-pas-de-liste-virtuelle`,children:`D1 — Un plafond, pas de liste virtuelle`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option A — Une liste virtuelle.`}),` Elle rend seulement les options visibles. L'option active doit rester dans le DOM pour `,(0,c.jsx)(t.code,{children:`aria-activedescendant`}),`, chaque option porte `,(0,c.jsx)(t.code,{children:`aria-setsize`}),` et `,(0,c.jsx)(t.code,{children:`aria-posinset`}),`, et les lignes ont une hauteur fixe.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option B — Un plafond.`}),` La liste montre les premières options qui correspondent, et dit combien correspondent. L'utilisateur tape la suite pour atteindre les autres.`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Décision : B.`}),` Dans un champ qui filtre, l'utilisateur tape avant de faire défiler. Une liste virtuelle sert à parcourir une longue liste sans filtre, comme un tableau.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`max-options`}),` vaut 100 par défaut. `,(0,c.jsx)(t.code,{children:`Infinity`}),` montre toutes les options.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Une ligne à la fin de la liste, la part `,(0,c.jsx)(t.code,{children:`status`}),`, dit combien d'options correspondent et combien la liste en montre. Elle reste visible quand la liste défile.`]}),`
`,(0,c.jsxs)(t.li,{children:[`La live region annonce le même texte, `,(0,c.jsx)(t.code,{children:`resultsMessage(count, shown)`}),`. La ligne est masquée aux technologies d'assistance, qui l'entendent déjà.`]}),`
`,(0,c.jsx)(t.li,{children:`Le filtre normalise chaque libellé une seule fois, et le texte une fois par saisie.`}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d2--une-fonction-qui-charge-les-options`,children:`D2 — Une fonction qui charge les options`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[`Option A — `,(0,c.jsx)(t.code,{children:`loading`}),` posé par l'application`]}),`, comme MUI, Spectrum et Vaadin. Chaque application écrit le délai, l'annulation et l'ordre des réponses.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option B — Une fonction que le champ appelle`}),`, comme `,(0,c.jsx)(t.code,{children:`useAsyncList`}),` et `,(0,c.jsx)(t.code,{children:`dataProvider`}),`. Le champ tient le délai, l'annulation et l'état du chargement.`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Décision : B.`}),` `,(0,c.jsx)(t.code,{children:`loadOptions({ text, signal })`}),` renvoie une promesse des options.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Le champ l'appelle 300 ms après le dernier changement du texte par l'utilisateur. Un texte vide n'appelle rien.`}),`
`,(0,c.jsxs)(t.li,{children:[`Un nouveau texte annule la requête précédente par `,(0,c.jsx)(t.code,{children:`signal`}),`, et ignore sa réponse. Quitter le champ l'annule aussi.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Les options chargées s'affichent telles quelles, sans `,(0,c.jsx)(t.code,{children:`filter`}),` : le serveur a filtré. Le plafond s'applique.`]}),`
`,(0,c.jsxs)(t.li,{children:[`L'ancienne réponse reste affichée jusqu'à la nouvelle. Avant la première, et quand le texte est vide, la liste montre `,(0,c.jsx)(t.code,{children:`options`}),`, filtrées.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Une promesse rejetée remet `,(0,c.jsx)(t.code,{children:`options`}),`. Son erreur atteint les gestionnaires d'erreurs de la page (`,(0,c.jsx)(t.code,{children:`reportError()`}),`). Pour la montrer à l'utilisateur, l'application l'attrape dans `,(0,c.jsx)(t.code,{children:`loadOptions`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`loading`}),` dit qu'une requête tourne. Il se lit seulement.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`filter="none"`}),` reste pour l'application qui pose `,(0,c.jsx)(t.code,{children:`options`}),` elle-même.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d3--le-chargement-vu-et-entendu`,children:`D3 — Le chargement, vu et entendu`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`La live region n'annonce aucun nombre pendant une requête : « Aucune suggestion » serait faux. Elle annonce le nombre de la réponse.`}),`
`,(0,c.jsxs)(t.li,{children:[`Une requête qui dure plus de 500 ms ouvre la liste, et affiche `,(0,c.jsx)(t.code,{children:`loading-label`}),` dans la ligne de statut. La live region l'annonce. Une réponse rapide n'affiche rien, comme dans React Spectrum.`]}),`
`,(0,c.jsxs)(t.li,{children:[`La liste porte `,(0,c.jsx)(t.code,{children:`aria-busy`}),` pendant la requête : vide, elle reste valide pour axe.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d4--un-contrôleur-réutilisable`,children:`D4 — Un contrôleur réutilisable`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`LoadController`}),` tient un chargement à la fois : le délai, l'annulation, la réponse, l'état lent. Il ne connaît ni les options ni le texte. Il sert aussi aux enfants d'un dossier lus à son ouverture, une question ouverte de l'`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0024-arbre-et-d%C3%A9bordement--docs`,children:`ADR 0024`}),`.`]}),`
`,(0,c.jsx)(t.h2,{id:`conséquences`,children:`Conséquences`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Code :`}),` `,(0,c.jsx)(t.code,{children:`LoadController`}),`, `,(0,c.jsx)(t.code,{children:`ListboxController`}),` avec `,(0,c.jsx)(t.code,{children:`busy()`}),` et `,(0,c.jsx)(t.code,{children:`status()`}),`, `,(0,c.jsx)(t.code,{children:`EditableComboboxBase`}),` avec `,(0,c.jsx)(t.code,{children:`maxOptions`}),`, `,(0,c.jsx)(t.code,{children:`loadOptions`}),`, `,(0,c.jsx)(t.code,{children:`loadingLabel`}),` et `,(0,c.jsx)(t.code,{children:`loading`}),`. `,(0,c.jsx)(t.code,{children:`resultsMessage`}),` reçoit le nombre affiché en second argument.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Exports :`}),` `,(0,c.jsx)(t.code,{children:`index.test.ts`}),` vérifie que le package exporte chaque valeur de ses modules. `,(0,c.jsx)(t.code,{children:`index.ts`}),` exporte aussi `,(0,c.jsx)(t.code,{children:`ButtonBase`}),` et `,(0,c.jsx)(t.code,{children:`OverflowController`}),`, que ce test signale.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Tokens :`}),` `,(0,c.jsx)(t.code,{children:`listbox.status-font-size`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Tests :`}),` `,(0,c.jsx)(t.code,{children:`load.test.ts`}),` avec de faux minuteurs, `,(0,c.jsx)(t.code,{children:`editable-combobox-base.test.ts`}),` avec le vrai clavier et un faux serveur, les stories `,(0,c.jsx)(t.code,{children:`LongList`}),` et `,(0,c.jsx)(t.code,{children:`FromServer`}),` dans trois moteurs.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Limites :`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Le délai de 300 ms est celui de chaque champ. Une marque le change en surchargeant `,(0,c.jsx)(t.code,{children:`loadDelay`}),`.`]}),`
`,(0,c.jsx)(t.li,{children:`Les options après le plafond ne s'atteignent qu'en tapant.`}),`
`]}),`
`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`questions-ouvertes`,children:`Questions ouvertes`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Liste virtuelle :`}),` avec un tableau de données, ou une liste qu'on parcourt sans filtre.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Pages suivantes :`}),` « Plus de résultats » en bas de la liste, comme les pages de Vaadin.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Suggestions sans texte :`}),` un appel à l'ouverture, les dernières recherches par exemple.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`sources`,children:`Sources`}),`
`,(0,c.jsx)(t.p,{children:`Consultées le 21 novembre 2026.`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://github.com/mui/material-ui/blob/master/packages/mui-material/src/useAutocomplete/useAutocomplete.js`,rel:`nofollow`,children:`useAutocomplete.js`}),` et `,(0,c.jsx)(t.a,{href:`https://github.com/mui/material-ui/blob/master/packages/mui-material/src/Autocomplete/Autocomplete.js`,rel:`nofollow`,children:`Autocomplete.js`}),` (MUI) : `,(0,c.jsx)(t.code,{children:`limit`}),`, `,(0,c.jsx)(t.code,{children:`loading`}),`, `,(0,c.jsx)(t.code,{children:`loadingText`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://github.com/adobe/react-spectrum/blob/main/packages/react-stately/src/data/useAsyncList.ts`,rel:`nofollow`,children:`useAsyncList.ts`}),` (Adobe, React Stately) et `,(0,c.jsx)(t.a,{href:`https://github.com/adobe/react-spectrum/blob/main/packages/@adobe/react-spectrum/src/combobox/ComboBox.tsx`,rel:`nofollow`,children:`ComboBox.tsx`}),` (Adobe, React Spectrum) : le signal, l'indicateur après 500 ms.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://github.com/adobe/spectrum-web-components/blob/main/1st-gen/packages/combobox/src/Combobox.ts`,rel:`nofollow`,children:`Combobox.ts`}),` (Adobe, Spectrum Web Components) : `,(0,c.jsx)(t.code,{children:`pending`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://github.com/vaadin/web-components/blob/main/packages/combo-box/src/vaadin-combo-box-data-provider-mixin.js`,rel:`nofollow`,children:`vaadin-combo-box-data-provider-mixin.js`}),` (Vaadin) : `,(0,c.jsx)(t.code,{children:`dataProvider`}),`, `,(0,c.jsx)(t.code,{children:`pageSize`}),`, `,(0,c.jsx)(t.code,{children:`loading`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://github.com/alphagov/accessible-autocomplete/blob/main/src/autocomplete.js`,rel:`nofollow`,children:`autocomplete.js`}),` (GOV.UK) : `,(0,c.jsx)(t.code,{children:`source`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),r(),i()})))()}l();export{s as default};