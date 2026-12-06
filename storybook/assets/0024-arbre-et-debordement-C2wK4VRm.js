import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t}from"./chunk-W22LQPXL-2iraCNOQ.js";import{C as n,S as r,x as i,y as a}from"./iframe-Dk-EjHG6.js";function o(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...n(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(a,{title:`Documentation/ADR/0024 Arbre et débordement`}),`
`,(0,c.jsx)(t.h1,{id:`adr-0024--arbre-et-débordement`,children:`ADR 0024 — Arbre et débordement`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Statut :`}),` accepté · `,(0,c.jsx)(t.strong,{children:`Date :`}),` 21 novembre 2026`]}),`
`,(0,c.jsx)(t.h2,{id:`contexte`,children:`Contexte`}),`
`,(0,c.jsx)(t.p,{children:`Une application montre des éléments en niveaux, des dossiers et des fichiers par exemple. Une barre d'onglets peut avoir plus d'onglets que sa largeur n'en tient.`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Le pattern ARIA est le tree view : `,(0,c.jsx)(t.code,{children:`role="tree"`}),`, des `,(0,c.jsx)(t.code,{children:`treeitem`}),` avec `,(0,c.jsx)(t.code,{children:`aria-level`}),`, `,(0,c.jsx)(t.code,{children:`aria-expanded`}),` et `,(0,c.jsx)(t.code,{children:`aria-selected`}),`, et leurs enfants dans un `,(0,c.jsx)(t.code,{children:`role="group"`}),`.`]}),`
`,(0,c.jsx)(t.li,{children:`Ses touches : les flèches verticales parcourent les éléments visibles, ArrowRight ouvre ou descend, ArrowLeft ferme ou remonte, Home et End, la recherche par saisie.`}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`RovingFocusController`}),` et `,(0,c.jsx)(t.code,{children:`state/typeahead.ts`}),` existent (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0017-cases-%C3%A0-cocher-interrupteurs-et-radios--docs`,children:`ADR 0017`}),`, `,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0018-select--docs`,children:`ADR 0018`}),`).`]}),`
`,(0,c.jsx)(t.li,{children:`La feuille de route prévoyait de ranger les onglets cachés dans un menu « Plus ».`}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d1--larbre`,children:`D1 — L'arbre`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`tree`}),` contient des `,(0,c.jsx)(t.code,{children:`tree-item`}),`, qui contiennent les leurs.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Les éléments restent dans l'arbre de la page. Chaque `,(0,c.jsx)(t.code,{children:`tree-item`}),` porte son rôle et ses états sur son hôte, comme `,(0,c.jsx)(t.code,{children:`tab`}),` et `,(0,c.jsx)(t.code,{children:`radio`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Le nom d'un élément est son `,(0,c.jsx)(t.code,{children:`label`}),` (`,(0,c.jsx)(t.code,{children:`aria-label`}),`). Son contenu contient aussi ses enfants : son texte entier n'est pas son nom.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`state/tree.ts`}),` donne les nœuds visibles, dans l'ordre : `,(0,c.jsx)(t.code,{children:`RovingFocusController`}),` les parcourt.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Un élément de la liste est le plus proche de la cible de l'événement : `,(0,c.jsx)(t.code,{children:`RovingFocusController`}),` le cherche ainsi, pour des éléments imbriqués.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`tree`}),` observe les attributs reflétés de ses éléments (`,(0,c.jsx)(t.code,{children:`expanded`}),`, `,(0,c.jsx)(t.code,{children:`disabled`}),`, `,(0,c.jsx)(t.code,{children:`value`}),`) : un élément ouvert par l'application change aussi les éléments visibles.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Le choix est unique : `,(0,c.jsx)(t.code,{children:`value`}),`, et `,(0,c.jsx)(t.code,{children:`change`}),` à chaque choix de l'utilisateur. Un clic sur le chevron ouvre ou ferme, un clic sur la ligne choisit.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d2--les-onglets-qui-débordent`,children:`D2 — Les onglets qui débordent`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option A — Un menu des onglets cachés.`}),` Un onglet caché sort de la `,(0,c.jsx)(t.code,{children:`tablist`}),` : la liste est incomplète pour un lecteur d'écran, et les flèches ne l'atteignent plus.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option B — La liste défile, avec des boutons à ses bords.`}),` Chaque onglet reste dans la liste, et les flèches l'amènent à la vue.`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Décision : B.`}),` `,(0,c.jsx)(t.code,{children:`OverflowController`}),` dit si le contenu d'un conteneur dépasse son début ou sa fin, et le fait défiler.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Les boutons de défilement sont pour le pointeur : ils sortent de l'ordre de Tab et de l'arbre d'accessibilité.`}),`
`,(0,c.jsxs)(t.li,{children:[`La barre de défilement reste visible : la masquer demande `,(0,c.jsx)(t.code,{children:`scrollbar-width`}),`, absent de Chrome avant 121.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Le contrôleur mesure après chaque rendu, à chaque changement de taille (`,(0,c.jsx)(t.code,{children:`ResizeObserver`}),`) et à chaque défilement, dans les deux sens du texte.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d3--le-contraste-du-survol`,children:`D3 — Le contraste du survol`}),`
`,(0,c.jsxs)(t.p,{children:[`Les fonds de survol prenaient `,(0,c.jsx)(t.code,{children:`color.secondary.background-hover`}),`, la couleur pleine d'un bouton secondaire. Le texte par défaut n'y avait pas un contraste suffisant. Les fonds de survol des lignes, des jours et des boutons sans fond prennent `,(0,c.jsx)(t.code,{children:`color.surface.raised`}),`, dont le contraste avec le texte est vérifié.`]}),`
`,(0,c.jsx)(t.h2,{id:`conséquences`,children:`Conséquences`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Code :`}),` `,(0,c.jsx)(t.code,{children:`Tree`}),`, `,(0,c.jsx)(t.code,{children:`TreeItem`}),`, `,(0,c.jsx)(t.code,{children:`state/tree.ts`}),`, `,(0,c.jsx)(t.code,{children:`OverflowController`}),`, et `,(0,c.jsx)(t.code,{children:`Tabs`}),` avec ses boutons de défilement.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Tokens :`}),` le groupe `,(0,c.jsx)(t.code,{children:`tree`}),`, et trois tokens de `,(0,c.jsx)(t.code,{children:`tabs`}),` pour les boutons. Les fonds de survol de `,(0,c.jsx)(t.code,{children:`calendar`}),`, `,(0,c.jsx)(t.code,{children:`pagination`}),`, `,(0,c.jsx)(t.code,{children:`popup`}),` et `,(0,c.jsx)(t.code,{children:`tree`}),` changent.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Tests :`}),` `,(0,c.jsx)(t.code,{children:`tree.test.ts`}),` avec le vrai clavier, `,(0,c.jsx)(t.code,{children:`overflow.test.ts`}),`, `,(0,c.jsx)(t.code,{children:`state/tree.test.ts`}),` dans Node, les stories dans trois moteurs. Le test de contrat prépare `,(0,c.jsx)(t.code,{children:`tabs`}),` pour sa part `,(0,c.jsx)(t.code,{children:`scroll-button`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Limites :`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`L'arbre choisit un seul élément.`}),`
`,(0,c.jsxs)(t.li,{children:[`La story de l'arbre désactive la règle `,(0,c.jsx)(t.code,{children:`label-content-name-mismatch`}),` d'axe : elle compare le nom au texte entier, enfants compris.`]}),`
`]}),`
`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`questions-ouvertes`,children:`Questions ouvertes`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Choix multiple :`}),` `,(0,c.jsx)(t.code,{children:`aria-multiselectable`}),`, avec `,(0,c.jsx)(t.code,{children:`state/selection.ts`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Chargement à l'ouverture :`}),` les enfants d'un dossier lus d'un serveur quand il s'ouvre.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`sources`,children:`Sources`}),`
`,(0,c.jsx)(t.p,{children:`Consultées le 21 novembre 2026.`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://www.w3.org/WAI/ARIA/apg/patterns/treeview/`,rel:`nofollow`,children:`Tree View Pattern`}),` (W3C, ARIA Authoring Practices Guide) : les rôles, les états et les touches.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://www.w3.org/WAI/ARIA/apg/patterns/tabs/`,rel:`nofollow`,children:`Tabs Pattern`}),` (W3C, ARIA Authoring Practices Guide) : tous les onglets dans la `,(0,c.jsx)(t.code,{children:`tablist`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),r(),i()})))()}l();export{s as default};