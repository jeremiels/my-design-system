import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t}from"./chunk-W22LQPXL-2iraCNOQ.js";import{C as n,S as r,x as i,y as a}from"./iframe-Dk-EjHG6.js";function o(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...n(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(a,{title:`Documentation/ADR/0021 Menu et popups`}),`
`,(0,c.jsx)(t.h1,{id:`adr-0021--menu-et-popups`,children:`ADR 0021 — Menu et popups`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Statut :`}),` accepté · `,(0,c.jsx)(t.strong,{children:`Date :`}),` 20 novembre 2026 · Son déclencheur est un `,(0,c.jsx)(t.code,{children:`button`}),` : `,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0031-composants-de-base-et-composition--docs`,children:`ADR 0031`}),` (D5)`]}),`
`,(0,c.jsx)(t.h2,{id:`contexte`,children:`Contexte`}),`
`,(0,c.jsx)(t.p,{children:`Une application ouvre une liste d'actions depuis un bouton : renommer, dupliquer, supprimer. Un popover et une infobulle suivent (vague 3 de la feuille de route).`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Le pattern ARIA est le bouton de menu : `,(0,c.jsx)(t.code,{children:`aria-haspopup="menu"`}),`, `,(0,c.jsx)(t.code,{children:`aria-expanded`}),`, `,(0,c.jsx)(t.code,{children:`aria-controls`}),` sur le bouton, puis `,(0,c.jsx)(t.code,{children:`role="menu"`}),` et ses `,(0,c.jsx)(t.code,{children:`menuitem`}),`. Le focus entre dans le menu.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`aria-expanded`}),` et `,(0,c.jsx)(t.code,{children:`aria-controls`}),` cherchent leur cible dans l'arbre du bouton (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0007-champs-de-formulaire--docs`,children:`ADR 0007`}),`). Posés sur l'hôte d'un `,(0,c.jsx)(t.code,{children:`u-button`}),`, ils n'atteignent pas son `,(0,c.jsx)(t.code,{children:`<button>`}),` interne.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`AnchoredPopoverController`}),`, `,(0,c.jsx)(t.code,{children:`DismissController`}),`, `,(0,c.jsx)(t.code,{children:`RovingFocusController`}),` et `,(0,c.jsx)(t.code,{children:`state/typeahead.ts`}),` existent.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`HTMLElement`}),` a déjà `,(0,c.jsx)(t.code,{children:`showPopover()`}),`, `,(0,c.jsx)(t.code,{children:`hidePopover()`}),` et `,(0,c.jsx)(t.code,{children:`togglePopover()`}),` : un composant ne peut pas les remplacer.`]}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`ce-que-font-les-bibliothèques`,children:`Ce que font les bibliothèques`}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Bibliothèque`}),(0,c.jsx)(`th`,{children:`Déclencheur`}),(0,c.jsx)(`th`,{children:`Choix d'un élément`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsxs)(`td`,{children:[`Web Awesome, `,(0,c.jsx)(t.code,{children:`wa-dropdown`})]}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[`Un élément du slot `,(0,c.jsx)(t.code,{children:`trigger`}),`, `,(0,c.jsx)(t.code,{children:`wa-button`}),` par exemple. Le composant pose `,(0,c.jsx)(t.code,{children:`aria-haspopup`}),` sur
le bouton natif du shadow root du déclencheur.`]})}),(0,c.jsxs)(`td`,{children:[`L'événement `,(0,c.jsx)(t.code,{children:`wa-select`}),`, puis la fermeture`]})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsxs)(`td`,{children:[`Spectrum Web Components, `,(0,c.jsx)(t.code,{children:`sp-action-menu`})]}),(0,c.jsxs)(`td`,{children:[`Un bouton rendu par le composant, avec un slot `,(0,c.jsx)(t.code,{children:`label`}),` et un slot `,(0,c.jsx)(t.code,{children:`icon`})]}),(0,c.jsxs)(`td`,{children:[`La sélection d'un `,(0,c.jsx)(t.code,{children:`sp-menu-item`})]})]})]})]}),`
`,(0,c.jsx)(t.h2,{id:`d1--le-déclencheur`,children:`D1 — Le déclencheur`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option A — Un déclencheur fourni par l'application`}),`, comme Web Awesome. Son ARIA vit dans un autre arbre : il faut entrer dans son shadow root.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option B — Le composant rend son déclencheur`}),`, comme Spectrum. Le bouton, le menu et leur ARIA sont dans le même shadow root.`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Décision : B.`}),` `,(0,c.jsx)(t.code,{children:`menu`}),` rend un `,(0,c.jsx)(t.code,{children:`<button>`}),` natif, dont `,(0,c.jsx)(t.code,{children:`label`}),` est le texte et le nom du menu.`]}),`
`,(0,c.jsx)(t.h2,{id:`d2--une-base-pour-les-popups`,children:`D2 — Une base pour les popups`}),`
`,(0,c.jsxs)(t.p,{children:[`La feuille de route prévoyait un mixin `,(0,c.jsx)(t.code,{children:`withPopover`}),`. Le menu, le popover et l'infobulle forment une seule famille : les popups ancrés à un déclencheur. Selon la règle de l'`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0009-autocomplete-combobox-et-popovers-ancr%C3%A9s--docs`,children:`ADR 0009`}),`, une famille a une base abstraite.`]}),`
`,(0,c.jsx)(t.p,{children:(0,c.jsxs)(t.strong,{children:[`Décision : `,(0,c.jsx)(t.code,{children:`PopupBase`}),`.`]})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`open`}),` ouvre et ferme le popup, comme `,(0,c.jsx)(t.code,{children:`show()`}),`, `,(0,c.jsx)(t.code,{children:`hide()`}),` et `,(0,c.jsx)(t.code,{children:`toggle()`}),`, et les commandes `,(0,c.jsx)(t.code,{children:`--show`}),`, `,(0,c.jsx)(t.code,{children:`--hide`}),` et `,(0,c.jsx)(t.code,{children:`--toggle`}),` (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0008-commandes-et-modale--docs`,children:`ADR 0008`}),`).`]}),`
`,(0,c.jsxs)(t.li,{children:[`Échap, un appui dehors et le focus qui part ferment le popup (`,(0,c.jsx)(t.code,{children:`DismissController`}),`). Une sous-classe en choisit par `,(0,c.jsx)(t.code,{children:`dismissesOn()`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Chaque changement émet `,(0,c.jsx)(t.code,{children:`u-toggle`}),`, avec `,(0,c.jsx)(t.code,{children:`newState`}),` et `,(0,c.jsx)(t.code,{children:`reason`}),` : `,(0,c.jsx)(t.code,{children:`trigger-press`}),`, `,(0,c.jsx)(t.code,{children:`item-press`}),`, `,(0,c.jsx)(t.code,{children:`escape-key`}),`, `,(0,c.jsx)(t.code,{children:`outside-press`}),`, `,(0,c.jsx)(t.code,{children:`focus-out`}),` ou `,(0,c.jsx)(t.code,{children:`imperative`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Le popup entre et sort avec la transition de `,(0,c.jsx)(t.code,{children:`ComboboxBase`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d3--le-menu`,children:`D3 — Le menu`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Ses éléments sont ses enfants `,(0,c.jsx)(t.code,{children:`menu-item`}),`, avec `,(0,c.jsx)(t.code,{children:`role="menuitem"`}),`. Le focus va sur eux (`,(0,c.jsx)(t.code,{children:`RovingFocusController`}),`).`]}),`
`,(0,c.jsx)(t.li,{children:`Entrée, Espace et ArrowDown ouvrent le menu sur son premier élément ; ArrowUp sur son dernier.`}),`
`,(0,c.jsxs)(t.li,{children:[`Dans le menu : les flèches, Home et End, la recherche par saisie. Entrée et Espace émettent le `,(0,c.jsx)(t.code,{children:`click`}),` de l'élément.`]}),`
`,(0,c.jsx)(t.li,{children:`Un élément choisi et Échap ferment le menu et rendent le focus au bouton. Tab et un appui dehors le ferment.`}),`
`,(0,c.jsxs)(t.li,{children:[`L'application écoute le `,(0,c.jsx)(t.code,{children:`click`}),` de chaque élément : c'est l'événement natif d'une action.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Le panneau et ses éléments prennent les tokens de `,(0,c.jsx)(t.code,{children:`listbox`}),` : le menu ressemble aux listes du select et de l'autocomplete.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d4--la-cause-dun-appui-dehors`,children:`D4 — La cause d'un appui dehors`}),`
`,(0,c.jsxs)(t.p,{children:[`Un appui dehors déplace le focus avant de se terminer. `,(0,c.jsx)(t.code,{children:`DismissController`}),` recevait donc d'abord `,(0,c.jsx)(t.code,{children:`focusout`}),`, et donnait la cause `,(0,c.jsx)(t.code,{children:`focus-out`}),`. Il retient maintenant l'appui commencé dehors : sa cause est `,(0,c.jsx)(t.code,{children:`outside-press`}),`.`]}),`
`,(0,c.jsx)(t.h2,{id:`conséquences`,children:`Conséquences`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Code :`}),` `,(0,c.jsx)(t.code,{children:`PopupBase`}),` (`,(0,c.jsx)(t.code,{children:`src/bases/popup/`}),`), `,(0,c.jsx)(t.code,{children:`Menu`}),`, `,(0,c.jsx)(t.code,{children:`MenuItem`}),` et `,(0,c.jsx)(t.code,{children:`PopupToggleEvent`}),` (`,(0,c.jsx)(t.code,{children:`src/events/popup-toggle.ts`}),`).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Tokens :`}),` le groupe `,(0,c.jsx)(t.code,{children:`menu`}),`, pour le déclencheur et le popup, devenu le groupe `,(0,c.jsx)(t.code,{children:`popup`}),` de `,(0,c.jsx)(t.code,{children:`PopupBase`}),` (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0022-tiroir-popover-infobulle-et-toasts--docs`,children:`ADR 0022`}),`). La liste prend ceux de `,(0,c.jsx)(t.code,{children:`listbox`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Tests :`}),` `,(0,c.jsx)(t.code,{children:`menu.test.ts`}),` (clavier réel, Chromium) et les stories dans trois moteurs.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Limites :`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Le déclencheur a un texte, pas d'icône seule.`}),`
`,(0,c.jsxs)(t.li,{children:[`Pas de sous-menu, ni d'élément à cocher (`,(0,c.jsx)(t.code,{children:`menuitemcheckbox`}),`, `,(0,c.jsx)(t.code,{children:`menuitemradio`}),`).`]}),`
`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Documentation :`}),` cet ADR, `,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-r%C3%A9f%C3%A9rence-contr%C3%B4leurs-et-%C3%A9tat--docs`,children:`Contrôleurs et état`}),`, `,(0,c.jsx)(t.code,{children:`AGENTS.md`}),` et le skill `,(0,c.jsx)(t.code,{children:`lit-component`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`questions-ouvertes`,children:`Questions ouvertes`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Déclencheur à icône :`}),` un `,(0,c.jsx)(t.code,{children:`label`}),` caché, et une icône du set.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Sous-menus :`}),` `,(0,c.jsx)(t.code,{children:`HoverIntentController`}),` (vague 3) et la flèche vers le côté.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Éléments à cocher :`}),` résolu par `,(0,c.jsx)(t.code,{children:`type`}),` sur `,(0,c.jsx)(t.code,{children:`menu-item`}),` (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0035-chargement-d-un-tableau-et-choix-d-un-menu--docs`,children:`ADR 0035`}),`).`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`sources`,children:`Sources`}),`
`,(0,c.jsx)(t.p,{children:`Consultées le 20 novembre 2026.`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://github.com/shoelace-style/webawesome/blob/next/packages/webawesome/src/components/dropdown/dropdown.ts`,rel:`nofollow`,children:`dropdown.ts`}),` et `,(0,c.jsx)(t.a,{href:`https://github.com/shoelace-style/webawesome/blob/next/packages/webawesome/src/components/dropdown-item/dropdown-item.ts`,rel:`nofollow`,children:`dropdown-item.ts`}),` (Web Awesome).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://github.com/adobe/spectrum-web-components/blob/main/1st-gen/packages/action-menu/src/ActionMenu.ts`,rel:`nofollow`,children:`ActionMenu.ts`}),` (Adobe, Spectrum Web Components).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/`,rel:`nofollow`,children:`Menu Button Pattern`}),` (W3C, ARIA Authoring Practices Guide).`]}),`
`]})]})}function s(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),r(),i()})))()}l();export{s as default};