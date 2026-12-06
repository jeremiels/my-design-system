import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t}from"./chunk-W22LQPXL-2iraCNOQ.js";import{C as n,S as r,x as i,y as a}from"./iframe-Dk-EjHG6.js";function o(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...n(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(a,{title:`Documentation/ADR/0005 Icônes`}),`
`,(0,c.jsx)(t.h1,{id:`adr-0005--icônes`,children:`ADR 0005 — Icônes`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Statut :`}),` accepté · `,(0,c.jsx)(t.strong,{children:`Date :`}),` 13 novembre 2026`]}),`
`,(0,c.jsx)(t.h2,{id:`contexte`,children:`Contexte`}),`
`,(0,c.jsxs)(t.p,{children:[`L'`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0003-packages-tokens-et-composants--docs`,children:`ADR 0003`}),` (D1) renvoie les icônes à un package `,(0,c.jsx)(t.code,{children:`@unicorne/icons`}),` et à un ADR dédié.`]}),`
`,(0,c.jsxs)(t.p,{children:[`Le socle publie un set d'icônes nommées. Ces icônes viennent de Figma, avec un flux à décider, comme celui des tokens (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0004-plateformes-natives-et-figma--docs`,children:`ADR 0004`}),`, D2). Un export SVG de Figma écrit les dimensions du cadre et les couleurs du calque, en valeurs fixes. Une marque remplace une icône du socle sous le même nom. Les composants du socle rendent aussi des icônes : `,(0,c.jsx)(t.code,{children:`alert`}),` affiche l'icône de son type.`]}),`
`,(0,c.jsx)(t.p,{children:`Faits vérifiés le 13 novembre 2026, avec leurs sources en fin de page :`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[(0,c.jsx)(t.code,{children:`mask-image`}),` :`]}),` Chrome demande le préfixe `,(0,c.jsx)(t.code,{children:`-webkit-`}),` avant sa version 120. La matrice commence à Chrome 111.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[`ARIA par `,(0,c.jsx)(t.code,{children:`ElementInternals`}),` :`]}),` Firefox le prend en charge depuis sa version 119. La matrice contient Firefox 115 ESR.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[(0,c.jsx)(t.code,{children:`import()`}),` dynamique :`]}),` Vite découpe chaque module chargé par `,(0,c.jsx)(t.code,{children:`import()`}),` en un chunk séparé, constaté sur le build d'ACME.`]}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`critères-de-décision`,children:`Critères de décision`}),`
`,(0,c.jsxs)(t.ol,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Une marque remplace une icône par son nom, partout, y compris dans les composants du socle (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0001-architecture-multi-marque--docs`,children:`ADR 0001`}),`, critère 2).`]}),`
`,(0,c.jsx)(t.li,{children:`Deux marques coexistent sur une page (ADR 0001, critère 4).`}),`
`,(0,c.jsx)(t.li,{children:`Une application télécharge seulement les icônes qu'elle affiche.`}),`
`,(0,c.jsx)(t.li,{children:`Les icônes publiées sont optimisées, et aucune n'exécute de code.`}),`
`,(0,c.jsx)(t.li,{children:`Une icône prend la couleur du texte, en couleurs forcées aussi.`}),`
`,(0,c.jsx)(t.li,{children:`Les sources servent aussi aux sorties natives (ADR 0004).`}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d1--package-et-sources`,children:`D1 — Package et sources`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[`Option A — Dans `,(0,c.jsx)(t.code,{children:`@unicorne/components`}),`.`]}),` Une application sans Lit, ou une plateforme native, installe des composants web pour lire des SVG.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[`Option B — Un package `,(0,c.jsx)(t.code,{children:`@unicorne/icons`}),`, sans dépendance d'exécution.`]}),` Il publie des SVG optimisés et un module JS par icône.`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:(0,c.jsx)(t.strong,{children:`Décision : B.`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Les sources sont dans `,(0,c.jsx)(t.code,{children:`packages/icons/src/`}),`, un fichier `,(0,c.jsx)(t.code,{children:`<nom>.svg`}),` par icône. Elles ne sont pas publiées.`]}),`
`,(0,c.jsx)(t.li,{children:`Le nom du fichier est le nom de l'icône. Ce nom est une API, comme le nom d'un token : le renommer ou le retirer est une version majeure.`}),`
`,(0,c.jsxs)(t.li,{children:[`Chaque icône occupe une grille de 24 × 24 et dessine en `,(0,c.jsx)(t.code,{children:`currentColor`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Les sorties sont générées et commitées, comme `,(0,c.jsx)(t.code,{children:`tokens.css`}),`. `,(0,c.jsx)(t.code,{children:`icons:check`}),` les compare aux sources.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d2--livraison-web`,children:`D2 — Livraison web`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option A — Un module avec tout le set.`}),` Une application télécharge toutes les icônes, même celles qu'elle n'affiche pas.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option B — Un sprite SVG`}),` (`,(0,c.jsx)(t.code,{children:`<use href="sprite.svg#nom">`}),`). L'application sert le fichier sur sa propre origine. Une marque fusionne son sprite avec celui du socle.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option C — Des custom properties CSS`}),` (`,(0,c.jsx)(t.code,{children:`--u-icon-nom: url(data:…)`}),`) dessinées par `,(0,c.jsx)(t.code,{children:`mask-image`}),`. Le remplacement suit la cascade, comme les tokens. Mais la feuille contient toutes les icônes, une icône n'a qu'une couleur, et un nom manquant ne se voit pas.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option D — Une déclaration explicite.`}),` L'application importe et enregistre chaque icône qu'elle utilise. Le rendu est synchrone. Mais chaque application tient sa liste, et un nom oublié n'apparaît qu'à l'exécution.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[`Option E — Un module par icône, et une table nom → `,(0,c.jsx)(t.code,{children:`import()`}),`.`]}),` Le bundler de l'application découpe un chunk par icône. Une icône se télécharge à son premier affichage.`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:(0,c.jsx)(t.strong,{children:`Décision : E.`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`@unicorne/icons`}),` exporte `,(0,c.jsx)(t.code,{children:`icons`}),` : chaque nom donne une fonction qui charge le module de l'icône.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Le module d'une icône exporte son markup SVG par défaut : `,(0,c.jsx)(t.code,{children:`@unicorne/icons/<nom>`}),`.`]}),`
`,(0,c.jsx)(t.li,{children:`Une icône chargée reste en cache : ses affichages suivants sont synchrones.`}),`
`,(0,c.jsx)(t.li,{children:`Une valeur du set peut aussi être le markup lui-même. L'icône s'affiche alors dès le premier rendu.`}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d3--remplacement-par-une-marque`,children:`D3 — Remplacement par une marque`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option A — Un registre global`}),` (`,(0,c.jsx)(t.code,{children:`registerIcons()`}),`). Une page n'a qu'un set : deux marques remplacent mutuellement leurs icônes (critère 2).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option B — Des custom properties CSS`}),` (D2, option C).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[`Option C — Le set est une propriété statique d'`,(0,c.jsx)(t.code,{children:`Icon`}),`.`]}),` Une marque l'étend dans une sous-classe, passée dans `,(0,c.jsx)(t.code,{children:`overrides`}),` (ADR 0001, D1). Chaque enregistrement a son set.`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:(0,c.jsx)(t.strong,{children:`Décision : C.`})}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-ts`,children:`export class AcmeIcon extends Icon {
  static override icons = { ...Icon.icons, ...acmeIcons };
}
defineComponents({ prefix: "acme", components, overrides: { icon: AcmeIcon } });
`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`alert`}),` déclare `,(0,c.jsx)(t.code,{children:`Icon`}),` dans ses `,(0,c.jsx)(t.code,{children:`dependencies`}),` et rend la balise de `,(0,c.jsx)(t.code,{children:`tagFor(Icon)`}),` (ADR 0001, D2). `,(0,c.jsx)(t.code,{children:`acme-alert`}),` rend donc `,(0,c.jsx)(t.code,{children:`acme-icon`}),`, avec le set d'ACME.`]}),`
`,(0,c.jsx)(t.li,{children:`La marque génère ses icônes avec l'outil du socle. Sa table charge ses propres modules à la demande.`}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`defineComponents()`}),` ne change pas.`]}),`
`]}),`
`,(0,c.jsxs)(t.h2,{id:`d4--composant-icon`,children:[`D4 — Composant `,(0,c.jsx)(t.code,{children:`icon`})]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option A — Une image`}),` (`,(0,c.jsx)(t.code,{children:`<img src="…svg">`}),`). L'icône ne prend pas la couleur du texte (critère 5).`]}),`
`,(0,c.jsx)(t.li,{children:(0,c.jsxs)(t.strong,{children:[`Option B — Le SVG inline, dans le shadow DOM d'`,(0,c.jsx)(t.code,{children:`u-icon`}),`.`]})}),`
`]}),`
`,(0,c.jsx)(t.p,{children:(0,c.jsx)(t.strong,{children:`Décision : B.`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Le composant vit dans `,(0,c.jsx)(t.code,{children:`@unicorne/components`}),`, qui dépend de `,(0,c.jsx)(t.code,{children:`@unicorne/icons`}),` en peer dependency.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Sans `,(0,c.jsx)(t.code,{children:`label`}),`, l'icône est décorative : `,(0,c.jsx)(t.code,{children:`aria-hidden="true"`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Avec `,(0,c.jsx)(t.code,{children:`label`}),`, l'icône a le rôle `,(0,c.jsx)(t.code,{children:`img`}),` et ce nom. Le rôle est dans le shadow DOM : l'ARIA par `,(0,c.jsx)(t.code,{children:`ElementInternals`}),` exclut Firefox 115 ESR.`]}),`
`,(0,c.jsx)(t.li,{children:`La boîte a sa taille avant le chargement : rien ne bouge quand l'icône apparaît.`}),`
`,(0,c.jsxs)(t.li,{children:[`Le token `,(0,c.jsx)(t.code,{children:`icon.size`}),` donne la taille. Il pointe vers le token sémantique `,(0,c.jsx)(t.code,{children:`size.icon`}),` (24 px).`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d5--optimisation-et-validation`,children:`D5 — Optimisation et validation`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option A — Publier les SVG tels qu'exportés.`}),` Ils gardent des dimensions et des couleurs fixes, des métadonnées et des chemins non optimisés.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[`Option B — Un générateur du socle, `,(0,c.jsx)(t.code,{children:`unicorne-icons`}),`.`]}),` Il vérifie chaque source, l'optimise avec SVGO et écrit les sorties. Les marques l'utilisent pour leurs icônes.`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Décision : B.`}),` Les règles des sources et la liste des optimisations sont dans `,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-r%C3%A9f%C3%A9rence-ic%C3%B4nes--docs`,children:`Icônes`}),`.`]}),`
`,(0,c.jsx)(t.h2,{id:`d6--technique-de-rendu`,children:`D6 — Technique de rendu`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Amendement du 18 novembre 2026.`}),` Un `,(0,c.jsx)(t.a,{href:`https://dev.to/stuffbreaker/using-css-masks-to-improve-icons-in-design-systems-bja`,rel:`nofollow`,children:`article de Burton Smith`}),` dessine les icônes d'un design system par un masque CSS. Cette décision compare les techniques de rendu d'une icône dans un shadow DOM.`]}),`
`,(0,c.jsx)(t.p,{children:`Faits vérifiés le 18 novembre 2026 :`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Temps de rendu :`}),` Cloud Four rend 1 000 icônes dans six navigateurs. Le masque est la technique la plus lente : 145 à 149 ms, contre 75 ms pour le SVG inline optimisé.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Chromium 151 :`}),` le benchmark de MorevM classe le SVG inline à ×1,39 du meilleur score, le masque par custom property à ×1,45 et le sprite externe à ×1,93.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`URL dans une custom property :`}),` elle se résout là où `,(0,c.jsx)(t.code,{children:`var()`}),` la substitue (CSSWG, issue 757). Les feuilles construites d'un shadow root ont l'URL de base du document.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Masque d'une autre origine :`}),` le navigateur le charge en mode CORS. Sans en-tête `,(0,c.jsx)(t.code,{children:`Access-Control-Allow-Origin`}),`, l'icône est vide.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[(0,c.jsx)(t.code,{children:`unsafeHTML()`}),` de Lit :`]}),` chaque instance de la directive crée son tableau `,(0,c.jsx)(t.code,{children:`strings`}),`. Le cache des templates de Lit ne le retrouve pas, et chaque élément analyse son markup.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[`Mesure sur `,(0,c.jsx)(t.code,{children:`u-icon`}),` :`]}),` 1 000 icônes `,(0,c.jsx)(t.code,{children:`close`}),` dans Chromium, Lit en mode développement. `,(0,c.jsx)(t.code,{children:`unsafeHTML()`}),` crée 1 000 templates en 125 à 175 ms. `,(0,c.jsx)(t.code,{children:`unsafeStatic()`}),` n'en crée aucun après la première icône, en 50 à 97 ms.`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:`Options :`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option A — Le SVG inline, avec un template partagé.`}),` `,(0,c.jsx)(t.code,{children:`unsafeStatic()`}),` de `,(0,c.jsx)(t.code,{children:`lit/static-html.js`}),` met le markup dans la clé du template. La page analyse une icône une fois, puis la clone.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option B — Un masque, et une custom property par icône en data URI.`}),` La feuille contient tout le set (critère 3). L'icône a une seule couleur. Un nom absent ne se voit pas.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option C — Un masque, et une custom property par icône en URL.`}),` Une URL relative du package se résout contre le document. Une icône d'une autre origine exige CORS. Vite intègre en data URI un fichier de moins de 4 Ko : l'option B revient.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option D — Un sprite externe`}),` (`,(0,c.jsx)(t.code,{children:`<use href="sprite.svg#nom">`}),`). `,(0,c.jsx)(t.code,{children:`<use>`}),` exige la même origine. Un `,(0,c.jsx)(t.code,{children:`#nom`}),` du document n'est pas visible depuis un shadow root. Chromium le rend le plus lentement.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option E — Une image`}),` (`,(0,c.jsx)(t.code,{children:`<img>`}),`). L'icône ne prend pas la couleur du texte (critère 5).`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Décision : A.`}),` La décision D4 (B) reste valide.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`u-icon`}),` rend son markup par `,(0,c.jsx)(t.code,{children:"staticHtml`${unsafeStatic(markup)}`"}),`, jamais par `,(0,c.jsx)(t.code,{children:`unsafeHTML()`}),`.`]}),`
`,(0,c.jsx)(t.li,{children:`Un test vérifie que trois éléments d'une même icône créent un seul template.`}),`
`,(0,c.jsxs)(t.li,{children:[`Le rendu serveur d'une icône donnée en markup s'hydrate dans trois moteurs (`,(0,c.jsx)(t.code,{children:`src/ssr.test.ts`}),`).`]}),`
`,(0,c.jsx)(t.li,{children:`Le masque ne donne aucun gain mesuré sur le SVG inline. Il enfreint les critères 3 et 5, et complique le remplacement par une marque (critère 1).`}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Condition de révision :`}),` une page qui affiche plusieurs milliers d'icônes monochromes, ou une icône visible avant l'hydratation sans markup dans le set.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`récapitulatif`,children:`Récapitulatif`}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Décision`}),(0,c.jsx)(`th`,{children:`Choix`}),(0,c.jsx)(`th`,{children:`Pourquoi`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`D1 — Package`}),(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`@unicorne/icons`}),`, sans dépendance d'exécution ; le nom du fichier est l'API`]}),(0,c.jsx)(`td`,{children:`Des SVG pour toutes les plateformes, sans Lit`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`D2 — Livraison web`}),(0,c.jsxs)(`td`,{children:[`Un module par icône, une table de `,(0,c.jsx)(t.code,{children:`import()`})]}),(0,c.jsx)(`td`,{children:`Une application télécharge ce qu'elle affiche`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`D3 — Remplacement`}),(0,c.jsxs)(`td`,{children:[`Sous-classe d'`,(0,c.jsx)(t.code,{children:`Icon`}),` dans `,(0,c.jsx)(t.code,{children:`overrides`})]}),(0,c.jsx)(`td`,{children:`Partout dans l'enregistrement ; deux marques par page`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`D4 — Composant`}),(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`u-icon`}),`, SVG inline, décoratif sans `,(0,c.jsx)(t.code,{children:`label`})]}),(0,c.jsx)(`td`,{children:`La couleur du texte, en couleurs forcées aussi`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`D5 — Optimisation`}),(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`unicorne-icons`}),` : vérifications, puis SVGO`]}),(0,c.jsx)(`td`,{children:`Des icônes légères, sans code exécutable`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`D6 — Rendu`}),(0,c.jsxs)(`td`,{children:[`SVG inline, analysé une fois par page (`,(0,c.jsx)(t.code,{children:`unsafeStatic()`}),`)`]}),(0,c.jsx)(`td`,{children:`Aucun gain mesuré du masque ; le masque enfreint les critères 3 et 5`})]})]})]}),`
`,(0,c.jsx)(t.h2,{id:`conséquences`,children:`Conséquences`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Code :`}),` le package `,(0,c.jsx)(t.code,{children:`packages/icons/`}),`, le composant `,(0,c.jsx)(t.code,{children:`icon`}),`, l'icône de variante d'`,(0,c.jsx)(t.code,{children:`alert`}),`, `,(0,c.jsx)(t.code,{children:`AcmeIcon`}),` et les icônes d'ACME.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Tokens :`}),` `,(0,c.jsx)(t.code,{children:`size.icon`}),`, `,(0,c.jsx)(t.code,{children:`icon.size`}),` et `,(0,c.jsx)(t.code,{children:`alert.gap`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Tests :`}),` le générateur, le composant, le remplacement dans `,(0,c.jsx)(t.code,{children:`alert`}),`. ACME vérifie que la page ne télécharge que les icônes affichées.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Documentation :`}),` amendement de l'ADR 0003, la référence `,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-r%C3%A9f%C3%A9rence-ic%C3%B4nes--docs`,children:`Icônes`}),`, le guide de marque, `,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-premiers-pas--docs`,children:`Premiers pas`}),`, la charte, `,(0,c.jsx)(t.code,{children:`AGENTS.md`}),` et le skill `,(0,c.jsx)(t.code,{children:`icons`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`questions-ouvertes`,children:`Questions ouvertes`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Export depuis Figma :`}),` le flux des icônes, comme celui des valeurs de tokens (ADR 0004, D2).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Sorties natives :`}),` un VectorDrawable pour Android, un catalogue d'assets pour iOS, et le remplacement d'une icône par une marque. L'injection de l'ADR 0004 (D5) est une piste.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Icônes multicolores :`}),` le générateur passe chaque couleur en `,(0,c.jsx)(t.code,{children:`currentColor`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Préchargement :`}),` une icône visible au chargement de la page apparaît après son module. Une application peut fournir son markup, ou précharger le module.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Relecture :`}),` un fichier `,(0,c.jsx)(t.code,{children:`CODEOWNERS`}),` pour `,(0,c.jsx)(t.code,{children:`packages/icons/src/`}),`, comme pour les tokens (ADR 0004, D1).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Enregistrement partiel chez une marque :`}),` `,(0,c.jsx)(t.code,{children:`defineComponents()`}),` refuse une surcharge d'un composant non demandé. Une application ACME ne peut donc pas enregistrer une partie du catalogue avec les surcharges d'ACME. Cette question concerne tous les composants, pas seulement les icônes.`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Amendement du 13 novembre 2026 :`}),` l'`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0006-design-system-de-marque--docs`,children:`ADR 0006`}),` tranche l'enregistrement partiel avec `,(0,c.jsx)(t.code,{children:`designSystem()`}),`. Une marque y donne ses icônes par l'option `,(0,c.jsx)(t.code,{children:`icons`}),`, sans sous-classe d'`,(0,c.jsx)(t.code,{children:`Icon`}),`.`]}),`
`,(0,c.jsx)(t.h2,{id:`sources`,children:`Sources`}),`
`,(0,c.jsx)(t.p,{children:`Consultées le 13 novembre 2026.`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://developer.chrome.com/blog/chrome-120-beta`,rel:`nofollow`,children:`Chrome 120 beta`}),` (Chrome for Developers) : propriétés `,(0,c.jsx)(t.code,{children:`mask-*`}),` sans préfixe.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://caniuse.com/mask-image`,rel:`nofollow`,children:`CSS property: mask-image`}),` (Can I use) : support partiel jusqu'à Chrome 119.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://caniuse.com/mdn-api_elementinternals_arialabel`,rel:`nofollow`,children:`ElementInternals API: ariaLabel`}),` (Can I use, données de MDN) : Firefox 119.`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:`Consultées le 18 novembre 2026, pour D6.`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://dev.to/stuffbreaker/using-css-masks-to-improve-icons-in-design-systems-bja`,rel:`nofollow`,children:`Using CSS Masks to Improve Icons in Design Systems`}),` (Burton Smith, DEV) : le masque par custom property.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://cloudfour.com/thinks/svg-icon-stress-test/`,rel:`nofollow`,children:`SVG Icon Stress Test`}),` (Cloud Four, 2021) : 1 000 icônes, onze techniques, six navigateurs.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://morevm.github.io/svg-icon-performance-benchmark/`,rel:`nofollow`,children:`SVG icon performance benchmark`}),` (MorevM, Chromium 151, octobre 2026) : Lighthouse et TBT, 1 000 icônes.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://lists.w3.org/Archives/Public/public-css-archive/2016Nov/0598.html`,rel:`nofollow`,children:`Relative URL resolution in var() references`}),` (CSSWG, issue 757) : l'URL se résout à la substitution.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://searchfox.org/firefox-main/source/testing/web-platform/tests/css/css-masking/mask-image/mask-image-cors-001.sub.html`,rel:`nofollow`,children:`mask-image-cors-001`}),` (Web Platform Tests) et `,(0,c.jsx)(t.a,{href:`https://bugzilla.mozilla.org/show_bug.cgi?id=1965469`,rel:`nofollow`,children:`bug 1965469`}),` (Mozilla) : le masque est chargé en mode CORS.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://chromium.googlesource.com/devtools/devtools-frontend/+/HEAD/front_end/ui/kit/icons/icon.css`,rel:`nofollow`,children:`icon.css`}),` (Chromium DevTools) : un masque, avec `,(0,c.jsx)(t.code,{children:`forced-color-adjust: none`}),` en couleurs forcées.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://kurtextrem.de/posts/svg-in-js`,rel:`nofollow`,children:`Breaking Up with SVG-in-JS`}),` (Kurt Extrem) : le coût d'un SVG compilé dans le bundle JS.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://cdn.jsdelivr.net/npm/@spectrum-web-components/iconset@1.12.0/README.md`,rel:`nofollow`,children:`@spectrum-web-components/iconset`}),` (Adobe) : les iconsets sont dépréciés au profit d'un module par icône.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`lit-html/directives/unsafe-html.js`}),` et `,(0,c.jsx)(t.code,{children:`lit-html/static.js`}),` (Lit 3) : le tableau `,(0,c.jsx)(t.code,{children:`strings`}),` de chaque directive, le cache des chaînes statiques.`]}),`
`]})]})}function s(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),r(),i()})))()}l();export{s as default};