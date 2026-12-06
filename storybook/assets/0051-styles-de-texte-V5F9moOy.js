import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t}from"./chunk-W22LQPXL-2iraCNOQ.js";import{C as n,S as r,x as i,y as a}from"./iframe-Dk-EjHG6.js";function o(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...n(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(a,{title:`Documentation/ADR/0051 Styles de texte`}),`
`,(0,c.jsx)(t.h1,{id:`adr-0051--styles-de-texte`,children:`ADR 0051 — Styles de texte`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Statut :`}),` accepté · `,(0,c.jsx)(t.strong,{children:`Date :`}),` 22 novembre 2026`]}),`
`,(0,c.jsx)(t.h2,{id:`contexte`,children:`Contexte`}),`
`,(0,c.jsx)(t.p,{children:`La typographie du socle est faite de tokens séparés : une police, des tailles, des graisses, un interligne. Aucun token ne dit quelle taille va avec quelle graisse et quel interligne.`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Chaque application assemble ses titres. L'application Vue d'exemple laissait ses `,(0,c.jsx)(t.code,{children:`h1`}),` au style du navigateur.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Les tailles s'arrêtent à `,(0,c.jsx)(t.code,{children:`font.size.lg`}),` (1,25 rem), celle du titre d'une modale. Un titre de page n'a pas de taille.`]}),`
`,(0,c.jsxs)(t.li,{children:[`L'`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0050-r%C3%A8gles-d-usage-des-espaces-de-la-typographie-et-du-mouvement--docs`,children:`ADR 0050`}),` laissait les tokens composites en question ouverte.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Figma n'a pas de variable de typographie (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0004-plateformes-natives-et-figma--docs`,children:`ADR 0004`}),`). Une typographie y est un style de texte.`]}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`ce-qui-existe`,children:`Ce qui existe`}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Source`}),(0,c.jsx)(`th`,{children:`Ce qu'elle fait d'une typographie`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`DTCG 2025.10`}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[`Le type composite `,(0,c.jsx)(t.code,{children:`typography`}),` : `,(0,c.jsx)(t.code,{children:`fontFamily`}),`, `,(0,c.jsx)(t.code,{children:`fontSize`}),`, `,(0,c.jsx)(t.code,{children:`fontWeight`}),`, `,(0,c.jsx)(t.code,{children:`letterSpacing`}),` et
`,(0,c.jsx)(t.code,{children:`lineHeight`}),`. `,(0,c.jsx)(t.code,{children:`lineHeight`}),` est un nombre, un multiple de `,(0,c.jsx)(t.code,{children:`fontSize`}),`. Chaque partie peut être
une référence à un token de son type.`]})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Terrazzo 2.10`}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[`La règle `,(0,c.jsx)(t.code,{children:`core/valid-typography`}),` exige les cinq parties. Son plugin CSS écrit une custom
property par partie, et son option `,(0,c.jsx)(t.code,{children:`utility`}),` écrit des classes `,(0,c.jsx)(t.code,{children:`font`}),`.`]})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Atlassian`}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[`Un style est un raccourci `,(0,c.jsx)(t.code,{children:`font`}),` dans un seul token : `,(0,c.jsx)(t.code,{children:`normal 653 24px/28px "Atlassian         Sans", …`}),` pour `,(0,c.jsx)(t.code,{children:`font.heading.large`}),`. L'espacement des lettres est un autre token.`]})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Web Awesome`}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[`Des classes `,(0,c.jsx)(t.code,{children:`wa-heading-*`}),`, `,(0,c.jsx)(t.code,{children:`wa-body-*`}),`, `,(0,c.jsx)(t.code,{children:`wa-caption-*`}),` et `,(0,c.jsx)(t.code,{children:`wa-longform-*`}),`, de `,(0,c.jsx)(t.code,{children:`3xs`}),` à
`,(0,c.jsx)(t.code,{children:`5xl`}),`.`]})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`GOV.UK`}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[`La balise d'un titre suit la page, une classe donne son style : `,(0,c.jsx)(t.code,{children:`govuk-heading-l`}),`. Le mixin
Sass `,(0,c.jsx)(t.code,{children:`govuk-font`}),` sert au CSS.`]})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Carbon`}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[`Le mixin `,(0,c.jsx)(t.code,{children:`type-classes`}),` écrit des classes `,(0,c.jsx)(t.code,{children:`.cds--type-{token}`}),`. Le package donne aussi des
styles par défaut aux `,(0,c.jsx)(t.code,{children:`h1`}),`, `,(0,c.jsx)(t.code,{children:`h2`}),`, `,(0,c.jsx)(t.code,{children:`p`}),`.`]})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Figma`}),(0,c.jsx)(`td`,{children:(0,c.jsx)(t.p,{children:`Six types de variables, aucun composite. Un style de texte lie une variable à sa police, sa
graisse, sa taille, son interligne et son espacement des lettres. Une variable d'espacement
des lettres est lue en pixels.`})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Tokens Studio`}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[`Un token `,(0,c.jsx)(t.code,{children:`typography`}),` devient un style de texte, et ses parties des variables. Un interligne
en pourcentage reste une valeur du style. Un interligne sans unité est lu en pixels.`]})})]})]})]}),`
`,(0,c.jsx)(t.h2,{id:`d1--un-token-composite-par-style-de-texte`,children:`D1 — Un token composite par style de texte`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option A — Des tokens séparés`}),`, assemblés par chaque application (statu quo).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[`Option B — Un token `,(0,c.jsx)(t.code,{children:`typography`}),` par style`]}),`, au niveau sémantique. Chaque partie est un alias d'un token primitif ou sémantique.`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Décision : B.`}),` Le groupe `,(0,c.jsx)(t.code,{children:`text`}),` a six styles.`]}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Token`}),(0,c.jsx)(`th`,{children:`Taille`}),(0,c.jsx)(`th`,{children:`Graisse`}),(0,c.jsx)(`th`,{children:`Interligne`}),(0,c.jsx)(`th`,{children:`Usage`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`text.heading.xl`})}),(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`font.size.2xl`}),` (2 rem)`]}),(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`semibold`})}),(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`heading`}),` (1,25)`]}),(0,c.jsxs)(`td`,{children:[`Le titre d'une page : son `,(0,c.jsx)(t.code,{children:`h1`})]})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`text.heading.lg`})}),(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`font.size.xl`}),` (1,5 rem)`]}),(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`semibold`})}),(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`heading`}),` (1,25)`]}),(0,c.jsxs)(`td`,{children:[`Le titre d'une section : un `,(0,c.jsx)(t.code,{children:`h2`})]})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`text.heading.md`})}),(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`font.size.lg`}),` (1,25 rem)`]}),(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`semibold`})}),(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`body`}),` (1,5)`]}),(0,c.jsxs)(`td`,{children:[`Le titre d'une région, comme celui d'une modale : un `,(0,c.jsx)(t.code,{children:`h3`})]})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`text.heading.sm`})}),(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`font.size.md`}),` (1 rem)`]}),(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`semibold`})}),(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`body`}),` (1,5)`]}),(0,c.jsxs)(`td`,{children:[`Un petit titre, de la taille du texte : un `,(0,c.jsx)(t.code,{children:`h4`})]})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`text.body.md`})}),(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`font.size.md`}),` (1 rem)`]}),(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`regular`})}),(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`body`}),` (1,5)`]}),(0,c.jsx)(`td`,{children:`Le texte de la page`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`text.body.sm`})}),(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`font.size.sm`}),` (0,875 rem)`]}),(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`regular`})}),(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`body`}),` (1,5)`]}),(0,c.jsx)(`td`,{children:`Un texte secondaire : une légende, une aide`})]})]})]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`checkLevels()`}),` accepte un composite sémantique dont chaque partie est un alias. Une partie littérale fait échouer le build, comme une valeur littérale hors des primitives.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Les tokens `,(0,c.jsx)(t.code,{children:`font.size.xl`}),`, `,(0,c.jsx)(t.code,{children:`font.size.2xl`}),`, `,(0,c.jsx)(t.code,{children:`font.line-height.heading`}),` et `,(0,c.jsx)(t.code,{children:`font.letter-spacing.normal`}),` complètent l'échelle. Terrazzo exige un espacement des lettres : il vaut 0.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`text.heading.md`}),` garde l'interligne et la graisse du titre d'une modale ou d'un tiroir.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d2--sur-le-web--une-custom-property-et-une-classe`,children:`D2 — Sur le web : une custom property et une classe`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option A — Une custom property par partie`}),`, comme Terrazzo : `,(0,c.jsx)(t.code,{children:`--u-text-heading-xl-font-size`}),`. Cinq custom properties qui répètent cinq tokens.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[`Option B — Un raccourci `,(0,c.jsx)(t.code,{children:`font`})]}),`, comme Atlassian : `,(0,c.jsx)(t.code,{children:`font: var(--u-text-heading-xl)`}),`. Il sert dans une feuille CSS et dans un shadow DOM.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option C — Des classes`}),`, comme Web Awesome et GOV.UK : `,(0,c.jsx)(t.code,{children:`class="u-text-heading-xl"`}),`. Elles servent dans le HTML, mais n'atteignent ni une feuille CSS ni un shadow DOM.`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:(0,c.jsx)(t.strong,{children:`Décision : B et C.`})}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-css`,children:`:root,
[data-brand] {
  --u-text-heading-xl: var(--u-font-weight-semibold)
    var(--u-font-size-2xl)/var(--u-font-line-height-heading) var(--u-font-family-body);
}

@layer u.utilities {
  .u-text-heading-xl {
    font: var(--u-text-heading-xl);
    letter-spacing: var(--u-font-letter-spacing-normal);
  }
}
`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Le raccourci `,(0,c.jsx)(t.code,{children:`font`}),` ne porte pas d'espacement des lettres : la classe l'écrit à part, et une feuille CSS aussi.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`tokensCss()`}),` écrit les classes dans la feuille de page, dans la couche `,(0,c.jsx)(t.code,{children:`u.utilities`}),`. Les `,(0,c.jsx)(t.code,{children:`var()`}),` se résolvent sur l'élément : une classe suit la marque et le thème de sa zone (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0013-port%C3%A9es-de-marque-et-de-th%C3%A8me--docs`,children:`ADR 0013`}),`).`]}),`
`,(0,c.jsxs)(t.li,{children:[`Une classe porte le préfixe du design system, comme ses balises : `,(0,c.jsx)(t.code,{children:`.acme-text-heading-xl`}),` dans le `,(0,c.jsx)(t.code,{children:`theme.css`}),` d'ACME. Le préfixe évite un conflit avec une classe de l'application, comme `,(0,c.jsx)(t.code,{children:`wa-`}),` et `,(0,c.jsx)(t.code,{children:`govuk-`}),`.`]}),`
`,(0,c.jsx)(t.li,{children:`Un composant garde ses tokens de composant : une classe de la page n'atteint pas son shadow DOM.`}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d3--les-titres-et-le-texte-de-la-page`,children:`D3 — Les titres et le texte de la page`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`reset.css`}),`, optionnel, donne un style au texte de la page et à ses titres, comme les styles par défaut de Carbon : `,(0,c.jsx)(t.code,{children:`body`}),` prend `,(0,c.jsx)(t.code,{children:`text.body.md`}),`, `,(0,c.jsx)(t.code,{children:`h1`}),` prend `,(0,c.jsx)(t.code,{children:`text.heading.xl`}),`, `,(0,c.jsx)(t.code,{children:`h2`}),` prend `,(0,c.jsx)(t.code,{children:`text.heading.lg`}),`, `,(0,c.jsx)(t.code,{children:`h3`}),` prend `,(0,c.jsx)(t.code,{children:`text.heading.md`}),`, et `,(0,c.jsx)(t.code,{children:`h4`}),` à `,(0,c.jsx)(t.code,{children:`h6`}),` prennent `,(0,c.jsx)(t.code,{children:`text.heading.sm`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Ces styles sont dans la couche `,(0,c.jsx)(t.code,{children:`u.base`}),`, avant `,(0,c.jsx)(t.code,{children:`u.utilities`}),`. Une classe donne un autre style à un titre : `,(0,c.jsx)(t.code,{children:`<h2 class="u-text-heading-xl">`}),`. La balise suit la structure de la page, la classe son importance, comme chez GOV.UK.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d4--dans-figma--un-style-de-texte`,children:`D4 — Dans Figma : un style de texte`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Un token `,(0,c.jsx)(t.code,{children:`text.heading.xl`}),` devient le style de texte `,(0,c.jsx)(t.code,{children:`text/heading/xl`}),`.`]}),`
`,(0,c.jsx)(t.li,{children:`Sa police, sa graisse et sa taille se lient aux variables de leurs tokens.`}),`
`,(0,c.jsx)(t.li,{children:`Son interligne est un pourcentage du style, sans variable : 125 % ou 150 %. Tokens Studio lit un interligne sans unité en pixels.`}),`
`,(0,c.jsx)(t.li,{children:`Son espacement des lettres se lie à la variable de son token. Une variable d'espacement est lue en pixels : un espacement relatif n'a pas de variable.`}),`
`,(0,c.jsx)(t.li,{children:`Le build n'écrit pas les fichiers qu'importe Figma (ADR 0004, D2). Le manifest de tokens donne à un plugin Figma ce qu'il faut pour créer les styles : les parties de chaque style, et sa valeur.`}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d5--dans-les-outils-de-documentation`,children:`D5 — Dans les outils de documentation`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Le manifest de tokens donne à un style sa valeur `,(0,c.jsx)(t.code,{children:`font`}),` résolue, ses `,(0,c.jsx)(t.code,{children:`parts`}),` et sa `,(0,c.jsx)(t.code,{children:`className`}),`. `,(0,c.jsx)(t.code,{children:`tokenManifest()`}),` reçoit le préfixe de ses classes : `,(0,c.jsx)(t.code,{children:`classPrefix`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`token text.heading.xl`}),` donne la classe, le CSS et les parties du style. `,(0,c.jsx)(t.code,{children:`token u-text-heading-xl`}),` trouve le style par sa classe.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`check`}),` connaît les styles :`,`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`unknown-text-style`}),` (erreur) signale une classe `,(0,c.jsx)(t.code,{children:`<préfixe>-text-…`}),` qu'aucun style ne porte, avec une suggestion ;`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`raw-value`}),` lit le raccourci `,(0,c.jsx)(t.code,{children:`font`}),` : une valeur qu'un style porte donne sa correction, `,(0,c.jsx)(t.code,{children:`var(--u-text-heading-xl)`}),`.`]}),`
`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`Les règles d'usage du groupe `,(0,c.jsx)(t.code,{children:`text`}),` sont dans `,(0,c.jsx)(t.code,{children:`typography.dsds.yaml`}),` (ADR 0050). La vue d'une marque les donne avec ses classes.`]}),`
`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{children:`src/App.vue:2:7 error ACME has no text style "acme-text-heading-xxl": the class sets nothing. Did you mean "acme-text-heading-xl"? (unknown-text-style) [suggestion]
`})}),`
`,(0,c.jsx)(t.h2,{id:`conséquences`,children:`Conséquences`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[(0,c.jsx)(t.code,{children:`@unicorne/tokens`}),` :`]}),` le groupe `,(0,c.jsx)(t.code,{children:`text`}),`, les quatre tokens de `,(0,c.jsx)(t.code,{children:`font`}),` qui complètent l'échelle, les styles et leurs classes dans `,(0,c.jsx)(t.code,{children:`tokens.css`}),`. `,(0,c.jsx)(t.code,{children:`checkLevels()`}),` lit un composite, `,(0,c.jsx)(t.code,{children:`tokensCss()`}),` et `,(0,c.jsx)(t.code,{children:`tokenManifest()`}),` reçoivent `,(0,c.jsx)(t.code,{children:`classPrefix`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[(0,c.jsx)(t.code,{children:`@unicorne/components`}),` :`]}),` `,(0,c.jsx)(t.code,{children:`reset.css`}),` donne leur style au texte de la page et aux titres.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[(0,c.jsx)(t.code,{children:`@unicorne/catalog`}),` :`]}),` `,(0,c.jsx)(t.code,{children:`TokenDoc.parts`}),` et `,(0,c.jsx)(t.code,{children:`className`}),`, la règle `,(0,c.jsx)(t.code,{children:`unknown-text-style`}),`, la famille `,(0,c.jsx)(t.code,{children:`font`}),` de `,(0,c.jsx)(t.code,{children:`raw-value`}),`. Le renommage d'une marque change le préfixe de ses classes.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`ACME :`}),` ses classes `,(0,c.jsx)(t.code,{children:`acme-text-*`}),` sont dans son `,(0,c.jsx)(t.code,{children:`theme.css`}),`. Son test vérifie dans le navigateur qu'une classe prend sa police. L'application Vue donne leur style à ses `,(0,c.jsx)(t.code,{children:`h1`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`questions-ouvertes`,children:`Questions ouvertes`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Tailles selon l'écran :`}),` un titre plus petit sur un téléphone, comme les tailles de GOV.UK sous 640 px.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Styles Figma :`}),` un plugin qui crée les styles de texte depuis le manifest de tokens.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Composants :`}),` les tokens d'un titre de composant, comme `,(0,c.jsx)(t.code,{children:`modal.heading-font-size`}),`, en alias d'un style de texte.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Plateformes natives :`}),` un style en `,(0,c.jsx)(t.code,{children:`TextStyle`}),` de Compose et en police de SwiftUI, dans les générateurs de l'ADR 0004 (D4).`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`sources`,children:`Sources`}),`
`,(0,c.jsx)(t.p,{children:`Consultées le 22 novembre 2026.`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://www.designtokens.org/tr/2025.10/format/`,rel:`nofollow`,children:`Design Tokens Format Module 2025.10`}),` (DTCG) : le type `,(0,c.jsx)(t.code,{children:`typography`}),`, et `,(0,c.jsx)(t.code,{children:`lineHeight`}),` en multiple de `,(0,c.jsx)(t.code,{children:`fontSize`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://terrazzo.app/docs/integrations/css/`,rel:`nofollow`,children:`CSS`}),` (Terrazzo) : les custom properties d'une typographie, l'option `,(0,c.jsx)(t.code,{children:`utility`}),`. Le code de `,(0,c.jsx)(t.code,{children:`core/valid-typography`}),` dans `,(0,c.jsx)(t.code,{children:`@terrazzo/parser`}),` 2.10.0 : les cinq parties exigées.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://atlassian.design/foundations/typography`,rel:`nofollow`,children:`Typography`}),` et `,(0,c.jsx)(t.a,{href:`https://unpkg.com/@atlaskit/tokens/dist/esm/artifacts/tokens-raw/atlassian-typography.js`,rel:`nofollow`,children:`atlassian-typography.js`}),` (Atlassian, `,(0,c.jsx)(t.code,{children:`@atlaskit/tokens`}),` 20.14.0) : un style en raccourci `,(0,c.jsx)(t.code,{children:`font`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://webawesome.com/docs/utilities/text/`,rel:`nofollow`,children:`Text utilities`}),` (Web Awesome) : les classes de texte.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://design-system.service.gov.uk/styles/type-scale/`,rel:`nofollow`,children:`Type scale`}),` et `,(0,c.jsx)(t.a,{href:`https://design-system.service.gov.uk/styles/headings/`,rel:`nofollow`,children:`Headings`}),` (GOV.UK) : les classes de titre, le mixin `,(0,c.jsx)(t.code,{children:`govuk-font`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://carbondesignsystem.com/elements/typography/code/`,rel:`nofollow`,children:`Typography code`}),` (Carbon) : le mixin `,(0,c.jsx)(t.code,{children:`type-classes`}),`, les styles par défaut.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://developers.figma.com/docs/plugins/api/TextStyle/`,rel:`nofollow`,children:`TextStyle`}),`, `,(0,c.jsx)(t.a,{href:`https://developers.figma.com/docs/plugins/api/VariableBindableTextField/`,rel:`nofollow`,children:`VariableBindableTextField`}),` et `,(0,c.jsx)(t.a,{href:`https://developers.figma.com/docs/plugins/api/VariableResolvedDataType/`,rel:`nofollow`,children:`VariableResolvedDataType`}),` (API Plugin de Figma) : les champs d'un style liés à une variable, les types de variables.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://help.figma.com/hc/en-us/articles/14506821864087-Overview-of-variables-collections-and-modes`,rel:`nofollow`,children:`Overview of variables, collections, and modes`}),` (Figma) : les variables d'un style de texte, l'espacement des lettres en pixels.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://docs.tokens.studio/manage-tokens/token-types/typography`,rel:`nofollow`,children:`Typography`}),` (Tokens Studio) : un token `,(0,c.jsx)(t.code,{children:`typography`}),` en style de texte, l'interligne en pourcentage.`]}),`
`]})]})}function s(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),r(),i()})))()}l();export{s as default};