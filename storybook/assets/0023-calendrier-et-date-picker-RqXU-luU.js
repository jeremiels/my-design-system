import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t}from"./chunk-W22LQPXL-2iraCNOQ.js";import{C as n,S as r,x as i,y as a}from"./iframe-Dk-EjHG6.js";function o(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...n(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(a,{title:`Documentation/ADR/0023 Calendrier et date picker`}),`
`,(0,c.jsx)(t.h1,{id:`adr-0023--calendrier-et-date-picker`,children:`ADR 0023 — Calendrier et date picker`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Statut :`}),` accepté · `,(0,c.jsx)(t.strong,{children:`Date :`}),` 21 novembre 2026`]}),`
`,(0,c.jsx)(t.h2,{id:`contexte`,children:`Contexte`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`date-field`}),` rend le `,(0,c.jsx)(t.code,{children:`<input type="date">`}),` natif (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0019-nombres-dates-et-curseurs--docs`,children:`ADR 0019`}),`). Son calendrier est celui du navigateur : il ne suit ni les tokens ni les marques. La DSI veut un calendrier dessiné, seul dans une page, et dans un champ.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Le pattern ARIA est le date picker : une grille (`,(0,c.jsx)(t.code,{children:`role="grid"`}),`), un seul arrêt de Tab sur le jour actif, les flèches par jour et par semaine, Home et End, PageUp et PageDown par mois, par an avec Shift.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`Intl.DateTimeFormat`}),` donne les noms des mois et des jours dans la langue de la page. `,(0,c.jsx)(t.code,{children:`Intl.Locale`}),` donne le premier jour de la semaine (`,(0,c.jsx)(t.code,{children:`getWeekInfo()`}),`), sauf dans Firefox.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Le `,(0,c.jsx)(t.code,{children:`select`}),` a déjà un contrôle qui montre la valeur choisie et ouvre un popup (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0018-select--docs`,children:`ADR 0018`}),`).`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d1--ce-qui-est-mis-en-commun`,children:`D1 — Ce qui est mis en commun`}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Brique`}),(0,c.jsx)(`th`,{children:`Rôle`}),(0,c.jsx)(`th`,{children:`Utilisée par`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`state/calendar.ts`})}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[`Les dates `,(0,c.jsx)(t.code,{children:`YYYY-MM-DD`}),` sans fuseau horaire, les semaines d'un mois, les bornes, les
déplacements des touches de la grille`]})}),(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`calendar`}),`, `,(0,c.jsx)(t.code,{children:`date-picker`})]})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`calendar`})}),(0,c.jsx)(`td`,{children:`Le composant : l'en-tête, la grille, les touches, le choix d'un jour`}),(0,c.jsxs)(`td`,{children:[`Une page, et le popup de `,(0,c.jsx)(t.code,{children:`date-picker`})]})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`PickerBase`}),`, base abstraite`]}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[`Le contrôle qui montre la valeur et ouvre un popup : `,(0,c.jsx)(t.code,{children:`role="combobox"`}),`, le placeholder, le
libellé, les touches de la liste fermée, la validité`]})}),(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`select`}),`, `,(0,c.jsx)(t.code,{children:`date-picker`})]})]})]})]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`PickerBase`}),` sort de `,(0,c.jsx)(t.code,{children:`select`}),` : le contrôle, ses touches et sa validité y passent, ses tokens forment le groupe `,(0,c.jsx)(t.code,{children:`picker`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`date-picker`}),` rend un `,(0,c.jsx)(t.code,{children:`calendar`}),` de son propre enregistrement dans son popup (`,(0,c.jsx)(t.code,{children:`tagFor()`}),`), et l'écoute.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d2--le-calendrier`,children:`D2 — Le calendrier`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Le jour actif est le jour choisi, ou aujourd'hui, dans les bornes. Le mois affiché est le sien.`}),`
`,(0,c.jsxs)(t.li,{children:[`Un jour hors du mois laisse sa case vide. Un jour hors de `,(0,c.jsx)(t.code,{children:`min`}),` et `,(0,c.jsx)(t.code,{children:`max`}),` s'affiche, mais ne se choisit pas.`]}),`
`,(0,c.jsx)(t.li,{children:`Chaque jour a pour nom sa date complète, dans la langue de la page : « samedi 21 novembre 2026 ». Le mois et l'année forment une live region polie.`}),`
`,(0,c.jsxs)(t.li,{children:[`Le premier jour de la semaine vient de la locale. Sans `,(0,c.jsx)(t.code,{children:`getWeekInfo()`}),`, dans Firefox, c'est le lundi.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Un choix de l'utilisateur pose `,(0,c.jsx)(t.code,{children:`value`}),` et émet `,(0,c.jsx)(t.code,{children:`change`}),`. `,(0,c.jsx)(t.code,{children:`calendar`}),` n'est pas un contrôle de formulaire.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d3--le-date-picker`,children:`D3 — Le date picker`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option A — Un champ texte`}),`, qui lit la date tapée dans le format de la langue. Lire tous les formats de date demande un analyseur par langue.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option B — Un contrôle à choisir`}),`, comme `,(0,c.jsx)(t.code,{children:`select`}),`, qui ouvre le calendrier. Taper une date reste le rôle de `,(0,c.jsx)(t.code,{children:`date-field`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:(0,c.jsx)(t.strong,{children:`Décision : B.`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Le popup est un dialogue (`,(0,c.jsx)(t.code,{children:`aria-haspopup="dialog"`}),`) : le focus entre dans le calendrier quand il s'ouvre (`,(0,c.jsx)(t.code,{children:`ComboboxBase.popupShown()`}),`).`]}),`
`,(0,c.jsxs)(t.li,{children:[`Un jour choisi ferme le calendrier, émet `,(0,c.jsx)(t.code,{children:`input`}),` puis `,(0,c.jsx)(t.code,{children:`change`}),`, et rend le focus au contrôle. Échap ferme sans changement, et rend le focus aussi.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Le contrôle affiche la date au format `,(0,c.jsx)(t.code,{children:`long`}),` de la langue de la page.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Un date picker `,(0,c.jsx)(t.code,{children:`required`}),` sans valeur bloque son formulaire, avec le message d'un `,(0,c.jsx)(t.code,{children:`<input type="date">`}),` caché.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`conséquences`,children:`Conséquences`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Code :`}),` `,(0,c.jsx)(t.code,{children:`state/calendar.ts`}),`, `,(0,c.jsx)(t.code,{children:`Calendar`}),`, `,(0,c.jsx)(t.code,{children:`PickerBase`}),` (`,(0,c.jsx)(t.code,{children:`src/bases/picker/`}),`), `,(0,c.jsx)(t.code,{children:`DatePicker`}),`, et `,(0,c.jsx)(t.code,{children:`ComboboxBase.popupShown()`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Tokens :`}),` les groupes `,(0,c.jsx)(t.code,{children:`calendar`}),`, `,(0,c.jsx)(t.code,{children:`date-picker`}),` et `,(0,c.jsx)(t.code,{children:`picker`}),`. Le groupe `,(0,c.jsx)(t.code,{children:`select`}),` ne garde que la graisse de l'option choisie.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Tests :`}),` `,(0,c.jsx)(t.code,{children:`state/calendar.test.ts`}),` dans Node, `,(0,c.jsx)(t.code,{children:`calendar.test.ts`}),` et `,(0,c.jsx)(t.code,{children:`date-picker.test.ts`}),` avec le vrai clavier, les stories dans trois moteurs.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Limites :`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Rendu par un serveur, le contrôle affiche la date dans la langue par défaut du serveur, jusqu'à l'hydratation.`}),`
`,(0,c.jsx)(t.li,{children:`Un seul jour se choisit : pas de période.`}),`
`]}),`
`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`questions-ouvertes`,children:`Questions ouvertes`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Période :`}),` résolu par `,(0,c.jsx)(t.code,{children:`range`}),` (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0037-p%C3%A9riodes-de-dates--docs`,children:`ADR 0037`}),`).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Mois et année :`}),` une vue des mois, puis des années, pour une date de naissance lointaine.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`sources`,children:`Sources`}),`
`,(0,c.jsx)(t.p,{children:`Consultées le 21 novembre 2026.`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/examples/datepicker-dialog/`,rel:`nofollow`,children:`Date Picker Dialog Example`}),` (W3C, ARIA Authoring Practices Guide) : la grille et ses touches.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Locale/getWeekInfo`,rel:`nofollow`,children:`Intl.Locale.prototype.getWeekInfo()`}),` (MDN) : le premier jour de la semaine, absent de Firefox.`]}),`
`]})]})}function s(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),r(),i()})))()}l();export{s as default};