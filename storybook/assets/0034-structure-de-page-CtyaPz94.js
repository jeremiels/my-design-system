import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t}from"./chunk-W22LQPXL-2iraCNOQ.js";import{C as n,S as r,x as i,y as a}from"./iframe-Dk-EjHG6.js";function o(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...n(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(a,{title:`Documentation/ADR/0034 Structure de page`}),`
`,(0,c.jsx)(t.h1,{id:`adr-0034--structure-de-page`,children:`ADR 0034 — Structure de page`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Statut :`}),` accepté · `,(0,c.jsx)(t.strong,{children:`Date :`}),` 21 novembre 2026`]}),`
`,(0,c.jsx)(t.h2,{id:`contexte`,children:`Contexte`}),`
`,(0,c.jsx)(t.p,{children:`Chaque application de la DSI écrit le cadre de ses pages : l'en-tête du service, sa navigation, son pied de page, un bandeau d'information. Le socle n'en avait aucun composant.`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Le RGAA demande un lien d'évitement vers le contenu sur chaque page (critère 12.7), et des régions : `,(0,c.jsx)(t.code,{children:`banner`}),`, `,(0,c.jsx)(t.code,{children:`navigation`}),`, `,(0,c.jsx)(t.code,{children:`main`}),`, `,(0,c.jsx)(t.code,{children:`contentinfo`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Un fragment (`,(0,c.jsx)(t.code,{children:`href="#main"`}),`) n'atteint pas un élément d'un shadow root : le navigateur le cherche dans le document.`]}),`
`,(0,c.jsx)(t.li,{children:`Un lien qui ouvre une nouvelle fenêtre le dit, pas seulement par son icône.`}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`:has()`}),` et les container style queries manquent à la `,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-r%C3%A9f%C3%A9rence-support-navigateurs--docs`,children:`matrice`}),`. Une media query ne lit pas de token.`]}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`ce-que-font-les-bibliothèques`,children:`Ce que font les bibliothèques`}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Bibliothèque`}),(0,c.jsx)(`th`,{children:`Page`}),(0,c.jsx)(`th`,{children:`Navigation latérale`}),(0,c.jsx)(`th`,{children:`Lien, bandeau`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Web Awesome`}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`wa-page`}),` : des slots `,(0,c.jsx)(t.code,{children:`banner`}),`, `,(0,c.jsx)(t.code,{children:`header`}),`, `,(0,c.jsx)(t.code,{children:`navigation`}),`, `,(0,c.jsx)(t.code,{children:`aside`}),`, `,(0,c.jsx)(t.code,{children:`footer`}),`, un lien « Skip to
content », un `,(0,c.jsx)(t.code,{children:`wa-drawer`}),` sous `,(0,c.jsx)(t.code,{children:`mobile-breakpoint`}),` (768 px). Le composant mesure les hauteurs
en JavaScript.`]})}),(0,c.jsxs)(`td`,{children:[`Le slot `,(0,c.jsx)(t.code,{children:`navigation`}),`, écrit par l'application.`]}),(0,c.jsx)(`td`,{children:`—`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`DSFR`}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[`Un `,(0,c.jsx)(t.code,{children:`<header role="banner">`}),`, un `,(0,c.jsx)(t.code,{children:`<footer role="contentinfo">`}),` avec la mention de
conformité au RGAA. Les liens d'évitement dans un `,(0,c.jsx)(t.code,{children:`<nav>`}),` « Accès rapide », « Contenu » en
premier.`]})}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[`Le menu latéral : un `,(0,c.jsx)(t.code,{children:`<nav>`}),` nommé, des listes, `,(0,c.jsx)(t.code,{children:`aria-current="page"`}),` sur le lien actif.
Un groupe s'ouvre par un bouton `,(0,c.jsx)(t.code,{children:`aria-expanded`}),` et `,(0,c.jsx)(t.code,{children:`aria-controls`}),`, avec
`,(0,c.jsx)(t.code,{children:`aria-current="true"`}),` quand il contient la page active.`]})}),(0,c.jsx)(`td`,{children:(0,c.jsx)(t.p,{children:`Un lien en nouvelle fenêtre ajoute « nouvelle fenêtre » à son nom. Le bandeau d'information
importante n'est pas sauté par le lien d'évitement ; refermable, il rend le focus à un
endroit utile.`})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Carbon`}),(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`cds-skip-to-content`}),`, un lien vers un `,(0,c.jsx)(t.code,{children:`href`}),`.`]}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`cds-side-nav-menu`}),` (`,(0,c.jsx)(t.code,{children:`expanded`}),`, `,(0,c.jsx)(t.code,{children:`active`}),`) et `,(0,c.jsx)(t.code,{children:`cds-side-nav-link`}),`, dans un `,(0,c.jsx)(t.code,{children:`cds-side-nav`}),`.`]})}),(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`cds-link`}),`, `,(0,c.jsx)(t.code,{children:`inline`}),` et `,(0,c.jsx)(t.code,{children:`visited`}),`.`]})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`UI5`}),(0,c.jsx)(`td`,{children:`—`}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`ui5-side-navigation`}),`, ses éléments et ses groupes, `,(0,c.jsx)(t.code,{children:`collapsed`}),` en mode réduit, une
sélection.`]})}),(0,c.jsx)(`td`,{children:`—`})]})]})]}),`
`,(0,c.jsxs)(t.h2,{id:`d1--page-la-mise-en-page-et-ses-régions`,children:[`D1 — `,(0,c.jsx)(t.code,{children:`page`}),`, la mise en page et ses régions`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option A — Des règles écrites par chaque application`}),`, et un guide. Chaque application refait le lien d'évitement et la disposition.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option B — Un composant`}),`, comme `,(0,c.jsx)(t.code,{children:`wa-page`}),`.`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Décision : B.`}),` `,(0,c.jsx)(t.code,{children:`page`}),` dispose ses slots : `,(0,c.jsx)(t.code,{children:`banner`}),`, `,(0,c.jsx)(t.code,{children:`header`}),`, `,(0,c.jsx)(t.code,{children:`navigation`}),`, le contenu, `,(0,c.jsx)(t.code,{children:`footer`}),`.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Le contenu est la région `,(0,c.jsx)(t.code,{children:`main`}),`, dans le shadow root. Une page en a une seule.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Le lien d'évitement vient en premier, caché jusqu'à son focus, dans un `,(0,c.jsx)(t.code,{children:`<nav>`}),` nommé par `,(0,c.jsx)(t.code,{children:`skip-links-label`}),`. Un fragment n'atteint pas `,(0,c.jsx)(t.code,{children:`main`}),` : un clic sur le lien lui donne le focus, et la tabulation suivante entre dans le contenu.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`focusContent()`}),` donne aussi le focus au contenu : après la fermeture d'un `,(0,c.jsx)(t.code,{children:`notice`}),`, par exemple.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Le slot `,(0,c.jsx)(t.code,{children:`banner`}),` est dans une région nommée par `,(0,c.jsx)(t.code,{children:`banner-label`}),`, comme le bandeau de notification de GOV.UK : au-dessus de l'en-tête, il n'est dans aucune autre région. La région existe tant qu'un élément visible remplit le slot : une région vide serait un repère sans contenu.`]}),`
`,(0,c.jsxs)(t.li,{children:[`La navigation et le contenu se tiennent côte à côte, en `,(0,c.jsx)(t.code,{children:`flex-wrap`}),`. Plus étroit que `,(0,c.jsx)(t.code,{children:`--u-page-navigation-inline-size`}),` et `,(0,c.jsx)(t.code,{children:`--u-page-content-min-inline-size`}),`, le contenu passe sous la navigation : aucune media query, aucune mesure en JavaScript.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Les tokens sémantiques `,(0,c.jsx)(t.code,{children:`size.page`}),`, `,(0,c.jsx)(t.code,{children:`size.navigation`}),` et `,(0,c.jsx)(t.code,{children:`size.content-min`}),` donnent ces largeurs.`]}),`
`]}),`
`,(0,c.jsxs)(t.h2,{id:`d2--header-et-footer`,children:[`D2 — `,(0,c.jsx)(t.code,{children:`header`}),` et `,(0,c.jsx)(t.code,{children:`footer`})]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`L'hôte de `,(0,c.jsx)(t.code,{children:`header`}),` a `,(0,c.jsx)(t.code,{children:`role="banner"`}),`, celui de `,(0,c.jsx)(t.code,{children:`footer`}),` `,(0,c.jsx)(t.code,{children:`role="contentinfo"`}),`, comme le demande le DSFR.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`header`}),` affiche le nom du service, lié à sa page d'accueil (`,(0,c.jsx)(t.code,{children:`href`}),`), et son `,(0,c.jsx)(t.code,{children:`tagline`}),`. Le slot `,(0,c.jsx)(t.code,{children:`logo`}),` le précède, le slot `,(0,c.jsx)(t.code,{children:`actions`}),` le suit, le slot `,(0,c.jsx)(t.code,{children:`navigation`}),` vient dessous.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`footer`}),` a un slot `,(0,c.jsx)(t.code,{children:`logo`}),`, son contenu, et un slot `,(0,c.jsx)(t.code,{children:`links`}),` : une liste de liens, dont la mention de conformité au RGAA.`]}),`
`]}),`
`,(0,c.jsxs)(t.h2,{id:`d3--side-nav-des-liens-et-des-groupes`,children:[`D3 — `,(0,c.jsx)(t.code,{children:`side-nav`}),`, des liens et des groupes`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[`Option A — `,(0,c.jsx)(t.code,{children:`tree`})]}),`, déjà dans le socle. Un arbre est un widget : les flèches s'y déplacent, et un lecteur d'écran annonce un arbre et ses éléments, pas des liens.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option B — Des listes de liens`}),`, comme le DSFR et Carbon.`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Décision : B.`}),` `,(0,c.jsx)(t.code,{children:`side-nav`}),` est un `,(0,c.jsx)(t.code,{children:`<nav>`}),` nommé par `,(0,c.jsx)(t.code,{children:`label`}),`, et ses `,(0,c.jsx)(t.code,{children:`side-nav-item`}),` des éléments de liste.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Un élément sans enfant est un lien. `,(0,c.jsx)(t.code,{children:`current`}),` lui donne `,(0,c.jsx)(t.code,{children:`aria-current="page"`}),`, une barre, une couleur et une graisse : pas la couleur seule.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Un élément avec des enfants est un groupe : un bouton, `,(0,c.jsx)(t.code,{children:`aria-expanded`}),` et `,(0,c.jsx)(t.code,{children:`aria-controls`}),`, ouvre ou ferme sa liste. Le bouton est natif, comme le bouton de tri d'un `,(0,c.jsx)(t.code,{children:`table-header-cell`}),` : il a l'air d'une ligne de la navigation, pas d'un bouton (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0031-composants-de-base-et-composition--docs`,children:`ADR 0031`}),`).`]}),`
`,(0,c.jsxs)(t.li,{children:[`Un groupe qui contient la page courante s'ouvre après son premier rendu, et son bouton porte `,(0,c.jsx)(t.code,{children:`aria-current="true"`}),`.`]}),`
`,(0,c.jsx)(t.li,{children:`Le gabarit est le même pour un lien et un groupe : un serveur ne connaît pas les enfants, et la page hydrate un lien d'abord.`}),`
`]}),`
`,(0,c.jsxs)(t.h2,{id:`d4--link`,children:[`D4 — `,(0,c.jsx)(t.code,{children:`link`})]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[`Option A — `,(0,c.jsx)(t.code,{children:`title`}),`, « nouvelle fenêtre »`]}),`, comme le propose le DSFR. `,(0,c.jsx)(t.code,{children:`title`}),` devient la description du lien : un lecteur d'écran ne la lit pas toujours, et seule la souris l'affiche.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option B — Un texte caché à la fin du nom`}),`.`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Décision : B.`}),` Avec `,(0,c.jsx)(t.code,{children:`target="_blank"`}),`, `,(0,c.jsx)(t.code,{children:`link`}),` ajoute l'icône `,(0,c.jsx)(t.code,{children:`external-link`}),` et `,(0,c.jsx)(t.code,{children:`new-window-label`}),`, caché à l'écran. `,(0,c.jsx)(t.code,{children:`rel`}),` vaut `,(0,c.jsx)(t.code,{children:`noopener`}),`.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`link`}),` est en ligne : dans une phrase, ou seul.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`current`}),` pose `,(0,c.jsx)(t.code,{children:`aria-current="page"`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Il donne le markup de son icône à `,(0,c.jsx)(t.code,{children:`Icon.bundle()`}),` (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0032-bouton-bascule-divulgation-et-chevrons--docs`,children:`ADR 0032`}),`).`]}),`
`]}),`
`,(0,c.jsxs)(t.h2,{id:`d5--notice-le-bandeau-dinformation-importante`,children:[`D5 — `,(0,c.jsx)(t.code,{children:`notice`}),`, le bandeau d'information importante`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Le bandeau précède l'en-tête, dans le slot `,(0,c.jsx)(t.code,{children:`banner`}),` : le lien d'évitement ne le saute pas. La région du slot le contient (D1).`]}),`
`,(0,c.jsxs)(t.li,{children:[`Il n'est pas une région live : présent au chargement, il se lit comme du contenu. Un message qui suit une action est une `,(0,c.jsx)(t.code,{children:`alert`}),` ou un toast.`]}),`
`,(0,c.jsx)(t.li,{children:`Son message dit sa nature en premier : « Information : », « Attention : ». Sa couleur et son icône ne la disent pas seules.`}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`variant`}),` vaut `,(0,c.jsx)(t.code,{children:`information`}),`, `,(0,c.jsx)(t.code,{children:`warning`}),` ou `,(0,c.jsx)(t.code,{children:`danger`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Avec `,(0,c.jsx)(t.code,{children:`dismissible`}),`, un bouton le ferme : il devient `,(0,c.jsx)(t.code,{children:`hidden`}),` et émet `,(0,c.jsx)(t.code,{children:`u-close`}),`. L'application garde ce choix, et donne le focus au contenu avec `,(0,c.jsx)(t.code,{children:`page.focusContent()`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`conséquences`,children:`Conséquences`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Code :`}),` `,(0,c.jsx)(t.code,{children:`Page`}),`, `,(0,c.jsx)(t.code,{children:`Header`}),`, `,(0,c.jsx)(t.code,{children:`Footer`}),`, `,(0,c.jsx)(t.code,{children:`SideNav`}),`, `,(0,c.jsx)(t.code,{children:`SideNavItem`}),`, `,(0,c.jsx)(t.code,{children:`Link`}),`, `,(0,c.jsx)(t.code,{children:`Notice`}),`, l'événement `,(0,c.jsx)(t.code,{children:`NoticeCloseEvent`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Tokens :`}),` les groupes `,(0,c.jsx)(t.code,{children:`page`}),`, `,(0,c.jsx)(t.code,{children:`header`}),`, `,(0,c.jsx)(t.code,{children:`footer`}),`, `,(0,c.jsx)(t.code,{children:`side-nav`}),`, `,(0,c.jsx)(t.code,{children:`link`}),` et `,(0,c.jsx)(t.code,{children:`notice`}),`, le modifier `,(0,c.jsx)(t.code,{children:`notice-variant`}),`. Les tokens sémantiques `,(0,c.jsx)(t.code,{children:`size.page`}),`, `,(0,c.jsx)(t.code,{children:`size.navigation`}),` et `,(0,c.jsx)(t.code,{children:`size.content-min`}),`, et leurs primitives.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Icônes :`}),` `,(0,c.jsx)(t.code,{children:`external-link`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Exemples :`}),` la page des demandes de l'application Vue a son cadre : bandeau, en-tête, navigation, pied de page. `,(0,c.jsx)(t.code,{children:`smoke.mjs`}),` vérifie les régions, le lien d'évitement et la fermeture du bandeau.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Tests :`}),` les stories dans trois moteurs, `,(0,c.jsx)(t.code,{children:`page.test.ts`}),` avec le vrai clavier.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Limites :`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Sur un petit écran, la navigation passe au-dessus du contenu. Aucun bouton ne la range dans un tiroir.`}),`
`,(0,c.jsxs)(t.li,{children:[`Le slot `,(0,c.jsx)(t.code,{children:`navigation`}),` de `,(0,c.jsx)(t.code,{children:`header`}),` reçoit la navigation principale de l'application : le socle n'a pas de menu déroulant de navigation.`]}),`
`]}),`
`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`questions-ouvertes`,children:`Questions ouvertes`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Navigation sur mobile :`}),` un bouton « Menu » qui ouvre la navigation dans un `,(0,c.jsx)(t.code,{children:`drawer`}),`, comme `,(0,c.jsx)(t.code,{children:`wa-page`}),` et le DSFR.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Navigation principale :`}),` des menus et des méga-menus dans l'en-tête, comme le DSFR.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Recherche :`}),` un champ de recherche dans l'en-tête.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Carte et squelette :`}),` `,(0,c.jsx)(t.code,{children:`card`}),` et `,(0,c.jsx)(t.code,{children:`skeleton`}),`. ACME a son propre `,(0,c.jsx)(t.code,{children:`card`}),`, l'exemple d'un composant de marque : un `,(0,c.jsx)(t.code,{children:`card`}),` du socle le remplace ou le renomme.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`sources`,children:`Sources`}),`
`,(0,c.jsx)(t.p,{children:`Consultées le 21 novembre 2026.`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://github.com/shoelace-style/webawesome/blob/next/packages/webawesome/src/components/page/page.ts`,rel:`nofollow`,children:`page.ts`}),` (Web Awesome).`]}),`
`,(0,c.jsxs)(t.li,{children:[`Accessibilité de l'`,(0,c.jsx)(t.a,{href:`https://github.com/GouvernementFR/dsfr/blob/main/src/dsfr/component/header/_part/doc/accessibility/index.md`,rel:`nofollow`,children:`en-tête`}),`, du `,(0,c.jsx)(t.a,{href:`https://github.com/GouvernementFR/dsfr/blob/main/src/dsfr/component/sidemenu/_part/doc/accessibility/index.md`,rel:`nofollow`,children:`menu latéral`}),`, du `,(0,c.jsx)(t.a,{href:`https://github.com/GouvernementFR/dsfr/blob/main/src/dsfr/component/footer/_part/doc/accessibility/index.md`,rel:`nofollow`,children:`pied de page`}),`, des `,(0,c.jsx)(t.a,{href:`https://github.com/GouvernementFR/dsfr/blob/main/src/dsfr/component/skiplink/_part/doc/accessibility/index.md`,rel:`nofollow`,children:`liens d'évitement`}),`, du `,(0,c.jsx)(t.a,{href:`https://github.com/GouvernementFR/dsfr/blob/main/src/dsfr/component/notice/_part/doc/accessibility/index.md`,rel:`nofollow`,children:`bandeau d'information importante`}),` et du `,(0,c.jsx)(t.a,{href:`https://github.com/GouvernementFR/dsfr/blob/main/src/dsfr/component/link/_part/doc/accessibility/index.md`,rel:`nofollow`,children:`lien`}),` (DSFR).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://github.com/carbon-design-system/carbon/blob/main/packages/web-components/src/components/ui-shell/side-nav-menu.ts`,rel:`nofollow`,children:`side-nav-menu.ts`}),`, `,(0,c.jsx)(t.a,{href:`https://github.com/carbon-design-system/carbon/blob/main/packages/web-components/src/components/ui-shell/side-nav-link.ts`,rel:`nofollow`,children:`side-nav-link.ts`}),`, `,(0,c.jsx)(t.a,{href:`https://github.com/carbon-design-system/carbon/blob/main/packages/web-components/src/components/skip-to-content/skip-to-content.ts`,rel:`nofollow`,children:`skip-to-content.ts`}),` et `,(0,c.jsx)(t.a,{href:`https://github.com/carbon-design-system/carbon/blob/main/packages/web-components/src/components/link/link.ts`,rel:`nofollow`,children:`link.ts`}),` (IBM, Carbon).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://github.com/SAP/ui5-webcomponents/blob/main/packages/fiori/src/SideNavigation.ts`,rel:`nofollow`,children:`SideNavigation.ts`}),` (SAP, UI5 Web Components).`]}),`
`]})]})}function s(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),r(),i()})))()}l();export{s as default};