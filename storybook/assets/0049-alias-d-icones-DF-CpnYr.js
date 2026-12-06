import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t}from"./chunk-W22LQPXL-2iraCNOQ.js";import{C as n,S as r,x as i,y as a}from"./iframe-Dk-EjHG6.js";function o(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...n(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(a,{title:`Documentation/ADR/0049 Alias d'icônes`}),`
`,(0,c.jsx)(t.h1,{id:`adr-0049--alias-dicônes`,children:`ADR 0049 — Alias d'icônes`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Statut :`}),` accepté · `,(0,c.jsx)(t.strong,{children:`Date :`}),` 22 novembre 2026`]}),`
`,(0,c.jsx)(t.h2,{id:`contexte`,children:`Contexte`}),`
`,(0,c.jsxs)(t.p,{children:[`Le nom d'une icône est une API (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0005-ic%C3%B4nes--docs`,children:`ADR 0005`}),`). Une application écrit `,(0,c.jsx)(t.code,{children:`<acme-icon name="favorite">`}),`. Renommer l'icône `,(0,c.jsx)(t.code,{children:`star`}),` casse cette page : le composant n'affiche rien, et avertit dans la console.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Un renommage corrige un nom mal choisi, une faute, ou un doublon de deux icônes semblables.`}),`
`,(0,c.jsx)(t.li,{children:`Une marque renomme ses propres icônes, et le socle les siennes.`}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`check`}),` connaît les noms du jeu (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0044-ic%C3%B4nes-dans-les-outils-de-documentation--docs`,children:`ADR 0044`}),`) : il refuse l'ancien nom sans dire le nouveau.`]}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`ce-qui-existe`,children:`Ce qui existe`}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Source`}),(0,c.jsx)(`th`,{children:`Un ancien nom`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Lucide`}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`aliases`}),`, dans le JSON d'une icône : des objets `,(0,c.jsx)(t.code,{children:`name`}),`, `,(0,c.jsx)(t.code,{children:`deprecated`}),`, `,(0,c.jsx)(t.code,{children:`deprecationReason`}),`
(`,(0,c.jsx)(t.code,{children:`alias.typo`}),`, `,(0,c.jsx)(t.code,{children:`alias.name`}),`, `,(0,c.jsx)(t.code,{children:`alias.duplicate`}),`) et `,(0,c.jsx)(t.code,{children:`toBeRemovedInVersion`}),`. Une raison
demande `,(0,c.jsx)(t.code,{children:`deprecated`}),`.`]})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Font Awesome`}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`aliases.names`}),` dans `,(0,c.jsx)(t.code,{children:`icons.yml`}),`. La version 7 garde des icônes renommées comme alias de
leur nouveau nom.`]})})]})]})]}),`
`,(0,c.jsx)(t.h2,{id:`d1--les-alias-dune-icône`,children:`D1 — Les alias d'une icône`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option A — Copier l'icône sous son ancien nom.`}),` Deux icônes à tenir, et une marque qui remplace l'une garde l'autre.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option B — Un alias`}),`, dans le `,(0,c.jsx)(t.code,{children:`<nom>.json`}),` de l'icône, comme Lucide.`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:(0,c.jsx)(t.strong,{children:`Décision : B.`})}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-json`,children:`{ "aliases": [{ "name": "favorite", "deprecated": true, "deprecationReason": "alias.name" }] }
`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Un alias sans `,(0,c.jsx)(t.code,{children:`deprecated`}),` est un autre nom de l'icône. Un alias `,(0,c.jsx)(t.code,{children:`deprecated`}),` est un ancien nom.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`unicorne-icons`}),` refuse un alias qui n'est pas un nom d'icône, qui porte le nom d'une icône ou d'un autre alias, et une raison sans `,(0,c.jsx)(t.code,{children:`deprecated`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Le socle n'a pas de versions : `,(0,c.jsx)(t.code,{children:`toBeRemovedInVersion`}),` attend les versions de l'`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0015-versions-et-contrat-api--docs`,children:`ADR 0015`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d2--un-alias-affiche-licône-quil-nomme`,children:`D2 — Un alias affiche l'icône qu'il nomme`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`unicorne-icons`}),` exporte la table des alias à côté du jeu : `,(0,c.jsx)(t.code,{children:`iconAliases`}),` pour le socle, `,(0,c.jsx)(t.code,{children:`acmeIconAliases`}),` pour `,(0,c.jsx)(t.code,{children:`--export acmeIcons`}),`. Le type `,(0,c.jsx)(t.code,{children:`IconAlias`}),` liste les alias.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`Icon.aliases`}),` lit la table du socle. `,(0,c.jsx)(t.code,{children:`designSystem({ iconAliases })`}),` y ajoute celle d'une marque.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`icon`}),` résout un alias avant de chercher l'icône : l'icône qu'une marque met à la place de celle du socle s'affiche sous ses deux noms.`]}),`
`]}),`
`,(0,c.jsxs)(t.h2,{id:`d3--check-signale-un-ancien-nom-et-le-corrige`,children:[`D3 — `,(0,c.jsx)(t.code,{children:`check`}),` signale un ancien nom, et le corrige`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`deprecated-icon`}),` signale l'ancien nom, en avertissement : la page l'affiche encore.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Sa correction écrit le nouveau nom. Elle est sûre : la même icône s'affiche (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0045-corrections-de-check--docs`,children:`ADR 0045`}),`).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`unknown-icon`}),` connaît les alias. `,(0,c.jsx)(t.code,{children:`icons`}),` et `,(0,c.jsx)(t.code,{children:`list_icons`}),` les listent, et une recherche les trouve.`]}),`
`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{children:`src/page.html:1:12 warning name="favorite" on <acme-icon>: the icon is renamed "star". (deprecated-icon) [fix]
`})}),`
`,(0,c.jsx)(t.h2,{id:`conséquences`,children:`Conséquences`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[(0,c.jsx)(t.code,{children:`@unicorne/icons`}),` :`]}),` `,(0,c.jsx)(t.code,{children:`aliases`}),` dans `,(0,c.jsx)(t.code,{children:`<nom>.json`}),`, la table des alias et le type `,(0,c.jsx)(t.code,{children:`IconAlias`}),` dans `,(0,c.jsx)(t.code,{children:`js/index.js`}),`, les alias dans `,(0,c.jsx)(t.code,{children:`icon-manifest.json`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[(0,c.jsx)(t.code,{children:`@unicorne/components`}),` :`]}),` `,(0,c.jsx)(t.code,{children:`Icon.aliases`}),`, `,(0,c.jsx)(t.code,{children:`iconAliases`}),` de `,(0,c.jsx)(t.code,{children:`designSystem()`}),` et de `,(0,c.jsx)(t.code,{children:`DesignSystemSettings`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[(0,c.jsx)(t.code,{children:`@unicorne/catalog`}),` :`]}),` `,(0,c.jsx)(t.code,{children:`IconDoc.aliases`}),`, `,(0,c.jsx)(t.code,{children:`findIcon()`}),` par alias, la règle `,(0,c.jsx)(t.code,{children:`deprecated-icon`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`ACME :`}),` `,(0,c.jsx)(t.code,{children:`star`}),` s'appelait `,(0,c.jsx)(t.code,{children:`favorite`}),`. Son test affiche l'ancien nom dans le navigateur, et le fait corriger par `,(0,c.jsx)(t.code,{children:`check --fix`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`questions-ouvertes`,children:`Questions ouvertes`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Retrait :`}),` quand retirer un alias déprécié, une fois les versions décidées.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`sources`,children:`Sources`}),`
`,(0,c.jsx)(t.p,{children:`Consultées le 22 novembre 2026.`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://raw.githubusercontent.com/lucide-icons/lucide/main/icon.schema.json`,rel:`nofollow`,children:`icon.schema.json`}),` (Lucide) : `,(0,c.jsx)(t.code,{children:`aliases`}),`, `,(0,c.jsx)(t.code,{children:`deprecated`}),`, `,(0,c.jsx)(t.code,{children:`deprecationReason`}),`, `,(0,c.jsx)(t.code,{children:`toBeRemovedInVersion`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://lucide.dev/guide/advanced/aliased-names`,rel:`nofollow`,children:`Aliased names`}),` (Lucide) : plusieurs noms pour une icône.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://docs.fontawesome.com/web/setup/upgrade/whats-changed`,rel:`nofollow`,children:`What's changed`}),` (Font Awesome 7) : icônes renommées gardées comme alias.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://raw.githubusercontent.com/FortAwesome/Font-Awesome/6.x/metadata/icons.yml`,rel:`nofollow`,children:`icons.yml`}),` (Font Awesome, branche `,(0,c.jsx)(t.code,{children:`6.x`}),`) : `,(0,c.jsx)(t.code,{children:`aliases.names`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),r(),i()})))()}l();export{s as default};