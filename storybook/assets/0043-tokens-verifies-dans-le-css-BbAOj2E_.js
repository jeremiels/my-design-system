import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t}from"./chunk-W22LQPXL-2iraCNOQ.js";import{C as n,S as r,x as i,y as a}from"./iframe-Dk-EjHG6.js";function o(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...n(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(a,{title:`Documentation/ADR/0043 Tokens vérifiés dans le CSS`}),`
`,(0,c.jsx)(t.h1,{id:`adr-0043--tokens-vérifiés-dans-le-css`,children:`ADR 0043 — Tokens vérifiés dans le CSS`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Statut :`}),` accepté · `,(0,c.jsx)(t.strong,{children:`Date :`}),` 22 novembre 2026`]}),`
`,(0,c.jsx)(t.h2,{id:`contexte`,children:`Contexte`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`check`}),` vérifie le markup d'une application : ses balises, ses attributs, ses règles d'usage (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0040-r%C3%A8gles-d-usage-v%C3%A9rifi%C3%A9es--docs`,children:`ADR 0040`}),`). Il ne lit pas son CSS.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Le CSS d'une application lit les tokens du design system : `,(0,c.jsx)(t.code,{children:`var(--u-spacing-md)`}),`. Un nom faux ne lève aucune erreur. Le navigateur ignore la déclaration, et rien ne le signale.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Un agent invente parfois un nom plausible : `,(0,c.jsx)(t.code,{children:`--u-spacing-medium`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Une primitive (`,(0,c.jsx)(t.code,{children:`--u-palette-brand-600`}),`) ne suit pas les thèmes. Le token sémantique de l'intention les suit.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Une valeur brute (`,(0,c.jsx)(t.code,{children:`#1c65c8`}),`, `,(0,c.jsx)(t.code,{children:`16px`}),`) reste la même en thème sombre et dans une autre marque.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Les tokens sont dans le modèle des outils de documentation (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0042-tokens-dans-les-outils-de-documentation--docs`,children:`ADR 0042`}),`). `,(0,c.jsx)(t.code,{children:`check`}),` peut les comparer au CSS.`]}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`ce-qui-existe`,children:`Ce qui existe`}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Outil`}),(0,c.jsx)(`th`,{children:`Ce qu'il vérifie`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`@primer/stylelint-config`}),` (GitHub)`]}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`primer/colors`}),` refuse une couleur brute dans `,(0,c.jsx)(t.code,{children:`color`}),`, `,(0,c.jsx)(t.code,{children:`background`}),`, `,(0,c.jsx)(t.code,{children:`border-*-color`}),`,
`,(0,c.jsx)(t.code,{children:`fill`}),` et `,(0,c.jsx)(t.code,{children:`stroke`}),`. `,(0,c.jsx)(t.code,{children:`primer/spacing`}),` donne la variable d'une marge ou d'un padding de même
valeur. `,(0,c.jsx)(t.code,{children:`csstools/value-no-unknown-custom-properties`}),` signale une custom property inconnue,
en avertissement.`]})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`stylelint-plugin-carbon-tokens`}),` (IBM)`]}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[`Une règle par famille de propriétés : `,(0,c.jsx)(t.code,{children:`theme-use`}),` (couleurs), `,(0,c.jsx)(t.code,{children:`layout-use`}),` (espaces et
tailles), `,(0,c.jsx)(t.code,{children:`type-use`}),`, `,(0,c.jsx)(t.code,{children:`motion-duration-use`}),`, `,(0,c.jsx)(t.code,{children:`motion-easing-use`}),`. Une valeur codée en dur
est une erreur, sauf celles d'`,(0,c.jsx)(t.code,{children:`acceptValues`}),`.`]})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`stylelint-declaration-strict-value`})}),(0,c.jsx)(`td`,{children:(0,c.jsx)(t.p,{children:`Une variable, une fonction ou un mot-clé pour les propriétés choisies. Aucune valeur n'est
exemptée par défaut.`})})]})]})]}),`
`,(0,c.jsx)(t.p,{children:`Ces outils sont des plugins de stylelint, liés à un design system. Le socle veut des règles qui lisent les tokens de chaque marque, dans la commande et le serveur MCP qu'elle publie déjà.`}),`
`,(0,c.jsxs)(t.h2,{id:`d1--check-lit-le-css`,children:[`D1 — `,(0,c.jsx)(t.code,{children:`check`}),` lit le CSS`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option A — Un plugin stylelint par design system`}),`, comme Primer et Carbon. L'application installe et configure un outil de plus, et un agent ne l'appelle pas par MCP.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[`Option B — `,(0,c.jsx)(t.code,{children:`check`}),` et `,(0,c.jsx)(t.code,{children:`check_markup`}),` lisent le CSS`]}),`, avec les tokens du modèle.`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:(0,c.jsx)(t.strong,{children:`Décision : B.`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`check`}),` lit les fichiers `,(0,c.jsx)(t.code,{children:`.css`}),`, les blocs `,(0,c.jsx)(t.code,{children:`<style>`}),` d'un composant Vue et l'attribut `,(0,c.jsx)(t.code,{children:`style`}),` de chaque élément.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Un bloc `,(0,c.jsx)(t.code,{children:`<style lang="scss">`}),` n'est pas du CSS : `,(0,c.jsx)(t.code,{children:`check`}),` le laisse.`]}),`
`,(0,c.jsxs)(t.li,{children:[`postcss lit le CSS. Un CSS qui ne se lit pas donne l'erreur `,(0,c.jsx)(t.code,{children:`css-syntax`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`checkCss()`}),` de `,(0,c.jsx)(t.code,{children:`@unicorne/catalog`}),` fait la même vérification sur une chaîne.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d2--trois-règles`,children:`D2 — Trois règles`}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Règle`}),(0,c.jsx)(`th`,{children:`Gravité`}),(0,c.jsx)(`th`,{children:`Elle signale`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`unknown-token`})}),(0,c.jsx)(`td`,{children:`Erreur`}),(0,c.jsx)(`td`,{children:(0,c.jsx)(t.p,{children:`Une custom property aux préfixes du design system qui n'est ni un token ni une custom
property d'un composant. Le message liste les tokens de son groupe.`})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`primitive-token`})}),(0,c.jsx)(`td`,{children:`Avertissement`}),(0,c.jsx)(`td`,{children:`Une primitive. Le message donne les tokens sémantiques dont elle est l'alias.`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`raw-value`})}),(0,c.jsx)(`td`,{children:`Avertissement`}),(0,c.jsx)(`td`,{children:`Une valeur brute qu'un token sémantique porte, ou une couleur brute.`})]})]})]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Une custom property de l'application (`,(0,c.jsx)(t.code,{children:`--app-gap`}),`) n'est pas vérifiée, ni sa déclaration.`]}),`
`,(0,c.jsx)(t.li,{children:`Un nom faux est une erreur : la déclaration ne s'applique pas. Une valeur brute est un avertissement : elle s'applique, mais ne suit ni le thème ni la marque.`}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`cssRules`}),` de `,(0,c.jsx)(t.code,{children:`extendDocs()`}),` ajoute les règles CSS d'une marque, et `,(0,c.jsx)(t.code,{children:`withoutRules`}),` retire une règle du socle par son `,(0,c.jsx)(t.code,{children:`id`}),`, comme pour le markup.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d3--les-valeurs-brutes-par-famille-de-propriétés`,children:`D3 — Les valeurs brutes, par famille de propriétés`}),`
`,(0,c.jsx)(t.p,{children:`Comme Carbon, chaque famille de propriétés lit les tokens d'un groupe sémantique.`}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Propriétés`}),(0,c.jsx)(`th`,{children:`Tokens`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`margin`}),`, `,(0,c.jsx)(t.code,{children:`padding`}),`, `,(0,c.jsx)(t.code,{children:`gap`}),`, `,(0,c.jsx)(t.code,{children:`inset`}),`, `,(0,c.jsx)(t.code,{children:`top`}),`… et leurs côtés`]}),(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`spacing`})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`border-radius`}),` et ses coins`]}),(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`radius`})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`font-size`}),`, `,(0,c.jsx)(t.code,{children:`font-weight`}),`, `,(0,c.jsx)(t.code,{children:`line-height`}),`, `,(0,c.jsx)(t.code,{children:`font-family`})]}),(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`font.size`}),`, `,(0,c.jsx)(t.code,{children:`font.weight`}),`, `,(0,c.jsx)(t.code,{children:`font.line-height`}),`, `,(0,c.jsx)(t.code,{children:`font.family`})]})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`border`}),`, `,(0,c.jsx)(t.code,{children:`outline`}),` et leur épaisseur`]}),(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`border`}),`, `,(0,c.jsx)(t.code,{children:`focus-ring`})]})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`transition`}),`, `,(0,c.jsx)(t.code,{children:`animation`}),`, leur durée et leur courbe`]}),(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`motion.duration`}),`, `,(0,c.jsx)(t.code,{children:`motion.easing`})]})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`box-shadow`}),`, valeur entière`]}),(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`shadow`})})]})]})]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Une valeur est signalée quand un token sémantique de la famille la porte : `,(0,c.jsx)(t.code,{children:`16px`}),` dans `,(0,c.jsx)(t.code,{children:`padding`}),` donne `,(0,c.jsx)(t.code,{children:`var(--u-spacing-md)`}),`. Les valeurs se comparent sous une forme : `,(0,c.jsx)(t.code,{children:`1rem`}),` vaut `,(0,c.jsx)(t.code,{children:`16px`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Une valeur qu'aucun token ne porte reste libre : `,(0,c.jsx)(t.code,{children:`13px`}),`, `,(0,c.jsx)(t.code,{children:`0`}),`, `,(0,c.jsx)(t.code,{children:`auto`}),`, `,(0,c.jsx)(t.code,{children:`100%`}),`. `,(0,c.jsx)(t.code,{children:`width`}),` et `,(0,c.jsx)(t.code,{children:`height`}),` ne sont pas vérifiées.`]}),`
`,(0,c.jsx)(t.li,{children:`Une ombre entière donne son token, sans second message pour sa couleur.`}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d4--les-couleurs-brutes-et-la-plus-proche`,children:`D4 — Les couleurs brutes, et la plus proche`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option A — Une couleur brute est signalée seulement si un token la porte`}),`, comme une autre valeur.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option B — Toute couleur brute est signalée`}),` : elle ne suit pas le thème sombre. Le message donne le token de la même couleur, ou les plus proches.`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:(0,c.jsx)(t.strong,{children:`Décision : B.`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Les propriétés lues : `,(0,c.jsx)(t.code,{children:`color`}),`, `,(0,c.jsx)(t.code,{children:`background`}),`, `,(0,c.jsx)(t.code,{children:`border`}),` et ses côtés, `,(0,c.jsx)(t.code,{children:`outline`}),`, `,(0,c.jsx)(t.code,{children:`fill`}),`, `,(0,c.jsx)(t.code,{children:`stroke`}),`, les ombres, `,(0,c.jsx)(t.code,{children:`text-decoration`}),`, `,(0,c.jsx)(t.code,{children:`caret-color`}),`, `,(0,c.jsx)(t.code,{children:`accent-color`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Les couleurs lues : l'hexadécimal, `,(0,c.jsx)(t.code,{children:`rgb()`}),`, `,(0,c.jsx)(t.code,{children:`hsl()`}),`, `,(0,c.jsx)(t.code,{children:`white`}),` et `,(0,c.jsx)(t.code,{children:`black`}),`. `,(0,c.jsx)(t.code,{children:`currentColor`}),` et `,(0,c.jsx)(t.code,{children:`transparent`}),` restent libres.`]}),`
`,(0,c.jsxs)(t.li,{children:[`La propriété donne un rôle : un texte pour `,(0,c.jsx)(t.code,{children:`color`}),`, un fond pour `,(0,c.jsx)(t.code,{children:`background`}),`, une bordure pour `,(0,c.jsx)(t.code,{children:`border`}),`. Le message cite d'abord les tokens de ce rôle.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Une couleur qu'un token d'un autre rôle porte le dit : `,(0,c.jsx)(t.code,{children:`#1c65c8`}),` dans `,(0,c.jsx)(t.code,{children:`color`}),` est la couleur d'un fond d'action.`]}),`
`,(0,c.jsx)(t.li,{children:`La distance se mesure dans OKLab, multipliée par 100 : sous 2, l'œil voit à peine la différence. Le message donne les trois tokens les plus proches et leur distance.`}),`
`,(0,c.jsxs)(t.li,{children:[`La recherche par valeur de l'ADR 0042 trouve aussi les plus proches : `,(0,c.jsx)(t.code,{children:`search "#1d66ca"`}),` donne `,(0,c.jsx)(t.code,{children:`--u-color-action-background`}),` (ΔE 0.4).`]}),`
`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{children:"app.css:4:3 warning `#d0d0d0` in border: a raw color doesn't follow the dark theme. Nearest tokens for border: `var(--u-color-border-default)` (ΔE 3.7), … (raw-value)\n"})}),`
`,(0,c.jsx)(t.h2,{id:`conséquences`,children:`Conséquences`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[(0,c.jsx)(t.code,{children:`@unicorne/catalog`}),` :`]}),` `,(0,c.jsx)(t.code,{children:`css-check.ts`}),` (`,(0,c.jsx)(t.code,{children:`checkCss()`}),`, `,(0,c.jsx)(t.code,{children:`vueStyles()`}),`, les trois règles, `,(0,c.jsx)(t.code,{children:`defaultCssRules`}),`), `,(0,c.jsx)(t.code,{children:`colors.ts`}),` (`,(0,c.jsx)(t.code,{children:`parseColor()`}),`, `,(0,c.jsx)(t.code,{children:`colorDistance()`}),`). `,(0,c.jsx)(t.code,{children:`cssRules`}),` dans `,(0,c.jsx)(t.code,{children:`DesignSystemDocs`}),`, `,(0,c.jsx)(t.code,{children:`DocsSource`}),` et `,(0,c.jsx)(t.code,{children:`DocsLayer`}),`. Une dépendance à postcss.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[(0,c.jsx)(t.code,{children:`checkMarkup()`}),` :`]}),` un fichier `,(0,c.jsx)(t.code,{children:`.css`}),`, les blocs `,(0,c.jsx)(t.code,{children:`<style>`}),` d'un `,(0,c.jsx)(t.code,{children:`.vue`}),`, les attributs `,(0,c.jsx)(t.code,{children:`style`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Commande :`}),` `,(0,c.jsx)(t.code,{children:`check`}),` lit aussi les fichiers `,(0,c.jsx)(t.code,{children:`.css`}),` d'un dossier. `,(0,c.jsx)(t.strong,{children:`Serveur :`}),` `,(0,c.jsx)(t.code,{children:`check_markup`}),` décrit le CSS, avec `,(0,c.jsx)(t.code,{children:`file`}),` en `,(0,c.jsx)(t.code,{children:`.css`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`ACME :`}),` son test vérifie un CSS fautif. L'application Vue passe sans problème : son CSS ne lit que des tokens sémantiques.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Limites :`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Une valeur dans `,(0,c.jsx)(t.code,{children:`calc()`}),` ou une autre fonction n'est pas lue, sauf une couleur.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Une liaison `,(0,c.jsx)(t.code,{children:`:style`}),` de Vue n'est pas lue.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Les couleurs nommées autres que `,(0,c.jsx)(t.code,{children:`white`}),` et `,(0,c.jsx)(t.code,{children:`black`}),` ne sont pas lues.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Un fichier Sass, ou un bloc `,(0,c.jsx)(t.code,{children:`lang="scss"`}),`, n'est pas lu.`]}),`
`]}),`
`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`questions-ouvertes`,children:`Questions ouvertes`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Correction :`}),` `,(0,c.jsx)(t.code,{children:`check --fix`}),` remplace une valeur par son token quand un seul token la porte. Décidé dans l'`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0045-corrections-de-check--docs`,children:`ADR 0045`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Templates de Lit :`}),` le CSS des `,(0,c.jsx)(t.code,{children:`css`}),` de Lit dans un fichier TypeScript. Décidé dans l'`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0048-templates-lit-dans-check--docs`,children:`ADR 0048`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`sources`,children:`Sources`}),`
`,(0,c.jsx)(t.p,{children:`Consultées le 22 novembre 2026.`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://github.com/primer/stylelint-config`,rel:`nofollow`,children:`stylelint-config`}),` (GitHub, Primer) : `,(0,c.jsx)(t.code,{children:`plugins/colors.js`}),`, `,(0,c.jsx)(t.code,{children:`plugins/spacing.js`}),`, `,(0,c.jsx)(t.code,{children:`index.js`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://github.com/carbon-design-system/stylelint-plugin-carbon-tokens`,rel:`nofollow`,children:`stylelint-plugin-carbon-tokens`}),` (IBM, Carbon) : règles, options, gravités.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://github.com/AndyOGo/stylelint-declaration-strict-value`,rel:`nofollow`,children:`stylelint-declaration-strict-value`}),` (AndyOGo) : options par défaut.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://bottosson.github.io/posts/oklab/`,rel:`nofollow`,children:`A perceptual color space for image processing`}),` (Björn Ottosson) : OKLab.`]}),`
`]})]})}function s(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),r(),i()})))()}l();export{s as default};