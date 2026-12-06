import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t}from"./chunk-W22LQPXL-2iraCNOQ.js";import{C as n,S as r,x as i,y as a}from"./iframe-Dk-EjHG6.js";function o(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...n(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(a,{title:`Documentation/ADR/0044 Icônes dans les outils de documentation`}),`
`,(0,c.jsx)(t.h1,{id:`adr-0044--icônes-dans-les-outils-de-documentation`,children:`ADR 0044 — Icônes dans les outils de documentation`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Statut :`}),` accepté · `,(0,c.jsx)(t.strong,{children:`Date :`}),` 22 novembre 2026`]}),`
`,(0,c.jsx)(t.h2,{id:`contexte`,children:`Contexte`}),`
`,(0,c.jsxs)(t.p,{children:[`Un développeur, ou un agent, écrit `,(0,c.jsx)(t.code,{children:`<acme-icon name="…">`}),`. Il cherche l'icône d'un besoin : fermer, une erreur, une flèche. Il doit écrire un nom que le jeu d'icônes contient.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Le jeu du socle a 11 icônes, des fichiers SVG de `,(0,c.jsx)(t.code,{children:`@unicorne/icons`}),` (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0005-ic%C3%B4nes--docs`,children:`ADR 0005`}),`). Une marque ajoute les siennes, ou remplace une icône du socle par son nom.`]}),`
`,(0,c.jsx)(t.li,{children:`Le nom est la seule donnée d'une icône. Rien ne dit son sens, ni les mots qui la trouvent.`}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`name`}),` est un attribut de type `,(0,c.jsx)(t.code,{children:`string`}),`. `,(0,c.jsx)(t.code,{children:`check`}),` ne connaît pas ses valeurs.`]}),`
`,(0,c.jsx)(t.li,{children:`Un nom inconnu n'affiche rien. Le composant le signale dans la console du navigateur, une fois.`}),`
`,(0,c.jsxs)(t.li,{children:[`La commande et le serveur MCP documentent les composants et les tokens (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0042-tokens-dans-les-outils-de-documentation--docs`,children:`ADR 0042`}),`). Ils ne listent pas les icônes.`]}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`ce-qui-existe`,children:`Ce qui existe`}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Source`}),(0,c.jsx)(`th`,{children:`Ce qu'elle dit d'une icône`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Lucide`}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[`Un fichier JSON par icône, à côté du SVG : `,(0,c.jsx)(t.code,{children:`tags`}),`, `,(0,c.jsx)(t.code,{children:`categories`}),`, `,(0,c.jsx)(t.code,{children:`contributors`}),`, `,(0,c.jsx)(t.code,{children:`aliases`}),`.
Un alias porte sa dépréciation.`]})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Font Awesome`}),(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`icons.yml`}),` : par icône, `,(0,c.jsx)(t.code,{children:`label`}),`, `,(0,c.jsx)(t.code,{children:`search.terms`}),`, `,(0,c.jsx)(t.code,{children:`aliases`}),`, `,(0,c.jsx)(t.code,{children:`styles`}),`, `,(0,c.jsx)(t.code,{children:`unicode`}),`.`]})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Iconify`}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[`L'API `,(0,c.jsx)(t.code,{children:`/search`}),` cherche une requête dans les icônes de ses collections. Une collection a une
catégorie.`]})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Web Awesome`}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`wa-icon`}),` lit une bibliothèque d'icônes enregistrée. Une icône qui ne se charge pas émet
`,(0,c.jsx)(t.code,{children:`wa-error`}),`. Les pages montrent des exemples choisis, sans recherche.`]})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`lit-analyzer`}),(0,c.jsx)(`td`,{children:`Les balises, attributs, événements et slots inconnus. Aucune règle sur une valeur.`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Serveurs MCP`}),(0,c.jsx)(`td`,{children:(0,c.jsx)(t.p,{children:`Des serveurs de la communauté listent et cherchent les icônes de Lucide. Aucun serveur
officiel trouvé.`})})]})]})]}),`
`,(0,c.jsx)(t.h2,{id:`d1--les-métadonnées-dune-icône`,children:`D1 — Les métadonnées d'une icône`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option A — Le nom seul.`}),` Une recherche ne trouve `,(0,c.jsx)(t.code,{children:`close`}),` que par « close ».`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[`Option B — Un fichier `,(0,c.jsx)(t.code,{children:`<nom>.json`}),` à côté du SVG`]}),`, comme Lucide : `,(0,c.jsx)(t.code,{children:`description`}),`, `,(0,c.jsx)(t.code,{children:`tags`}),`, `,(0,c.jsx)(t.code,{children:`categories`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option C — Un fichier pour tout le jeu`}),`, comme le `,(0,c.jsx)(t.code,{children:`icons.yml`}),` de Font Awesome. Une icône et sa description vivent dans deux fichiers.`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:(0,c.jsx)(t.strong,{children:`Décision : B.`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Le fichier est facultatif. `,(0,c.jsx)(t.code,{children:`unicorne-icons`}),` refuse un champ inconnu, un champ du mauvais type, et un `,(0,c.jsx)(t.code,{children:`.json`}),` sans son `,(0,c.jsx)(t.code,{children:`.svg`}),`.`]}),`
`,(0,c.jsx)(t.li,{children:`Les 11 icônes du socle ont le leur, en anglais, comme leur code.`}),`
`,(0,c.jsxs)(t.li,{children:[`Les alias et la dépréciation d'une icône sont décidés dans l'`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0049-alias-d-ic%C3%B4nes--docs`,children:`ADR 0049`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d2--un-manifest-dicônes-généré`,children:`D2 — Un manifest d'icônes, généré`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`unicorne-icons --manifest <fichier>`}),` écrit `,(0,c.jsx)(t.code,{children:`icon-manifest.json`}),` : chaque icône du jeu, avec ses métadonnées.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Le socle le commite dans `,(0,c.jsx)(t.code,{children:`@unicorne/icons`}),`, et `,(0,c.jsx)(t.code,{children:`npm run icons:check`}),` le compare à l'index git. Une marque l'écrit à son build et le publie.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`@unicorne/catalog`}),` le lit, comme le manifest de tokens : `,(0,c.jsx)(t.code,{children:`readIconManifest()`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d3--les-icônes-dune-marque`,children:`D3 — Les icônes d'une marque`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`DocsLayer.icons`}),` reçoit le manifest de la marque : ses seules icônes. Elles s'ajoutent à celles du socle, ou remplacent une icône du même nom, comme dans `,(0,c.jsx)(t.code,{children:`designSystem({ icons })`}),`.`]}),`
`,(0,c.jsx)(t.li,{children:`Une icône de la marque sans métadonnées garde celles de l'icône du socle qu'elle remplace.`}),`
`,(0,c.jsxs)(t.li,{children:[`Les descriptions passent par le renommage de l'`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0039-outils-de-documentation--docs`,children:`ADR 0039`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d4--commandes-outils-et-recherche`,children:`D4 — Commandes, outils et recherche`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Commande :`}),` `,(0,c.jsx)(t.code,{children:`icons [mots]`}),` liste les icônes par catégorie, ou celles qu'une recherche trouve. `,(0,c.jsx)(t.code,{children:`search`}),` cherche aussi les icônes.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Serveur :`}),` `,(0,c.jsx)(t.code,{children:`list_icons { query? }`}),`. `,(0,c.jsx)(t.code,{children:`search_docs`}),` cherche aussi les icônes.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Recherche :`}),` chaque mot doit se trouver dans le nom, les tags, les catégories ou la description. Le nom compte le plus, puis les tags.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`show icon`}),` et `,(0,c.jsx)(t.code,{children:`get_component icon`}),` donnent les noms que prend `,(0,c.jsx)(t.code,{children:`name`}),`.`]}),`
`]}),`
`,(0,c.jsxs)(t.h2,{id:`d5--check-vérifie-le-nom-dune-icône`,children:[`D5 — `,(0,c.jsx)(t.code,{children:`check`}),` vérifie le nom d'une icône`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[`Option A — Le type `,(0,c.jsx)(t.code,{children:`IconName`}),` dans le manifest des composants.`]}),` Le jeu d'une marque change les valeurs : son manifest des composants ne les connaît pas.`]}),`
`,(0,c.jsx)(t.li,{children:(0,c.jsxs)(t.strong,{children:[`Option B — Une règle de `,(0,c.jsx)(t.code,{children:`check`}),` qui lit le jeu du design system.`]})}),`
`]}),`
`,(0,c.jsx)(t.p,{children:(0,c.jsx)(t.strong,{children:`Décision : B.`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`unknown-icon`}),` signale un `,(0,c.jsx)(t.code,{children:`name`}),` que le jeu n'a pas, sur le composant `,(0,c.jsx)(t.code,{children:`icon`}),`. C'est une erreur : l'icône n'affiche rien.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Le message donne les noms proches : à peu de modifications du nom (`,(0,c.jsx)(t.code,{children:`stra`}),` donne `,(0,c.jsx)(t.code,{children:`star`}),`), puis ceux que ses mots trouvent (`,(0,c.jsx)(t.code,{children:`cross`}),` donne `,(0,c.jsx)(t.code,{children:`close`}),`).`]}),`
`,(0,c.jsxs)(t.li,{children:[`Une liaison (`,(0,c.jsx)(t.code,{children:`:name`}),` de Vue, `,(0,c.jsx)(t.code,{children:`.name`}),` de Lit) n'est pas vérifiée.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`conséquences`,children:`Conséquences`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[(0,c.jsx)(t.code,{children:`@unicorne/icons`}),` :`]}),` `,(0,c.jsx)(t.code,{children:`<nom>.json`}),` pour chaque icône, `,(0,c.jsx)(t.code,{children:`--manifest`}),`, `,(0,c.jsx)(t.code,{children:`writeIconManifest()`}),`, `,(0,c.jsx)(t.code,{children:`icon-manifest.json`}),` publié et exporté.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[(0,c.jsx)(t.code,{children:`@unicorne/catalog`}),` :`]}),` `,(0,c.jsx)(t.code,{children:`IconDoc`}),` et `,(0,c.jsx)(t.code,{children:`icons`}),` dans `,(0,c.jsx)(t.code,{children:`DesignSystemDocs`}),`. `,(0,c.jsx)(t.code,{children:`readIconManifest()`}),`, `,(0,c.jsx)(t.code,{children:`searchIcons()`}),`, `,(0,c.jsx)(t.code,{children:`closeIcons()`}),`, `,(0,c.jsx)(t.code,{children:`formatIconList()`}),`, la règle `,(0,c.jsx)(t.code,{children:`unknown-icon`}),`. Une peer dependency sur `,(0,c.jsx)(t.code,{children:`@unicorne/icons`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Commande et serveur :`}),` `,(0,c.jsx)(t.code,{children:`icons`}),`, `,(0,c.jsx)(t.code,{children:`list_icons`}),`, et les icônes dans `,(0,c.jsx)(t.code,{children:`search`}),` et `,(0,c.jsx)(t.code,{children:`search_docs`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`ACME :`}),` son build écrit son manifest, son package le publie, `,(0,c.jsx)(t.code,{children:`loadAcmeDocs()`}),` le lit. Son icône `,(0,c.jsx)(t.code,{children:`star`}),` a ses métadonnées. Son test liste ses icônes et vérifie un nom faux.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`questions-ouvertes`,children:`Questions ouvertes`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Alias :`}),` un ancien nom qui mène au nouveau, et sa dépréciation, comme Lucide. Décidé dans l'`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0049-alias-d-ic%C3%B4nes--docs`,children:`ADR 0049`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Langue :`}),` des mots-clés en français, pour une recherche en français.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Site :`}),` la page des icônes de l'`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0041-site-de-documentation-et-%C3%A9dition--docs`,children:`ADR 0041`}),` lit ce manifest.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`sources`,children:`Sources`}),`
`,(0,c.jsx)(t.p,{children:`Consultées le 22 novembre 2026.`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://raw.githubusercontent.com/lucide-icons/lucide/main/icons/house.json`,rel:`nofollow`,children:`house.json`}),` et `,(0,c.jsx)(t.a,{href:`https://github.com/lucide-icons/lucide/blob/main/CONTRIBUTING.md`,rel:`nofollow`,children:`CONTRIBUTING.md`}),` (Lucide) : métadonnées d'une icône.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://raw.githubusercontent.com/FortAwesome/Font-Awesome/6.x/metadata/icons.yml`,rel:`nofollow`,children:`icons.yml`}),` (Font Awesome, branche `,(0,c.jsx)(t.code,{children:`6.x`}),`) : champs d'une icône.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://iconify.design/docs/api/search.html`,rel:`nofollow`,children:`Searching icons`}),` (Iconify) : API `,(0,c.jsx)(t.code,{children:`/search`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://webawesome.com/docs/components/icon`,rel:`nofollow`,children:`Icon`}),` (Web Awesome) : bibliothèques, `,(0,c.jsx)(t.code,{children:`wa-error`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://raw.githubusercontent.com/runem/lit-analyzer/master/docs/readme/rules.md`,rel:`nofollow`,children:`Rules`}),` (lit-analyzer) : règles des valeurs inconnues.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://mcpservers.org/servers/SeeYangZhi/lucide-icons-mcp`,rel:`nofollow`,children:`Lucide Icons MCP`}),` (annuaire mcpservers.org) : un serveur MCP de la communauté.`]}),`
`]})]})}function s(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),r(),i()})))()}l();export{s as default};