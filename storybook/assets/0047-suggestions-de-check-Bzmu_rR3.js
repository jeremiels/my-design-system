import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t}from"./chunk-W22LQPXL-2iraCNOQ.js";import{C as n,S as r,x as i,y as a}from"./iframe-Dk-EjHG6.js";function o(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...n(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(a,{title:`Documentation/ADR/0047 Suggestions de check`}),`
`,(0,c.jsx)(t.h1,{id:`adr-0047--suggestions-de-check`,children:`ADR 0047 — Suggestions de check`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Statut :`}),` accepté · `,(0,c.jsx)(t.strong,{children:`Date :`}),` 22 novembre 2026`]}),`
`,(0,c.jsx)(t.h2,{id:`contexte`,children:`Contexte`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`check`}),` signale un nom que le design system n'a pas : une balise, un attribut, une valeur, un événement, un slot, une icône, un token. Une faute de frappe en est souvent la cause : `,(0,c.jsx)(t.code,{children:`varient`}),`, `,(0,c.jsx)(t.code,{children:`primay`}),`, `,(0,c.jsx)(t.code,{children:`--u-spacing-mdd`}),`.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Les corrections de l'`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0045-corrections-de-check--docs`,children:`ADR 0045`}),` ne couvrent pas ces noms : le nom voulu reste une supposition.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Les messages listaient parfois des noms proches (`,(0,c.jsx)(t.code,{children:`unknown-icon`}),`, `,(0,c.jsx)(t.code,{children:`unknown-token`}),`), sans dire lequel, ni où l'écrire.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Un agent qui reçoit `,(0,c.jsx)(t.code,{children:`check_markup`}),` corrige mieux avec le nom probable et sa place dans le texte.`]}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`ce-qui-existe`,children:`Ce qui existe`}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Outil`}),(0,c.jsx)(`th`,{children:`Un nom probable`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`TypeScript`}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`getSpellingSuggestion()`}),` donne le candidat le plus proche, ou aucun. Une insertion ou une
suppression coûte 1, une substitution 2, une différence de casse 0,1. Un candidat compte si
sa longueur diffère d'au plus `,(0,c.jsx)(t.code,{children:`max(2, 0,34 × longueur)`}),` et sa distance reste sous `,(0,c.jsx)(t.code,{children:`0,4 ×         longueur + 1`}),`.`]})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`ESLint`}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[`Une règle donne des suggestions (`,(0,c.jsx)(t.code,{children:`suggest`}),`) : une description et une correction, qu'un
éditeur propose et qu'une personne applique. Elles servent quand plusieurs corrections sont
valides, ou quand une correction change le comportement.`]})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`LSP 3.17`}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[`Une `,(0,c.jsx)(t.code,{children:`CodeAction`}),` de type `,(0,c.jsx)(t.code,{children:`quickfix`}),` résout des diagnostics. `,(0,c.jsx)(t.code,{children:`isPreferred`}),` marque celle
qu'une commande « auto fix » applique.`]})})]})]})]}),`
`,(0,c.jsx)(t.h2,{id:`d1--le-nom-probable`,children:`D1 — Le nom probable`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option A — Les noms proches par un seuil maison.`}),` Chaque règle a le sien.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option B — L'algorithme de TypeScript`}),`, ses coûts et ses seuils, pour toutes les règles.`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:(0,c.jsx)(t.strong,{children:`Décision : B.`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`spellingSuggestion()`}),` de `,(0,c.jsx)(t.code,{children:`@unicorne/catalog`}),` reprend `,(0,c.jsx)(t.code,{children:`getSpellingSuggestion()`}),` de TypeScript 5.9.3 : un seul candidat, ou aucun.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`stra`}),` ne donne pas `,(0,c.jsx)(t.code,{children:`star`}),` : deux lettres inversées coûtent 4, au-dessus du seuil d'un nom de 4 lettres. `,(0,c.jsx)(t.code,{children:`unknown-icon`}),` garde sa liste des icônes proches par leurs mots-clés (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0044-ic%C3%B4nes-dans-les-outils-de-documentation--docs`,children:`ADR 0044`}),`).`]}),`
`]}),`
`,(0,c.jsxs)(t.h2,{id:`d2--une-suggestion-jamais-appliquée-par---fix`,children:[`D2 — Une suggestion, jamais appliquée par `,(0,c.jsx)(t.code,{children:`--fix`})]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option A — Une correction non sûre.`}),` `,(0,c.jsx)(t.code,{children:`--fix --unsafe`}),` écrirait un nom que personne n'a choisi.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option B — Une suggestion`}),`, comme ESLint : une description et ses modifications, qu'une personne ou un agent applique.`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:(0,c.jsx)(t.strong,{children:`Décision : B.`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Un diagnostic porte ses `,(0,c.jsx)(t.code,{children:`suggestions`}),` : `,(0,c.jsx)(t.code,{children:`Replace with "primary"`}),`, et les modifications du texte.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Le message dit le nom : `,(0,c.jsx)(t.code,{children:`Did you mean "primary"?`}),`. La liste montre `,(0,c.jsx)(t.code,{children:`[suggestion]`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`--fix`}),` ne les applique pas, même avec `,(0,c.jsx)(t.code,{children:`--unsafe`}),`. La sortie JSON de `,(0,c.jsx)(t.code,{children:`check`}),` les donne, pour un éditeur.`]}),`
`]}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Règle`}),(0,c.jsx)(`th`,{children:`Candidats`}),(0,c.jsx)(`th`,{children:`Ce que la suggestion réécrit`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`unknown-element`})}),(0,c.jsx)(`td`,{children:`Les balises du design system`}),(0,c.jsx)(`td`,{children:`Le nom dans la balise ouvrante et dans la balise fermante`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`unknown-attribute`})}),(0,c.jsx)(`td`,{children:`Les attributs et les propriétés du composant`}),(0,c.jsxs)(`td`,{children:[`Le nom, sans sa liaison : `,(0,c.jsx)(t.code,{children:`variant`}),` de `,(0,c.jsx)(t.code,{children:`:varient`})]})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`invalid-value`})}),(0,c.jsx)(`td`,{children:`Les valeurs de l'attribut`}),(0,c.jsx)(`td`,{children:`La valeur`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`unknown-event`}),`, `,(0,c.jsx)(t.code,{children:`unknown-slot`})]}),(0,c.jsx)(`td`,{children:`Les événements, les slots du composant`}),(0,c.jsxs)(`td`,{children:[`Le nom de l'événement, la valeur de `,(0,c.jsx)(t.code,{children:`slot`})]})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`unknown-icon`})}),(0,c.jsx)(`td`,{children:`Les icônes du jeu`}),(0,c.jsxs)(`td`,{children:[`La valeur de `,(0,c.jsx)(t.code,{children:`name`})]})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`unknown-token`})}),(0,c.jsx)(`td`,{children:`Les tokens et les custom properties des composants`}),(0,c.jsxs)(`td`,{children:[`Le nom dans `,(0,c.jsx)(t.code,{children:`var()`})]})]})]})]}),`
`,(0,c.jsx)(t.h2,{id:`d3--la-place-dun-nom-dans-le-fichier`,children:`D3 — La place d'un nom dans le fichier`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`check`}),` lit la position de chaque attribut et de chaque balise dans le markup (parse5).`]}),`
`,(0,c.jsx)(t.li,{children:`Un template Vue reçoit des balises fermantes pour ses éléments auto-fermants : la suggestion garde les positions du fichier, et ne réécrit pas une balise fermante qu'il n'a pas.`}),`
`,(0,c.jsxs)(t.li,{children:[`Un attribut `,(0,c.jsx)(t.code,{children:`style`}),` ne reçoit pas de suggestion pour un token : la position d'une valeur n'y est pas connue.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`conséquences`,children:`Conséquences`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[(0,c.jsx)(t.code,{children:`@unicorne/catalog`}),` :`]}),` `,(0,c.jsx)(t.code,{children:`spelling.ts`}),` (`,(0,c.jsx)(t.code,{children:`spellingSuggestion()`}),`, `,(0,c.jsx)(t.code,{children:`spellingDistance()`}),`), `,(0,c.jsx)(t.code,{children:`Edit`}),`, `,(0,c.jsx)(t.code,{children:`Suggestion`}),` et `,(0,c.jsx)(t.code,{children:`Diagnostic.suggestions`}),`, les plages de `,(0,c.jsx)(t.code,{children:`MarkupAttribute`}),` et `,(0,c.jsx)(t.code,{children:`MarkupElement`}),`. Six règles donnent leur suggestion.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Commande et serveur :`}),` le message dit le nom probable ; la sortie JSON donne les modifications.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Limites :`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Un seul nom par problème, ou aucun.`}),`
`,(0,c.jsxs)(t.li,{children:[`Les templates Lit sont lus depuis l'`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0048-templates-lit-dans-check--docs`,children:`ADR 0048`}),`.`]}),`
`]}),`
`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`questions-ouvertes`,children:`Questions ouvertes`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Éditeur :`}),` les suggestions en `,(0,c.jsx)(t.code,{children:`quickfix`}),` d'un serveur de langage.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`sources`,children:`Sources`}),`
`,(0,c.jsx)(t.p,{children:`Consultées le 22 novembre 2026.`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://github.com/microsoft/TypeScript/blob/v5.9.3/src/compiler/core.ts`,rel:`nofollow`,children:`core.ts`}),` (TypeScript 5.9.3) : `,(0,c.jsx)(t.code,{children:`getSpellingSuggestion()`}),`, `,(0,c.jsx)(t.code,{children:`levenshteinWithMax()`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://eslint.org/docs/latest/extend/custom-rules#providing-suggestions`,rel:`nofollow`,children:`Providing Suggestions`}),` (ESLint) : `,(0,c.jsx)(t.code,{children:`suggest`}),`, `,(0,c.jsx)(t.code,{children:`hasSuggestions`}),`, application manuelle.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://microsoft.github.io/language-server-protocol/specifications/lsp/3.17/specification/`,rel:`nofollow`,children:`Code Action Request`}),` (LSP 3.17) : `,(0,c.jsx)(t.code,{children:`quickfix`}),`, `,(0,c.jsx)(t.code,{children:`isPreferred`}),`, `,(0,c.jsx)(t.code,{children:`source.fixAll`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),r(),i()})))()}l();export{s as default};