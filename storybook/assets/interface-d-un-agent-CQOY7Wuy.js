import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t}from"./chunk-W22LQPXL-2iraCNOQ.js";import{C as n,S as r,x as i,y as a}from"./iframe-Dk-EjHG6.js";function o(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,ul:`ul`,...n(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(a,{title:`Documentation/Guides/Afficher l'interface d'un agent`}),`
`,(0,c.jsx)(t.h1,{id:`afficher-linterface-dun-agent`,children:`Afficher l'interface d'un agent`}),`
`,(0,c.jsxs)(t.p,{children:[`Ce guide affiche, dans une application, l'interface qu'un agent envoie avec le protocole `,(0,c.jsx)(t.a,{href:`https://a2ui.org/`,rel:`nofollow`,children:`A2UI`}),`. Les composants de la marque la dessinent : l'agent ne place que ceux de son catalogue A2UI. Les raisons sont dans l'`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0052-interfaces-g%C3%A9n%C3%A9r%C3%A9es-par-un-agent--docs`,children:`ADR 0052`}),`.`]}),`
`,(0,c.jsxs)(t.p,{children:[`L'exemple complet est la page `,(0,c.jsx)(t.code,{children:`agent.html`}),` de `,(0,c.jsx)(t.code,{children:`examples/acme-vue-app`}),`. Les extraits de ce guide en sont tirés, simplifiés.`]}),`
`,(0,c.jsx)(t.h2,{id:`prérequis`,children:`Prérequis`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Une marque qui publie son catalogue A2UI, comme ACME : `,(0,c.jsx)(t.code,{children:`@acme/design-system/a2ui-catalog.json`}),` et l'entrée `,(0,c.jsx)(t.code,{children:`@acme/design-system/a2ui`}),`. Une marque le publie en suivant la section 10 du guide `,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-guides-cr%C3%A9er-un-design-system-de-marque--docs`,children:`Créer un design system de marque`}),`.`]}),`
`,(0,c.jsx)(t.li,{children:`Un agent qui envoie des messages A2UI 1.0, et le transport qui les porte : A2A, AG-UI, MCP, SSE ou WebSocket.`}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`1-déclarez-les-dépendances`,children:`1. Déclarez les dépendances`}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-json`,children:`{
  "dependencies": {
    "@a2ui/lit": "0.15.0",
    "@a2ui/web_core": "0.15.0",
    "@acme/design-system": "^1.0.0"
  }
}
`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`@a2ui/web_core`}),` lit les messages de l'agent. `,(0,c.jsx)(t.code,{children:`@a2ui/lit`}),` dessine une surface, `,(0,c.jsx)(t.code,{children:`<a2ui-surface>`}),`.`]}),`
`,(0,c.jsx)(t.li,{children:`Gardez la version exacte que la marque déclare : les versions 0.x d'A2UI changent leur API.`}),`
`,(0,c.jsx)(t.li,{children:`Une application sans agent n'installe aucun des deux.`}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`2-donnez-le-catalogue-a2ui-à-lagent`,children:`2. Donnez le catalogue A2UI à l'agent`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`@acme/design-system/a2ui-catalog.json`}),` décrit les composants que l'agent peut placer : leurs propriétés, leurs valeurs et leurs règles d'usage.`]}),`
`,(0,c.jsxs)(t.ol,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Chargez ce fichier dans l'agent, avec le SDK d'agent d'A2UI : `,(0,c.jsx)(t.code,{children:`Catalog.fromJson()`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Demandez à l'agent le `,(0,c.jsx)(t.code,{children:`catalogId`}),` du fichier dans chaque `,(0,c.jsx)(t.code,{children:`createSurface`}),`.`]}),`
`,(0,c.jsx)(t.li,{children:`Mettez à jour le fichier avec la version de la marque.`}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`acme a2ui`}),` affiche le même document, pour le lire.`]}),`
`,(0,c.jsx)(t.h2,{id:`3-créez-le-catalogue-du-renderer`,children:`3. Créez le catalogue du renderer`}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-ts`,children:`// src/agent.ts
import "@acme/design-system/styles.css";
import "@a2ui/lit"; // enregistre <a2ui-surface>
import { acmeA2uiCatalog } from "@acme/design-system/a2ui";
import document from "@acme/design-system/a2ui-catalog.json";

const catalog = await acmeA2uiCatalog(document);
`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`acmeA2uiCatalog()`}),` enregistre les composants du catalogue A2UI, avec les surcharges de la marque.`]}),`
`,(0,c.jsx)(t.li,{children:`Le renderer lit le même document que l'agent : il refuse un composant ou une valeur hors du catalogue.`}),`
`,(0,c.jsxs)(t.li,{children:[`Dans `,(0,c.jsx)(t.code,{children:`tsconfig.json`}),`, activez `,(0,c.jsx)(t.code,{children:`resolveJsonModule`}),` pour importer le document.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`4-reliez-le-renderer-à-lagent`,children:`4. Reliez le renderer à l'agent`}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-ts`,children:`import { MessageProcessor } from "@a2ui/web_core";

const processor = new MessageProcessor([catalog], (action) => sendToAgent(action), {
  version: "1.0",
});
onAgentMessages((messages) => processor.processMessages(messages));
`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`sendToAgent()`}),` et `,(0,c.jsx)(t.code,{children:`onAgentMessages()`}),` sont votre transport.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Le second argument reçoit l'action d'un bouton : son `,(0,c.jsx)(t.code,{children:`name`}),`, et son `,(0,c.jsx)(t.code,{children:`context`}),`, lu dans le modèle de données.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Ce que l'usager saisit dans un champ lié (`,(0,c.jsx)(t.code,{children:`{"@path": "/request/name"}`}),`) va dans le modèle de données de la surface.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`5-montez-la-surface`,children:`5. Montez la surface`}),`
`,(0,c.jsx)(t.p,{children:`Dans un composant Vue :`}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-vue`,children:`<script setup lang="ts">
import type { SurfaceModel } from "@a2ui/web_core";
import { shallowRef } from "vue";

const surface = shallowRef<SurfaceModel>();
processor.onSurfaceCreated((created) => (surface.value = created));
processor.onSurfaceDeleted(() => (surface.value = undefined));
<\/script>

<template>
  <a2ui-surface v-if="surface" :surface="surface"></a2ui-surface>
</template>
`})}),`
`,(0,c.jsxs)(t.p,{children:[`Déclarez `,(0,c.jsx)(t.code,{children:`<a2ui-surface>`}),` à Vue, à côté des balises de la marque :`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-ts`,children:`// vite.config.ts
isCustomElement: (tag) => acme.isCustomElement(tag) || tag.startsWith("a2ui-"),
`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Les adaptateurs ont le préfixe de la marque, `,(0,c.jsx)(t.code,{children:`acme-a2ui-text-field`}),` : `,(0,c.jsx)(t.code,{children:`acme.isCustomElement()`}),` les reconnaît.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Dans un template Lit, liez la propriété : `,(0,c.jsx)(t.code,{children:"html`<a2ui-surface .surface=${surface}></a2ui-surface>`"}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`6-chargez-a2ui-sur-la-page-de-lagent-seulement`,children:`6. Chargez A2UI sur la page de l'agent seulement`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Écrivez une page, ou un import dynamique, pour l'agent : `,(0,c.jsx)(t.code,{children:`agent.html`}),` et `,(0,c.jsx)(t.code,{children:`src/agent.ts`}),` dans l'exemple.`]}),`
`,(0,c.jsxs)(t.li,{children:[`N'importez ni `,(0,c.jsx)(t.code,{children:`@a2ui/lit`}),` ni `,(0,c.jsx)(t.code,{children:`@acme/design-system/a2ui`}),` depuis les autres pages. A2UI y ajouterait 85 Kio en gzip.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`7-vérifiez`,children:`7. Vérifiez`}),`
`,(0,c.jsxs)(t.p,{children:[`À la racine du dépôt du socle, lancez `,(0,c.jsx)(t.code,{children:`npm run example`}),`. Le test de l'application Vue vérifie que :`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`les pages du formulaire et des demandes ne téléchargent rien d'A2UI ;`}),`
`,(0,c.jsx)(t.li,{children:`les composants d'ACME dessinent la surface de l'agent : champs, liste, zone de texte, alerte et boutons ;`}),`
`,(0,c.jsx)(t.li,{children:`l'action reçue par l'agent porte ce que l'usager a saisi ;`}),`
`,(0,c.jsx)(t.li,{children:`l'agent répond avec la carte d'ACME, un composant propre à la marque ;`}),`
`,(0,c.jsx)(t.li,{children:`annuler la demande supprime la surface.`}),`
`]})]})}function s(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),r(),i()})))()}l();export{s as default};