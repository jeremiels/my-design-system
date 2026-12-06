import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t}from"./chunk-W22LQPXL-2iraCNOQ.js";import{C as n,S as r,x as i,y as a}from"./iframe-Dk-EjHG6.js";function o(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...n(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(a,{title:`Documentation/ADR/0025 Combobox à valeur imposée`}),`
`,(0,c.jsx)(t.h1,{id:`adr-0025--combobox-à-valeur-imposée`,children:`ADR 0025 — Combobox à valeur imposée`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Statut :`}),` accepté · `,(0,c.jsx)(t.strong,{children:`Date :`}),` 21 novembre 2026`]}),`
`,(0,c.jsx)(t.h2,{id:`contexte`,children:`Contexte`}),`
`,(0,c.jsx)(t.p,{children:`Une application demande une commune parmi 30 000. L'utilisateur tape « par » pour filtrer la liste, et choisit Paris. Le champ affiche « Paris », et le formulaire reçoit le code de la commune, « 75056 ».`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`select`}),` impose une option, mais ne filtre pas par la saisie (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0018-select--docs`,children:`ADR 0018`}),`).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`autocomplete`}),` filtre par la saisie, mais sa valeur est le texte, libre (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0009-autocomplete-combobox-et-popovers-ancr%C3%A9s--docs`,children:`ADR 0009`}),`).`]}),`
`,(0,c.jsx)(t.li,{children:`L'APG décrit le combobox éditable : sa valeur peut se limiter à un ensemble de valeurs permises, et la saisie filtre alors les suggestions.`}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`ce-que-font-les-bibliothèques`,children:`Ce que font les bibliothèques`}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Bibliothèque`}),(0,c.jsx)(`th`,{children:`Valeur imposée`}),(0,c.jsx)(`th`,{children:`Fin de la saisie`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`React Aria`}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`allowsCustomValue`}),`, faux par défaut. Un texte vide efface la sélection (`,(0,c.jsx)(t.code,{children:`setValue(null)`}),`).`]})}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[`La perte du focus appelle `,(0,c.jsx)(t.code,{children:`commitSelection()`}),` : le texte redevient celui de l'élément
choisi. Un libellé tapé en entier ne choisit rien.`]})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`MUI`}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`freeSolo`}),`, faux par défaut. La valeur est l'option, l'input montre son libellé
(`,(0,c.jsx)(t.code,{children:`getOptionLabel`}),`). Le bouton d'effacement met la valeur à `,(0,c.jsx)(t.code,{children:`null`}),`.`]})}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`clearOnBlur`}),`, vrai sans `,(0,c.jsx)(t.code,{children:`freeSolo`}),` : `,(0,c.jsx)(t.code,{children:`resetInputValue()`}),` rétablit le libellé de la valeur.
`,(0,c.jsx)(t.code,{children:`autoSelect`}),`, faux par défaut.`]})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Spectrum Web Components`}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[`Aucune : `,(0,c.jsx)(t.code,{children:`sp-combobox`}),` a pour valeur le texte. Une option dont le texte est égal est marquée
choisie.`]})}),(0,c.jsx)(`td`,{children:`Échap, liste fermée, vide le texte.`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Web Awesome`}),(0,c.jsxs)(`td`,{children:[`Aucun combobox sur la branche `,(0,c.jsx)(t.code,{children:`next`}),`.`]}),(0,c.jsx)(`td`,{children:`—`})]})]})]}),`
`,(0,c.jsx)(t.h2,{id:`d1--une-base-commune`,children:`D1 — Une base commune`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`EditableComboboxBase`}),` (`,(0,c.jsx)(t.code,{children:`src/bases/editable-combobox/`}),`) sort d'`,(0,c.jsx)(t.code,{children:`autocomplete`}),` : l'input, les options, le filtre, la liste, ses touches, l'annonce du nombre d'options et `,(0,c.jsx)(t.code,{children:`u-select`}),`. `,(0,c.jsx)(t.code,{children:`autocomplete`}),` et `,(0,c.jsx)(t.code,{children:`combobox`}),` l'étendent.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`inputValue`}),` donne le texte de l'input. C'est `,(0,c.jsx)(t.code,{children:`value`}),` dans un autocomplete.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`ComboboxBase.controlText`}),` donne le texte que le popup suit, `,(0,c.jsx)(t.code,{children:`value`}),` par défaut.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`filterText`}),` donne le texte que filtrent les options. `,(0,c.jsx)(t.code,{children:`combobox`}),` filtre seulement ce que l'utilisateur tape : un libellé affiché montre toutes les options.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`optionText()`}),` donne le texte qu'affiche l'input après un choix : la valeur d'une suggestion, le libellé d'une option.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`handleTextChange()`}),` reçoit le `,(0,c.jsx)(t.code,{children:`change`}),` de l'input : `,(0,c.jsx)(t.code,{children:`autocomplete`}),` émet le sien, `,(0,c.jsx)(t.code,{children:`combobox`}),` l'ignore.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d2--la-valeur-et-le-texte`,children:`D2 — La valeur et le texte`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`value`}),` est la valeur d'une option, ou `,(0,c.jsx)(t.code,{children:`""`}),`. L'input montre le libellé de cette option.`]}),`
`,(0,c.jsxs)(t.li,{children:[`La saisie filtre les options, et ne change pas `,(0,c.jsx)(t.code,{children:`value`}),`. Un choix la change, et émet `,(0,c.jsx)(t.code,{children:`input`}),` puis `,(0,c.jsx)(t.code,{children:`change`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Vider l'input efface `,(0,c.jsx)(t.code,{children:`value`}),`, comme React Aria. `,(0,c.jsx)(t.code,{children:`change`}),` suit quand l'utilisateur quitte le champ, comme pour un input texte.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`input`}),` suit chaque changement du texte. Avec `,(0,c.jsx)(t.code,{children:`filter="none"`}),`, l'application lit `,(0,c.jsx)(t.code,{children:`inputValue`}),` et charge les options. `,(0,c.jsx)(t.code,{children:`loadOptions`}),` le fait pour elle (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0026-grandes-listes-et-options-charg%C3%A9es--docs`,children:`ADR 0026`}),`).`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d3--la-fin-de-la-saisie`,children:`D3 — La fin de la saisie`}),`
`,(0,c.jsx)(t.p,{children:`L'utilisateur quitte le champ alors que le texte n'est pas le libellé de la valeur.`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option A — Le libellé de la valeur revient`}),`, comme React Aria et MUI. Un utilisateur qui tape « Lyon » en entier, puis Tab, perd sa saisie.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option B — Le texte reste, et le champ devient invalide.`}),` La valeur envoyée diffère du texte affiché.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option C — A, sauf si le texte est le libellé d'une seule option`}),`, sans casse ni accents : cette option est choisie.`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Décision : C.`}),` Deux communes de même nom ne se devinent pas : l'utilisateur choisit dans la liste.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Échap, liste ouverte, ferme la liste et garde le texte (APG). Liste fermée, Échap rétablit le libellé de la valeur, et s'arrête là, avant une modale autour du champ.`}),`
`,(0,c.jsx)(t.li,{children:`Entrée sans option active choisit l'option du texte, comme C. Elle n'envoie pas le formulaire tant que le texte diffère du libellé de la valeur.`}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d4--la-validité`,children:`D4 — La validité`}),`
`,(0,c.jsxs)(t.p,{children:[`Un `,(0,c.jsx)(t.code,{children:`combobox`}),` `,(0,c.jsx)(t.code,{children:`required`}),` sans valeur bloque son formulaire, quel que soit le texte. Son message est celui d'un `,(0,c.jsx)(t.code,{children:`<select>`}),` caché, comme `,(0,c.jsx)(t.code,{children:`select`}),`.`]}),`
`,(0,c.jsx)(t.h2,{id:`conséquences`,children:`Conséquences`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Code :`}),` `,(0,c.jsx)(t.code,{children:`EditableComboboxBase`}),`, `,(0,c.jsx)(t.code,{children:`Combobox`}),`, `,(0,c.jsx)(t.code,{children:`Autocomplete`}),` réduit à son `,(0,c.jsx)(t.code,{children:`change`}),`, et `,(0,c.jsx)(t.code,{children:`ComboboxBase.controlText`}),`. Le type `,(0,c.jsx)(t.code,{children:`AutocompleteFilter`}),` devient `,(0,c.jsx)(t.code,{children:`ComboboxFilter`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Tokens :`}),` aucun. `,(0,c.jsx)(t.code,{children:`combobox`}),` lit les groupes `,(0,c.jsx)(t.code,{children:`field`}),`, `,(0,c.jsx)(t.code,{children:`combobox`}),` et `,(0,c.jsx)(t.code,{children:`listbox`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Tests :`}),` `,(0,c.jsx)(t.code,{children:`combobox.test.ts`}),` avec le vrai clavier et une modale, les stories dans trois moteurs.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Limite :`}),` les options doivent contenir celle de `,(0,c.jsx)(t.code,{children:`value`}),`, dont l'input montre le libellé. Sinon, il montre le libellé de la dernière option choisie, ou la valeur.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`questions-ouvertes`,children:`Questions ouvertes`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Grandes listes :`}),` résolu par un plafond d'options (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0026-grandes-listes-et-options-charg%C3%A9es--docs`,children:`ADR 0026`}),`).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Création :`}),` une option « Ajouter “…” » quand aucune ne correspond.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Valeurs multiples :`}),` résolu par `,(0,c.jsx)(t.code,{children:`multiple`}),`, des tags sous l'input (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0038-combobox-%C3%A0-plusieurs-valeurs--docs`,children:`ADR 0038`}),`).`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`sources`,children:`Sources`}),`
`,(0,c.jsx)(t.p,{children:`Consultées le 21 novembre 2026.`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://github.com/adobe/react-spectrum/blob/main/packages/react-stately/src/combobox/useComboBoxState.ts`,rel:`nofollow`,children:`useComboBoxState.ts`}),` (Adobe, React Stately).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://github.com/mui/material-ui/blob/master/packages/mui-material/src/useAutocomplete/useAutocomplete.js`,rel:`nofollow`,children:`useAutocomplete.js`}),` (MUI).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://github.com/adobe/spectrum-web-components/blob/main/1st-gen/packages/combobox/src/Combobox.ts`,rel:`nofollow`,children:`Combobox.ts`}),` (Adobe, Spectrum Web Components).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://github.com/shoelace-style/webawesome/tree/next/packages/webawesome/src/components`,rel:`nofollow`,children:`Composants de Web Awesome`}),` : aucun combobox.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://www.w3.org/WAI/ARIA/apg/patterns/combobox/`,rel:`nofollow`,children:`Combobox Pattern`}),` (W3C, ARIA Authoring Practices Guide) : Échap, et la valeur limitée aux valeurs permises.`]}),`
`]})]})}function s(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),r(),i()})))()}l();export{s as default};