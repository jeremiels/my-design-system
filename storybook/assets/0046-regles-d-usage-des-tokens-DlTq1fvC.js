import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t}from"./chunk-W22LQPXL-2iraCNOQ.js";import{C as n,S as r,x as i,y as a}from"./iframe-Dk-EjHG6.js";function o(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...n(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(a,{title:`Documentation/ADR/0046 Règles d'usage des tokens`}),`
`,(0,c.jsx)(t.h1,{id:`adr-0046--règles-dusage-des-tokens`,children:`ADR 0046 — Règles d'usage des tokens`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Statut :`}),` accepté · `,(0,c.jsx)(t.strong,{children:`Date :`}),` 22 novembre 2026`]}),`
`,(0,c.jsx)(t.h2,{id:`contexte`,children:`Contexte`}),`
`,(0,c.jsxs)(t.p,{children:[`La commande et le serveur MCP donnent la valeur et la description de chaque token (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0042-tokens-dans-les-outils-de-documentation--docs`,children:`ADR 0042`}),`). Ils ne disent pas sur quel fond poser une couleur.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`color.action.text`}),` est blanc en thème clair : sur une surface blanche, le texte disparaît. Il va sur `,(0,c.jsx)(t.code,{children:`color.action.background`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`packages/tokens/testing/contrast.ts`}),` mesure 57 paires de couleurs, dans les deux thèmes : `,(0,c.jsx)(t.code,{children:`contrastPairs`}),`. Une application et un agent ne lisent pas ce fichier.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Le site de l'`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0041-site-de-documentation-et-%C3%A9dition--docs`,children:`ADR 0041`}),` prévoit des entrées DSDS `,(0,c.jsx)(t.code,{children:`token`}),` pour l'usage, éditées par les designers.`]}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`ce-qui-existe`,children:`Ce qui existe`}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Source`}),(0,c.jsx)(`th`,{children:`Les paires d'un token`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`DSDS 0.23.1`}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[`Une entrée `,(0,c.jsx)(t.code,{children:`token`}),` a des `,(0,c.jsx)(t.code,{children:`combos`}),` : un sujet, un niveau et des éléments. `,(0,c.jsx)(t.code,{children:`must`}),` et `,(0,c.jsx)(t.code,{children:`should`}),`
autorisent les éléments, `,(0,c.jsx)(t.code,{children:`should-not`}),` et `,(0,c.jsx)(t.code,{children:`must-not`}),` les interdisent. `,(0,c.jsx)(t.code,{children:`note`}),` dit pourquoi.
Les règles d'usage vont dans les `,(0,c.jsx)(t.code,{children:`sections`}),` de l'entrée.`]})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Primer`}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[`Un fond « emphasis » se combine toujours avec `,(0,c.jsx)(t.code,{children:`fgColor-onEmphasis`}),`, pour le texte et les
icônes. Les tokens de base ne s'utilisent jamais directement.`]})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Linters`}),(0,c.jsx)(`td`,{children:`Aucun linter vérifié ne contrôle une paire de premier plan et de fond.`})]})]})]}),`
`,(0,c.jsx)(t.h2,{id:`d1--les-entrées-dsds-des-tokens`,children:`D1 — Les entrées DSDS des tokens`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[`Option A — Les règles dans la `,(0,c.jsx)(t.code,{children:`$description`}),` DTCG.`]}),` Une description n'a ni niveau, ni paire qu'un outil lit.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[`Option B — Des entrées DSDS `,(0,c.jsx)(t.code,{children:`token`})]}),`, à côté des sources DTCG, comme les documents des composants.`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:(0,c.jsx)(t.strong,{children:`Décision : B.`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`packages/tokens/src/semantic/color.dsds.yaml`}),` décrit les tokens sémantiques de couleur : 40 entrées. `,(0,c.jsx)(t.code,{children:`packages/tokens/src/tokens.dsds.yaml`}),` le liste avec les documents des autres familles (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0050-r%C3%A8gles-d-usage-des-espaces-de-la-typographie-et-du-mouvement--docs`,children:`ADR 0050`}),`).`]}),`
`,(0,c.jsxs)(t.li,{children:[`La `,(0,c.jsx)(t.code,{children:`description`}),` d'une entrée dit comment utiliser le token. La description DTCG reste ce qu'il est, comme la JSDoc pour un composant.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`npm run dsds`}),` valide et formate le document avec ceux des composants. DSDS ne résout un token cité par un combo que s'il a son entrée : chaque fond cité a la sienne.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`readTokenUsage()`}),` de `,(0,c.jsx)(t.code,{children:`@unicorne/catalog`}),` lit les entrées `,(0,c.jsx)(t.code,{children:`kind: token`}),`. `,(0,c.jsx)(t.code,{children:`extendDocs()`}),` garde l'usage du socle sur les tokens d'une marque, et ajoute celui de ses propres entrées (`,(0,c.jsx)(t.code,{children:`tokenUsage`}),`).`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d2--les-paires-et-le-contraste-mesuré`,children:`D2 — Les paires, et le contraste mesuré`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[`Option A — Les paires dans `,(0,c.jsx)(t.code,{children:`contrastPairs`}),` seulement.`]}),` La commande, le serveur et `,(0,c.jsx)(t.code,{children:`check`}),` ne les lisent pas.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[`Option B — Les paires dans les `,(0,c.jsx)(t.code,{children:`combos`}),` DSDS, et le test de contraste lit le document.`]}),` Le test tourne dans un navigateur, et une marque l'appelle depuis le sien.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option C — Les deux, et un test vérifie qu'ils disent la même chose.`}),` C'est ce que fait `,(0,c.jsx)(t.code,{children:`.storybook/dsds.test.ts`}),` pour les traits d'un composant.`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:(0,c.jsx)(t.strong,{children:`Décision : C.`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Chaque paire mesurée est un `,(0,c.jsx)(t.code,{children:`combo`}),` `,(0,c.jsx)(t.code,{children:`must`}),` ou `,(0,c.jsx)(t.code,{children:`should`}),`, et chaque `,(0,c.jsx)(t.code,{children:`combo`}),` est une paire mesurée. Le test de `,(0,c.jsx)(t.code,{children:`@unicorne/catalog`}),` échoue sinon.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`contrastPairs`}),` garde le minimum de chaque paire : 4,5:1 pour un texte, 3:1 pour un élément d'interface. La `,(0,c.jsx)(t.code,{children:`note`}),` du combo le dit.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d3--les-commandes-et-le-serveur-montrent-lusage`,children:`D3 — Les commandes et le serveur montrent l'usage`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`token`}),` et `,(0,c.jsx)(t.code,{children:`get_token`}),` donnent l'usage de l'entrée, ses règles, et une section « Pairs » : les tokens de chaque paire, et la note.`]}),`
`,(0,c.jsx)(t.li,{children:`Une marque reçoit l'usage du socle sous ses noms, comme ses composants.`}),`
`]}),`
`,(0,c.jsxs)(t.h2,{id:`d4--check-vérifie-une-paire-dans-un-bloc`,children:[`D4 — `,(0,c.jsx)(t.code,{children:`check`}),` vérifie une paire dans un bloc`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option A — Aucune vérification.`}),` Une paire interdite ne se voit qu'en mesurant le contraste de la page.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option B — Une règle CSS sur un bloc`}),` qui déclare un premier plan et son fond.`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:(0,c.jsx)(t.strong,{children:`Décision : B.`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`token-pair`}),` lit une couleur (`,(0,c.jsx)(t.code,{children:`color`}),`, `,(0,c.jsx)(t.code,{children:`border-color`}),`, `,(0,c.jsx)(t.code,{children:`outline-color`}),`, `,(0,c.jsx)(t.code,{children:`fill`}),`, `,(0,c.jsx)(t.code,{children:`stroke`}),`) et le `,(0,c.jsx)(t.code,{children:`background`}),` du même bloc, chacun un seul token.`]}),`
`,(0,c.jsx)(t.li,{children:`Elle signale un fond que les paires de la couleur n'autorisent pas, ou qu'elles interdisent.`}),`
`,(0,c.jsxs)(t.li,{children:[`Une paire `,(0,c.jsx)(t.code,{children:`must`}),` donne une erreur, une paire `,(0,c.jsx)(t.code,{children:`should`}),` un avertissement, comme une règle d'usage (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0040-r%C3%A8gles-d-usage-v%C3%A9rifi%C3%A9es--docs`,children:`ADR 0040`}),`).`]}),`
`,(0,c.jsx)(t.li,{children:`Un fond hérité d'un parent, ou écrit dans un autre bloc, lui échappe.`}),`
`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{children:"src/app.css:1:6 error `--u-color-action-text` on `--u-color-surface-default`: it MUST be paired with `--u-color-action-background`, … (token-pair)\n"})}),`
`,(0,c.jsx)(t.h2,{id:`conséquences`,children:`Conséquences`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[(0,c.jsx)(t.code,{children:`@unicorne/tokens`}),` :`]}),` `,(0,c.jsx)(t.code,{children:`src/semantic/color.dsds.yaml`}),`, publié avec les sources.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[(0,c.jsx)(t.code,{children:`@unicorne/catalog`}),` :`]}),` `,(0,c.jsx)(t.code,{children:`readTokenUsage()`}),`, `,(0,c.jsx)(t.code,{children:`TokenDoc.usage`}),`, `,(0,c.jsx)(t.code,{children:`guidelines`}),` et `,(0,c.jsx)(t.code,{children:`combos`}),`, `,(0,c.jsx)(t.code,{children:`DocsSource.tokenUsage`}),` et `,(0,c.jsx)(t.code,{children:`DocsLayer.tokenUsage`}),`, la règle `,(0,c.jsx)(t.code,{children:`token-pair`}),`. Le test d'accord avec `,(0,c.jsx)(t.code,{children:`contrastPairs`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`ACME :`}),` son test lit les paires d'un token et vérifie une paire interdite.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Limites :`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Seuls les tokens sémantiques de couleur ont leurs entrées. Les espaces, la typographie et le mouvement ont les leurs dans l'`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0050-r%C3%A8gles-d-usage-des-espaces-de-la-typographie-et-du-mouvement--docs`,children:`ADR 0050`}),`.`]}),`
`,(0,c.jsx)(t.li,{children:`Une paire se vérifie dans un bloc, pas à travers la cascade.`}),`
`]}),`
`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`questions-ouvertes`,children:`Questions ouvertes`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Autres familles :`}),` les espaces, la typographie et le mouvement sont décidés dans l'`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0050-r%C3%A8gles-d-usage-des-espaces-de-la-typographie-et-du-mouvement--docs`,children:`ADR 0050`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Marques :`}),` les entrées d'une marque pour ses propres tokens, et leurs paires dans son test de contraste.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`sources`,children:`Sources`}),`
`,(0,c.jsx)(t.p,{children:`Consultées le 22 novembre 2026.`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://designsystemdocspec.org/v0.23.1/common/combo.schema.yaml`,rel:`nofollow`,children:`Combo`}),`, `,(0,c.jsx)(t.a,{href:`https://designsystemdocspec.org/v0.23.1/entries/token.schema.yaml`,rel:`nofollow`,children:`Token`}),` et `,(0,c.jsx)(t.a,{href:`https://designsystemdocspec.org/v0.23.1/metadata/entry-metadata.schema.yaml`,rel:`nofollow`,children:`Entry metadata`}),` (DSDS 0.23.1). La règle `,(0,c.jsx)(t.code,{children:`DSDS-09`}),` est lue dans `,(0,c.jsx)(t.code,{children:`conformance-rules.yaml`}),` du package `,(0,c.jsx)(t.code,{children:`design-system-documentation-schema`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://primer.style/foundations/color/overview`,rel:`nofollow`,children:`Color usage`}),` (Primer) : fonds « emphasis » et `,(0,c.jsx)(t.code,{children:`fgColor-onEmphasis`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://github.com/primer/stylelint-config`,rel:`nofollow`,children:`stylelint-config`}),` (Primer) : `,(0,c.jsx)(t.code,{children:`primer/colors`}),`, sans règle de paire.`]}),`
`]})]})}function s(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),r(),i()})))()}l();export{s as default};