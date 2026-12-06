import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t}from"./chunk-W22LQPXL-2iraCNOQ.js";import{C as n,S as r,x as i,y as a}from"./iframe-Dk-EjHG6.js";function o(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,ul:`ul`,...n(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(a,{title:`Documentation/Guides/Rendre une marque sur un serveur`}),`
`,(0,c.jsx)(t.h1,{id:`rendre-une-marque-sur-un-serveur`,children:`Rendre une marque sur un serveur`}),`
`,(0,c.jsxs)(t.p,{children:[`Ce guide rend les composants d'une marque sur un serveur Node, puis les hydrate dans le navigateur. Le rendu serveur est une option de chaque application : une application qui rend dans le navigateur n'installe rien de plus. La décision est dans l'`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0014-vue-et-rendu-serveur--docs`,children:`ADR 0014`}),`.`]}),`
`,(0,c.jsxs)(t.p,{children:[`Le rendu passe par Lit SSR (`,(0,c.jsx)(t.code,{children:`@lit-labs/ssr`}),`), un package expérimental de Lit Labs. Les exemples utilisent la marque ACME.`]}),`
`,(0,c.jsx)(t.h2,{id:`prérequis`,children:`Prérequis`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Une marque créée (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-guides-cr%C3%A9er-un-design-system-de-marque--docs`,children:`Créer un design system de marque`}),`).`]}),`
`,(0,c.jsx)(t.li,{children:`Un serveur Node 26, ou une version plus récente.`}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`1-installez-lit-ssr`,children:`1. Installez Lit SSR`}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-sh`,children:`npm install @lit-labs/ssr @lit-labs/ssr-client
`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`@lit-labs/ssr`}),` 4.1.0 demande `,(0,c.jsx)(t.code,{children:`@types/node`}),` avant sa version 25. Avec les types de Node 26, ajoutez `,(0,c.jsx)(t.code,{children:`"overrides": { "@lit-labs/ssr": { "@types/node": "$@types/node" } }`}),` à `,(0,c.jsx)(t.code,{children:`package.json`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`2-rendez-une-page-sur-le-serveur`,children:`2. Rendez une page sur le serveur`}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-ts`,children:`// Le premier import : il installe le DOM minimal dont les composants ont besoin.
import { render } from "@lit-labs/ssr";
import { collectResult } from "@lit-labs/ssr/lib/render-result.js";
import { html } from "lit";
import { acme, Alert, TextField } from "@acme/design-system";

await acme.define(Alert, TextField);

const body = await collectResult(
  render(html\`
    <acme-alert variant="success">Compte créé</acme-alert>
    <acme-text-field label="Nom" name="name" required></acme-text-field>
  \`),
);
`})}),`
`,(0,c.jsxs)(t.ol,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Importez `,(0,c.jsx)(t.code,{children:`@lit-labs/ssr`}),` avant la marque.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Enregistrez les composants de la page avec `,(0,c.jsx)(t.code,{children:`define()`}),`, avant le rendu.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Rendez le template de la page avec `,(0,c.jsx)(t.code,{children:`render()`}),`, et envoyez le résultat dans le `,(0,c.jsx)(t.code,{children:`<body>`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Chargez la feuille de la marque dans le `,(0,c.jsx)(t.code,{children:`<head>`}),`, et posez `,(0,c.jsx)(t.code,{children:`data-brand`}),` sur `,(0,c.jsx)(t.code,{children:`<html>`}),`.`]}),`
`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Chaque composant sort avec un Declarative Shadow DOM : son contenu et ses styles s'affichent avant tout script.`}),`
`,(0,c.jsxs)(t.li,{children:[`Un composant rend aussi les composants qu'il contient : `,(0,c.jsx)(t.code,{children:`acme-modal`}),` rend `,(0,c.jsx)(t.code,{children:`acme-button`}),` et `,(0,c.jsx)(t.code,{children:`acme-icon`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`3-hydratez-dans-le-navigateur`,children:`3. Hydratez dans le navigateur`}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-ts`,children:`// Le premier import : Lit lit ce module au chargement du sien.
import "@lit-labs/ssr-client/lit-element-hydrate-support.js";
import { acme, Alert, TextField } from "@acme/design-system";

