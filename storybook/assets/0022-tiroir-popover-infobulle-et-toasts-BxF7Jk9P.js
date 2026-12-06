import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t}from"./chunk-W22LQPXL-2iraCNOQ.js";import{C as n,S as r,x as i,y as a}from"./iframe-Dk-EjHG6.js";function o(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...n(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(a,{title:`Documentation/ADR/0022 Tiroir, popover, infobulle et toasts`}),`
`,(0,c.jsx)(t.h1,{id:`adr-0022--tiroir-popover-infobulle-et-toasts`,children:`ADR 0022 — Tiroir, popover, infobulle et toasts`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Statut :`}),` accepté · `,(0,c.jsx)(t.strong,{children:`Date :`}),` 21 novembre 2026`]}),`
`,(0,c.jsx)(t.h2,{id:`contexte`,children:`Contexte`}),`
`,(0,c.jsx)(t.p,{children:`Une application affiche un panneau le long d'un bord de la page, un contenu sous un bouton, la description d'un bouton, et les messages courts qui suivent une action.`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`Modal`}),` porte le comportement d'un dialogue modal sur le `,(0,c.jsx)(t.code,{children:`<dialog>`}),` natif (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0008-commandes-et-modale--docs`,children:`ADR 0008`}),`). `,(0,c.jsx)(t.code,{children:`PopupBase`}),` porte celui d'un popup ancré à un déclencheur (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0021-menu-et-popups--docs`,children:`ADR 0021`}),`).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`aria-describedby`}),` ne vise pas un élément d'un shadow root plus profond que le sien (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0007-champs-de-formulaire--docs`,children:`ADR 0007`}),`). Les noms d'ancre CSS ne sortent pas de leur arbre.`]}),`
`,(0,c.jsx)(t.li,{children:`WCAG 1.4.13 demande qu'une infobulle reste quand le pointeur passe dessus, et qu'Échap la ferme.`}),`
`,(0,c.jsx)(t.li,{children:`Le top layer superpose ses éléments dans l'ordre de leur ouverture : un popover ouvert après une modale passe au-dessus.`}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d1--le-tiroir`,children:`D1 — Le tiroir`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`ModalBase`}),` sort de `,(0,c.jsx)(t.code,{children:`Modal`}),` : le `,(0,c.jsx)(t.code,{children:`<dialog>`}),`, ses commandes, `,(0,c.jsx)(t.code,{children:`u-cancel`}),`, `,(0,c.jsx)(t.code,{children:`u-close`}),` et le bouton de fermeture. `,(0,c.jsx)(t.code,{children:`Modal`}),` et `,(0,c.jsx)(t.code,{children:`Drawer`}),` l'étendent avec leurs feuilles.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Les événements gardent leur nom, `,(0,c.jsx)(t.code,{children:`ModalCancelEvent`}),` et `,(0,c.jsx)(t.code,{children:`ModalCloseEvent`}),` : un tiroir est un dialogue modal.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Le tiroir glisse depuis le bord `,(0,c.jsx)(t.code,{children:`start`}),`, dans le sens du texte, ou `,(0,c.jsx)(t.code,{children:`end`}),` (`,(0,c.jsx)(t.code,{children:`placement`}),`). Le script lit le sens du texte : `,(0,c.jsx)(t.code,{children:`:dir()`}),` manque à Chrome avant 120.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Sa largeur est le token sémantique `,(0,c.jsx)(t.code,{children:`size.panel`}),`, 20 rem, au plus celle de la page.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d2--le-popover`,children:`D2 — Le popover`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`popover`}),` étend `,(0,c.jsx)(t.code,{children:`PopupBase`}),`, comme `,(0,c.jsx)(t.code,{children:`menu`}),` : il rend son bouton, et son panneau est un dialogue non modal, `,(0,c.jsx)(t.code,{children:`role="dialog"`}),`, nommé par le bouton.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Tab va du bouton au contenu : le panneau suit le bouton dans l'arbre aplati.`}),`
`,(0,c.jsx)(t.li,{children:`Échap ferme le panneau et rend le focus au bouton. Un appui dehors et le focus qui part le ferment.`}),`
`,(0,c.jsxs)(t.li,{children:[`Le bouton, son chevron et la transition du panneau passent dans `,(0,c.jsx)(t.code,{children:`PopupBase`}),`, avec leurs tokens : le groupe `,(0,c.jsx)(t.code,{children:`popup`}),` remplace le groupe `,(0,c.jsx)(t.code,{children:`menu`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d3--linfobulle`,children:`D3 — L'infobulle`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[`Option A — `,(0,c.jsx)(t.code,{children:`for`}),` vers un déclencheur de la page`]}),`, comme Web Awesome. La bulle est dans le shadow root de l'infobulle : ni l'ancre CSS ni `,(0,c.jsx)(t.code,{children:`aria-describedby`}),` ne relient les deux arbres.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option B — L'infobulle entoure son déclencheur et son texte.`}),` Les deux restent dans l'arbre de la page : l'`,(0,c.jsx)(t.code,{children:`aria-describedby`}),` du déclencheur atteint le texte. L'ancre est l'enveloppe du slot, dans le shadow root de la bulle.`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Décision : B.`}),` `,(0,c.jsx)(t.code,{children:`<u-tooltip><button>Copier</button><span slot="content">Copier le lien</span></u-tooltip>`}),`.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`HoverIntentController`}),` montre la bulle après 300 ms de pointeur au repos, et la cache 100 ms après son départ. Le focus du clavier la montre tout de suite.`]}),`
`,(0,c.jsx)(t.li,{children:`La bulle reste sous le pointeur : elle descend de l'hôte, et ne bloque pas le pointeur (WCAG 1.4.13).`}),`
`,(0,c.jsxs)(t.li,{children:[`Les causes `,(0,c.jsx)(t.code,{children:`hover`}),` et `,(0,c.jsx)(t.code,{children:`focus-in`}),` entrent dans le tableau des causes du guide d'API.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d4--les-toasts`,children:`D4 — Les toasts`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`toaster`}),` tient la file de ses messages (`,(0,c.jsx)(t.code,{children:`state/toast.ts`}),`), et les rend dans le top layer, un `,(0,c.jsx)(t.code,{children:`popover="manual"`}),` affiché tant qu'il en a.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`L'application appelle `,(0,c.jsx)(t.code,{children:`show(message, { variant, duration })`}),`, qui renvoie un id, et `,(0,c.jsx)(t.code,{children:`close(id)`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Un message part après sa `,(0,c.jsx)(t.code,{children:`duration`}),` (5 s par défaut, 0 pour aucune). Le pointeur qui bouge dessus, ou le focus, le retient.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Le pointeur retient sur `,(0,c.jsx)(t.code,{children:`pointermove`}),`, pas sur `,(0,c.jsx)(t.code,{children:`pointerenter`}),` : le navigateur émet `,(0,c.jsx)(t.code,{children:`pointerenter`}),` quand la liste apparaît sous un pointeur immobile, et aucun `,(0,c.jsx)(t.code,{children:`pointerleave`}),` ensuite.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Au-delà de `,(0,c.jsx)(t.code,{children:`max`}),` messages (3), le plus ancien part.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Une live region annonce chaque message : polie, ou assertive pour `,(0,c.jsx)(t.code,{children:`warning`}),` et `,(0,c.jsx)(t.code,{children:`danger`}),`, comme `,(0,c.jsx)(t.code,{children:`alert`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Chaque fermeture émet `,(0,c.jsx)(t.code,{children:`u-close`}),`, avec l'`,(0,c.jsx)(t.code,{children:`id`}),` et une cause : `,(0,c.jsx)(t.code,{children:`timeout`}),`, `,(0,c.jsx)(t.code,{children:`close-press`}),` ou `,(0,c.jsx)(t.code,{children:`imperative`}),`. `,(0,c.jsx)(t.code,{children:`timeout`}),` entre dans le tableau des causes du guide d'API.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`conséquences`,children:`Conséquences`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Code :`}),` `,(0,c.jsx)(t.code,{children:`ModalBase`}),`, `,(0,c.jsx)(t.code,{children:`Drawer`}),`, `,(0,c.jsx)(t.code,{children:`Popover`}),`, `,(0,c.jsx)(t.code,{children:`Tooltip`}),`, `,(0,c.jsx)(t.code,{children:`Toaster`}),`, `,(0,c.jsx)(t.code,{children:`HoverIntentController`}),`, `,(0,c.jsx)(t.code,{children:`state/toast.ts`}),` et `,(0,c.jsx)(t.code,{children:`ToastCloseEvent`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Tokens :`}),` les groupes `,(0,c.jsx)(t.code,{children:`drawer`}),`, `,(0,c.jsx)(t.code,{children:`popover`}),`, `,(0,c.jsx)(t.code,{children:`tooltip`}),`, `,(0,c.jsx)(t.code,{children:`toaster`}),` et `,(0,c.jsx)(t.code,{children:`popup`}),`, le token sémantique `,(0,c.jsx)(t.code,{children:`size.panel`}),` et la primitive `,(0,c.jsx)(t.code,{children:`dimension.8000`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Tests :`}),` `,(0,c.jsx)(t.code,{children:`popover.test.ts`}),`, `,(0,c.jsx)(t.code,{children:`tooltip.test.ts`}),`, `,(0,c.jsx)(t.code,{children:`toaster.test.ts`}),`, les stories dans trois moteurs, `,(0,c.jsx)(t.code,{children:`state/toast.test.ts`}),` dans Node. Le test de contrat montre un message du toaster, pour ses parts.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Limites :`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Le déclencheur d'une infobulle est un bouton ou un lien natif : le `,(0,c.jsx)(t.code,{children:`<button>`}),` interne de `,(0,c.jsx)(t.code,{children:`button`}),` ne reçoit pas la description.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`u-close`}),` du toaster n'entre pas dans la table globale des événements, qui le type déjà pour la modale. Le catalogue le type par composant.`]}),`
`]}),`
`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`questions-ouvertes`,children:`Questions ouvertes`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Infobulle sur un composant :`}),` `,(0,c.jsx)(t.code,{children:`button`}),` relaie une description à son `,(0,c.jsx)(t.code,{children:`<button>`}),` interne, ou Reference Target le permet dans toute la matrice.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Action dans un toast :`}),` un bouton « Annuler », avec `,(0,c.jsx)(t.code,{children:`u-action`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Toasts et modale :`}),` un toast ouvert avant une modale passe sous elle, et la page sous la modale est inerte.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`sources`,children:`Sources`}),`
`,(0,c.jsx)(t.p,{children:`Consultées le 21 novembre 2026.`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://www.w3.org/WAI/ARIA/apg/patterns/tooltip/`,rel:`nofollow`,children:`Tooltip Pattern`}),` (W3C, ARIA Authoring Practices Guide) : Échap, et le texte lié par `,(0,c.jsx)(t.code,{children:`aria-describedby`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus`,rel:`nofollow`,children:`Understanding SC 1.4.13 Content on Hover or Focus`}),` (W3C) : refermable, survolable, persistant.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/`,rel:`nofollow`,children:`Dialog (Modal) Pattern`}),` (W3C, ARIA Authoring Practices Guide).`]}),`
`]})]})}function s(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),r(),i()})))()}l();export{s as default};