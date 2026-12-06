import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t}from"./chunk-W22LQPXL-2iraCNOQ.js";import{C as n,S as r,x as i,y as a}from"./iframe-Dk-EjHG6.js";function o(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...n(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(a,{title:`Documentation/ADR/0039 Outils de documentation`}),`
`,(0,c.jsx)(t.h1,{id:`adr-0039--outils-de-documentation`,children:`ADR 0039 — Outils de documentation`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Statut :`}),` accepté · `,(0,c.jsx)(t.strong,{children:`Date :`}),` 22 novembre 2026`]}),`
`,(0,c.jsx)(t.h2,{id:`contexte`,children:`Contexte`}),`
`,(0,c.jsx)(t.p,{children:`Un développeur, ou un agent, écrit une page avec les composants d'un design system. Il cherche le bon composant, ses attributs et leurs valeurs, ses règles d'usage. Il vérifie son markup.`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`custom-elements.json`}),`, le Custom Elements Manifest, décrit l'API de chaque composant : attributs, propriétés, événements, slots, parts, tokens.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Les documents DSDS décrivent son usage : quand l'utiliser, ses règles, les composants à utiliser à sa place. Dix-sept composants en avaient un ; tous en ont un depuis l'`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0040-r%C3%A8gles-d-usage-v%C3%A9rifi%C3%A9es--docs`,children:`ADR 0040`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Le socle est extensible : une marque l'étend, l'enregistre sous son préfixe et le republie (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0001-architecture-multi-marque--docs`,children:`ADR 0001`}),`). L'application d'ACME écrit `,(0,c.jsx)(t.code,{children:`<acme-button>`}),`, importe `,(0,c.jsx)(t.code,{children:`@acme/design-system`}),`, et ne connaît rien d'autre.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Le manifest d'ACME décrit ses seuls composants : sa carte, et la surcharge de son bouton. Les autres sont ceux du socle, sous le préfixe `,(0,c.jsx)(t.code,{children:`u`}),`, dans le manifest du socle.`]}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`ce-qui-existe`,children:`Ce qui existe`}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Outil`}),(0,c.jsx)(`th`,{children:`Ce qu'il lit`}),(0,c.jsx)(`th`,{children:`Limite pour le socle`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`cem`}),` (bennypowers)`]}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[`Le manifest : `,(0,c.jsx)(t.code,{children:`list`}),`, `,(0,c.jsx)(t.code,{children:`search`}),`, `,(0,c.jsx)(t.code,{children:`validate`}),`, un serveur LSP et un serveur MCP, plusieurs
manifests.`]})}),(0,c.jsx)(`td`,{children:`Ni DSDS, ni préfixe ou catalogue de marque. Un binaire Go.`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsxs)(`td`,{children:[`Storybook MCP (`,(0,c.jsx)(t.code,{children:`@storybook/addon-mcp`}),`)`]}),(0,c.jsx)(`td`,{children:`Le manifest de composants de Storybook, en aperçu.`}),(0,c.jsx)(`td`,{children:`Pas de manifest pour les web components ni pour Lit.`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`design-system-documentation-schema`})}),(0,c.jsxs)(`td`,{children:[`Les documents DSDS : `,(0,c.jsx)(t.code,{children:`dsds-validate`}),`, `,(0,c.jsx)(t.code,{children:`dsds-format`}),`, `,(0,c.jsx)(t.code,{children:`dsds-lint`}),`.`]}),(0,c.jsx)(`td`,{children:`Aucune requête, aucun serveur.`})]})]})]}),`
`,(0,c.jsx)(t.h2,{id:`d1--trois-packages`,children:`D1 — Trois packages`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option A — Une commande et un serveur du socle, qui lisent la configuration d'une marque.`}),` La marque n'y ajoute ni commande ni outil, et l'outil garde le nom du socle.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option B — Une bibliothèque, et deux fabriques`}),`, que le socle et chaque marque utilisent.`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:(0,c.jsx)(t.strong,{children:`Décision : B.`})}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Package`}),(0,c.jsx)(`th`,{children:`Rôle`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`@unicorne/catalog`})}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[`Lit le manifest et les documents DSDS, et les fusionne en un modèle par composant.
`,(0,c.jsx)(t.code,{children:`extendDocs()`}),` y ajoute la couche d'une marque. Les requêtes : trouver, chercher, vérifier
du markup.`]})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`@unicorne/cli`})}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`createCli()`}),` : `,(0,c.jsx)(t.code,{children:`list`}),`, `,(0,c.jsx)(t.code,{children:`show`}),`, `,(0,c.jsx)(t.code,{children:`search`}),`, `,(0,c.jsx)(t.code,{children:`check`}),`, et les commandes d'une marque. La
commande du socle est `,(0,c.jsx)(t.code,{children:`unicorne`}),`.`]})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`@unicorne/mcp`})}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`createMcpServer()`}),` et `,(0,c.jsx)(t.code,{children:`serveStdio()`}),` : quatre outils, une ressource par composant, et les
outils d'une marque. Le serveur du socle est `,(0,c.jsx)(t.code,{children:`unicorne-mcp`}),`.`]})})]})]})]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Les trois tournent dans Node, comme les plugins du socle. Le serveur suit le SDK officiel de MCP.`}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`@unicorne/components`}),` publie ses documents DSDS : `,(0,c.jsx)(t.code,{children:`design-system.dsds.yaml`}),` et ceux de chaque composant.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d2--une-marque-étend-la-documentation-et-parle-delle-seule`,children:`D2 — Une marque étend la documentation, et parle d'elle seule`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`extendDocs(socle, couche)`}),` donne la documentation d'une marque. La couche porte son nom, son préfixe, son package, son catalogue, son manifest, ses documents DSDS, ses textes (`,(0,c.jsx)(t.code,{children:`labels`}),`) et ses règles.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Les composants sont ceux de son catalogue, puis les siens. Une surcharge garde l'API du socle, et ajoute la sienne, membre par membre.`}),`
`,(0,c.jsxs)(t.li,{children:[`Ses balises remplacent celles du socle dans chaque texte : `,(0,c.jsx)(t.code,{children:`acme-button`}),` pour `,(0,c.jsx)(t.code,{children:`u-button`}),`. Un nom d'événement garde son nom : `,(0,c.jsx)(t.code,{children:`u-select`}),` est l'événement de toute marque, pas la balise de `,(0,c.jsx)(t.code,{children:`select`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Son package remplace ceux du socle. Ses textes deviennent les valeurs par défaut : `,(0,c.jsx)(t.code,{children:`close-label`}),` vaut `,(0,c.jsx)(t.code,{children:`"Fermer"`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Les références internes du socle partent : ses ADR, et les phrases qui nomment une classe de base ou un contrôleur (`,(0,c.jsx)(t.code,{children:`FieldBase`}),`). Elles guident les auteurs d'une marque, pas les utilisateurs de ses composants.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Une règle DSDS pour les contributeurs du socle porte `,(0,c.jsx)(t.code,{children:`$extensions: { dev.unicorne: { audience: contributors } }`}),`. La vue d'une marque la laisse de côté.`]}),`
`,(0,c.jsx)(t.li,{children:`Un test le vérifie dans le socle, et un autre dans ACME : la documentation d'ACME ne nomme ni le socle, ni ses ADR, ni ses classes.`}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[`Les noms des événements (`,(0,c.jsx)(t.code,{children:`u-close`}),`) et des tokens des composants du socle (`,(0,c.jsx)(t.code,{children:`--u-button-…`}),`) restent : ils sont l'API de toute marque (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-r%C3%A9f%C3%A9rence-api-des-composants--docs`,children:`API des composants`}),`).`]}),`
`,(0,c.jsx)(t.h2,{id:`d3--la-commande-et-ses-extensions`,children:`D3 — La commande, et ses extensions`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`list`}),`, `,(0,c.jsx)(t.code,{children:`show <composant>`}),`, `,(0,c.jsx)(t.code,{children:`search <mots>`}),` et `,(0,c.jsx)(t.code,{children:`check <fichiers>`}),`. `,(0,c.jsx)(t.code,{children:`--json`}),` donne la sortie d'un script.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`check`}),` lit le HTML et le `,(0,c.jsx)(t.code,{children:`<template>`}),` des fichiers Vue, et leurs syntaxes de liaison : `,(0,c.jsx)(t.code,{children:`:prop`}),`, `,(0,c.jsx)(t.code,{children:`@événement`}),`, `,(0,c.jsx)(t.code,{children:`v-model`}),`, `,(0,c.jsx)(t.code,{children:`.prop`}),` et `,(0,c.jsx)(t.code,{children:`?attr`}),` de Lit. Il échoue sur une erreur : une intégration continue le lance.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`createCli({ commands })`}),` ajoute une commande, en remplace une par son nom, ou en retire une avec `,(0,c.jsx)(t.code,{children:`null`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d4--le-serveur-mcp-et-ses-extensions`,children:`D4 — Le serveur MCP, et ses extensions`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Les outils : `,(0,c.jsx)(t.code,{children:`list_components`}),`, `,(0,c.jsx)(t.code,{children:`get_component`}),`, `,(0,c.jsx)(t.code,{children:`search_docs`}),`, `,(0,c.jsx)(t.code,{children:`check_markup`}),`. Leur description dit à l'agent quand les appeler.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Une ressource par composant : `,(0,c.jsx)(t.code,{children:`acme://components/button`}),`, en Markdown.`]}),`
`,(0,c.jsx)(t.li,{children:`Les instructions du serveur décrivent la marche à suivre : lister, lire chaque composant, puis vérifier le markup.`}),`
`,(0,c.jsxs)(t.li,{children:[`L'agent reçoit les règles `,(0,c.jsx)(t.code,{children:`for: agent`}),` des documents DSDS ; la commande, celles `,(0,c.jsx)(t.code,{children:`for: human`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`createMcpServer({ tools })`}),` ajoute un outil, en remplace un, ou en retire un avec `,(0,c.jsx)(t.code,{children:`null`}),`.`]}),`
`]}),`
`,(0,c.jsxs)(t.h2,{id:`d5--les-règles-de-check-et-les-valeurs-des-types`,children:[`D5 — Les règles de `,(0,c.jsx)(t.code,{children:`check`}),`, et les valeurs des types`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Les règles du socle : `,(0,c.jsx)(t.code,{children:`unknown-element`}),`, `,(0,c.jsx)(t.code,{children:`unknown-attribute`}),`, `,(0,c.jsx)(t.code,{children:`invalid-value`}),`, `,(0,c.jsx)(t.code,{children:`unknown-event`}),`, `,(0,c.jsx)(t.code,{children:`unknown-slot`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Une marque en ajoute (`,(0,c.jsx)(t.code,{children:`rules`}),`) ou en retire (`,(0,c.jsx)(t.code,{children:`withoutRules`}),`). Une règle reçoit l'élément, ses attributs et ses enfants, et le composant.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Le manifest écrivait `,(0,c.jsx)(t.code,{children:`ButtonVariant`}),` pour le type de `,(0,c.jsx)(t.code,{children:`variant`}),`. Un plugin de l'analyseur écrit les valeurs de toute union de chaînes : `,(0,c.jsx)(t.code,{children:`"primary" | "secondary" | …`}),`. `,(0,c.jsx)(t.code,{children:`check`}),`, les agents et les contrôles de Storybook les lisent.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`conséquences`,children:`Conséquences`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Packages :`}),` `,(0,c.jsx)(t.code,{children:`@unicorne/catalog`}),`, `,(0,c.jsx)(t.code,{children:`@unicorne/cli`}),`, `,(0,c.jsx)(t.code,{children:`@unicorne/mcp`}),`. `,(0,c.jsx)(t.code,{children:`@unicorne/components`}),` publie ses documents DSDS ; `,(0,c.jsx)(t.code,{children:`design-system.dsds.yaml`}),` vit dans le package.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Manifest :`}),` le plugin `,(0,c.jsx)(t.code,{children:`typeAliasesManifest()`}),` de `,(0,c.jsx)(t.code,{children:`@unicorne/components/cem-plugin`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`ACME :`}),` `,(0,c.jsx)(t.code,{children:`src/brand.ts`}),` (son catalogue et ses textes, sans import), `,(0,c.jsx)(t.code,{children:`src/docs.ts`}),` (sa documentation), un document DSDS pour sa carte, `,(0,c.jsx)(t.code,{children:`acme`}),` et `,(0,c.jsx)(t.code,{children:`acme-mcp`}),`. Chacun ajoute un texte d'ACME : la commande `,(0,c.jsx)(t.code,{children:`texts`}),`, l'outil `,(0,c.jsx)(t.code,{children:`get_texts`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Application Vue :`}),` son test lance `,(0,c.jsx)(t.code,{children:`acme check src`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Tests :`}),` les trois packages dans Node, le serveur avec un client MCP en mémoire. `,(0,c.jsx)(t.code,{children:`smoke.mjs`}),` d'ACME lance `,(0,c.jsx)(t.code,{children:`acme`}),` et `,(0,c.jsx)(t.code,{children:`acme-mcp`}),`, sur stdio, comme un utilisateur.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Limites :`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`check`}),` ne lit pas les templates `,(0,c.jsx)(t.code,{children:`html`}),` de Lit dans un fichier TypeScript.`]}),`
`,(0,c.jsx)(t.li,{children:`Les descriptions de l'API sont en anglais, les règles d'usage en français.`}),`
`,(0,c.jsx)(t.li,{children:`Une phrase d'une description qui s'adresse aux auteurs d'une marque, sans nommer de classe, reste dans la vue d'une marque.`}),`
`]}),`
`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`questions-ouvertes`,children:`Questions ouvertes`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Serveur de langage :`}),` les mêmes règles dans l'éditeur, comme `,(0,c.jsx)(t.code,{children:`cem lsp`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Templates de Lit :`}),` `,(0,c.jsx)(t.code,{children:`check`}),` sur les `,(0,c.jsx)(t.code,{children:`html`}),` des fichiers TypeScript. Décidé dans l'`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0048-templates-lit-dans-check--docs`,children:`ADR 0048`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Règles d'usage vérifiables :`}),` une règle de `,(0,c.jsx)(t.code,{children:`check`}),` par règle DSDS automatisable, `,(0,c.jsx)(t.code,{children:`label`}),` obligatoire sur `,(0,c.jsx)(t.code,{children:`modal`}),` par exemple. Décidé dans l'`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0040-r%C3%A8gles-d-usage-v%C3%A9rifi%C3%A9es--docs`,children:`ADR 0040`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Tokens :`}),` les primitives et les tokens sémantiques du design system, dans la commande et le serveur. Décidé dans l'`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0042-tokens-dans-les-outils-de-documentation--docs`,children:`ADR 0042`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`sources`,children:`Sources`}),`
`,(0,c.jsx)(t.p,{children:`Consultées le 22 novembre 2026.`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://github.com/bennypowers/cem`,rel:`nofollow`,children:`README de cem`}),` (Benny Powers).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://storybook.js.org/docs/ai/mcp/overview`,rel:`nofollow`,children:`Storybook MCP`}),` (Storybook).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://github.com/modelcontextprotocol/typescript-sdk`,rel:`nofollow`,children:`MCP TypeScript SDK`}),` (Model Context Protocol).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://github.com/somerandomdude/design-system-documentation-schema`,rel:`nofollow`,children:`Design System Documentation Schema`}),`, version 0.23.1, `,(0,c.jsx)(t.code,{children:`$extensions`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),r(),i()})))()}l();export{s as default};