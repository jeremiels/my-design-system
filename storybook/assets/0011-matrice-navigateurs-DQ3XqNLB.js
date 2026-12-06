import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t}from"./chunk-W22LQPXL-2iraCNOQ.js";import{C as n,S as r,x as i,y as a}from"./iframe-Dk-EjHG6.js";function o(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,ul:`ul`,...n(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(a,{title:`Documentation/ADR/0011 Matrice navigateurs`}),`
`,(0,c.jsx)(t.h1,{id:`adr-0011--matrice-navigateurs`,children:`ADR 0011 — Matrice navigateurs`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Statut :`}),` proposé, mise en œuvre reportée à la version finale du socle · `,(0,c.jsx)(t.strong,{children:`Date :`}),` 16 novembre 2026`]}),`
`,(0,c.jsx)(t.h2,{id:`report`,children:`Report`}),`
`,(0,c.jsx)(t.p,{children:`Cet ADR n'est pas appliqué au POC. Le socle garde sa matrice, et aucun test ne tourne sur ses planchers.`}),`
`,(0,c.jsx)(t.p,{children:`À mettre en place pour la version finale du socle :`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`la révision de la matrice, avec les statistiques de Courses U (D1) ;`}),`
`,(0,c.jsxs)(t.li,{children:[`le job `,(0,c.jsx)(t.code,{children:`compat-runtime`}),`, qui lance les tests d'ACME sous d'anciens navigateurs de Playwright (D2).`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`contexte`,children:`Contexte`}),`
`,(0,c.jsxs)(t.p,{children:[`La `,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-r%C3%A9f%C3%A9rence-support-navigateurs--docs`,children:`matrice`}),` exige Chrome 111, Firefox 115 et Safari 16.4. Elle explique quatre décisions :`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`le polyfill des Invoker Commands (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0008-commandes-et-modale--docs`,children:`ADR 0008`}),`, D2) ;`]}),`
`,(0,c.jsxs)(t.li,{children:[`le repli sur Floating UI et la branche sans top layer (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0009-autocomplete-combobox-et-popovers-ancr%C3%A9s--docs`,children:`ADR 0009`}),`, D2) ;`]}),`
`,(0,c.jsxs)(t.li,{children:[`le rejet des scoped registries (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0001-architecture-multi-marque--docs`,children:`ADR 0001`}),`, D2) ;`]}),`
`,(0,c.jsxs)(t.li,{children:[`le libellé dans le shadow root du contrôle (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0007-champs-de-formulaire--docs`,children:`ADR 0007`}),`).`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:`Le plus grand site prévu est Courses U, un site grand public. Il n'a pas de statistiques de navigateurs.`}),`
`,(0,c.jsx)(t.p,{children:`Faits vérifiés le 16 novembre 2026, avec leurs sources en fin de page :`}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Fonctionnalité`}),(0,c.jsx)(`th`,{children:`Chrome et Edge`}),(0,c.jsx)(`th`,{children:`Firefox`}),(0,c.jsx)(`th`,{children:`Safari`}),(0,c.jsx)(`th`,{children:`Baseline`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Declarative Shadow DOM`}),(0,c.jsx)(`td`,{children:`111`}),(0,c.jsx)(`td`,{children:`123`}),(0,c.jsx)(`td`,{children:`16.4`}),(0,c.jsx)(`td`,{children:`Largement disponible depuis le 20 août 2026`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Popover API`}),(0,c.jsx)(`td`,{children:`114 (116 pour web-features)`}),(0,c.jsx)(`td`,{children:`125`}),(0,c.jsx)(`td`,{children:`17 (iOS 18.3 pour web-features)`}),(0,c.jsx)(`td`,{children:`Depuis le 27 janvier 2025`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`light-dark()`})}),(0,c.jsx)(`td`,{children:`123`}),(0,c.jsx)(`td`,{children:`120`}),(0,c.jsx)(`td`,{children:`17.5`}),(0,c.jsx)(`td`,{children:`Depuis le 13 mai 2024`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`position-area`})}),(0,c.jsx)(`td`,{children:`129`}),(0,c.jsx)(`td`,{children:`147`}),(0,c.jsx)(`td`,{children:`26`}),(0,c.jsx)(`td`,{children:`Depuis janvier 2026`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Invoker Commands`}),(0,c.jsx)(`td`,{children:`135`}),(0,c.jsx)(`td`,{children:`144`}),(0,c.jsx)(`td`,{children:`26.2`}),(0,c.jsx)(`td`,{children:`Depuis le 12 décembre 2025`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Scoped custom element registries`}),(0,c.jsx)(`td`,{children:`146`}),(0,c.jsx)(`td`,{children:`159`}),(0,c.jsx)(`td`,{children:`26`}),(0,c.jsx)(`td`,{children:`Depuis le 27 octobre 2026`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Reference Target`}),(0,c.jsx)(`td`,{children:`152`}),(0,c.jsx)(`td`,{children:`Aucune`}),(0,c.jsx)(`td`,{children:`Aucune`}),(0,c.jsx)(`td`,{children:`Disponibilité limitée`})]})]})]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Firefox ESR 115 :`}),` Mozilla le maintient jusqu'à la version 115.53.0, publiée avec Firefox 168 le 23 mars 2027. Firefox ESR 153 est l'ESR courant.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Tests :`}),` aucun test ne tourne sur un plancher de la matrice. Playwright 1.33 embarque Chromium 113 et WebKit 16.4. Playwright 1.37 embarque Firefox 115.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Poids des replis :`}),` Floating UI pèse 8,3 kB en gzip, `,(0,c.jsx)(t.code,{children:`invokers-polyfill`}),` 2,0 kB. Un navigateur récent ne télécharge ni l'un ni l'autre : le test d'ACME le vérifie.`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[`Part de public couverte en France, selon `,(0,c.jsx)(t.code,{children:`caniuse-lite`}),` 1.0.30001826 (StatCounter, tous sites) :`]}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Plancher`}),(0,c.jsx)(`th`,{children:`Chrome`}),(0,c.jsx)(`th`,{children:`Firefox`}),(0,c.jsx)(`th`,{children:`Safari`}),(0,c.jsx)(`th`,{children:`Couverture`}),(0,c.jsx)(`th`,{children:`Écart`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Matrice actuelle`}),(0,c.jsx)(`td`,{children:`111`}),(0,c.jsx)(`td`,{children:`115`}),(0,c.jsx)(`td`,{children:`16.4`}),(0,c.jsx)(`td`,{children:`94,53 %`}),(0,c.jsx)(`td`,{children:`—`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Popover API`}),(0,c.jsx)(`td`,{children:`114`}),(0,c.jsx)(`td`,{children:`125`}),(0,c.jsx)(`td`,{children:`17`}),(0,c.jsx)(`td`,{children:`93,28 %`}),(0,c.jsx)(`td`,{children:`−1,25 pt`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Ancrage CSS`}),(0,c.jsx)(`td`,{children:`129`}),(0,c.jsx)(`td`,{children:`147`}),(0,c.jsx)(`td`,{children:`26`}),(0,c.jsx)(`td`,{children:`87,14 %`}),(0,c.jsx)(`td`,{children:`−7,39 pts`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Invoker Commands`}),(0,c.jsx)(`td`,{children:`135`}),(0,c.jsx)(`td`,{children:`144`}),(0,c.jsx)(`td`,{children:`26.2`}),(0,c.jsx)(`td`,{children:`86,13 %`}),(0,c.jsx)(`td`,{children:`−8,40 pts`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Scoped registries`}),(0,c.jsx)(`td`,{children:`146`}),(0,c.jsx)(`td`,{children:`159`}),(0,c.jsx)(`td`,{children:`26`}),(0,c.jsx)(`td`,{children:`79,96 %`}),(0,c.jsx)(`td`,{children:`−14,57 pts`})]})]})]}),`
`,(0,c.jsx)(t.p,{children:`Détail de l'écart du plancher Popover API : Safari iOS 16.4 à 16.x pèse 0,31 %, Safari 16.4 à 16.x 0,19 %, Chrome 111 à 113 0,25 %, Firefox 115 0,31 %, Firefox 116 à 124 0,16 %.`}),`
`,(0,c.jsx)(t.h3,{id:`critères-de-décision`,children:`Critères de décision`}),`
`,(0,c.jsxs)(t.ol,{children:[`
`,(0,c.jsx)(t.li,{children:`Un plancher plus haut que le public est une décision chiffrée (règle de la matrice).`}),`
`,(0,c.jsx)(t.li,{children:`Le code supprimé justifie la part de public exclue.`}),`
`,(0,c.jsx)(t.li,{children:`Un navigateur récent ne paie pas pour un navigateur ancien.`}),`
`,(0,c.jsx)(t.li,{children:`Chaque plancher est testé à l'exécution.`}),`
`,(0,c.jsx)(t.li,{children:`La matrice change à une date connue, pas au fil de l'eau.`}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d1--le-plancher`,children:`D1 — Le plancher`}),`
`,(0,c.jsx)(t.h3,{id:`option-a--la-matrice-actuelle`,children:`Option A — La matrice actuelle`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Pour :`}),` 94,53 % du public. Les replis se chargent à la demande : le critère 3 tient déjà.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Contre :`}),` trois replis à maintenir, et la branche sans top layer, où un ancêtre coupe le popup (ADR 0009, limites).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Contre :`}),` Firefox ESR 115 n'a pas le Declarative Shadow DOM. Le rendu serveur y demande un polyfill (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0014-vue-et-rendu-serveur--docs`,children:`ADR 0014`}),`).`]}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`option-b--le-plancher-popover-api--chrome-114-firefox-125-safari-17`,children:`Option B — Le plancher Popover API : Chrome 114, Firefox 125, Safari 17`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Pour :`}),` la branche sans top layer disparaît (`,(0,c.jsx)(t.code,{children:`withAnchoredPopover.ts:97`}),`, `,(0,c.jsx)(t.code,{children:`:111`}),`, `,(0,c.jsx)(t.code,{children:`anchor-positioning.ts:22-24`}),`), avec la limite de l'ADR 0009.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Pour :`}),` le Declarative Shadow DOM et l'ARIA par `,(0,c.jsx)(t.code,{children:`ElementInternals`}),` existent dans toute la matrice.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Contre :`}),` 1,25 point de public exclu, dont les iPhone bloqués sur iOS 16.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Contre :`}),` Mozilla maintient encore Firefox ESR 115.`]}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`option-c--le-plancher-ancrage-css--chrome-129-firefox-147-safari-26`,children:`Option C — Le plancher ancrage CSS : Chrome 129, Firefox 147, Safari 26`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Pour :`}),` `,(0,c.jsx)(t.code,{children:`@floating-ui/dom`}),`, `,(0,c.jsx)(t.code,{children:`#follow()`}),` (`,(0,c.jsx)(t.code,{children:`withAnchoredPopover.ts:121-156`}),`) et `,(0,c.jsx)(t.code,{children:`anchor-positioning.ts`}),` disparaissent.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Contre :`}),` 7,39 points de public exclus, dont tout iOS 18 (2,62 %).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Contre :`}),` le gain pour un navigateur récent est nul : il ne télécharge pas Floating UI.`]}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`option-d--le-plancher-invoker-commands--chrome-135-firefox-144-safari-262`,children:`Option D — Le plancher Invoker Commands : Chrome 135, Firefox 144, Safari 26.2`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Pour :`}),` `,(0,c.jsx)(t.code,{children:`invokers-polyfill`}),`, `,(0,c.jsx)(t.code,{children:`polyfills/invokers.ts`}),` et le repli de `,(0,c.jsx)(t.code,{children:`withInvoker`}),` (`,(0,c.jsx)(t.code,{children:`withInvoker.ts:109-131`}),`) disparaissent.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Contre :`}),` 8,40 points de public exclus, pour un chunk de 2,0 kB que les navigateurs récents ne téléchargent pas.`]}),`
`]}),`
`,(0,c.jsxs)(t.h3,{id:`option-e--une-requête-glissante--baseline-widely-available`,children:[`Option E — Une requête glissante : `,(0,c.jsx)(t.code,{children:`baseline widely available`})]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Pour :`}),` aucune décision à reprendre.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Contre :`}),` elle couvre 87,51 % du public aujourd'hui, et change à chaque mise à jour des données. Le critère 5 échoue.`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:(0,c.jsx)(t.strong,{children:`Décision : A, jusqu'à une révision datée.`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`La révision a lieu en mars 2027, à la fin de Firefox ESR 115.`}),`
`,(0,c.jsx)(t.li,{children:`Elle passe au plancher de l'option B si Courses U mesure moins de 0,5 % de sessions sous ce plancher.`}),`
`,(0,c.jsx)(t.li,{children:`Sans mesure de Courses U à cette date, la matrice reste celle de l'option A.`}),`
`,(0,c.jsx)(t.li,{children:`Les options C et D attendent une mesure sous 1 % : leur gain est du code du socle, pas du poids pour l'application.`}),`
`]}),`
`,(0,c.jsx)(t.p,{children:`Cette décision est à prendre par le produit, pas par le socle. Le compromis est le suivant : l'option B retire une branche et une limite, et exclut des iPhone anciens d'un site de courses.`}),`
`,(0,c.jsx)(t.h2,{id:`d2--tester-les-planchers`,children:`D2 — Tester les planchers`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[`Option A — `,(0,c.jsx)(t.code,{children:`npm run compat`}),` seul (statu quo).`]}),` Il vérifie la syntaxe JS et les fonctionnalités CSS connues de caniuse. Il ne lance aucun composant.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option B — Les tests d'ACME sur d'anciens navigateurs de Playwright.`}),` Un job installe Playwright 1.33 et 1.37 dans un dossier à part, et lance `,(0,c.jsx)(t.code,{children:`examples/acme-design-system/test/smoke.mjs`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option C — Un service de navigateurs réels.`}),` Il couvre aussi Samsung Internet et les vrais iPhone, avec un abonnement.`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:(0,c.jsx)(t.strong,{children:`Décision : B.`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Chromium 113 et WebKit 16.4 n'ont ni Popover API ni ancrage CSS : ils exercent Floating UI et la branche sans top layer.`}),`
`,(0,c.jsxs)(t.li,{children:[`Firefox 115 exerce aussi `,(0,c.jsx)(t.code,{children:`invokers-polyfill`}),` et `,(0,c.jsx)(t.code,{children:`withExitTransition`}),`.`]}),`
`,(0,c.jsx)(t.li,{children:`L'option C reste ouverte pour Samsung Internet, que rien ne teste.`}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`récapitulatif`,children:`Récapitulatif`}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Décision`}),(0,c.jsx)(`th`,{children:`Choix`}),(0,c.jsx)(`th`,{children:`Pourquoi`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`D1 — Plancher`}),(0,c.jsx)(`td`,{children:`Chrome 111, Firefox 115, Safari 16.4, avec une révision en mars 2027`}),(0,c.jsx)(`td`,{children:(0,c.jsx)(t.p,{children:`Les replis ne coûtent rien aux navigateurs récents ; aucune statistique ne justifie une
exclusion`})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`D2 — Tests`}),(0,c.jsx)(`td`,{children:`Les tests d'ACME sous Playwright 1.33 et 1.37`}),(0,c.jsx)(`td`,{children:`Les replis sont exercés par de vrais moteurs anciens`})]})]})]}),`
`,(0,c.jsx)(t.p,{children:`Cet ADR ne remplace aucune décision. Il confirme les replis de l'ADR 0008 (D2) et de l'ADR 0009 (D2), et date leur réexamen.`}),`
`,(0,c.jsx)(t.h2,{id:`conséquences`,children:`Conséquences`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`CI :`}),` un job `,(0,c.jsx)(t.code,{children:`compat-runtime`}),` dans `,(0,c.jsx)(t.code,{children:`.github/workflows/ci.yml`}),`, après `,(0,c.jsx)(t.code,{children:`example`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Documentation :`}),` `,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-r%C3%A9f%C3%A9rence-support-navigateurs--docs`,children:`Support navigateurs`}),` cite la date de révision et le seuil. Sa ligne Popover API cite Chrome 116 et Safari iOS 18.3 pour le groupe entier.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Produit :`}),` Courses U mesure ses sessions par version de navigateur avant mars 2027.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Code :`}),` aucun changement avant la révision.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`questions-ouvertes`,children:`Questions ouvertes`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Seuil :`}),` 0,5 % est une proposition. Le produit fixe le sien, en sessions ou en chiffre d'affaires.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Samsung Internet :`}),` aucun test ne le couvre. Sa part est de 2,6 % en France.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[(0,c.jsx)(t.code,{children:`overlay`}),` :`]}),` `,(0,c.jsx)(t.code,{children:`withExitTransition`}),` existe pour Firefox et Safari. Sa suppression dépend de leur prise en charge, non vérifiée ici.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[(0,c.jsx)(t.code,{children:`light-dark()`}),` :`]}),` dans toute la matrice à partir de Safari 17.5. Il simplifierait les thèmes par conteneur (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0013-port%C3%A9es-de-marque-et-de-th%C3%A8me--docs`,children:`ADR 0013`}),`).`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`sources`,children:`Sources`}),`
`,(0,c.jsx)(t.p,{children:`Consultées le 16 novembre 2026.`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://web-platform-dx.github.io/web-features-explorer/features/declarative-shadow-dom/`,rel:`nofollow`,children:`Declarative shadow DOM`}),`, `,(0,c.jsx)(t.a,{href:`https://web-platform-dx.github.io/web-features-explorer/features/popover/`,rel:`nofollow`,children:`Popover`}),`, `,(0,c.jsx)(t.a,{href:`https://web-platform-dx.github.io/web-features-explorer/features/light-dark/`,rel:`nofollow`,children:`light-dark()`}),`, `,(0,c.jsx)(t.a,{href:`https://web-platform-dx.github.io/web-features-explorer/features/invoker-commands/`,rel:`nofollow`,children:`Invoker commands`}),`, `,(0,c.jsx)(t.a,{href:`https://web-platform-dx.github.io/web-features-explorer/features/scoped-custom-element-registries/`,rel:`nofollow`,children:`Scoped custom element registries`}),` et `,(0,c.jsx)(t.a,{href:`https://web-platform-dx.github.io/web-features-explorer/features/referencetarget/`,rel:`nofollow`,children:`Reference target`}),` (web-features explorer) : versions et dates Baseline.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://web-platform-dx.github.io/web-features-explorer/features/anchor-positioning/`,rel:`nofollow`,children:`Anchor positioning`}),` (web-features explorer) : le groupe entier est en disponibilité limitée.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/position-area`,rel:`nofollow`,children:`position-area`}),` (MDN) : « Baseline 2026, newly available since January 2026 ».`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://whattrainisitnow.com/calendar/`,rel:`nofollow`,children:`Firefox release calendar`}),` (Mozilla) : ESR 115.53.0 avec Firefox 168, le 23 mars 2027 ; ESR 153 et ESR 175.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://playwright.dev/docs/release-notes`,rel:`nofollow`,children:`Playwright release notes`}),` (Microsoft) : version 1.33, Chromium 113 et WebKit 16.4 ; version 1.37, Firefox 115.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`caniuse-lite`}),` 1.0.30001826 et `,(0,c.jsx)(t.code,{children:`browserslist`}),` 4.29.5, installés dans le dépôt : parts de public en France.`]}),`
`]})]})}function s(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),r(),i()})))()}l();export{s as default};