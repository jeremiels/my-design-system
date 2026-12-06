import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t}from"./chunk-W22LQPXL-2iraCNOQ.js";import{C as n,S as r,x as i,y as a}from"./iframe-Dk-EjHG6.js";function o(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...n(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(a,{title:`Documentation/ADR/0014 Vue et rendu serveur`}),`
`,(0,c.jsx)(t.h1,{id:`adr-0014--vue-et-rendu-serveur`,children:`ADR 0014 — Vue et rendu serveur`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Statut :`}),` accepté · `,(0,c.jsx)(t.strong,{children:`Date :`}),` 16 novembre 2026`]}),`
`,(0,c.jsx)(t.h2,{id:`contexte`,children:`Contexte`}),`
`,(0,c.jsxs)(t.p,{children:[`Les applications des marques sont surtout en Vue. L'exemple `,(0,c.jsx)(t.code,{children:`examples/acme-vue-app`}),` déclare `,(0,c.jsx)(t.code,{children:`isCustomElement`}),`, attend `,(0,c.jsx)(t.code,{children:`acme.define(…)`}),`, puis lie ses champs par `,(0,c.jsx)(t.code,{children:`v-model`}),` (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-guides-utiliser-une-marque-dans-une-application-vue--docs`,children:`guide`}),`).`]}),`
`,(0,c.jsx)(t.p,{children:`Le rendu serveur est un besoin de certains design systems, pas de tous. Il doit rester une option de chaque projet.`}),`
`,(0,c.jsx)(t.p,{children:`Faits vérifiés le 16 novembre 2026 dans le dépôt :`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`vue-tsc`}),` ne vérifie ni les propriétés ni les événements d'une balise `,(0,c.jsx)(t.code,{children:`acme-*`}),`. Aucun type ne les déclare à Vue.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Chaque enregistrement recopie `,(0,c.jsx)(t.code,{children:`HTMLElementTagNameMap`}),` à la main (`,(0,c.jsx)(t.code,{children:`packages/components/src/define.ts:22-33`}),`, `,(0,c.jsx)(t.code,{children:`examples/acme-design-system/src/define.ts:21-32`}),`).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`v-model`}),` écrit `,(0,c.jsx)(t.code,{children:`value`}),` et écoute `,(0,c.jsx)(t.code,{children:`input`}),`. Le test de l'application le vérifie sur 5 champs.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Le plugin `,(0,c.jsx)(t.code,{children:`css-import-attributes`}),` compile chaque feuille en `,(0,c.jsx)(t.code,{children:`new CSSStyleSheet()`}),`, exécuté à l'import du module (`,(0,c.jsx)(t.code,{children:`css-import-attributes.ts:202`}),`).`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[`Essai du 16 novembre 2026, avec `,(0,c.jsx)(t.code,{children:`@lit-labs/ssr`}),` 4.1.0, `,(0,c.jsx)(t.code,{children:`lit`}),` 3.3.3 et les archives du socle :`]}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Étape`}),(0,c.jsx)(`th`,{children:`Résultat`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsxs)(`td`,{children:[`Importer `,(0,c.jsx)(t.code,{children:`@unicorne/components`}),` dans Node`]}),(0,c.jsxs)(`td`,{children:[`Échec : `,(0,c.jsx)(t.code,{children:`CSSStyleSheet is not defined`})]})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[`Même import, après avoir posé le `,(0,c.jsx)(t.code,{children:`CSSStyleSheet`}),` de `,(0,c.jsx)(t.code,{children:`@lit-labs/ssr-dom-shim`}),` sur
`,(0,c.jsx)(t.code,{children:`globalThis`})]})}),(0,c.jsx)(`td`,{children:`Succès`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Rendre les 8 composants`}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[`Succès : Declarative Shadow DOM, styles compris. `,(0,c.jsx)(t.code,{children:`u-modal`}),` rend `,(0,c.jsx)(t.code,{children:`u-button`}),` et `,(0,c.jsx)(t.code,{children:`u-icon`}),`, par
`,(0,c.jsx)(t.code,{children:`tagFor()`})]})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Hydrater dans Chromium, Firefox et WebKit`}),(0,c.jsx)(`td`,{children:`7 composants sur 8 sans erreur`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsxs)(`td`,{children:[`Hydrater `,(0,c.jsx)(t.code,{children:`u-autocomplete`}),` avec des enfants `,(0,c.jsx)(t.code,{children:`option`})]}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[`Échec : `,(0,c.jsx)(t.code,{children:`unexpected longer than expected iterable`}),`. Dans Firefox et WebKit, la liste reste
vide`]})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsxs)(`td`,{children:[`Afficher `,(0,c.jsx)(t.code,{children:`u-alert`}),` sans JavaScript`]}),(0,c.jsxs)(`td`,{children:[`Invisible : `,(0,c.jsx)(t.code,{children:`.alert--pending`}),` vaut `,(0,c.jsx)(t.code,{children:`opacity: 0`}),` (`,(0,c.jsx)(t.code,{children:`alert.css:22`}),`)`]})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsxs)(`td`,{children:[`Rendre `,(0,c.jsx)(t.code,{children:`u-icon`})]}),(0,c.jsxs)(`td`,{children:[`Vide : le module de l'icône se charge par `,(0,c.jsx)(t.code,{children:`import()`})]})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsxs)(`td`,{children:[`Rendre 50 `,(0,c.jsx)(t.code,{children:`u-button`})]}),(0,c.jsx)(`td`,{children:`206 kB de HTML, 2,5 kB en gzip : chaque instance répète 3,8 kB de styles`})]})]})]}),`
`,(0,c.jsxs)(t.p,{children:[`La liste d'`,(0,c.jsx)(t.code,{children:`autocomplete`}),` diffère parce que `,(0,c.jsx)(t.code,{children:`withListbox`}),` lit les enfants dans `,(0,c.jsx)(t.code,{children:`connectedCallback()`}),` (`,(0,c.jsx)(t.code,{children:`withListbox.ts:78-80`}),`). Le serveur n'appelle pas cette méthode.`]}),`
`,(0,c.jsx)(t.p,{children:`Faits vérifiés le 16 novembre 2026, avec leurs sources en fin de page :`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Vue :`}),` son guide recommande d'étendre `,(0,c.jsx)(t.code,{children:`GlobalComponents`}),` pour typer un custom element dans un template. Il déconseille d'exporter ces types depuis l'entrée principale d'un package.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Lit SSR :`}),` `,(0,c.jsx)(t.code,{children:`@lit-labs/ssr`}),` appartient à Lit Labs, la famille des packages expérimentaux. Il ne prend pas en charge le travail asynchrone.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Cycle de vie sur le serveur :`}),` le constructeur, `,(0,c.jsx)(t.code,{children:`willUpdate()`}),` et `,(0,c.jsx)(t.code,{children:`render()`}),` s'exécutent. `,(0,c.jsx)(t.code,{children:`connectedCallback()`}),`, `,(0,c.jsx)(t.code,{children:`firstUpdated()`}),` et `,(0,c.jsx)(t.code,{children:`updated()`}),` ne s'exécutent pas.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Declarative Shadow DOM :`}),` Chrome 111, Safari 16.4, Firefox 123. La matrice contient Firefox 115.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Nuxt :`}),` `,(0,c.jsx)(t.code,{children:`nuxt-ssr-lit`}),` 2.0.0 est un module communautaire pour Nuxt 3. Il rend les balises d'un préfixe avec `,(0,c.jsx)(t.code,{children:`@lit-labs/ssr`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Web Awesome 3.14.0 :`}),` il dépend de `,(0,c.jsx)(t.code,{children:`@lit-labs/ssr`}),` et publie des entrées `,(0,c.jsx)(t.code,{children:`./dist/ssr/*`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Porsche Design System :`}),` il publie un package de wrappers Vue, `,(0,c.jsx)(t.code,{children:`@porsche-design-system/components-vue`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`critères-de-décision`,children:`Critères de décision`}),`
`,(0,c.jsxs)(t.ol,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`vue-tsc`}),` vérifie les propriétés et les événements d'une balise, pour tout préfixe.`]}),`
`,(0,c.jsx)(t.li,{children:`Une marque n'écrit ni ne génère un fichier par composant.`}),`
`,(0,c.jsx)(t.li,{children:`Une application sans rendu serveur ne télécharge et n'installe rien de plus.`}),`
`,(0,c.jsx)(t.li,{children:`Une application avec rendu serveur importe la marque dans Node, sans préparation.`}),`
`,(0,c.jsx)(t.li,{children:`Un composant rendu par le serveur est lisible sans JavaScript, et s'hydrate sans erreur.`}),`
`,(0,c.jsx)(t.li,{children:`Le socle n'exige aucun framework (ADR 0001).`}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d1--les-types-pour-vue`,children:`D1 — Les types pour Vue`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option A — Aucun type (statu quo).`}),` Une faute dans un attribut passe `,(0,c.jsx)(t.code,{children:`vue-tsc`}),` : le critère 1 échoue.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option B — Des wrappers Vue`}),`, un composant Vue par composant, comme Porsche. Chaque marque les régénère pour son préfixe : le critère 2 échoue.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option C — Des déclarations générées depuis le manifest`}),`, par marque. Une étape de build de plus, et un fichier généré par préfixe.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option D — Des types à gabarit, dérivés d'un type de catalogue.`}),` Le socle exporte le type du catalogue et deux types d'aide. Une marque écrit une ligne par usage.`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Décision : D.`}),` L'essai compile avec TypeScript 6.`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-ts`,children:`// @unicorne/components : le catalogue, et les types d'aide
export interface Catalog {
  modal: { element: Modal; events: { "u-close": ModalCloseEvent; "u-cancel": ModalCancelEvent } };
  "text-field": { element: TextField; events: {} };
  // …
}
type Entry = { element: HTMLElement; events: Record<string, Event> };
export type TagNameMap<Prefix extends string, C extends { [Name in keyof C]: Entry }> = {
  [Name in keyof C & string as \`\${Prefix}-\${Name}\`]: C[Name]["element"];
};

// @acme/design-system/vue : une entrée de types seulement
declare module "vue" {
  interface GlobalComponents extends VueElements<"acme", AcmeCatalog> {}
}
`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`TagNameMap`}),` remplace les `,(0,c.jsx)(t.code,{children:`HTMLElementTagNameMap`}),` écrits à la main.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`VueElements`}),` applique le type d'aide du guide de Vue à chaque entrée.`]}),`
`,(0,c.jsxs)(t.li,{children:[`L'entrée `,(0,c.jsx)(t.code,{children:`./vue`}),` est séparée : une application sans Vue ne reçoit aucune augmentation de module.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Le design system de marque expose `,(0,c.jsx)(t.code,{children:`isCustomElement`}),`, déduit de son préfixe.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`v-model`}),` reste celui d'un `,(0,c.jsx)(t.code,{children:`input`}),` : `,(0,c.jsx)(t.code,{children:`value`}),` et `,(0,c.jsx)(t.code,{children:`input`}),`. `,(0,c.jsx)(t.code,{children:`modal`}),` se lie par `,(0,c.jsx)(t.code,{children:`:open`}),` et `,(0,c.jsx)(t.code,{children:`@u-close`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d2--le-rendu-serveur`,children:`D2 — Le rendu serveur`}),`
`,(0,c.jsx)(t.h3,{id:`option-a--pas-de-rendu-serveur`,children:`Option A — Pas de rendu serveur`}),`
`,(0,c.jsxs)(t.p,{children:[`L'application rend les composants dans le navigateur, et stylise `,(0,c.jsx)(t.code,{children:`:not(:defined)`}),` en attendant.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Pour :`}),` rien à maintenir.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Contre :`}),` le contenu d'un composant arrive après le JavaScript. Les marques qui en ont besoin sortent du socle.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Contre :`}),` l'import échoue quand même dans Node : une application Nuxt ne peut pas importer la marque dans un module universel.`]}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`option-b--lit-ssr-en-option-sous-un-contrat`,children:`Option B — Lit SSR en option, sous un contrat`}),`
`,(0,c.jsxs)(t.p,{children:[`Les composants respectent un contrat. Une application qui veut le rendu serveur installe `,(0,c.jsx)(t.code,{children:`@lit-labs/ssr`}),` et son intégration.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Pour :`}),` l'essai le montre proche : un correctif de build, et deux composants à corriger.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Pour :`}),` `,(0,c.jsx)(t.code,{children:`tagFor()`}),`, les templates statiques et les sous-classes de `,(0,c.jsx)(t.code,{children:`defineComponents()`}),` fonctionnent déjà.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Contre :`}),` `,(0,c.jsx)(t.code,{children:`@lit-labs/ssr`}),` est expérimental. Son API peut changer.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Contre :`}),` chaque instance répète ses styles dans le HTML.`]}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`option-c--des-composants-sans-shadow-dom-pour-le-rendu-serveur`,children:`Option C — Des composants sans shadow DOM pour le rendu serveur`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Contre :`}),` deux implémentations par composant. Les parts, les slots et les tokens sur `,(0,c.jsx)(t.code,{children:`:host`}),` disparaissent.`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:(0,c.jsx)(t.strong,{children:`Décision : B.`})}),`
`,(0,c.jsx)(t.p,{children:`Le contrat d'un composant :`}),`
`,(0,c.jsxs)(t.ol,{children:[`
`,(0,c.jsx)(t.li,{children:`Son module s'importe sans DOM.`}),`
`,(0,c.jsx)(t.li,{children:`Son premier rendu dépend de ses propriétés seulement, pas de ses enfants ni du focus.`}),`
`,(0,c.jsx)(t.li,{children:`Son contenu est lisible sans JavaScript.`}),`
`,(0,c.jsx)(t.li,{children:`Il s'hydrate sans erreur dans les trois moteurs.`}),`
`,(0,c.jsxs)(t.li,{children:[`Aucune entrée du socle n'importe `,(0,c.jsx)(t.code,{children:`@lit-labs/ssr`}),`.`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[`Un test rend chaque composant du catalogue avec `,(0,c.jsx)(t.code,{children:`@lit-labs/ssr`}),`, puis l'hydrate. Il échoue sur toute erreur d'hydratation.`]}),`
`,(0,c.jsx)(t.h2,{id:`d3--corrections-que-le-contrat-demande`,children:`D3 — Corrections que le contrat demande`}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Écart`}),(0,c.jsx)(`th`,{children:`Correction`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`new CSSStyleSheet()`}),` à l'import`]}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[`Le plugin compile la feuille en `,(0,c.jsx)(t.code,{children:`CSSResult`}),` (`,(0,c.jsx)(t.code,{children:`unsafeCSS`}),` de Lit). Lit la rend sur le serveur
et l'adopte dans le navigateur`]})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`withListbox`}),` lit les enfants avant le premier rendu`]}),(0,c.jsxs)(`td`,{children:[`La lecture passe après le premier rendu, dans `,(0,c.jsx)(t.code,{children:`firstUpdated()`})]})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`alert`}),` masque son message jusqu'à `,(0,c.jsx)(t.code,{children:`revealed`})]}),(0,c.jsx)(`td`,{children:`Un message rendu par le serveur est révélé d'emblée`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`icon`}),` rend vide sur le serveur`]}),(0,c.jsx)(`td`,{children:`Accepté : sa boîte garde sa taille, et l'icône arrive à l'hydratation`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Firefox avant 123 n'a pas le Declarative Shadow DOM`}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[`Le polyfill que cite la documentation de Lit, ou le plancher Popover API de l'`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0011-matrice-navigateurs--docs`,children:`ADR
0011`})]})})]})]})]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`L'import `,(0,c.jsx)(t.code,{children:`with { type: "css" }`}),` garde sa forme dans les sources. Son type devient celui que `,(0,c.jsx)(t.code,{children:`static styles`}),` accepte.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Essai : un composant dont la feuille est un `,(0,c.jsx)(t.code,{children:`unsafeCSS(…)`}),` s'importe dans Node sans préparation. `,(0,c.jsx)(t.code,{children:`@lit-labs/ssr`}),` rend ses styles.`]}),`
`,(0,c.jsx)(t.li,{children:`Un message déjà présent au chargement n'est pas annoncé par une région live. Le révéler d'emblée ne retire donc aucune annonce.`}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`récapitulatif`,children:`Récapitulatif`}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Décision`}),(0,c.jsx)(`th`,{children:`Choix`}),(0,c.jsx)(`th`,{children:`Pourquoi`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`D1 — Types pour Vue`}),(0,c.jsxs)(`td`,{children:[`Des types à gabarit dérivés du catalogue, dans une entrée `,(0,c.jsx)(t.code,{children:`./vue`})]}),(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`vue-tsc`}),` vérifie chaque balise, sans wrapper ni fichier généré`]})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`D2 — Rendu serveur`}),(0,c.jsx)(`td`,{children:`Lit SSR en option, sous un contrat testé`}),(0,c.jsx)(`td`,{children:`Les marques qui en ont besoin restent sur le socle ; les autres ne paient rien`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`D3 — Corrections`}),(0,c.jsxs)(`td`,{children:[`Feuilles en `,(0,c.jsx)(t.code,{children:`CSSResult`}),`, enfants lus après le premier rendu, alerte révélée`]}),(0,c.jsx)(`td`,{children:`L'import fonctionne dans Node, et 8 composants sur 8 s'hydratent`})]})]})]}),`
`,(0,c.jsxs)(t.p,{children:[`Cet ADR ne remplace aucune décision. Il précise l'ADR 0001 (D6) pour la sortie du plugin `,(0,c.jsx)(t.code,{children:`css-import-attributes`}),`.`]}),`
`,(0,c.jsx)(t.h2,{id:`conséquences`,children:`Conséquences`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Code :`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`packages/components/plugins/css-import-attributes.ts`}),` et `,(0,c.jsx)(t.code,{children:`src/css-modules.d.ts`}),` ;`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`packages/components/src/mixins/withListbox.ts`}),` et `,(0,c.jsx)(t.code,{children:`src/components/alert/alert.ts`}),` ;`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`packages/components/src/vue.ts`}),`, une entrée de types, et `,(0,c.jsx)(t.code,{children:`Catalog`}),` dans `,(0,c.jsx)(t.code,{children:`src/registry/catalog.ts`}),`.`]}),`
`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Exports :`}),` `,(0,c.jsx)(t.code,{children:`./vue`}),` dans `,(0,c.jsx)(t.code,{children:`@unicorne/components`}),`, avec `,(0,c.jsx)(t.code,{children:`vue`}),` en peer dependency optionnelle.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Tests :`}),` un projet Vitest `,(0,c.jsx)(t.code,{children:`ssr`}),` dans Node, et un test d'hydratation dans les trois moteurs. L'application Vue ajoute une faute de frappe que `,(0,c.jsx)(t.code,{children:`vue-tsc`}),` doit refuser.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Dépendances de développement :`}),` `,(0,c.jsx)(t.code,{children:`@lit-labs/ssr`}),` et `,(0,c.jsx)(t.code,{children:`@lit-labs/ssr-client`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Marques :`}),` une entrée `,(0,c.jsx)(t.code,{children:`./vue`}),`, et `,(0,c.jsx)(t.code,{children:`data-brand`}),` sur `,(0,c.jsx)(t.code,{children:`html`}),` (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0013-port%C3%A9es-de-marque-et-de-th%C3%A8me--docs`,children:`ADR 0013`}),`).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Documentation :`}),` le guide Vue, un guide « Rendre une marque sur le serveur », la référence des tokens et le skill `,(0,c.jsx)(t.code,{children:`lit-component`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`questions-ouvertes`,children:`Questions ouvertes`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Nuxt :`}),` `,(0,c.jsx)(t.code,{children:`nuxt-ssr-lit`}),` n'a pas été essayé. Le premier projet avec rendu serveur le valide, avec `,(0,c.jsx)(t.code,{children:`acme.define()`}),` asynchrone.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Styles répétés :`}),` 50 boutons pèsent 206 kB avant compression. Une page de liste mesure son HTML avant d'adopter le rendu serveur.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Icônes sur le serveur :`}),` une marque peut fournir le markup des icônes visibles au chargement (ADR 0005, D2).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Stabilité de Lit SSR :`}),` si le package sort de Lit Labs avec une autre API, le contrat reste, et l'intégration change.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[(0,c.jsx)(t.code,{children:`v-model`}),` sur d'autres propriétés :`]}),` Vue ne configure pas `,(0,c.jsx)(t.code,{children:`v-model`}),` pour un custom element.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`sources`,children:`Sources`}),`
`,(0,c.jsx)(t.p,{children:`Consultées le 16 novembre 2026.`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://vuejs.org/guide/extras/web-components.html`,rel:`nofollow`,children:`Vue and Web Components`}),` (Vue) : « the recommended way to enable type checking in SFC templates of Custom Elements that are not built with Vue ».`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://lit.dev/docs/ssr/overview/`,rel:`nofollow`,children:`Server-side rendering, overview`}),` (Lit) : « This package is part of the Lit Labs family of experimental packages », « Async component work is not supported ».`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://lit.dev/docs/ssr/authoring/`,rel:`nofollow`,children:`Authoring components for Lit SSR`}),` (Lit) : méthodes appelées sur le serveur.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`@lit-labs/ssr`}),` 4.1.0, `,(0,c.jsx)(t.code,{children:`@lit-labs/ssr-dom-shim`}),` 1.6.0, `,(0,c.jsx)(t.code,{children:`@lit-labs/ssr-client`}),` et `,(0,c.jsx)(t.code,{children:`lit`}),` 3.3.3, installés pour l'essai.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://web-platform-dx.github.io/web-features-explorer/features/declarative-shadow-dom/`,rel:`nofollow`,children:`Declarative shadow DOM`}),` (web-features explorer) : Chrome 111, Safari 16.4, Firefox 123.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://github.com/prashantpalikhe/nuxt-ssr-lit`,rel:`nofollow`,children:`nuxt-ssr-lit`}),` (communauté), version 2.0.0 : « A Nuxt3 module for server-side rendering and client-side hydration of Lit custom elements ».`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://registry.npmjs.org/@awesome.me/webawesome/latest`,rel:`nofollow`,children:`@awesome.me/webawesome`}),` (npm), version 3.14.0 : dépendances `,(0,c.jsx)(t.code,{children:`@lit-labs/ssr`}),` et `,(0,c.jsx)(t.code,{children:`@lit-labs/ssr-client`}),`, entrées `,(0,c.jsx)(t.code,{children:`./dist/ssr/*`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://designsystem.porsche.com/v4/developing/vue/advanced/`,rel:`nofollow`,children:`Porsche Design System, Vue`}),` (Porsche), version 4.10.1 : `,(0,c.jsx)(t.code,{children:`@porsche-design-system/components-vue`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),r(),i()})))()}l();export{s as default};