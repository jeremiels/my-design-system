import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t}from"./chunk-W22LQPXL-2iraCNOQ.js";import{C as n,S as r,x as i,y as a}from"./iframe-Dk-EjHG6.js";function o(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...n(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(a,{title:`Documentation/ADR/0020 Onglets, détails et navigation`}),`
`,(0,c.jsx)(t.h1,{id:`adr-0020--onglets-détails-et-navigation`,children:`ADR 0020 — Onglets, détails et navigation`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Statut :`}),` accepté · `,(0,c.jsx)(t.strong,{children:`Date :`}),` 20 novembre 2026`]}),`
`,(0,c.jsx)(t.h2,{id:`contexte`,children:`Contexte`}),`
`,(0,c.jsx)(t.p,{children:`Une application range son contenu en onglets et en sections dépliables. Elle situe la page dans un fil d'Ariane, découpe une liste en pages et regroupe des actions dans une barre d'outils.`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Les patterns ARIA sont `,(0,c.jsx)(t.code,{children:`tablist`}),`, `,(0,c.jsx)(t.code,{children:`tab`}),` et `,(0,c.jsx)(t.code,{children:`tabpanel`}),` ; le disclosure ; le fil d'Ariane (`,(0,c.jsx)(t.code,{children:`nav`}),`, liste, `,(0,c.jsx)(t.code,{children:`aria-current="page"`}),`) ; `,(0,c.jsx)(t.code,{children:`toolbar`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`<details>`}),` et `,(0,c.jsx)(t.code,{children:`<summary>`}),` donnent le disclosure natif. `,(0,c.jsx)(t.code,{children:`<details name>`}),`, l'accordéon natif, existe depuis Chrome 120, Firefox 130 et Safari 17.2. La `,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-r%C3%A9f%C3%A9rence-support-navigateurs--docs`,children:`matrice`}),` exige Chrome 111, Firefox 115 et Safari 16.4.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`RovingFocusController`}),` donne un seul arrêt de Tab et les flèches (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0017-cases-%C3%A0-cocher-interrupteurs-et-radios--docs`,children:`ADR 0017`}),`).`]}),`
`,(0,c.jsxs)(t.li,{children:[`Un hôte qui délègue son focus et porte `,(0,c.jsx)(t.code,{children:`tabindex="-1"`}),` sort son contenu de l'ordre de Tab, et `,(0,c.jsx)(t.code,{children:`focus()`}),` le lui délègue encore. Vérifié le 20 novembre 2026 dans Chromium 158, Firefox 159 et WebKit 27.2.`]}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`ce-que-font-les-bibliothèques`,children:`Ce que font les bibliothèques`}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Bibliothèque`}),(0,c.jsx)(`th`,{children:`Onglets`}),(0,c.jsx)(`th`,{children:`Détails`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Web Awesome`}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`wa-tab-group`}),` : les onglets dans le slot `,(0,c.jsx)(t.code,{children:`nav`}),`, que `,(0,c.jsx)(t.code,{children:`wa-tab`}),` prend de lui-même. Les panneaux
dans le slot par défaut. Activation `,(0,c.jsx)(t.code,{children:`auto`}),` ou `,(0,c.jsx)(t.code,{children:`manual`}),`. Le groupe génère les `,(0,c.jsx)(t.code,{children:`id`}),` et relie
onglets et panneaux.`]})}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`wa-details`}),` : le groupe d'un même `,(0,c.jsx)(t.code,{children:`name`}),` fermé par le script, dans la même racine, sans
`,(0,c.jsx)(t.code,{children:`<details name>`}),` natif`]})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Spectrum Web Components`}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`sp-tabs`}),` : les onglets dans le slot par défaut, les panneaux dans le slot `,(0,c.jsx)(t.code,{children:`tab-panel`}),`. Le
groupe relie onglets et panneaux.`]})}),(0,c.jsx)(`td`,{children:`—`})]})]})]}),`
`,(0,c.jsx)(t.h2,{id:`d1--les-onglets`,children:`D1 — Les onglets`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`tabs`}),` contient des `,(0,c.jsx)(t.code,{children:`tab`}),` et des `,(0,c.jsx)(t.code,{children:`tab-panel`}),` qui partagent une `,(0,c.jsx)(t.code,{children:`value`}),`.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Un `,(0,c.jsx)(t.code,{children:`tab`}),` se place de lui-même dans le slot `,(0,c.jsx)(t.code,{children:`tab`}),`, et porte `,(0,c.jsx)(t.code,{children:`role="tab"`}),`. Un `,(0,c.jsx)(t.code,{children:`tab-panel`}),` porte `,(0,c.jsx)(t.code,{children:`role="tabpanel"`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`tabs`}),` donne un `,(0,c.jsx)(t.code,{children:`id`}),` aux onglets et aux panneaux qui n'en ont pas, et les relie par `,(0,c.jsx)(t.code,{children:`aria-controls`}),` et `,(0,c.jsx)(t.code,{children:`aria-labelledby`}),`.`]}),`
`,(0,c.jsx)(t.li,{children:`L'activation est automatique : les flèches choisissent l'onglet, comme le recommande l'APG quand le panneau s'affiche sans attente.`}),`
`,(0,c.jsxs)(t.li,{children:[`Chaque choix de l'utilisateur émet `,(0,c.jsx)(t.code,{children:`change`}),`, comme un groupe de radios. Une `,(0,c.jsx)(t.code,{children:`value`}),` posée par l'application n'en émet pas.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Sans `,(0,c.jsx)(t.code,{children:`value`}),`, le premier onglet activé est choisi.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d2--les-détails`,children:`D2 — Les détails`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option A — Un conteneur accordéon`}),`, qui ferme les autres sections.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[`Option B — `,(0,c.jsx)(t.code,{children:`details`}),` regroupés par `,(0,c.jsx)(t.code,{children:`name`})]}),`, comme le natif.`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Décision : B.`}),` `,(0,c.jsx)(t.code,{children:`details`}),` rend un `,(0,c.jsx)(t.code,{children:`<details>`}),` natif. Le composant ferme lui-même les autres `,(0,c.jsx)(t.code,{children:`details`}),` du même `,(0,c.jsx)(t.code,{children:`name`}),`, dans le même document ou shadow root : `,(0,c.jsx)(t.code,{children:`name`}),` manque aux planchers de la matrice et ne traverse pas les shadow roots.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`details`}),` émet `,(0,c.jsx)(t.code,{children:`toggle`}),` après chaque changement, sans remonter, comme un `,(0,c.jsx)(t.code,{children:`<details>`}),` natif.`]}),`
`,(0,c.jsx)(t.li,{children:`Le chevron pointe vers le bas, puis vers le haut : il ne dépend pas du sens du texte.`}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d3--le-fil-dariane-et-la-pagination`,children:`D3 — Le fil d'Ariane et la pagination`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`breadcrumb`}),` est un repère `,(0,c.jsx)(t.code,{children:`nav`}),` qui contient une liste de `,(0,c.jsx)(t.code,{children:`breadcrumb-item`}),`. Le dernier élément est la page courante, sauf si un autre a `,(0,c.jsx)(t.code,{children:`current`}),` : son lien porte `,(0,c.jsx)(t.code,{children:`aria-current="page"`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`pagination`}),` est un repère `,(0,c.jsx)(t.code,{children:`nav`}),` de boutons natifs. `,(0,c.jsx)(t.code,{children:`state/pagination.ts`}),` choisit les pages affichées : les deux bouts, la page courante, ses voisines, et des trous.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Un choix de l'utilisateur pose `,(0,c.jsx)(t.code,{children:`page`}),`, émet `,(0,c.jsx)(t.code,{children:`change`}),`, et une live region annonce la page (`,(0,c.jsx)(t.code,{children:`AnnounceController`}),`).`]}),`
`,(0,c.jsxs)(t.li,{children:[`Deux repères d'une même page ont deux noms : chaque `,(0,c.jsx)(t.code,{children:`pagination`}),` d'une page reçoit son `,(0,c.jsx)(t.code,{children:`label`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Les chevrons suivent le sens du texte. Le script le lit : `,(0,c.jsx)(t.code,{children:`:dir()`}),` manque à Chrome avant 120.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d4--la-barre-doutils`,children:`D4 — La barre d'outils`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`toolbar`}),` porte `,(0,c.jsx)(t.code,{children:`role="toolbar"`}),`, et donne un seul arrêt de Tab à ses enfants (`,(0,c.jsx)(t.code,{children:`RovingFocusController`}),`). Tab revient au contrôle que l'utilisateur a quitté.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Ses contrôles sont des boutons natifs ou des composants qui délèguent leur focus, comme `,(0,c.jsx)(t.code,{children:`button`}),`.`]}),`
`,(0,c.jsx)(t.li,{children:`Un champ de texte n'y a pas sa place : ses flèches déplacent le curseur.`}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`conséquences`,children:`Conséquences`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Code :`}),` `,(0,c.jsx)(t.code,{children:`Tabs`}),`, `,(0,c.jsx)(t.code,{children:`Tab`}),`, `,(0,c.jsx)(t.code,{children:`TabPanel`}),`, `,(0,c.jsx)(t.code,{children:`Details`}),`, `,(0,c.jsx)(t.code,{children:`Breadcrumb`}),`, `,(0,c.jsx)(t.code,{children:`BreadcrumbItem`}),`, `,(0,c.jsx)(t.code,{children:`Pagination`}),` et `,(0,c.jsx)(t.code,{children:`Toolbar`}),`, dans `,(0,c.jsx)(t.code,{children:`packages/components/src/components/`}),`, et `,(0,c.jsx)(t.code,{children:`state/pagination.ts`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Tokens :`}),` les groupes `,(0,c.jsx)(t.code,{children:`tabs`}),`, `,(0,c.jsx)(t.code,{children:`tab`}),`, `,(0,c.jsx)(t.code,{children:`details`}),`, `,(0,c.jsx)(t.code,{children:`breadcrumb`}),`, `,(0,c.jsx)(t.code,{children:`pagination`}),` et `,(0,c.jsx)(t.code,{children:`toolbar`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Tests :`}),` `,(0,c.jsx)(t.code,{children:`tabs.test.ts`}),`, `,(0,c.jsx)(t.code,{children:`details.test.ts`}),`, `,(0,c.jsx)(t.code,{children:`pagination.test.ts`}),` (avec le fil d'Ariane), `,(0,c.jsx)(t.code,{children:`toolbar.test.ts`}),`, les stories dans trois moteurs, `,(0,c.jsx)(t.code,{children:`state/pagination.test.ts`}),` dans Node.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Contrat d'API :`}),` le test de contrat donne des attributs à un composant dont une part en dépend : 20 pages à `,(0,c.jsx)(t.code,{children:`pagination`}),`, pour sa part `,(0,c.jsx)(t.code,{children:`gap`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Limites :`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Les onglets, les panneaux et les éléments du fil d'Ariane posent leur rôle sur leur hôte, comme Web Awesome et Spectrum.`}),`
`,(0,c.jsxs)(t.li,{children:[`Les détails s'ouvrent sans animation : `,(0,c.jsx)(t.code,{children:`::details-content`}),` manque à la matrice.`]}),`
`,(0,c.jsx)(t.li,{children:`La pagination rend des boutons, pas des liens.`}),`
`]}),`
`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`questions-ouvertes`,children:`Questions ouvertes`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Activation manuelle :`}),` des onglets dont le panneau charge, choisis par Entrée et non par les flèches.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Onglets qui débordent :`}),` résolu par des boutons de défilement (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0024-arbre-et-d%C3%A9bordement--docs`,children:`ADR 0024`}),`).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Pagination par liens :`}),` un `,(0,c.jsx)(t.code,{children:`href`}),` par page, pour les listes qu'un moteur de recherche parcourt.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`sources`,children:`Sources`}),`
`,(0,c.jsx)(t.p,{children:`Consultées le 20 novembre 2026.`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://github.com/shoelace-style/webawesome/blob/next/packages/webawesome/src/components/tab-group/tab-group.ts`,rel:`nofollow`,children:`tab-group.ts`}),`, `,(0,c.jsx)(t.a,{href:`https://github.com/shoelace-style/webawesome/blob/next/packages/webawesome/src/components/tab/tab.ts`,rel:`nofollow`,children:`tab.ts`}),` et `,(0,c.jsx)(t.a,{href:`https://github.com/shoelace-style/webawesome/blob/next/packages/webawesome/src/components/details/details.ts`,rel:`nofollow`,children:`details.ts`}),` (Web Awesome).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://github.com/adobe/spectrum-web-components/blob/main/1st-gen/packages/tabs/src/Tabs.ts`,rel:`nofollow`,children:`Tabs.ts`}),` (Adobe, Spectrum Web Components).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://www.w3.org/WAI/ARIA/apg/patterns/tabs/`,rel:`nofollow`,children:`Tabs Pattern`}),`, `,(0,c.jsx)(t.a,{href:`https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/`,rel:`nofollow`,children:`Disclosure Pattern`}),`, `,(0,c.jsx)(t.a,{href:`https://www.w3.org/WAI/ARIA/apg/patterns/breadcrumb/`,rel:`nofollow`,children:`Breadcrumb Pattern`}),` et `,(0,c.jsx)(t.a,{href:`https://www.w3.org/WAI/ARIA/apg/patterns/toolbar/`,rel:`nofollow`,children:`Toolbar Pattern`}),` (W3C, ARIA Authoring Practices Guide).`]}),`
`]})]})}function s(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),r(),i()})))()}l();export{s as default};