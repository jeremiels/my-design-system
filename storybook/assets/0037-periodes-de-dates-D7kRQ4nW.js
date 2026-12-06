import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t}from"./chunk-W22LQPXL-2iraCNOQ.js";import{C as n,S as r,x as i,y as a}from"./iframe-Dk-EjHG6.js";function o(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...n(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(a,{title:`Documentation/ADR/0037 Périodes de dates`}),`
`,(0,c.jsx)(t.h1,{id:`adr-0037--périodes-de-dates`,children:`ADR 0037 — Périodes de dates`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Statut :`}),` accepté · `,(0,c.jsx)(t.strong,{children:`Date :`}),` 21 novembre 2026 · Répond à une question ouverte de l'`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0023-calendrier-et-date-picker--docs`,children:`ADR 0023`})]}),`
`,(0,c.jsx)(t.h2,{id:`contexte`,children:`Contexte`}),`
`,(0,c.jsxs)(t.p,{children:[`Un formulaire demande une période : des congés, une réservation, les dates d'un séjour. `,(0,c.jsx)(t.code,{children:`calendar`}),` et `,(0,c.jsx)(t.code,{children:`date-picker`}),` choisissent un seul jour (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0023-calendrier-et-date-picker--docs`,children:`ADR 0023`}),`).`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`HTML n'a pas de champ de période. ISO 8601 écrit un intervalle de dates `,(0,c.jsx)(t.code,{children:`2026-11-02/2026-11-06`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`Intl.DateTimeFormat.formatRange()`}),` écrit une période dans une langue : `,(0,c.jsx)(t.code,{children:`2–6 novembre 2026`}),`. Elle est dans toute la `,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-r%C3%A9f%C3%A9rence-support-navigateurs--docs`,children:`matrice`}),`.`]}),`
`,(0,c.jsx)(t.li,{children:`Le pattern de date picker de l'APG ne décrit pas de période.`}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`ce-que-font-les-bibliothèques`,children:`Ce que font les bibliothèques`}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Bibliothèque`}),(0,c.jsx)(`th`,{children:`Composant`}),(0,c.jsx)(`th`,{children:`Valeur`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`React Aria`}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`RangeCalendar`}),` et `,(0,c.jsx)(t.code,{children:`DateRangePicker`}),` : un premier jour, puis un dernier ; la période à venir
suit le pointeur et le focus.`]})}),(0,c.jsxs)(`td`,{children:[`Un objet `,(0,c.jsx)(t.code,{children:`{ start, end }`}),`.`]})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Carbon`}),(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`cds-date-picker`}),` en mode `,(0,c.jsx)(t.code,{children:`range`}),`, deux champs, le calendrier de flatpickr.`]}),(0,c.jsxs)(`td`,{children:[`Les dates au format ISO 8601, séparées par `,(0,c.jsx)(t.code,{children:`/`}),`.`]})]})]})]}),`
`,(0,c.jsxs)(t.h2,{id:`d1--range-et-un-intervalle-iso-8601`,children:[`D1 — `,(0,c.jsx)(t.code,{children:`range`}),`, et un intervalle ISO 8601`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[`Option A — Deux propriétés, `,(0,c.jsx)(t.code,{children:`start`}),` et `,(0,c.jsx)(t.code,{children:`end`}),`.`]}),` Le formulaire reçoit deux valeurs sous un seul `,(0,c.jsx)(t.code,{children:`name`}),`, et `,(0,c.jsx)(t.code,{children:`v-model`}),` n'en lie qu'une.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[`Option B — Un intervalle dans `,(0,c.jsx)(t.code,{children:`value`})]}),`, comme Carbon.`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Décision : B.`}),` Avec `,(0,c.jsx)(t.code,{children:`range`}),`, `,(0,c.jsx)(t.code,{children:`value`}),` vaut `,(0,c.jsx)(t.code,{children:`YYYY-MM-DD/YYYY-MM-DD`}),`, ou `,(0,c.jsx)(t.code,{children:`""`}),`.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`state/calendar.ts`}),` lit et écrit l'intervalle : `,(0,c.jsx)(t.code,{children:`parseRange()`}),`, `,(0,c.jsx)(t.code,{children:`formatRange()`}),`, `,(0,c.jsx)(t.code,{children:`orderRange()`}),`, `,(0,c.jsx)(t.code,{children:`isInRange()`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Le formulaire reçoit l'intervalle sous `,(0,c.jsx)(t.code,{children:`name`}),`. `,(0,c.jsx)(t.code,{children:`v-model`}),` le lie comme une date.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d2--un-premier-jour-puis-un-dernier`,children:`D2 — Un premier jour, puis un dernier`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Le premier choix, au clavier ou au pointeur, garde le jour : `,(0,c.jsx)(t.code,{children:`value`}),` ne change pas encore. Une région live dit `,(0,c.jsx)(t.code,{children:`rangeStartMessage(date)`}),` : « From … : pick the last day ».`]}),`
`,(0,c.jsx)(t.li,{children:`Jusqu'au dernier choix, les jours entre le premier et le jour qui a le focus, ou sous le pointeur, montrent la période à venir.`}),`
`,(0,c.jsxs)(t.li,{children:[`Le dernier choix, avant ou après le premier, donne la période dans l'ordre. `,(0,c.jsx)(t.code,{children:`value`}),` la prend, et le calendrier émet `,(0,c.jsx)(t.code,{children:`change`}),` une fois.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Échap oublie le premier jour. Dans `,(0,c.jsx)(t.code,{children:`date-picker`}),`, il ferme aussi le calendrier.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Chaque jour de la période choisie a `,(0,c.jsx)(t.code,{children:`aria-selected="true"`}),`. Le premier et le dernier ont l'apparence d'un jour choisi, ceux d'entre eux `,(0,c.jsx)(t.code,{children:`range-background-color`}),`.`]}),`
`]}),`
`,(0,c.jsxs)(t.h2,{id:`d3--date-picker`,children:[`D3 — `,(0,c.jsx)(t.code,{children:`date-picker`})]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`range`}),` passe au calendrier. Le contrôle montre la période avec `,(0,c.jsx)(t.code,{children:`formatRange()`}),`, dans la langue de la page.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Le calendrier se ferme au dernier jour, et le champ émet `,(0,c.jsx)(t.code,{children:`input`}),` et `,(0,c.jsx)(t.code,{children:`change`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`conséquences`,children:`Conséquences`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Code :`}),` `,(0,c.jsx)(t.code,{children:`range`}),` et `,(0,c.jsx)(t.code,{children:`rangeStartMessage`}),` de `,(0,c.jsx)(t.code,{children:`Calendar`}),`, `,(0,c.jsx)(t.code,{children:`range`}),` de `,(0,c.jsx)(t.code,{children:`DatePicker`}),`, les fonctions de période de `,(0,c.jsx)(t.code,{children:`state/calendar.ts`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Tokens :`}),` `,(0,c.jsx)(t.code,{children:`range-background-color`}),` de `,(0,c.jsx)(t.code,{children:`calendar`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Tests :`}),` `,(0,c.jsx)(t.code,{children:`state/calendar.test.ts`}),` dans Node, `,(0,c.jsx)(t.code,{children:`calendar.test.ts`}),` avec le vrai clavier, les stories `,(0,c.jsx)(t.code,{children:`Range`}),` de `,(0,c.jsx)(t.code,{children:`calendar`}),` et de `,(0,c.jsx)(t.code,{children:`date-picker`}),` dans trois moteurs.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Limites :`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Un seul mois s'affiche : une période sur deux mois se choisit en changeant de mois entre les deux jours.`}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`min`}),` et `,(0,c.jsx)(t.code,{children:`max`}),` bornent chaque jour, pas la durée de la période.`]}),`
`]}),`
`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`questions-ouvertes`,children:`Questions ouvertes`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Deux mois :`}),` deux grilles côte à côte, comme React Aria avec `,(0,c.jsx)(t.code,{children:`visibleDuration`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Durée :`}),` une durée minimale et maximale.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`sources`,children:`Sources`}),`
`,(0,c.jsx)(t.p,{children:`Consultées le 21 novembre 2026.`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://github.com/adobe/react-spectrum/blob/main/packages/react-aria-components/src/Calendar.tsx`,rel:`nofollow`,children:`Calendar.tsx`}),` et `,(0,c.jsx)(t.a,{href:`https://github.com/adobe/react-spectrum/blob/main/packages/react-aria-components/src/DatePicker.tsx`,rel:`nofollow`,children:`DatePicker.tsx`}),` (Adobe, React Aria).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://github.com/carbon-design-system/carbon/blob/main/packages/web-components/src/components/date-picker/date-picker.ts`,rel:`nofollow`,children:`date-picker.ts`}),` (IBM, Carbon).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat/formatRange`,rel:`nofollow`,children:`Intl.DateTimeFormat.prototype.formatRange()`}),` (MDN).`]}),`
`]})]})}function s(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),r(),i()})))()}l();export{s as default};