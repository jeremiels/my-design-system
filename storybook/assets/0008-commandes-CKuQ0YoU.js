import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t}from"./chunk-W22LQPXL-2iraCNOQ.js";import{C as n,S as r,x as i,y as a}from"./iframe-Dk-EjHG6.js";function o(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,ul:`ul`,...n(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(a,{title:`Documentation/ADR/0008 Commandes et modale`}),`
`,(0,c.jsx)(t.h1,{id:`adr-0008--commandes-et-modale`,children:`ADR 0008 — Commandes et modale`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Statut :`}),` accepté · `,(0,c.jsx)(t.strong,{children:`Date :`}),` 14 novembre 2026 · `,(0,c.jsx)(t.code,{children:`label`}),` s'affiche en titre : `,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0033-retours-d-un-%C3%A9cran-d-application--docs`,children:`ADR 0033`}),` (D4)`]}),`
`,(0,c.jsx)(t.h2,{id:`contexte`,children:`Contexte`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`modal`}),` recevait son déclencheur dans un slot `,(0,c.jsx)(t.code,{children:`trigger`}),`. Elle écoutait le clic de l'élément slotté (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0001-architecture-multi-marque--docs`,children:`ADR 0001`}),`, D2, option D).`]}),`
`,(0,c.jsxs)(t.p,{children:[`HTML a les Invoker Commands : `,(0,c.jsx)(t.code,{children:`<button commandfor="id" command="show-modal">`}),` ouvre un `,(0,c.jsx)(t.code,{children:`<dialog>`}),` sans script.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Ils existent depuis Chrome et Edge 135, Firefox 144 et Safari 26.2.`}),`
`,(0,c.jsxs)(t.li,{children:[`La `,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-r%C3%A9f%C3%A9rence-support-navigateurs--docs`,children:`matrice`}),` exige Chrome 111, Firefox 115 et Safari 16.4.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Le navigateur exécute une commande intégrée (`,(0,c.jsx)(t.code,{children:`show-modal`}),`, `,(0,c.jsx)(t.code,{children:`close`}),`) seulement sur un `,(0,c.jsx)(t.code,{children:`<dialog>`}),` ou un popover. Pour un autre élément, « If this standard does not define is valid command steps for target's local name, then return false » : aucun événement `,(0,c.jsx)(t.code,{children:`command`}),` n'arrive.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Une commande personnalisée commence par `,(0,c.jsx)(t.code,{children:`--`}),`. Elle arrive sur tout élément HTML, sous la forme d'un événement `,(0,c.jsx)(t.code,{children:`command`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`commandfor`}),` cherche son `,(0,c.jsx)(t.code,{children:`id`}),` dans l'arbre du bouton. `,(0,c.jsx)(t.code,{children:`commandForElement`}),` accepte aussi un élément d'un arbre ancêtre.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Reference Target redirigerait l'`,(0,c.jsx)(t.code,{children:`id`}),` de `,(0,c.jsx)(t.code,{children:`u-modal`}),` vers son `,(0,c.jsx)(t.code,{children:`<dialog>`}),` interne. Seuls Chrome et Edge 152 le livrent (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0007-champs-de-formulaire--docs`,children:`ADR 0007`}),`).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`button`}),` rend un `,(0,c.jsx)(t.code,{children:`<button>`}),` natif dans son shadow root. Son hôte n'est pas un `,(0,c.jsx)(t.code,{children:`<button>`}),` : il n'a ni `,(0,c.jsx)(t.code,{children:`commandfor`}),` ni `,(0,c.jsx)(t.code,{children:`command`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:`La modale n'avait pas non plus d'animation, de fermeture annulable ni de valeur de retour.`}),`
`,(0,c.jsx)(t.h3,{id:`critères-de-décision`,children:`Critères de décision`}),`
`,(0,c.jsxs)(t.ol,{children:[`
`,(0,c.jsx)(t.li,{children:`Une application ouvre et ferme une modale sans script, avec les attributs de HTML.`}),`
`,(0,c.jsxs)(t.li,{children:[`Tout bouton ouvre une modale : un `,(0,c.jsx)(t.code,{children:`<button>`}),` natif, le `,(0,c.jsx)(t.code,{children:`button`}),` du socle ou celui d'une marque.`]}),`
`,(0,c.jsx)(t.li,{children:`L'ouverture fonctionne dans toute la matrice.`}),`
`,(0,c.jsx)(t.li,{children:`Une application qui n'envoie aucune commande ne télécharge rien de plus.`}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d1--le-déclencheur`,children:`D1 — Le déclencheur`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[`Option A — Le slot `,(0,c.jsx)(t.code,{children:`trigger`}),` :`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Le déclencheur est un enfant de la modale : il ne peut pas être ailleurs dans la page, dans un menu par exemple.`}),`
`,(0,c.jsx)(t.li,{children:`Un bouton dans le contenu ne ferme pas la modale sans script : le critère 1 échoue.`}),`
`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option B — Les commandes :`}),` `,(0,c.jsx)(t.code,{children:`<u-button commandfor="confirm" command="--show-modal">`}),`, ou un `,(0,c.jsx)(t.code,{children:`<button>`}),` natif avec les mêmes attributs.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option C — Une API programmatique seule :`}),` `,(0,c.jsx)(t.code,{children:`showModal()`}),` et `,(0,c.jsx)(t.code,{children:`close()`}),`. Le critère 1 échoue.`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Décision : B, et l'API de C en complément.`}),` Le slot `,(0,c.jsx)(t.code,{children:`trigger`}),` disparaît.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`modal`}),` reçoit `,(0,c.jsx)(t.code,{children:`--show-modal`}),`, `,(0,c.jsx)(t.code,{children:`--close`}),` et `,(0,c.jsx)(t.code,{children:`--request-close`}),` : les noms des commandes de `,(0,c.jsx)(t.code,{children:`<dialog>`}),`, préfixés par `,(0,c.jsx)(t.code,{children:`--`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Ses méthodes `,(0,c.jsx)(t.code,{children:`showModal()`}),`, `,(0,c.jsx)(t.code,{children:`close()`}),` et `,(0,c.jsx)(t.code,{children:`requestClose()`}),` font la même chose depuis le script.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`--close`}),` et `,(0,c.jsx)(t.code,{children:`--request-close`}),` prennent la `,(0,c.jsx)(t.code,{children:`value`}),` du bouton comme `,(0,c.jsx)(t.code,{children:`returnValue`}),`, comme la commande native `,(0,c.jsx)(t.code,{children:`close`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`button`}),` reçoit `,(0,c.jsx)(t.code,{children:`commandfor`}),`, `,(0,c.jsx)(t.code,{children:`command`}),`, `,(0,c.jsx)(t.code,{children:`commandForElement`}),` et `,(0,c.jsx)(t.code,{children:`value`}),`, et les passe à son `,(0,c.jsx)(t.code,{children:`<button>`}),` natif. Le navigateur envoie la commande, et reporte `,(0,c.jsx)(t.code,{children:`event.source`}),` sur l'hôte.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d2--les-navigateurs-sans-invoker-commands`,children:`D2 — Les navigateurs sans Invoker Commands`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[`Option A — `,(0,c.jsx)(t.code,{children:`invokers-polyfill`}),`, chargé à la demande :`]}),` `,(0,c.jsx)(t.code,{children:`import()`}),` là où `,(0,c.jsx)(t.code,{children:`HTMLButtonElement.prototype.commandForElement`}),` manque.`,`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Le polyfill couvre aussi les `,(0,c.jsx)(t.code,{children:`<button commandfor>`}),` natifs de l'application, vers ses `,(0,c.jsx)(t.code,{children:`<dialog>`}),` et ses popovers.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Il modifie `,(0,c.jsx)(t.code,{children:`attachShadow()`}),` et `,(0,c.jsx)(t.code,{children:`attachInternals()`}),` dans les navigateurs où il se charge.`]}),`
`,(0,c.jsx)(t.li,{children:`Il ignore une cible située dans un shadow root autre que le document.`}),`
`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option B — Un repli propre au socle :`}),` il couvre les commandes `,(0,c.jsx)(t.code,{children:`--`}),` vers les composants, pas les `,(0,c.jsx)(t.code,{children:`<dialog>`}),` natifs de l'application.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option C — L'application charge le polyfill :`}),` le critère 3 dépend de chaque application.`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:(0,c.jsx)(t.strong,{children:`Décision : A.`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Le premier composant qui envoie ou reçoit une commande charge le polyfill. Une application sans commande ne le télécharge pas (critère 4).`}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`invokers-polyfill`}),` est une dépendance de `,(0,c.jsx)(t.code,{children:`@unicorne/components`}),`, hors du build : le bundler de l'application en fait un chunk.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Pour une cible que le polyfill ignore, `,(0,c.jsx)(t.code,{children:`withInvoker`}),` envoie lui-même la commande personnalisée.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d3--lanimation`,children:`D3 — L'animation`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`La modale entre et sort en fondu, avec une légère réduction d'échelle : `,(0,c.jsx)(t.code,{children:`opacity`}),` et `,(0,c.jsx)(t.code,{children:`scale`}),`, des propriétés que le compositeur anime.`]}),`
`,(0,c.jsxs)(t.li,{children:[`L'entrée part de l'état fermé, écrit dans `,(0,c.jsx)(t.code,{children:`@starting-style`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`display`}),` et `,(0,c.jsx)(t.code,{children:`overlay`}),` gardent le `,(0,c.jsx)(t.code,{children:`<dialog>`}),` dans le top layer pendant sa sortie. Firefox et Safari n'ont pas `,(0,c.jsx)(t.code,{children:`overlay`}),` : `,(0,c.jsx)(t.code,{children:`withExitTransition`}),` y retarde la fermeture jusqu'à la fin de la transition.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Les tokens `,(0,c.jsx)(t.code,{children:`modal.transition-duration`}),`, `,(0,c.jsx)(t.code,{children:`modal.transition-timing-function`}),` et `,(0,c.jsx)(t.code,{children:`modal.scale-closed`}),` règlent l'animation. En mouvement réduit, la durée vaut 0 et l'échelle 1.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d4--les-mixins`,children:`D4 — Les mixins`}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Mixin`}),(0,c.jsx)(`th`,{children:`Rôle`}),(0,c.jsx)(`th`,{children:`Appliqué à`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`withInvoker`})}),(0,c.jsxs)(`td`,{children:[`Envoie des commandes depuis le `,(0,c.jsx)(t.code,{children:`<button>`}),` natif d'un composant`]}),(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`Button`})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`withCommands`})}),(0,c.jsxs)(`td`,{children:[`Reçoit les commandes `,(0,c.jsx)(t.code,{children:`--`}),` dans `,(0,c.jsx)(t.code,{children:`handleCommand()`})]}),(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`Modal`})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`withExitTransition`})}),(0,c.jsx)(`td`,{children:`Anime la sortie d'un élément du top layer dans toute la matrice`}),(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`Modal`})})]})]})]}),`
`,(0,c.jsxs)(t.p,{children:[`Les marques appliquent ces mixins à leurs propres composants : un tiroir, un popover. La référence est `,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-r%C3%A9f%C3%A9rence-mixins--docs`,children:`Mixins`}),`.`]}),`
`,(0,c.jsx)(t.h2,{id:`conséquences`,children:`Conséquences`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Code :`}),` les trois mixins, `,(0,c.jsx)(t.code,{children:`packages/components/src/polyfills/invokers.ts`}),`, `,(0,c.jsx)(t.code,{children:`Button`}),` et `,(0,c.jsx)(t.code,{children:`Modal`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`API :`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Le slot `,(0,c.jsx)(t.code,{children:`trigger`}),` disparaît : c'est une rupture pour les applications.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`modal`}),` reçoit `,(0,c.jsx)(t.code,{children:`closedby`}),`, `,(0,c.jsx)(t.code,{children:`returnValue`}),`, `,(0,c.jsx)(t.code,{children:`showModal()`}),`, `,(0,c.jsx)(t.code,{children:`close()`}),`, `,(0,c.jsx)(t.code,{children:`requestClose()`}),` et l'événement `,(0,c.jsx)(t.code,{children:`u-cancel`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`L'événement `,(0,c.jsx)(t.code,{children:`u-close`}),` porte la valeur de fermeture dans `,(0,c.jsx)(t.code,{children:`value`}),`, car `,(0,c.jsx)(t.code,{children:`Event`}),` a déjà un `,(0,c.jsx)(t.code,{children:`returnValue`}),` booléen hérité.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Le bouton de fermeture affiche l'icône `,(0,c.jsx)(t.code,{children:`close`}),`. `,(0,c.jsx)(t.code,{children:`close-label`}),` lui donne son nom accessible, et la part `,(0,c.jsx)(t.code,{children:`close-icon`}),` expose l'icône.`]}),`
`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Tokens :`}),` `,(0,c.jsx)(t.code,{children:`motion.scale.enter`}),`, et cinq tokens de `,(0,c.jsx)(t.code,{children:`modal`}),` : l'animation, l'espace entre le contenu et le bouton de fermeture, et le padding de ce bouton.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Tests :`}),` les stories de `,(0,c.jsx)(t.code,{children:`modal`}),` dans les trois moteurs, les tests des mixins, un test du polyfill dans Chromium sans Invoker Commands, et le test d'ACME.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Documentation :`}),` le guide `,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-guides-ouvrir-et-fermer-une-modale--docs`,children:`Ouvrir et fermer une modale`}),`, la référence des mixins, la matrice, les premiers pas, `,(0,c.jsx)(t.code,{children:`AGENTS.md`}),` et les skills.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`questions-ouvertes`,children:`Questions ouvertes`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Reference Target dans toute la matrice :`}),` `,(0,c.jsx)(t.code,{children:`commandfor`}),` atteint alors le `,(0,c.jsx)(t.code,{children:`<dialog>`}),` interne. Les commandes intégrées (`,(0,c.jsx)(t.code,{children:`show-modal`}),`) fonctionnent aussi sur `,(0,c.jsx)(t.code,{children:`u-modal`}),`, et les commandes `,(0,c.jsx)(t.code,{children:`--`}),` restent.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[(0,c.jsx)(t.code,{children:`aria-haspopup="dialog"`}),` sur le déclencheur :`]}),` le navigateur ne l'ajoute pas pour `,(0,c.jsx)(t.code,{children:`show-modal`}),`, et les lecteurs d'écran l'annoncent de façons différentes.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`sources`,children:`Sources`}),`
`,(0,c.jsx)(t.p,{children:`Consultées le 14 novembre 2026.`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://html.spec.whatwg.org/multipage/form-elements.html#the-button-element`,rel:`nofollow`,children:`HTML Standard — The button element`}),` (WHATWG) : la validité d'une commande pour sa cible, puis l'événement `,(0,c.jsx)(t.code,{children:`command`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://web-platform-dx.github.io/web-features-explorer/features/invoker-commands/`,rel:`nofollow`,children:`Invoker commands`}),` (web-features explorer) : Chrome et Edge 135, Firefox 144, Safari 26.2, Baseline depuis décembre 2025.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://github.com/keithamus/invokers-polyfill`,rel:`nofollow`,children:`invokers-polyfill`}),` (Keith Cirkel, licence MIT), version 1.0.4.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`declarative-dialog-popover-control`}),`, `,(0,c.jsx)(t.code,{children:`dialog`}),` et `,(0,c.jsx)(t.code,{children:`animate-to-from-top-layer`}),` (skill `,(0,c.jsx)(t.code,{children:`modern-web-guidance`}),`) : détecter `,(0,c.jsx)(t.code,{children:`commandForElement`}),` sur `,(0,c.jsx)(t.code,{children:`HTMLButtonElement.prototype`}),`, ne charger le polyfill que s'il manque, et ajouter `,(0,c.jsx)(t.code,{children:`overlay`}),` aux transitions d'un élément du top layer.`]}),`
`]})]})}function s(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),r(),i()})))()}l();export{s as default};