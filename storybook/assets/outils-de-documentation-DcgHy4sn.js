import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t}from"./chunk-W22LQPXL-2iraCNOQ.js";import{C as n,S as r,x as i,y as a}from"./iframe-Dk-EjHG6.js";function o(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,ul:`ul`,...n(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(a,{title:`Documentation/Guides/Consulter la documentation en ligne de commande et par MCP`}),`
`,(0,c.jsx)(t.h1,{id:`consulter-la-documentation-en-ligne-de-commande-et-par-mcp`,children:`Consulter la documentation en ligne de commande et par MCP`}),`
`,(0,c.jsxs)(t.p,{children:[`Ce guide consulte la documentation d'un design system dans un terminal, puis la donne à un agent par MCP : ses composants, ses tokens et ses icônes. Les exemples utilisent ACME : `,(0,c.jsx)(t.code,{children:`acme`}),` et `,(0,c.jsx)(t.code,{children:`acme-mcp`}),`. Le socle a les siens, `,(0,c.jsx)(t.code,{children:`unicorne`}),` et `,(0,c.jsx)(t.code,{children:`unicorne-mcp`}),`. Les raisons de ces choix sont dans l'`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0039-outils-de-documentation--docs`,children:`ADR 0039`}),` dans l'`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0042-tokens-dans-les-outils-de-documentation--docs`,children:`ADR 0042`}),` et dans l'`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0044-ic%C3%B4nes-dans-les-outils-de-documentation--docs`,children:`ADR 0044`}),`.`]}),`
`,(0,c.jsx)(t.h2,{id:`prérequis`,children:`Prérequis`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Node 26 et npm 11.12, ou une version plus récente.`}),`
`,(0,c.jsxs)(t.li,{children:[`Le package du design system, installé dans l'application : `,(0,c.jsx)(t.code,{children:`@acme/design-system`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`1-consultez-un-composant`,children:`1. Consultez un composant`}),`
`,(0,c.jsxs)(t.ol,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Listez les composants : `,(0,c.jsx)(t.code,{children:`npx acme list`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Lisez un composant : `,(0,c.jsx)(t.code,{children:`npx acme show modal`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Cherchez le composant d'un besoin : `,(0,c.jsx)(t.code,{children:`npx acme search période`}),`.`]}),`
`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`show`}),` donne l'usage du composant, ses règles, son import, puis son API : attributs et leurs valeurs, propriétés, événements, slots, parts, custom properties.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`--json`}),` donne la même chose en JSON, pour un script.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`npx acme help`}),` liste les commandes. Une marque en ajoute : `,(0,c.jsx)(t.code,{children:`npx acme texts`}),` donne les textes d'ACME.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`2-trouvez-un-token`,children:`2. Trouvez un token`}),`
`,(0,c.jsxs)(t.ol,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Listez les tokens sémantiques : `,(0,c.jsx)(t.code,{children:`npx acme tokens`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Listez ceux d'un niveau, d'un groupe ou d'un type : `,(0,c.jsx)(t.code,{children:`npx acme tokens component button`}),`, `,(0,c.jsx)(t.code,{children:`npx acme tokens --type shadow`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Lisez un token : `,(0,c.jsx)(t.code,{children:`npx acme token color.action.background`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Trouvez le token d'une valeur de maquette : `,(0,c.jsx)(t.code,{children:`npx acme search "#7a4aba"`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{children:"- `--u-color-action-background` `#7a4aba` · theme:dark `#ceb6fc` — The background of a primary action, like the default button.\n"})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Écrivez un token sémantique dans le CSS de l'application, jamais une valeur : `,(0,c.jsx)(t.code,{children:`var(--u-color-action-background)`}),`.`]}),`
`,(0,c.jsx)(t.li,{children:`Une ligne donne la custom property du token, sa valeur, sa valeur en thème sombre et son usage.`}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`token`}),` donne sa valeur dans chaque contexte : thème, mouvement réduit, variante d'un composant. Il donne aussi les tokens dont il est l'alias.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Pour une primitive, `,(0,c.jsx)(t.code,{children:`token`}),` cite les tokens sémantiques à utiliser à sa place. Pour un token de composant, les composants qui le lisent.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Pour une couleur, `,(0,c.jsx)(t.code,{children:`token`}),` donne aussi son usage et ses paires : les fonds où son contraste est mesuré (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0046-r%C3%A8gles-d-usage-des-tokens--docs`,children:`ADR 0046`}),`).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`tokens spacing`}),`, `,(0,c.jsx)(t.code,{children:`tokens font`}),` et `,(0,c.jsx)(t.code,{children:`tokens motion`}),` donnent les règles de la famille avant ses tokens. `,(0,c.jsx)(t.code,{children:`token`}),` les donne aussi (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0050-r%C3%A8gles-d-usage-des-espaces-de-la-typographie-et-du-mouvement--docs`,children:`ADR 0050`}),`).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`search`}),` sur une valeur cherche dans tous les contextes, tokens sémantiques en tête. `,(0,c.jsx)(t.code,{children:`1rem`}),` vaut `,(0,c.jsx)(t.code,{children:`16px`}),`, et `,(0,c.jsx)(t.code,{children:`rgb(122, 74, 186)`}),` vaut `,(0,c.jsx)(t.code,{children:`#7a4aba`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Une couleur qu'aucun token ne porte donne les tokens sémantiques les plus proches, avec leur distance : `,(0,c.jsx)(t.code,{children:`nearest color (ΔE 0.4)`}),`. Sous 2, l'œil voit à peine la différence.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`3-trouvez-une-icône`,children:`3. Trouvez une icône`}),`
`,(0,c.jsxs)(t.ol,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Listez les icônes : `,(0,c.jsx)(t.code,{children:`npx acme icons`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Cherchez celles d'un besoin : `,(0,c.jsx)(t.code,{children:`npx acme icons cross`}),`, `,(0,c.jsx)(t.code,{children:`npx acme icons status`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{children:"- `close` — Closes a dialog or a message, or removes an item, like a tag. (cross, x, dismiss, remove, clear)\n"})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`La liste range les icônes par catégorie, avec leur sens et les mots qui les trouvent.`}),`
`,(0,c.jsxs)(t.li,{children:[`Une recherche lit le nom, les mots-clés, les catégories et la description de chaque icône. Les mots sont en anglais : `,(0,c.jsx)(t.code,{children:`cross`}),` trouve `,(0,c.jsx)(t.code,{children:`close`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`show icon`}),` donne aussi les noms que prend l'attribut `,(0,c.jsx)(t.code,{children:`name`}),`.`]}),`
`,(0,c.jsx)(t.li,{children:`La liste d'une marque contient ses icônes et celles du socle qu'elle garde.`}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`4-vérifiez-votre-markup-et-votre-css`,children:`4. Vérifiez votre markup et votre CSS`}),`
`,(0,c.jsxs)(t.p,{children:[`Lancez `,(0,c.jsx)(t.code,{children:`npx acme check src`}),`. La commande lit les fichiers `,(0,c.jsx)(t.code,{children:`.html`}),`, `,(0,c.jsx)(t.code,{children:`.vue`}),` et `,(0,c.jsx)(t.code,{children:`.css`}),` du dossier, et les templates `,(0,c.jsx)(t.code,{children:`html`}),` et `,(0,c.jsx)(t.code,{children:`css`}),` de Lit de ses fichiers `,(0,c.jsx)(t.code,{children:`.ts`}),` et `,(0,c.jsx)(t.code,{children:`.js`}),` (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0048-templates-lit-dans-check--docs`,children:`ADR 0048`}),`).`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{children:`src/Requests.vue:12:20 error variant="big" on <acme-button>: expected "primary", "secondary", … (invalid-value)
src/Requests.vue:18:5 error <acme-text-field> needs "label". (required-attribute)
  Donnez au champ un \`label\` : il s'affiche, et nomme le contrôle.
2 errors, 0 warnings.
`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Une balise inconnue, un attribut inconnu ou une valeur hors de celles d'un attribut sont des erreurs. Un événement ou un slot inconnu est un avertissement.`}),`
`,(0,c.jsxs)(t.li,{children:[`Un nom d'icône que le jeu du design system n'a pas est une erreur. Le message donne les noms proches : `,(0,c.jsx)(t.code,{children:`name="cross"`}),` donne `,(0,c.jsx)(t.code,{children:`"close"`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Une classe `,(0,c.jsx)(t.code,{children:`acme-text-…`}),` qu'aucun style de texte ne porte est une erreur : elle ne donne aucun style. Le message donne le style probable (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0051-styles-de-texte--docs`,children:`ADR 0051`}),`).`]}),`
`,(0,c.jsx)(t.li,{children:`La commande vérifie aussi les règles d'usage que le markup montre : un libellé manquant, un composant hors de son parent, un enfant qu'un composant ne prend pas. Elle cite la règle sous le problème.`}),`
`,(0,c.jsxs)(t.li,{children:[`Une règle obligatoire donne une erreur, une règle recommandée un avertissement. `,(0,c.jsx)(t.code,{children:`show`}),` marque chaque règle vérifiée.`]}),`
`,(0,c.jsxs)(t.li,{children:[`La commande lit les liaisons de Vue (`,(0,c.jsx)(t.code,{children:`:variant`}),`, `,(0,c.jsx)(t.code,{children:`@u-sort`}),`, `,(0,c.jsx)(t.code,{children:`v-model`}),`) et de Lit (`,(0,c.jsx)(t.code,{children:`.options`}),`, `,(0,c.jsx)(t.code,{children:`?disabled`}),`).`]}),`
`,(0,c.jsx)(t.li,{children:`Elle sort avec le code 1 sur une erreur. Ajoutez-la au test de l'application, ou à l'intégration continue.`}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[`La commande vérifie aussi l'usage des tokens dans le CSS : les fichiers `,(0,c.jsx)(t.code,{children:`.css`}),`, les blocs `,(0,c.jsx)(t.code,{children:`<style>`}),` des fichiers Vue et les attributs `,(0,c.jsx)(t.code,{children:`style`}),` (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0043-tokens-v%C3%A9rifi%C3%A9s-dans-le-css--docs`,children:`ADR 0043`}),`).`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{children:"src/app.css:2:3 error ACME has no token `--u-spacing-medium`. Its group has `--u-spacing-2xs`, … (unknown-token)\nsrc/app.css:3:3 warning `16px` in padding: use `var(--u-spacing-md)`. (raw-value)\nsrc/app.css:4:3 warning `#d0d0d0` in border: a raw color doesn't follow the dark theme. Nearest tokens for border: `var(--u-color-border-default)` (ΔE 3.7), … (raw-value)\n"})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Une custom property du design system qui n'existe pas est une erreur : la déclaration ne s'applique pas.`}),`
`,(0,c.jsx)(t.li,{children:`Une primitive est un avertissement. Le message donne le token sémantique de l'intention.`}),`
`,(0,c.jsxs)(t.li,{children:[`Une valeur brute qu'un token sémantique porte est un avertissement. Le message donne le token. Un raccourci `,(0,c.jsx)(t.code,{children:`font`}),` brut donne son style de texte : `,(0,c.jsx)(t.code,{children:`var(--u-text-heading-xl)`}),`.`]}),`
`,(0,c.jsx)(t.li,{children:`Une couleur brute est un avertissement : elle ne suit pas le thème sombre. Le message donne le token de la même couleur, ou les plus proches.`}),`
`,(0,c.jsxs)(t.li,{children:[`Une couleur sur un fond que ses paires n'autorisent pas, dans le même bloc, est une erreur : `,(0,c.jsx)(t.code,{children:`color: var(--u-color-action-text)`}),` sur `,(0,c.jsx)(t.code,{children:`background: var(--u-color-surface-default)`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Les custom properties de l'application (`,(0,c.jsx)(t.code,{children:`--app-gap`}),`) et les blocs `,(0,c.jsx)(t.code,{children:`lang="scss"`}),` ne sont pas vérifiés.`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[`Corrigez les problèmes qui ont une correction (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0045-corrections-de-check--docs`,children:`ADR 0045`}),`) :`]}),`
`,(0,c.jsxs)(t.ol,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Lancez `,(0,c.jsx)(t.code,{children:`npx acme check src --fix`}),`. La commande écrit les corrections sûres : la page reste la même dans chaque thème.`]}),`
`,(0,c.jsx)(t.li,{children:`Relisez le diff.`}),`
`,(0,c.jsxs)(t.li,{children:[`Lancez `,(0,c.jsx)(t.code,{children:`npx acme check src --fix --unsafe`}),`. La commande écrit aussi les corrections qui changent la page en thème sombre ou en mouvement réduit, comme une couleur ou une durée.`]}),`
`,(0,c.jsx)(t.li,{children:`Relisez le diff, puis vérifiez le thème sombre de l'application.`}),`
`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Un diagnostic montre sa correction : `,(0,c.jsx)(t.code,{children:`[fix]`}),` ou `,(0,c.jsx)(t.code,{children:`[unsafe fix]`}),`. Sans marque, il n'en a pas : plusieurs tokens conviennent, ou le nom voulu reste à choisir.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Un nom mal écrit reçoit le nom probable : `,(0,c.jsx)(t.code,{children:`Did you mean "primary"?`}),`, et la marque `,(0,c.jsx)(t.code,{children:`[suggestion]`}),`. `,(0,c.jsx)(t.code,{children:`--fix`}),` ne l'applique pas : relisez-le, puis écrivez-le. La sortie `,(0,c.jsx)(t.code,{children:`--json`}),` donne ses modifications, pour un éditeur (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0047-suggestions-de-check--docs`,children:`ADR 0047`}),`).`]}),`
`,(0,c.jsxs)(t.li,{children:[`Un attribut `,(0,c.jsx)(t.code,{children:`style`}),` ne se corrige pas : déplacez sa déclaration dans une feuille.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`5-donnez-la-documentation-à-un-agent`,children:`5. Donnez la documentation à un agent`}),`
`,(0,c.jsxs)(t.ol,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Déclarez le serveur à l'agent, par sa commande : `,(0,c.jsx)(t.code,{children:`npx acme-mcp`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Avec Claude Code : `,(0,c.jsx)(t.code,{children:`claude mcp add acme -- npx acme-mcp`}),`.`]}),`
`,(0,c.jsx)(t.li,{children:`Avec un autre client, ajoutez le serveur à sa configuration :`}),`
`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-json`,children:`{
  "mcpServers": {
    "acme": { "command": "npx", "args": ["acme-mcp"] }
  }
}
`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Le serveur communique sur l'entrée et la sortie standard.`}),`
`,(0,c.jsx)(t.li,{children:`Ses instructions disent à l'agent de lister les composants, de lire chacun avant de l'utiliser, puis de vérifier son markup. Pour le CSS, elles lui disent d'utiliser les tokens sémantiques.`}),`
`]}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Outil`}),(0,c.jsx)(`th`,{children:`Ce qu'il donne`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`list_components`})}),(0,c.jsx)(`td`,{children:`Les composants, leur balise et leur résumé`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`get_component`})}),(0,c.jsx)(`td`,{children:`Tout ce que la documentation dit d'un composant, avec les règles pour les agents`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`search_docs`})}),(0,c.jsx)(`td`,{children:(0,c.jsx)(t.p,{children:`Les composants, les tokens et les icônes dont la documentation contient chaque mot, ou les
tokens d'une valeur`})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`list_icons`})}),(0,c.jsx)(`td`,{children:`Les icônes, ou celles qu'une recherche trouve`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`list_tokens`})}),(0,c.jsx)(`td`,{children:`Les tokens sémantiques, ou ceux d'un niveau, d'un groupe ou d'un type`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`get_token`})}),(0,c.jsx)(`td`,{children:`Un token : son usage, sa custom property, sa valeur dans chaque contexte, ses alias`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`check_markup`})}),(0,c.jsxs)(`td`,{children:[`Les problèmes d'un HTML, d'un fichier Vue ou d'un CSS. Avec `,(0,c.jsx)(t.code,{children:`fix`}),`, le texte corrigé.`]})]})]})]}),`
`,(0,c.jsxs)(t.p,{children:[`Chaque composant est aussi une ressource : `,(0,c.jsx)(t.code,{children:`acme://components/modal`}),`.`]}),`
`,(0,c.jsx)(t.h2,{id:`6-lisez-les-corrections-du-site`,children:`6. Lisez les corrections du site`}),`
`,(0,c.jsxs)(t.p,{children:[`Une correction d'un document DSDS, publiée par le site, atteint la commande et le serveur MCP sans nouvelle version du package (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0041-site-de-documentation-et-%C3%A9dition--docs`,children:`ADR 0041`}),`).`]}),`
`,(0,c.jsxs)(t.ol,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Lisez un composant : `,(0,c.jsx)(t.code,{children:`npx acme show modal`}),`. Le texte est celui du site, pour la version installée.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Pour la documentation du package, ajoutez `,(0,c.jsx)(t.code,{children:`--bundled`}),` : `,(0,c.jsx)(t.code,{children:`npx acme show modal --bundled`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Pour vérifier avec les règles du site, ajoutez `,(0,c.jsx)(t.code,{children:`--published`}),` : `,(0,c.jsx)(t.code,{children:`npx acme check src --published`}),`.`]}),`
`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`La commande et le serveur lisent `,(0,c.jsx)(t.code,{children:`docs.json`}),` dans le dossier de leur version sur le site : `,(0,c.jsx)(t.code,{children:`2.3/docs.json`}),` pour le package `,(0,c.jsx)(t.code,{children:`2.3.1`}),`. Une préversion, ou `,(0,c.jsx)(t.code,{children:`0.0.0`}),`, lit `,(0,c.jsx)(t.code,{children:`next/docs.json`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Le fichier reste une heure dans le cache, `,(0,c.jsx)(t.code,{children:`~/.cache/unicorne-docs`}),`. Passé ce délai, le site dit s'il a changé, par son `,(0,c.jsx)(t.code,{children:`ETag`}),`.`]}),`
`,(0,c.jsx)(t.li,{children:`Hors ligne, ou quand le site ne répond pas en 3 secondes, ils lisent le cache, puis la documentation du package.`}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`check`}),` lit les règles du package : son résultat ne dépend pas du site, d'une CI à l'autre. `,(0,c.jsx)(t.code,{children:`a2ui`}),` aussi : un build écrit sa sortie.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`UNICORNE_DOCS=bundled`}),` donne la documentation du package à toutes les commandes et au serveur, sans réseau.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`UNICORNE_DOCS_SITE`}),` remplace l'adresse du site : une copie interne, un test.`]}),`
`,(0,c.jsx)(t.li,{children:`Un site publié en privé demande la session d'un navigateur : la commande et le serveur lisent alors la documentation du package.`}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`7-publiez-les-outils-dun-design-system`,children:`7. Publiez les outils d'un design system`}),`
`,(0,c.jsx)(t.p,{children:`Une marque publie sa commande et son serveur, construits sur ceux du socle.`}),`
`,(0,c.jsxs)(t.ol,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Écrivez sa documentation : `,(0,c.jsx)(t.code,{children:`extendDocs()`}),` de `,(0,c.jsx)(t.code,{children:`@unicorne/catalog`}),`, sur `,(0,c.jsx)(t.code,{children:`loadSocleDocs()`}),`.`]}),`
`,(0,c.jsx)(t.li,{children:`Donnez-lui son nom, son préfixe, son package, son catalogue, ses textes, son manifest, ses documents DSDS, et ses manifests de tokens et d'icônes.`}),`
`,(0,c.jsxs)(t.li,{children:[`Écrivez ses deux commandes, avec `,(0,c.jsx)(t.code,{children:`createCli()`}),` et `,(0,c.jsx)(t.code,{children:`serveStdio()`}),`, et déclarez-les dans `,(0,c.jsx)(t.code,{children:`bin`}),` de son `,(0,c.jsx)(t.code,{children:`package.json`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-ts`,children:`// src/docs.ts
export async function loadAcmeDocs() {
  return extendDocs(await loadSocleDocs(), {
    name: "ACME",
    prefix: "acme",
    package: "@acme/design-system",
    catalog,
    labels,
    manifest: JSON.parse(await readFile(fileOf("custom-elements.json"), "utf8")),
    usage: await readUsage(fileOf("design-system.dsds.yaml")),
    tokens: await readTokenManifest(fileOf("token-manifest.json")),
    icons: await readIconManifest(fileOf("icon-manifest.json")),
  });
}
`})}),`
`,(0,c.jsxs)(t.ol,{start:`4`,children:[`
`,(0,c.jsxs)(t.li,{children:[`Passez-leur l'adresse du site et la version du package, dans `,(0,c.jsx)(t.code,{children:`published`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-ts`,children:`// src/docs.ts
export async function acmePublished() {
  const { version } = JSON.parse(await readFile(fileOf("package.json"), "utf8"));
  return { site: "https://acme.github.io/acme-design-system/", version };
}
`})}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-js`,children:`// bin/acme.js
process.exitCode = await createCli({
  name: "acme",
  docs: loadAcmeDocs,
  published: await acmePublished(),
}).run(process.argv.slice(2));
`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`commands`}),` de `,(0,c.jsx)(t.code,{children:`createCli()`}),` et `,(0,c.jsx)(t.code,{children:`tools`}),` de `,(0,c.jsx)(t.code,{children:`createMcpServer()`}),` ajoutent une commande ou un outil, en remplacent un par son nom, ou en retirent un avec `,(0,c.jsx)(t.code,{children:`null`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Sans `,(0,c.jsx)(t.code,{children:`published`}),`, la commande et le serveur lisent la documentation du package. Pour un site sans versions, ajoutez `,(0,c.jsx)(t.code,{children:`versioned: false`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Une commande ajoutée lit la documentation du site. `,(0,c.jsx)(t.code,{children:`bundled: true`}),` lui donne celle du package, comme à `,(0,c.jsx)(t.code,{children:`check`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`rules`}),` de `,(0,c.jsx)(t.code,{children:`extendDocs()`}),` ajoute des règles à `,(0,c.jsx)(t.code,{children:`check`}),`, `,(0,c.jsx)(t.code,{children:`withoutRules`}),` en retire.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Une règle d'un document DSDS de la marque active une règle de `,(0,c.jsx)(t.code,{children:`check`}),`, sans code. La carte d'ACME exige son `,(0,c.jsx)(t.code,{children:`heading`}),` :`]}),`
`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-yaml`,children:`- level: must
  statement: "Donnez à la carte un \`heading\` : son titre, qui nomme l'élément."
  checks:
    - href: npm:@unicorne/catalog#required-attribute
      role: lint-rule
  checkedBy: automated
  $extensions:
    dev.unicorne:
      check:
        attributes: [heading]
`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Les règles et leurs options sont dans l'`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0040-r%C3%A8gles-d-usage-v%C3%A9rifi%C3%A9es--docs`,children:`ADR 0040`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Le build Terrazzo de la marque écrit son manifest de tokens, avec `,(0,c.jsx)(t.code,{children:`tokenManifest()`}),` de `,(0,c.jsx)(t.code,{children:`@unicorne/tokens/terrazzo-plugin`}),` : chaque token, avec les valeurs de la marque. Publiez-le dans `,(0,c.jsx)(t.code,{children:`files`}),`. Sans lui, la documentation de la marque donne les valeurs du socle.`]}),`
`,(0,c.jsxs)(t.li,{children:[`La documentation d'une marque ne nomme pas le socle. Vérifiez-le dans son test : le `,(0,c.jsx)(t.code,{children:`smoke.mjs`}),` d'ACME cherche le socle, ses ADR et ses classes dans chaque composant et chaque token.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Écrivez le document DSDS de chaque composant propre à la marque, et listez-les dans son `,(0,c.jsx)(t.code,{children:`design-system.dsds.yaml`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Passez l'usage de ses tokens à `,(0,c.jsx)(t.code,{children:`tokenUsage`}),` : `,(0,c.jsx)(t.code,{children:`await readTokenUsage(fileOf("tokens.dsds.yaml"))`}),`. Une entrée `,(0,c.jsx)(t.code,{children:`token`}),` décrit un token, une entrée de groupe une famille (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0050-r%C3%A8gles-d-usage-des-espaces-de-la-typographie-et-du-mouvement--docs`,children:`ADR 0050`}),`).`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[`L'exemple complet est `,(0,c.jsx)(t.code,{children:`examples/acme-design-system`}),` : `,(0,c.jsx)(t.code,{children:`src/docs.ts`}),`, `,(0,c.jsx)(t.code,{children:`src/brand.ts`}),`, `,(0,c.jsx)(t.code,{children:`terrazzo.config.ts`}),`, `,(0,c.jsx)(t.code,{children:`bin/`}),`.`]})]})}function s(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),r(),i()})))()}l();export{s as default};