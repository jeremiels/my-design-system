import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t}from"./chunk-W22LQPXL-2iraCNOQ.js";import{C as n,S as r,x as i,y as a}from"./iframe-Dk-EjHG6.js";function o(e){let t={a:`a`,code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...n(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(a,{title:`Documentation/ADR/0050 Règles d'usage des espaces, de la typographie et du mouvement`}),`
`,(0,c.jsx)(t.h1,{id:`adr-0050--règles-dusage-des-espaces-de-la-typographie-et-du-mouvement`,children:`ADR 0050 — Règles d'usage des espaces, de la typographie et du mouvement`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Statut :`}),` accepté · `,(0,c.jsx)(t.strong,{children:`Date :`}),` 22 novembre 2026`]}),`
`,(0,c.jsx)(t.h2,{id:`contexte`,children:`Contexte`}),`
`,(0,c.jsxs)(t.p,{children:[`Les tokens sémantiques de couleur ont leurs règles d'usage et leurs paires (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0046-r%C3%A8gles-d-usage-des-tokens--docs`,children:`ADR 0046`}),`). Les espaces, la typographie et le mouvement n'en ont pas : l'ADR 0046 laissait cette question ouverte.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Une règle de ces familles vaut pour tous leurs tokens : « une marge s'écrit avec un token `,(0,c.jsx)(t.code,{children:`spacing`}),` ».`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`raw-value`}),` signale déjà une valeur brute que porte un token de ces familles (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0043-tokens-v%C3%A9rifi%C3%A9s-dans-le-css--docs`,children:`ADR 0043`}),`).`]}),`
`,(0,c.jsxs)(t.li,{children:[`Les composants du socle montrent l'usage de chaque token. Par exemple, 34 tokens de composant lisent `,(0,c.jsx)(t.code,{children:`spacing.sm`}),`, 4 lisent `,(0,c.jsx)(t.code,{children:`spacing.xl`}),`, et aucun ne lit `,(0,c.jsx)(t.code,{children:`spacing.2xl`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`motion.duration.fast`}),` et `,(0,c.jsx)(t.code,{children:`motion.duration.base`}),` valent `,(0,c.jsx)(t.code,{children:`0ms`}),` en mouvement réduit. `,(0,c.jsx)(t.code,{children:`motion.duration.loop`}),` passe de `,(0,c.jsx)(t.code,{children:`1000ms`}),` à `,(0,c.jsx)(t.code,{children:`2000ms`}),`, et `,(0,c.jsx)(t.code,{children:`motion.scale.enter`}),` de `,(0,c.jsx)(t.code,{children:`0.95`}),` à `,(0,c.jsx)(t.code,{children:`1`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`ce-qui-existe`,children:`Ce qui existe`}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Source`}),(0,c.jsx)(`th`,{children:`Ce qu'elle dit`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Atlassian`}),(0,c.jsx)(`td`,{children:(0,c.jsx)(t.p,{children:`L'usage d'un espace dépend de sa taille. Un petit espace, jusqu'à 8 px, va dans un
composant. Un espace moyen, de 12 à 24 px, sert au padding d'un plus grand composant. Un
grand espace, de 32 à 80 px, sépare les contenus d'une page.`})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Carbon, espaces`}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[`Un token remplace les valeurs d'une marge et d'un padding. Le composant `,(0,c.jsx)(t.code,{children:`Stack`}),` donne
l'écart entre ses enfants : ses enfants n'ont pas de marge.`]})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Carbon, typographie`}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[`Un style réunit une taille, un interligne, une graisse et un espacement des lettres. Un
titre se marie à un texte : `,(0,c.jsx)(t.code,{children:`heading-01`}),` « pairs with » `,(0,c.jsx)(t.code,{children:`body-01`}),`.`]})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`WCAG 2.3.3 (AAA)`}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[`Un mouvement déclenché par une interaction peut être désactivé, sauf s'il est essentiel. La
technique C39 utilise `,(0,c.jsx)(t.code,{children:`prefers-reduced-motion`}),`.`]})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`WCAG 1.4.12 (AA)`}),(0,c.jsx)(`td`,{children:`Aucun contenu ne se perd quand l'utilisateur règle l'interligne à 1,5 fois la taille.`})]})]})]}),`
`,(0,c.jsx)(t.h2,{id:`d1--une-entrée-par-famille`,children:`D1 — Une entrée par famille`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[`Option A — Une entrée `,(0,c.jsx)(t.code,{children:`token`}),` par token`]}),`, comme pour les couleurs. Une règle de la famille se répète alors sur chacun de ses tokens.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option B — Une entrée de groupe`}),` : `,(0,c.jsx)(t.code,{children:`kind: entry`}),` et `,(0,c.jsx)(t.code,{children:`metadata.group`}),`, l'id de la famille. Ses règles valent pour chaque token dont l'id commence par ce groupe.`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Décision : B.`}),` Une entrée `,(0,c.jsx)(t.code,{children:`token`}),` garde l'usage propre d'un token et ses paires.`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-yaml`,children:`- kind: entry
  id: spacing
  name: "Espacement"
  metadata:
    group: spacing
  sections:
    - kind: guidelines
      items:
        - level: must
          statement: "Écrivez une marge, un padding ou un écart avec un token \`spacing\`, jamais une longueur brute : …"
          checks:
            - href: npm:@unicorne/catalog#raw-value
              role: lint-rule
          checkedBy: assisted
`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`packages/tokens/src/tokens.dsds.yaml`}),` liste un document par famille : `,(0,c.jsx)(t.code,{children:`color.dsds.yaml`}),`, `,(0,c.jsx)(t.code,{children:`spacing.dsds.yaml`}),`, `,(0,c.jsx)(t.code,{children:`typography.dsds.yaml`}),` et `,(0,c.jsx)(t.code,{children:`motion.dsds.yaml`}),`, dans `,(0,c.jsx)(t.code,{children:`src/semantic/`}),`.`]}),`
`,(0,c.jsx)(t.li,{children:`Un token reçoit les règles de sa famille avant les siennes.`}),`
`,(0,c.jsx)(t.li,{children:`Un token qu'une marque ajoute à une famille du socle reçoit les règles de cette famille.`}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d2--des-règles-tirées-des-composants`,children:`D2 — Des règles tirées des composants`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Espaces :`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`de `,(0,c.jsx)(t.code,{children:`spacing.2xs`}),` à `,(0,c.jsx)(t.code,{children:`spacing.sm`}),` entre les parties d'un composant ;`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`spacing.md`}),` et `,(0,c.jsx)(t.code,{children:`spacing.lg`}),` pour le padding d'une région ;`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`spacing.xl`}),` et `,(0,c.jsx)(t.code,{children:`spacing.2xl`}),` entre les régions d'une page, comme les tailles d'Atlassian ;`]}),`
`,(0,c.jsxs)(t.li,{children:[`l'écart entre des éléments va au parent, par `,(0,c.jsx)(t.code,{children:`gap`}),`, comme le `,(0,c.jsx)(t.code,{children:`Stack`}),` de Carbon.`]}),`
`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Typographie :`}),` le socle n'a pas de token composite comme les styles de Carbon. La paire d'un titre est donc un `,(0,c.jsx)(t.code,{children:`combo`}),` : `,(0,c.jsx)(t.code,{children:`font.size.lg`}),` va avec `,(0,c.jsx)(t.code,{children:`font.weight.semibold`}),`, comme les titres d'une modale, d'un tiroir et d'un tableau. Une règle interdit de fixer la hauteur d'un bloc de texte (WCAG 1.4.12).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Mouvement :`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`une transition prend `,(0,c.jsx)(t.code,{children:`motion.duration.fast`}),` ou `,(0,c.jsx)(t.code,{children:`motion.duration.base`}),`, et leur `,(0,c.jsx)(t.code,{children:`combo`}),` est `,(0,c.jsx)(t.code,{children:`motion.easing.standard`}),` ;`]}),`
`,(0,c.jsxs)(t.li,{children:[`une animation qui dit qu'un chargement continue prend `,(0,c.jsx)(t.code,{children:`motion.duration.loop`}),` : elle ralentit sans s'arrêter, car elle est essentielle au sens de WCAG 2.3.3.`]}),`
`]}),`
`]}),`
`]}),`
`,(0,c.jsxs)(t.h2,{id:`d3--ce-que-check-en-vérifie`,children:[`D3 — Ce que `,(0,c.jsx)(t.code,{children:`check`}),` en vérifie`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`La règle « jamais de valeur brute » de chaque famille cite `,(0,c.jsx)(t.code,{children:`raw-value`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`raw-value`}),` signale seulement une valeur qu'un token porte : `,(0,c.jsx)(t.code,{children:`padding: 13px`}),` passe. La règle est donc `,(0,c.jsx)(t.code,{children:`checkedBy: assisted`}),`. Pour DSDS, un outil trouve alors les cas probables, et une personne décide.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`tokens`}),` et `,(0,c.jsx)(t.code,{children:`token`}),` écrivent « `,(0,c.jsxs)(t.em,{children:[`Partly checked by `,(0,c.jsx)(t.code,{children:`check`}),`.`]}),` » après une telle règle.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d4--où-lire-les-règles`,children:`D4 — Où lire les règles`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`unicorne tokens spacing`}),` et `,(0,c.jsx)(t.code,{children:`list_tokens`}),` donnent les règles de la famille avant ses tokens. `,(0,c.jsx)(t.code,{children:`tokens font.size`}),` donne celles de `,(0,c.jsx)(t.code,{children:`font`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`unicorne tokens`}),` nomme les familles qui ont des règles.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`token`}),` et `,(0,c.jsx)(t.code,{children:`get_token`}),` donnent les règles de la famille avec celles du token.`]}),`
`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{children:"## Rules of `spacing`\n\n- **MUST** Écrivez une marge, un padding ou un écart avec un token `spacing`, jamais une longueur brute : … _Partly checked by `check`._\n"})}),`
`,(0,c.jsx)(t.h2,{id:`conséquences`,children:`Conséquences`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[(0,c.jsx)(t.code,{children:`@unicorne/tokens`}),` :`]}),` `,(0,c.jsx)(t.code,{children:`src/tokens.dsds.yaml`}),`, le document racine, et trois documents de famille. Le document des couleurs s'appelle `,(0,c.jsx)(t.code,{children:`color.dsds.yaml`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[(0,c.jsx)(t.code,{children:`@unicorne/catalog`}),` :`]}),` `,(0,c.jsx)(t.code,{children:`DesignSystemDocs.tokenGroups`}),` (`,(0,c.jsx)(t.code,{children:`TokenGroupDoc`}),`), les règles de groupe de `,(0,c.jsx)(t.code,{children:`readTokenUsage()`}),`, et « Partly checked » pour une règle `,(0,c.jsx)(t.code,{children:`assisted`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Tests :`}),` chaque token qu'une règle de famille nomme existe, et chaque règle de `,(0,c.jsx)(t.code,{children:`check`}),` qu'elle cite aussi.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`ACME :`}),` son test lit les règles de `,(0,c.jsx)(t.code,{children:`spacing`}),`, et le test de fuite couvre la liste de chaque famille.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`questions-ouvertes`,children:`Questions ouvertes`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Tokens composites :`}),` les styles de texte DTCG (`,(0,c.jsx)(t.code,{children:`typography`}),`) sont décidés dans l'`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0051-styles-de-texte--docs`,children:`ADR 0051`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Autres familles :`}),` les rayons, les ombres, les tailles, les bordures et les plans (`,(0,c.jsx)(t.code,{children:`z-index`}),`).`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`sources`,children:`Sources`}),`
`,(0,c.jsx)(t.p,{children:`Consultées le 22 novembre 2026.`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://atlassian.design/foundations/spacing`,rel:`nofollow`,children:`Spacing`}),` (Atlassian) : tailles d'espace et leurs usages.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://carbondesignsystem.com/elements/spacing/overview/`,rel:`nofollow`,children:`Spacing overview`}),` (Carbon) : tokens des marges et des paddings, `,(0,c.jsx)(t.code,{children:`Stack`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://carbondesignsystem.com/elements/typography/type-sets/`,rel:`nofollow`,children:`Type sets`}),` (Carbon) : styles de texte, titres et textes qui vont ensemble.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html`,rel:`nofollow`,children:`Understanding SC 2.3.3: Animation from Interactions`}),` (W3C) : mouvement désactivable, technique C39.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html`,rel:`nofollow`,children:`Understanding SC 1.4.12: Text Spacing`}),` (W3C) : interligne de 1,5 fois la taille.`]}),`
`]})]})}function s(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),r(),i()})))()}l();export{s as default};