import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t}from"./chunk-W22LQPXL-2iraCNOQ.js";import{C as n,S as r,x as i,y as a}from"./iframe-Dk-EjHG6.js";function o(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...n(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(a,{title:`Documentation/ADR/0012 Coexistence des enregistrements`}),`
`,(0,c.jsx)(t.h1,{id:`adr-0012--coexistence-des-enregistrements`,children:`ADR 0012 — Coexistence des enregistrements`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Statut :`}),` accepté · `,(0,c.jsx)(t.strong,{children:`Date :`}),` 16 novembre 2026`]}),`
`,(0,c.jsx)(t.h2,{id:`contexte`,children:`Contexte`}),`
`,(0,c.jsxs)(t.p,{children:[`L'`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0001-architecture-multi-marque--docs`,children:`ADR 0001`}),` enregistre chaque marque sous son préfixe (D1), et résout les balises internes au rendu avec `,(0,c.jsx)(t.code,{children:`tagFor()`}),` (D2). Il écarte les scoped registries, hors de la matrice, et ne couvre pas deux versions d'une même marque sur une page.`]}),`
`,(0,c.jsx)(t.p,{children:`Le besoin est précisé depuis. Une page affiche les composants de deux design systems :`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Courses U utilise un design system e-commerce, et affiche la carte produit d'une marque au milieu de sa page.`}),`
`,(0,c.jsx)(t.li,{children:`Une page spéciale, ou une opération, change de thème dans une zone.`}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[`Le thème par zone relève de l'`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0013-port%C3%A9es-de-marque-et-de-th%C3%A8me--docs`,children:`ADR 0013`}),`. Cet ADR traite l'enregistrement.`]}),`
`,(0,c.jsx)(t.p,{children:`Faits vérifiés le 16 novembre 2026, avec leurs sources en fin de page :`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Scoped registries :`}),` Chrome et Edge 146, Safari 26, Firefox 159. Ils sont Baseline « newly available » depuis le 27 octobre 2026, et « widely available » le 27 avril 2029.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Public :`}),` ce plancher couvre 79,96 % du public en France, contre 94,53 % pour la matrice (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0011-matrice-navigateurs--docs`,children:`ADR 0011`}),`).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Polyfill :`}),` `,(0,c.jsx)(t.code,{children:`@open-wc/scoped-elements`}),` exige le polyfill, chargé avant tout autre composant de la page.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Lion :`}),` il ne charge plus ce polyfill depuis le 5 avril 2022. Il le réserve à deux versions majeures d'un composant côte à côte.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Porsche Design System :`}),` un préfixe par instance ou par version. Son chargeur refuse un préfixe déjà enregistré par une autre version.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Spectrum Web Components :`}),` une classe sans enregistrement (`,(0,c.jsx)(t.code,{children:`./src/Button.js`}),`), et un module à préfixe fixe (`,(0,c.jsx)(t.code,{children:`./sp-button.js`}),`).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Fluent UI Web Components :`}),` `,(0,c.jsx)(t.code,{children:`class.js`}),`, `,(0,c.jsx)(t.code,{children:`definition.js`}),` et `,(0,c.jsx)(t.code,{children:`define.js`}),` par composant.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Le socle, mesuré :`}),` `,(0,c.jsx)(t.code,{children:`defineComponents()`}),` enregistre le catalogue en 1,0 ms dans Chromium. Un second préfixe prend 0,4 ms.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Le socle, lu :`}),` un second enregistrement du même préfixe garde les balises déjà définies et avertit, sans citer de version (`,(0,c.jsx)(t.code,{children:`define-components.ts:157-164`}),`).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Le socle, lu :`}),` `,(0,c.jsx)(t.code,{children:`designSystem()`}),` fixe le préfixe de la marque. Une application ne le change pas.`]}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`critères-de-décision`,children:`Critères de décision`}),`
`,(0,c.jsxs)(t.ol,{children:[`
`,(0,c.jsx)(t.li,{children:`Deux design systems différents s'affichent sur une page (besoin confirmé).`}),`
`,(0,c.jsx)(t.li,{children:`Un composant rend toujours la surcharge de son propre enregistrement (ADR 0001, critère 2).`}),`
`,(0,c.jsx)(t.li,{children:`Tout fonctionne dans la matrice, sans polyfill des API globales (ADR 0001, critère 5).`}),`
`,(0,c.jsx)(t.li,{children:`Un conflit de versions se voit, et se corrige sans modifier la marque.`}),`
`,(0,c.jsx)(t.li,{children:`Un passage aux scoped registries reste un changement localisé (ADR 0001, D2).`}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d1--le-registre`,children:`D1 — Le registre`}),`
`,(0,c.jsxs)(t.h3,{id:`option-a--tagfor-et-un-préfixe-par-marque-statu-quo`,children:[`Option A — `,(0,c.jsx)(t.code,{children:`tagFor()`}),` et un préfixe par marque (statu quo)`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Pour :`}),` deux design systems coexistent, chacun avec ses balises et ses surcharges. Le test d'ACME le vérifie pour un préfixe, et la mesure pour deux.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Pour :`}),` aucun coût mesurable à l'enregistrement.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Contre :`}),` un mécanisme propre au socle, et des templates statiques (`,(0,c.jsx)(t.code,{children:`lit/static-html.js`}),`).`]}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`option-b--scoped-registries-avec-le-polyfill`,children:`Option B — Scoped registries, avec le polyfill`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Pour :`}),` le standard. Deux versions d'une marque coexistent sans changer de balise.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Contre :`}),` le polyfill modifie des API globales, et se charge avant tout autre composant : le critère 3 échoue.`]}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`option-c--scoped-registries-natifs-sans-repli`,children:`Option C — Scoped registries natifs, sans repli`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Contre :`}),` 14,57 points de public exclus.`]}),`
`]}),`
`,(0,c.jsxs)(t.h3,{id:`option-d--scoped-registries-là-où-ils-existent-tagfor-ailleurs`,children:[`Option D — Scoped registries là où ils existent, `,(0,c.jsx)(t.code,{children:`tagFor()`}),` ailleurs`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Contre :`}),` deux chemins de rendu à tester, pour un gain limité à 80 % du public.`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Décision : A.`}),` La réévaluation suit le plancher de la matrice, pas une date.`]}),`
`,(0,c.jsxs)(t.p,{children:[`Les deux règles de l'ADR 0001 (D2) restent en vigueur : toute dépendance est déclarée, et le branchement au registre vit dans `,(0,c.jsx)(t.code,{children:`DSBaseElement`}),`.`]}),`
`,(0,c.jsx)(t.h2,{id:`d2--deux-versions-dune-même-marque`,children:`D2 — Deux versions d'une même marque`}),`
`,(0,c.jsx)(t.p,{children:`Deux micro-frontends d'une page embarquent chacun leur copie d'une marque, dans deux versions.`}),`
`,(0,c.jsx)(t.h3,{id:`option-a--garder-la-première-avertir-statu-quo`,children:`Option A — Garder la première, avertir (statu quo)`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Contre :`}),` le second micro-frontend tourne sur une version qu'il n'a pas testée. L'avertissement ne dit pas lesquelles : le critère 4 échoue.`]}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`option-b--une-seule-copie-par-page-imposée`,children:`Option B — Une seule copie par page, imposée`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Pour :`}),` aucun code. L'import map ou le bundler de la page partage la marque.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Contre :`}),` deux équipes s'alignent sur une version. Ce n'est pas toujours possible.`]}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`option-c--un-préfixe-au-choix-de-lapplication-et-la-version-dans-lenregistrement`,children:`Option C — Un préfixe au choix de l'application, et la version dans l'enregistrement`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Pour :`}),` c'est le modèle de Porsche Design System. Une application isole sa copie sous `,(0,c.jsx)(t.code,{children:`acme2`}),`, sans modifier la marque.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Pour :`}),` l'avertissement cite les deux versions et le correctif.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Contre :`}),` l'application écrit ses balises avec son préfixe : `,(0,c.jsx)(t.code,{children:`acme2-button`}),`. Ses sélecteurs CSS suivent.`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:(0,c.jsx)(t.strong,{children:`Décision : B par défaut, C pour l'application qui ne peut pas s'aligner.`})}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-ts`,children:`// Une application qui isole sa copie d'ACME
import { acme, Alert } from "@acme/design-system";

await acme.withPrefix("acme2").define(Alert); // acme2-alert, acme2-icon
`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`designSystem()`}),` reçoit `,(0,c.jsx)(t.code,{children:`version`}),`, la version du package de la marque.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`defineComponents()`}),` pose sur chaque sous-classe la version de la marque et celle du socle.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Deux enregistrements du même préfixe et de versions différentes gardent le premier. L'avertissement cite les deux versions et `,(0,c.jsx)(t.code,{children:`withPrefix()`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Le thème ne change pas : `,(0,c.jsx)(t.code,{children:`acme2-button`}),` lit les mêmes tokens, sous `,(0,c.jsx)(t.code,{children:`[data-brand="acme"]`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:`Cette décision remplace la section « Deux versions d'une même marque sur une page : non couvert » de l'ADR 0001 (D2), et sa question tranchée du même nom.`}),`
`,(0,c.jsx)(t.h2,{id:`d3--le-nom-des-événements`,children:`D3 — Le nom des événements`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[`Option A — `,(0,c.jsx)(t.code,{children:`u-*`}),` pour toute marque (statu quo).`]}),` `,(0,c.jsx)(t.code,{children:`acme-modal`}),` émet `,(0,c.jsx)(t.code,{children:`u-close`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option B — Le préfixe de la marque.`}),` `,(0,c.jsx)(t.code,{children:`acme-modal`}),` émet `,(0,c.jsx)(t.code,{children:`acme-close`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:(0,c.jsx)(t.strong,{children:`Décision : A.`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Un nom d'événement n'est pas une ressource globale : deux marques qui émettent `,(0,c.jsx)(t.code,{children:`u-close`}),` n'entrent pas en conflit.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Le code d'une application et ses types restent identiques d'une marque à l'autre, comme les tokens `,(0,c.jsx)(t.code,{children:`--u-`}),` (ADR 0001, D4).`]}),`
`,(0,c.jsxs)(t.li,{children:[`Avec `,(0,c.jsx)(t.code,{children:`withPrefix()`}),`, un préfixe de marque dans le nom changerait aussi les écouteurs de l'application.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`récapitulatif`,children:`Récapitulatif`}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Décision`}),(0,c.jsx)(`th`,{children:`Choix`}),(0,c.jsx)(`th`,{children:`Pourquoi`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`D1 — Registre`}),(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`tagFor()`}),` et un préfixe par marque`]}),(0,c.jsx)(`td`,{children:(0,c.jsx)(t.p,{children:`Deux design systems coexistent ; les scoped registries excluent 14,57 points de public`})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`D2 — Deux versions`}),(0,c.jsxs)(`td`,{children:[`Une copie par page ; sinon `,(0,c.jsx)(t.code,{children:`withPrefix()`}),`, et la version dans l'avertissement`]}),(0,c.jsx)(`td`,{children:`Un conflit se voit et se corrige dans l'application`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`D3 — Événements`}),(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`u-*`}),` pour toute marque`]}),(0,c.jsx)(`td`,{children:`Aucun conflit possible ; le code de l'application ne dépend pas du préfixe`})]})]})]}),`
`,(0,c.jsx)(t.h2,{id:`conséquences`,children:`Conséquences`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Code :`}),` `,(0,c.jsx)(t.code,{children:`withPrefix()`}),` et `,(0,c.jsx)(t.code,{children:`version`}),` dans `,(0,c.jsx)(t.code,{children:`packages/components/src/registry/design-system.ts`}),`. Les versions et le message dans `,(0,c.jsx)(t.code,{children:`define-components.ts`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Tests :`}),` `,(0,c.jsx)(t.code,{children:`design-system.test.ts`}),` enregistre une marque sous deux préfixes. `,(0,c.jsx)(t.code,{children:`define-components.test.ts`}),` vérifie le message.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Marques :`}),` une ligne de plus dans `,(0,c.jsx)(t.code,{children:`designSystem()`}),` : `,(0,c.jsx)(t.code,{children:`version`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Documentation :`}),` le guide de marque, sa section sur le partage d'une copie, et le skill `,(0,c.jsx)(t.code,{children:`create-component`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`questions-ouvertes`,children:`Questions ouvertes`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Types :`}),` `,(0,c.jsx)(t.code,{children:`withPrefix("acme2")`}),` demande les types de balises de ce préfixe. Le type à gabarit de l'`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0014-vue-et-rendu-serveur--docs`,children:`ADR 0014`}),` (D1) les donne.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Icônes et polyfills :`}),` deux copies du socle chargent deux fois les modules d'icônes. `,(0,c.jsx)(t.code,{children:`loadInvokers()`}),` teste déjà `,(0,c.jsx)(t.code,{children:`isSupported()`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Version du socle :`}),` deux marques sur deux versions majeures de `,(0,c.jsx)(t.code,{children:`@unicorne/tokens`}),` partagent `,(0,c.jsx)(t.code,{children:`:root`}),`. L'ADR 0013 (D4) fixe la règle.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`sources`,children:`Sources`}),`
`,(0,c.jsx)(t.p,{children:`Consultées le 16 novembre 2026.`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://web-platform-dx.github.io/web-features-explorer/features/scoped-custom-element-registries/`,rel:`nofollow`,children:`Scoped custom element registries`}),` (web-features explorer) : versions, Baseline depuis le 27 octobre 2026.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://open-wc.org/docs/development/scoped-elements/`,rel:`nofollow`,children:`Scoped elements`}),` (Open Web Components) : « This package requires using the Scoped Custom Element Registry polyfill », « Make sure to load it as the first thing in your application ».`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://lion.js.org/blog/lion-without-polyfills/`,rel:`nofollow`,children:`Lion without polyfills`}),` (ING, 5 avril 2022) : « From today on this polyfill became optional ».`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://designsystem.porsche.com/v4/developing/vue/advanced/`,rel:`nofollow`,children:`Porsche Design System, Vue`}),` (Porsche), version 4.10.1 : « A way of preventing those conflicts is by using a unique custom prefix for the components ».`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://designsystem.porsche.com/v4/partials/loader-script`,rel:`nofollow`,children:`Loader script`}),` (Porsche Design System, version 4) : l'option `,(0,c.jsx)(t.code,{children:`prefix`}),` accepte un tableau ; « prefix […] is already registered with version […] of the Porsche Design System. Please use a different one. »`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://registry.npmjs.org/@spectrum-web-components/button/latest`,rel:`nofollow`,children:`@spectrum-web-components/button`}),` (npm), version 1.12.6 : exports `,(0,c.jsx)(t.code,{children:`./sp-button.js`}),` et `,(0,c.jsx)(t.code,{children:`./src/Button.js`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://registry.npmjs.org/@fluentui/web-components/latest`,rel:`nofollow`,children:`@fluentui/web-components`}),` (npm), version 3.2.1 : exports par composant.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`caniuse-lite`}),` 1.0.30001826, installé dans le dépôt : parts de public en France.`]}),`
`]})]})}function s(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),r(),i()})))()}l();export{s as default};