await acme.define(Alert, TextField);
`})}),`
`,(0,c.jsxs)(t.ol,{children:[`
`,(0,c.jsx)(t.li,{children:`Importez le module d'hydratation avant la marque et avant Lit.`}),`
`,(0,c.jsx)(t.li,{children:`Enregistrez les mêmes composants que sur le serveur.`}),`
`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Un composant hydraté garde les éléments rendus par le serveur, et devient interactif.`}),`
`,(0,c.jsxs)(t.li,{children:[`Firefox avant sa version 123 n'a pas le Declarative Shadow DOM. Chargez-y le polyfill que cite la `,(0,c.jsx)(t.a,{href:`https://lit.dev/docs/ssr/client-usage/`,rel:`nofollow`,children:`documentation de Lit`}),`, avant le module d'hydratation.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`4-tenez-compte-des-limites`,children:`4. Tenez compte des limites`}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Composant`}),(0,c.jsx)(`th`,{children:`Sur le serveur`}),(0,c.jsx)(`th`,{children:`Après l'hydratation`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`icon`})}),(0,c.jsxs)(`td`,{children:[`Sa boîte, vide : le module de l'icône se charge par `,(0,c.jsx)(t.code,{children:`import()`})]}),(0,c.jsx)(`td`,{children:`L'icône s'affiche, sans déplacer la page`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`autocomplete`}),`, `,(0,c.jsx)(t.code,{children:`combobox`})]}),(0,c.jsxs)(`td`,{children:[`Une liste vide : le serveur ne lit pas les enfants `,(0,c.jsx)(t.code,{children:`<option>`})]}),(0,c.jsxs)(`td`,{children:[`La liste lit ses enfants. La propriété `,(0,c.jsx)(t.code,{children:`options`}),` n'a pas cette limite`]})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`alert`})}),(0,c.jsx)(`td`,{children:`Son message, visible`}),(0,c.jsx)(`td`,{children:`Le message reste affiché. Un lecteur d'écran ne l'annonce pas une seconde fois`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`modal`})}),(0,c.jsxs)(`td`,{children:[`Fermée : `,(0,c.jsx)(t.code,{children:`showModal()`}),` demande le navigateur`]}),(0,c.jsxs)(`td`,{children:[`Elle s'ouvre par une commande, une méthode ou `,(0,c.jsx)(t.code,{children:`open`})]})]})]})]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Chaque instance répète ses styles dans le HTML : un bouton rendu pèse environ 4 kB. Mesurez le HTML d'une longue liste, compression comprise, avant d'y rendre chaque composant.`}),`
`,(0,c.jsx)(t.li,{children:`Lit SSR n'attend aucun travail asynchrone d'un composant. Chargez les données avant le rendu, et passez-les en propriétés.`}),`
`,(0,c.jsxs)(t.li,{children:[`Nuxt a un module communautaire, `,(0,c.jsx)(t.code,{children:`nuxt-ssr-lit`}),`. Le socle ne le teste pas.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`5-vérifiez`,children:`5. Vérifiez`}),`
`,(0,c.jsxs)(t.p,{children:[`Dans le dépôt du socle, lancez `,(0,c.jsx)(t.code,{children:`npx vitest run --configLoader native --project ssr`}),`. La commande rend chaque composant du catalogue dans Node, puis l'hydrate dans Chromium, Firefox et WebKit. Le test vérifie que :`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`le socle s'importe dans Node ;`}),`
`,(0,c.jsx)(t.li,{children:`chaque composant a son shadow root et ses styles avant tout script ;`}),`
`,(0,c.jsx)(t.li,{children:`chaque composant s'hydrate sans erreur, et garde les éléments du serveur ;`}),`
`,(0,c.jsx)(t.li,{children:`le message d'une alerte reste visible ;`}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`autocomplete`}),` liste ses enfants `,(0,c.jsx)(t.code,{children:`<option>`}),` après l'hydratation.`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[`Une marque applique le même test à ses propres composants. Le modèle est `,(0,c.jsx)(t.code,{children:`packages/components/src/ssr.setup.ts`}),` et `,(0,c.jsx)(t.code,{children:`packages/components/src/ssr.test.ts`}),`.`]})]})}function s(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),r(),i()})))()}l();export{s as default};