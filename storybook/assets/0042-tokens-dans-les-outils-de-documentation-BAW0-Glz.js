import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t}from"./chunk-W22LQPXL-2iraCNOQ.js";import{C as n,S as r,x as i,y as a}from"./iframe-Dk-EjHG6.js";function o(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...n(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(a,{title:`Documentation/ADR/0042 Tokens dans les outils de documentation`}),`
`,(0,c.jsx)(t.h1,{id:`adr-0042--tokens-dans-les-outils-de-documentation`,children:`ADR 0042 — Tokens dans les outils de documentation`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Statut :`}),` accepté · `,(0,c.jsx)(t.strong,{children:`Date :`}),` 22 novembre 2026`]}),`
`,(0,c.jsx)(t.h2,{id:`contexte`,children:`Contexte`}),`
`,(0,c.jsxs)(t.p,{children:[`Un développeur, ou un agent, écrit le CSS d'une application. Il cherche le token de l'intention : la couleur d'une action, l'espace d'une région. Il lit parfois une valeur sur une maquette, `,(0,c.jsx)(t.code,{children:`#7a4aba`}),`, et cherche le token qui la porte.`]}),`
`,(0,c.jsxs)(t.p,{children:[`La commande et le serveur MCP d'un design system documentent ses composants (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0039-outils-de-documentation--docs`,children:`ADR 0039`}),`). Ils ne documentent pas ses tokens.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Les tokens d'un composant sont dans le manifest des composants, avec leur description. Les primitives et les tokens sémantiques n'y sont pas.`}),`
`,(0,c.jsxs)(t.li,{children:[`Le socle a 630 tokens : 108 primitives, 87 tokens sémantiques et 435 tokens de composant. Un resolver DTCG les déclare, avec ses modifiers : `,(0,c.jsx)(t.code,{children:`theme`}),`, `,(0,c.jsx)(t.code,{children:`motion`}),` et une variante par composant.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Une marque calcule ses tokens avec son resolver : ceux du socle, puis ses fichiers (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0013-port%C3%A9es-de-marque-et-de-th%C3%A8me--docs`,children:`ADR 0013`}),`). Elle ne publie ni ses sources DTCG ni ce resolver.`]}),`
`,(0,c.jsxs)(t.li,{children:[`42 des 87 tokens sémantiques ont une `,(0,c.jsx)(t.code,{children:`$description`}),`. Un agent ne sait pas à quoi servent les autres.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Le site de documentation de l'`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0041-site-de-documentation-et-%C3%A9dition--docs`,children:`ADR 0041`}),` affiche aussi les tokens.`]}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`ce-qui-existe`,children:`Ce qui existe`}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Outil`}),(0,c.jsx)(`th`,{children:`Ce qu'il donne des tokens`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`@adobe/design-data-mcp`}),` (Spectrum)`]}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`design-data-query`}),` filtre les tokens. `,(0,c.jsx)(t.code,{children:`design-data-suggest`}),` propose des tokens pour une
description en langage naturel. `,(0,c.jsx)(t.code,{children:`design-data-resolve`}),` donne la valeur d'un token dans un
mode (`,(0,c.jsx)(t.code,{children:`colorScheme`}),`, `,(0,c.jsx)(t.code,{children:`scale`}),`, `,(0,c.jsx)(t.code,{children:`contrast`}),`).`]})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`spectrum-design-data-mcp`}),` (Spectrum, déprécié)`]}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`query-tokens-by-value`}),` trouve les tokens d'une valeur, à travers les alias. Son successeur
ne l'a pas.`]})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Serveur MCP de Figma`}),(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`get_variable_defs`}),` donne les variables et les styles d'une sélection.`]})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Token Listing (Terrazzo)`}),(0,c.jsx)(`td`,{children:(0,c.jsx)(t.p,{children:`Un plugin expérimental et une proposition de format : par token, son nom CSS, sa valeur, sa
valeur d'origine et son fichier. Ni niveau, ni contexte d'un modifier.`})})]})]})]}),`
`,(0,c.jsx)(t.h2,{id:`d1--un-manifest-de-tokens-généré`,children:`D1 — Un manifest de tokens, généré`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option A — Terrazzo à l'exécution.`}),` La commande et le serveur résolvent le resolver à chaque lancement. Une marque publie alors ses sources, et chaque outil embarque Terrazzo.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option B — Lire le DTCG à l'exécution`}),`, sans Terrazzo. Le catalog refait la résolution des alias et des contextes.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option C — Un manifest généré par le build`}),`, comme `,(0,c.jsx)(t.code,{children:`custom-elements.json`}),` pour les composants.`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:(0,c.jsx)(t.strong,{children:`Décision : C.`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Le plugin Terrazzo `,(0,c.jsx)(t.code,{children:`tokenManifest()`}),` de `,(0,c.jsx)(t.code,{children:`@unicorne/tokens/terrazzo-plugin`}),` écrit `,(0,c.jsx)(t.code,{children:`token-manifest.json`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Le socle le commite dans `,(0,c.jsx)(t.code,{children:`@unicorne/tokens`}),`, et `,(0,c.jsx)(t.code,{children:`npm run tokens:check`}),` le compare à l'index git. Une marque l'écrit à son build et le publie.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`@unicorne/catalog`}),` le lit, sans Terrazzo : `,(0,c.jsx)(t.code,{children:`readTokenManifest()`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d2--le-format-du-manifest`,children:`D2 — Le format du manifest`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option A — Token Listing.`}),` Le format n'a ni niveau ni contexte d'un modifier, et sa proposition change encore.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option B — Un format du socle`}),`, avec un `,(0,c.jsx)(t.code,{children:`schemaVersion`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:(0,c.jsx)(t.strong,{children:`Décision : B.`})}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-json`,children:`{
  "id": "color.action.background",
  "name": "--u-color-action-background",
  "level": "semantic",
  "type": "color",
  "group": "color.action",
  "description": "The background of a primary action, like the default button.",
  "value": "#1c65c8",
  "aliasChain": ["palette.brand.600"],
  "contexts": {
    "theme:dark": { "value": "#9cc6ff", "aliasChain": ["palette.brand.300"] }
  }
}
`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`La valeur est du CSS, alias résolus : `,(0,c.jsx)(t.code,{children:`#1c65c8`}),`, `,(0,c.jsx)(t.code,{children:`0px 12px 32px #0003`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Un contexte figure s'il change la valeur ou la chaîne d'alias d'un token, même à travers un alias : le thème sombre change `,(0,c.jsx)(t.code,{children:`button.background-color`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Les contextes ne se combinent pas : le manifest n'a pas de valeur pour sombre et `,(0,c.jsx)(t.code,{children:`danger`}),` ensemble.`]}),`
`,(0,c.jsx)(t.li,{children:`La description est celle du token, sinon celle de son groupe dans le même fichier. Une marque qui redéclare un token sans description garde celle du socle.`}),`
`,(0,c.jsx)(t.li,{children:`Le manifest liste aussi ses modifiers, avec leur contexte par défaut.`}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d3--les-descriptions-des-tokens`,children:`D3 — Les descriptions des tokens`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Un token sémantique a une `,(0,c.jsx)(t.code,{children:`$description`}),` : quand l'utiliser. `,(0,c.jsx)(t.code,{children:`checkLevels()`}),` fait échouer le build sans elle, comme pour un token de composant.`]}),`
`,(0,c.jsx)(t.li,{children:`La description reste dans la source DTCG : Figma et les plateformes natives la reçoivent aussi.`}),`
`,(0,c.jsxs)(t.li,{children:[`Les règles d'usage d'un token, et les paires qu'il forme avec d'autres, viennent des entrées DSDS `,(0,c.jsx)(t.code,{children:`token`}),` (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0046-r%C3%A8gles-d-usage-des-tokens--docs`,children:`ADR 0046`}),`).`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d4--la-vue-dune-marque`,children:`D4 — La vue d'une marque`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`DocsLayer.tokens`}),` reçoit le manifest de la marque. Il remplace celui du socle.`]}),`
`,(0,c.jsx)(t.li,{children:`Sans manifest, une marque garde les tokens du socle et leurs valeurs.`}),`
`,(0,c.jsx)(t.li,{children:`Les descriptions passent par le renommage de l'ADR 0039 dans les deux cas : le manifest d'une marque porte aussi les textes du socle.`}),`
`,(0,c.jsxs)(t.li,{children:[`Les custom properties gardent leur nom, `,(0,c.jsx)(t.code,{children:`--u-…`}),` : elles sont l'API de toute marque. Un composant propre à la marque a son préfixe : `,(0,c.jsx)(t.code,{children:`--acme-card-padding`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d5--commandes-et-outils`,children:`D5 — Commandes et outils`}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Commande`}),(0,c.jsx)(`th`,{children:`Outil MCP`}),(0,c.jsx)(`th`,{children:`Ce qu'il donne`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`tokens [niveau] [groupe] [--type <type>]`})}),(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`list_tokens`})}),(0,c.jsx)(`td`,{children:(0,c.jsx)(t.p,{children:`Les tokens sémantiques, ou ceux d'un niveau, d'un groupe ou d'un type. Au-delà de 100, les
groupes.`})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`token <nom>`})}),(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`get_token`})}),(0,c.jsx)(`td`,{children:(0,c.jsx)(t.p,{children:`Un token : son usage, sa valeur dans chaque contexte, ses alias. Pour une primitive, les
tokens sémantiques à utiliser.`})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`search <mots ou valeur>`})}),(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`search_docs`})}),(0,c.jsx)(`td`,{children:`Les composants et les tokens d'une recherche`})]})]})]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Un token se nomme par son identifiant ou sa custom property : `,(0,c.jsx)(t.code,{children:`color.action.background`}),`, `,(0,c.jsx)(t.code,{children:`--u-color-action-background`}),`, `,(0,c.jsx)(t.code,{children:`var(--u-color-action-background)`}),`.`]}),`
`,(0,c.jsx)(t.li,{children:`Sans filtre, la liste donne les tokens sémantiques : ceux qu'une application utilise.`}),`
`,(0,c.jsx)(t.li,{children:`Les instructions du serveur disent à l'agent d'écrire des tokens sémantiques dans le CSS, jamais une valeur.`}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d6--chercher-un-token-par-sa-valeur`,children:`D6 — Chercher un token par sa valeur`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option A — Pas de recherche par valeur`}),`, comme le successeur du serveur de Spectrum.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option B — Une valeur trouve les tokens qui la portent`}),`, dans tous les contextes.`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:(0,c.jsx)(t.strong,{children:`Décision : B.`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Une maquette dont les valeurs ne sont pas liées à des variables Figma donne des valeurs brutes. La recherche les traduit en tokens.`}),`
`,(0,c.jsx)(t.li,{children:`Les tokens sémantiques passent en tête, puis les primitives, puis les tokens de composant.`}),`
`,(0,c.jsxs)(t.li,{children:[`Les valeurs se comparent sous une forme : `,(0,c.jsx)(t.code,{children:`#ABC`}),` vaut `,(0,c.jsx)(t.code,{children:`#aabbcc`}),`, `,(0,c.jsx)(t.code,{children:`1rem`}),` vaut `,(0,c.jsx)(t.code,{children:`16px`}),`, `,(0,c.jsx)(t.code,{children:`0.15s`}),` vaut `,(0,c.jsx)(t.code,{children:`150ms`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Une couleur proche trouve les tokens les plus proches (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0043-tokens-v%C3%A9rifi%C3%A9s-dans-le-css--docs`,children:`ADR 0043`}),`).`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`conséquences`,children:`Conséquences`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[(0,c.jsx)(t.code,{children:`@unicorne/tokens`}),` :`]}),` `,(0,c.jsx)(t.code,{children:`tokenManifest()`}),`, `,(0,c.jsx)(t.code,{children:`token-manifest.json`}),` publié et exporté, `,(0,c.jsx)(t.code,{children:`Declaration.groupDescription`}),`, et la règle des descriptions sémantiques.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Sources DTCG :`}),` 45 descriptions de tokens sémantiques.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[(0,c.jsx)(t.code,{children:`@unicorne/catalog`}),` :`]}),` `,(0,c.jsx)(t.code,{children:`TokenDoc`}),` et `,(0,c.jsx)(t.code,{children:`tokens`}),` dans `,(0,c.jsx)(t.code,{children:`DesignSystemDocs`}),`. `,(0,c.jsx)(t.code,{children:`readTokenManifest()`}),`, `,(0,c.jsx)(t.code,{children:`findToken()`}),`, `,(0,c.jsx)(t.code,{children:`filterTokens()`}),`, `,(0,c.jsx)(t.code,{children:`searchTokens()`}),`, `,(0,c.jsx)(t.code,{children:`formatTokenList()`}),`, `,(0,c.jsx)(t.code,{children:`formatToken()`}),`. Une peer dependency sur `,(0,c.jsx)(t.code,{children:`@unicorne/tokens`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Commande et serveur :`}),` `,(0,c.jsx)(t.code,{children:`tokens`}),` et `,(0,c.jsx)(t.code,{children:`token`}),`, `,(0,c.jsx)(t.code,{children:`list_tokens`}),` et `,(0,c.jsx)(t.code,{children:`get_token`}),`, et les tokens dans `,(0,c.jsx)(t.code,{children:`search`}),` et `,(0,c.jsx)(t.code,{children:`search_docs`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`ACME :`}),` son build écrit son manifest, son package le publie, et `,(0,c.jsx)(t.code,{children:`loadAcmeDocs()`}),` le lit. Son test vérifie ses valeurs, et que ses tokens ne nomment pas le socle.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Limites :`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Le manifest du socle pèse environ 240 Ko.`}),`
`,(0,c.jsx)(t.li,{children:`Une marque qui oublie son manifest montre les valeurs du socle.`}),`
`]}),`
`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`questions-ouvertes`,children:`Questions ouvertes`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Couleur proche :`}),` trouver le token le plus proche d'une couleur de maquette. Décidé dans l'`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0043-tokens-v%C3%A9rifi%C3%A9s-dans-le-css--docs`,children:`ADR 0043`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`CSS :`}),` `,(0,c.jsx)(t.code,{children:`check`}),` sur le CSS d'une application, pour signaler une valeur qu'un token sémantique porte. Décidé dans l'`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0043-tokens-v%C3%A9rifi%C3%A9s-dans-le-css--docs`,children:`ADR 0043`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Usage :`}),` les entrées DSDS `,(0,c.jsx)(t.code,{children:`token`}),` et leurs paires, dans la commande et le serveur. Décidé dans l'`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0046-r%C3%A8gles-d-usage-des-tokens--docs`,children:`ADR 0046`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`sources`,children:`Sources`}),`
`,(0,c.jsx)(t.p,{children:`Consultées le 22 novembre 2026.`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://github.com/adobe/spectrum-design-data/tree/main/tools/design-data-mcp`,rel:`nofollow`,children:`design-data-mcp`}),` et `,(0,c.jsx)(t.a,{href:`https://github.com/adobe/spectrum-design-data/tree/main/tools/spectrum-design-data-mcp`,rel:`nofollow`,children:`spectrum-design-data-mcp`}),` (Adobe) : outils, et retrait de `,(0,c.jsx)(t.code,{children:`query-tokens-by-value`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://developers.figma.com/docs/figma-mcp-server/tools-and-prompts/`,rel:`nofollow`,children:`Tools and prompts`}),` (Figma) : `,(0,c.jsx)(t.code,{children:`get_variable_defs`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://terrazzo.app/docs/integrations/token-listing/`,rel:`nofollow`,children:`Token Listing`}),` (Terrazzo) : plugin expérimental, format proposé.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://terrazzo.app/docs/reference/js-api/`,rel:`nofollow`,children:`JS API`}),` (Terrazzo) : `,(0,c.jsx)(t.code,{children:`parse()`}),`, `,(0,c.jsx)(t.code,{children:`resolver.apply()`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),r(),i()})))()}l();export{s as default};