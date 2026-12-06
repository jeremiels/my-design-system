import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t}from"./chunk-W22LQPXL-2iraCNOQ.js";import{C as n,S as r,x as i,y as a}from"./iframe-Dk-EjHG6.js";function o(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...n(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(a,{title:`Documentation/ADR/0035 Chargement d'un tableau et choix d'un menu`}),`
`,(0,c.jsx)(t.h1,{id:`adr-0035--chargement-dun-tableau-et-choix-dun-menu`,children:`ADR 0035 — Chargement d'un tableau et choix d'un menu`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Statut :`}),` accepté · `,(0,c.jsx)(t.strong,{children:`Date :`}),` 21 novembre 2026 · Répond à des questions ouvertes de l'`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0030-tableau--docs`,children:`ADR 0030`}),` et de l'`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0021-menu-et-popups--docs`,children:`ADR 0021`})]}),`
`,(0,c.jsx)(t.h2,{id:`contexte`,children:`Contexte`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Un tableau trié, filtré ou paginé sur un serveur attend ses nouvelles lignes. `,(0,c.jsx)(t.code,{children:`table`}),` n'avait pas d'état de chargement (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0030-tableau--docs`,children:`ADR 0030`}),`).`]}),`
`,(0,c.jsxs)(t.li,{children:[`Un menu « Affichage » coche des options : la grille, la taille des icônes. `,(0,c.jsx)(t.code,{children:`menu-item`}),` n'avait que des actions (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0021-menu-et-popups--docs`,children:`ADR 0021`}),`).`]}),`
`,(0,c.jsxs)(t.li,{children:[`Le pattern de menu de l'APG a `,(0,c.jsx)(t.code,{children:`menuitemcheckbox`}),` et `,(0,c.jsx)(t.code,{children:`menuitemradio`}),`, avec `,(0,c.jsx)(t.code,{children:`aria-checked`}),`. Espace change l'état sans fermer le menu ; Entrée le change, puis ferme le menu.`]}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`ce-que-font-les-bibliothèques`,children:`Ce que font les bibliothèques`}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Bibliothèque`}),(0,c.jsx)(`th`,{children:`Chargement d'un tableau`}),(0,c.jsx)(`th`,{children:`Choix d'un menu`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Web Awesome`}),(0,c.jsx)(`td`,{children:`—`}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`wa-dropdown-item`}),` : `,(0,c.jsx)(t.code,{children:`type="checkbox"`}),` et `,(0,c.jsx)(t.code,{children:`checked`}),`. Un choix inverse `,(0,c.jsx)(t.code,{children:`checked`}),`, émet
`,(0,c.jsx)(t.code,{children:`wa-select`}),`, puis ferme le menu.`]})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`React Aria`}),(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`TableLoadMoreItem`}),` et son `,(0,c.jsx)(t.code,{children:`isLoading`}),` : une ligne de chargement.`]}),(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`selectionMode`}),` d'un menu ou d'une section, et `,(0,c.jsx)(t.code,{children:`shouldCloseOnSelect`}),`.`]})]})]})]}),`
`,(0,c.jsxs)(t.h2,{id:`d1--loading-sur-table`,children:[`D1 — `,(0,c.jsx)(t.code,{children:`loading`}),` sur `,(0,c.jsx)(t.code,{children:`table`})]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option A — Des lignes squelettes`}),` à la place des lignes. L'utilisateur perd la page qu'il lisait.`]}),`
`,(0,c.jsx)(t.li,{children:(0,c.jsx)(t.strong,{children:`Option B — Les lignes restent, et un indicateur les recouvre.`})}),`
`]}),`
`,(0,c.jsx)(t.p,{children:(0,c.jsx)(t.strong,{children:`Décision : B.`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Les lignes restent, atténuées (`,(0,c.jsx)(t.code,{children:`loading-opacity`}),`). Le tableau porte `,(0,c.jsx)(t.code,{children:`aria-busy="true"`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Un `,(0,c.jsx)(t.code,{children:`spinner`}),`, nommé par `,(0,c.jsx)(t.code,{children:`loading-label`}),`, se place au centre. Sans ligne, il prend la place du message vide.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`loading-label`}),` a le sens et le texte de celui des comboboxes : « Loading… » (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0033-retours-d-un-%C3%A9cran-d-application--docs`,children:`ADR 0033`}),`, D2).`]}),`
`,(0,c.jsx)(t.li,{children:`Le tableau n'annonce rien : l'application annonce la fin d'un chargement attendu.`}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d2--les-choix-dun-menu`,children:`D2 — Les choix d'un menu`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option A — Un composant par choix`}),`, `,(0,c.jsx)(t.code,{children:`menu-item-checkbox`}),`. Une marque surcharge alors trois composants.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[`Option B — `,(0,c.jsx)(t.code,{children:`type`}),` sur `,(0,c.jsx)(t.code,{children:`menu-item`})]}),`, comme Web Awesome.`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Décision : B.`}),` `,(0,c.jsx)(t.code,{children:`type`}),` vaut `,(0,c.jsx)(t.code,{children:`normal`}),`, `,(0,c.jsx)(t.code,{children:`checkbox`}),` ou `,(0,c.jsx)(t.code,{children:`radio`}),`, et donne le rôle : `,(0,c.jsx)(t.code,{children:`menuitem`}),`, `,(0,c.jsx)(t.code,{children:`menuitemcheckbox`}),` ou `,(0,c.jsx)(t.code,{children:`menuitemradio`}),`.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`checked`}),` donne `,(0,c.jsx)(t.code,{children:`aria-checked`}),`. Une case, carrée ou ronde, le montre avant le libellé, comme dans un `,(0,c.jsx)(t.code,{children:`select`}),` à choix multiples (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0018-select--docs`,children:`ADR 0018`}),`).`]}),`
`,(0,c.jsxs)(t.li,{children:[`Les éléments `,(0,c.jsx)(t.code,{children:`radio`}),` d'un même `,(0,c.jsx)(t.code,{children:`name`}),` forment un groupe : en cocher un décoche les autres.`]}),`
`,(0,c.jsx)(t.li,{children:`Espace coche et garde le menu ouvert. Entrée et le clic cochent, puis ferment le menu, comme l'APG et Web Awesome.`}),`
`,(0,c.jsxs)(t.li,{children:[`Chaque changement émet `,(0,c.jsx)(t.code,{children:`change`}),` depuis l'élément. Une action garde son `,(0,c.jsx)(t.code,{children:`click`}),`.`]}),`
`,(0,c.jsx)(t.li,{children:`Parmi des choix, une action garde la place de la case : les libellés s'alignent.`}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`conséquences`,children:`Conséquences`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Code :`}),` `,(0,c.jsx)(t.code,{children:`loading`}),` et `,(0,c.jsx)(t.code,{children:`loadingLabel`}),` de `,(0,c.jsx)(t.code,{children:`Table`}),`. `,(0,c.jsx)(t.code,{children:`type`}),`, `,(0,c.jsx)(t.code,{children:`checked`}),` et `,(0,c.jsx)(t.code,{children:`name`}),` de `,(0,c.jsx)(t.code,{children:`MenuItem`}),`, le type `,(0,c.jsx)(t.code,{children:`MenuItemType`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Tokens :`}),` `,(0,c.jsx)(t.code,{children:`loading-opacity`}),` de `,(0,c.jsx)(t.code,{children:`table`}),`, `,(0,c.jsx)(t.code,{children:`option-radio-border-radius`}),` de `,(0,c.jsx)(t.code,{children:`listbox`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Tests :`}),` les stories `,(0,c.jsx)(t.code,{children:`Loading`}),` de `,(0,c.jsx)(t.code,{children:`table`}),` et `,(0,c.jsx)(t.code,{children:`Choices`}),` de `,(0,c.jsx)(t.code,{children:`menu`}),` dans trois moteurs, `,(0,c.jsx)(t.code,{children:`menu.test.ts`}),` avec le vrai clavier.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`questions-ouvertes`,children:`Questions ouvertes`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Charger plus :`}),` une ligne « Charger plus » en bas du tableau, comme `,(0,c.jsx)(t.code,{children:`TableLoadMoreItem`}),` de React Aria.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Groupes nommés :`}),` un séparateur et un titre entre les groupes de choix d'un menu (`,(0,c.jsx)(t.code,{children:`role="group"`}),`).`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`sources`,children:`Sources`}),`
`,(0,c.jsx)(t.p,{children:`Consultées le 21 novembre 2026.`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://www.w3.org/WAI/ARIA/apg/patterns/menubar/`,rel:`nofollow`,children:`Menu and Menubar Pattern`}),` (W3C, APG).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://github.com/shoelace-style/webawesome/blob/next/packages/webawesome/src/components/dropdown-item/dropdown-item.ts`,rel:`nofollow`,children:`dropdown-item.ts`}),` et `,(0,c.jsx)(t.a,{href:`https://github.com/shoelace-style/webawesome/blob/next/packages/webawesome/src/components/dropdown/dropdown.ts`,rel:`nofollow`,children:`dropdown.ts`}),` (Web Awesome).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://github.com/adobe/react-spectrum/blob/main/packages/react-aria-components/src/Menu.tsx`,rel:`nofollow`,children:`Menu.tsx`}),` et `,(0,c.jsx)(t.a,{href:`https://github.com/adobe/react-spectrum/blob/main/packages/react-aria-components/src/Table.tsx`,rel:`nofollow`,children:`Table.tsx`}),` (Adobe, React Aria).`]}),`
`]})]})}function s(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),r(),i()})))()}l();export{s as default};