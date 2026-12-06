import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t}from"./chunk-W22LQPXL-2iraCNOQ.js";import{C as n,S as r,x as i,y as a}from"./iframe-Dk-EjHG6.js";function o(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...n(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(a,{title:`Documentation/Guides/Utiliser une marque dans une application Vue`}),`
`,(0,c.jsx)(t.h1,{id:`utiliser-une-marque-dans-une-application-vue`,children:`Utiliser une marque dans une application Vue`}),`
`,(0,c.jsxs)(t.p,{children:[`Ce guide utilise les composants d'une marque dans une application Vue 3, formulaires compris. La marque est déjà créée (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-guides-cr%C3%A9er-un-design-system-de-marque--docs`,children:`Créer un design system de marque`}),`).`]}),`
`,(0,c.jsxs)(t.p,{children:[`L'exemple complet est `,(0,c.jsx)(t.code,{children:`examples/acme-vue-app`}),` : un formulaire d'inscription sur ACME. Les extraits de ce guide en sont tirés, simplifiés.`]}),`
`,(0,c.jsx)(t.h2,{id:`prérequis`,children:`Prérequis`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Node 26 et npm 11.12, ou une version plus récente.`}),`
`,(0,c.jsxs)(t.li,{children:[`L'archive de la marque et celles du socle. À la racine du dépôt, `,(0,c.jsx)(t.code,{children:`npm run example`}),` les crée dans `,(0,c.jsx)(t.code,{children:`examples/acme-vue-app/.base`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`1-déclarez-les-dépendances`,children:`1. Déclarez les dépendances`}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-json`,children:`{
  "dependencies": {
    "@acme/design-system": "file:.base/acme-design-system-0.0.0.tgz",
    "lit": "^3.3.3",
    "vue": "^3.5.45"
  },
  "devDependencies": {
    "@vitejs/plugin-vue": "^6.0.11",
    "typescript": "~6.0.3",
    "vite": "^8.3.8",
    "vue-tsc": "^3.3.14"
  }
}
`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`L'application dépend de la marque seule. La marque republie le socle.`}),`
`,(0,c.jsx)(t.li,{children:`Lit est une peer dependency de la marque : l'application l'installe.`}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`vue-tsc`}),` utilise l'API JavaScript de TypeScript. TypeScript 7 n'en a pas : installez TypeScript 6.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Le socle et ACME ne sont pas publiés. Dans l'exemple, `,(0,c.jsx)(t.code,{children:`overrides`}),` fait pointer les dépendances d'ACME vers les archives du socle.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`2-déclarez-les-custom-elements-à-vue`,children:`2. Déclarez les custom elements à Vue`}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-ts`,children:`// vite.config.ts
import { acme } from "@acme/design-system";

export default defineConfig({
  plugins: [
    vue({
      template: {
        compilerOptions: { isCustomElement: acme.isCustomElement },
      },
    }),
  ],
});
`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`acme.isCustomElement`}),` reconnaît les balises de la marque à son préfixe.`]}),`
`,(0,c.jsx)(t.li,{children:`Vue rend ces balises comme des éléments du DOM. Il ne cherche pas de composant Vue de ce nom.`}),`
`,(0,c.jsx)(t.li,{children:`Vue écrit une propriété quand l'élément l'a, un attribut sinon.`}),`
`,(0,c.jsxs)(t.li,{children:[`Vue compile `,(0,c.jsx)(t.code,{children:`v-model`}),` sur un custom element comme sur un `,(0,c.jsx)(t.code,{children:`<input>`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-ts`,children:`// src/env.d.ts
/// <reference types="@acme/design-system/vue" />
`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Cette référence donne à `,(0,c.jsx)(t.code,{children:`vue-tsc`}),` les propriétés et les événements de chaque balise de la marque.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`vue-tsc`}),` refuse alors une valeur du mauvais type : `,(0,c.jsx)(t.code,{children:`:required="'oui'"`}),`, ou `,(0,c.jsx)(t.code,{children:`rows="4"`}),` au lieu de `,(0,c.jsx)(t.code,{children:`:rows="4"`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-html`,children:`<!-- index.html -->
<html lang="fr" data-brand="acme"></html>
`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`data-brand`}),` applique le thème de la marque à la page. Sans lui, la page affiche le socle.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`3-enregistrez-les-composants-avant-de-monter-lapplication`,children:`3. Enregistrez les composants avant de monter l'application`}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-ts`,children:`// src/main.ts
import "@acme/design-system/styles.css";
import { acme, Alert, Autocomplete, Button, Textarea, TextField } from "@acme/design-system";
import { createApp } from "vue";
import App from "./App.vue";

await acme.define(TextField, Textarea, Autocomplete, Button, Alert);

createApp(App).mount("#app");
`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Importez la feuille de la marque : les couches et les tokens du socle, puis le thème de la marque.`}),`
`,(0,c.jsx)(t.li,{children:`Enregistrez seulement les composants que l'application utilise. Elle télécharge ces composants et ce qu'ils rendent, rien d'autre.`}),`
`,(0,c.jsxs)(t.li,{children:[`Montez l'application après `,(0,c.jsx)(t.code,{children:`define()`}),`. Les balises sont alors définies, et Vue écrit leurs propriétés.`]}),`
`]}),`
`,(0,c.jsxs)(t.h2,{id:`4-liez-chaque-champ-avec-v-model`,children:[`4. Liez chaque champ avec `,(0,c.jsx)(t.code,{children:`v-model`})]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-vue`,children:`<acme-text-field
  v-model.trim="account.name"
  label="Nom"
  name="name"
  autocomplete="name"
  required
  error-message="Saisissez votre nom."
></acme-text-field>
`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`v-model`}),` écrit la propriété `,(0,c.jsx)(t.code,{children:`value`}),` et écoute l'événement `,(0,c.jsx)(t.code,{children:`input`}),` du champ. `,(0,c.jsx)(t.code,{children:`v-model.lazy`}),` écoute `,(0,c.jsx)(t.code,{children:`change`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`v-model.trim`}),` écoute aussi `,(0,c.jsx)(t.code,{children:`change`}),`. Le champ émet `,(0,c.jsx)(t.code,{children:`change`}),` quand l'utilisateur quitte le champ après une modification.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Donnez `,(0,c.jsx)(t.code,{children:`name`}),` à chaque champ : le formulaire soumet la valeur sous ce nom.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Écrivez `,(0,c.jsx)(t.code,{children:`error-message`}),` dans la langue de la page. Le message du navigateur est dans la langue du navigateur.`]}),`
`,(0,c.jsxs)(t.li,{children:[`La marque donne `,(0,c.jsx)(t.code,{children:`error-label`}),` par défaut, dans sa langue (`,(0,c.jsx)(t.code,{children:`labels`}),` de `,(0,c.jsx)(t.code,{children:`designSystem()`}),`).`]}),`
`,(0,c.jsxs)(t.li,{children:[`Entrée dans un champ d'une ligne soumet le formulaire, comme dans un `,(0,c.jsx)(t.code,{children:`<input>`}),` natif.`]}),`
`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-vue`,children:`<acme-textarea
  v-model="account.bio"
  label="Présentation (facultatif)"
  name="bio"
  :maxlength="BIO_MAX"
  :hint="bioHint"
></acme-textarea>
`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`acme-textarea`}),` se lie par `,(0,c.jsx)(t.code,{children:`v-model`}),` comme `,(0,c.jsx)(t.code,{children:`acme-text-field`}),`. Les deux champs partagent le libellé, l'indice, l'erreur et le comportement dans le formulaire.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`:hint`}),` lie une propriété au modèle. Ici, l'indice donne le nombre de caractères restants.`]}),`
`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-vue`,children:`<acme-autocomplete
  v-model="account.city"
  label="Ville (facultatif)"
  name="city"
  :options="cities"
></acme-autocomplete>
`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`:options`}),` écrit la propriété `,(0,c.jsx)(t.code,{children:`options`}),` : un tableau `,(0,c.jsx)(t.code,{children:`{ value, label?, disabled? }`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`acme-autocomplete`}),` se lie par `,(0,c.jsx)(t.code,{children:`v-model`}),` comme `,(0,c.jsx)(t.code,{children:`acme-text-field`}),`. Une suggestion choisie émet `,(0,c.jsx)(t.code,{children:`input`}),` et `,(0,c.jsx)(t.code,{children:`change`}),`, comme une saisie.`]}),`
`,(0,c.jsx)(t.li,{children:`Sa valeur est le texte saisi : l'utilisateur choisit une suggestion ou en tape une autre.`}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[`Les attributs et l'affichage des erreurs sont décrits dans la documentation du `,(0,c.jsx)(t.a,{href:`?path=/docs/components-text-field--docs`,children:`champ texte`}),`, de la `,(0,c.jsx)(t.a,{href:`?path=/docs/components-textarea--docs`,children:`zone de texte`}),` et de l'`,(0,c.jsx)(t.a,{href:`?path=/docs/components-autocomplete--docs`,children:`autocomplete`}),`.`]}),`
`,(0,c.jsx)(t.h2,{id:`5-gérez-la-soumission-et-le-reset`,children:`5. Gérez la soumission et le reset`}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-vue`,children:`<form @submit.prevent="submit" @reset="reset">
  <!-- les champs -->
  <acme-button type="submit">Créer le compte</acme-button>
  <acme-button type="reset" variant="secondary">Effacer</acme-button>
</form>
`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Le navigateur bloque la soumission tant qu'un champ est invalide. Il met le focus sur le premier champ invalide.`}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`submit`}),` reçoit donc des valeurs valides. Lisez-les dans le modèle, ou dans `,(0,c.jsx)(t.code,{children:`new FormData(form)`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Le reset vide les champs sans émettre `,(0,c.jsx)(t.code,{children:`input`}),`, comme pour un `,(0,c.jsx)(t.code,{children:`<input>`}),` natif. Remettez le modèle à zéro dans le gestionnaire de `,(0,c.jsx)(t.code,{children:`reset`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`6-ajoutez-une-vérification-de-lapplication`,children:`6. Ajoutez une vérification de l'application`}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-ts`,children:`import type { TextField } from "@acme/design-system";

const usernameField = useTemplateRef<TextField>("username");

watch(
  () => account.username,
  (username) =>
    usernameField.value?.setCustomValidity(
      TAKEN.includes(username) ? "Cet identifiant est déjà pris : choisissez-en un autre." : "",
    ),
);
`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Donnez `,(0,c.jsx)(t.code,{children:`ref="username"`}),` au champ.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`setCustomValidity()`}),` rend le champ invalide, avec ce message. Le message vide le rend valide.`]}),`
`,(0,c.jsx)(t.li,{children:`Le champ affiche ce message comme celui du navigateur, et bloque la soumission.`}),`
`,(0,c.jsxs)(t.li,{children:[`Le type `,(0,c.jsx)(t.code,{children:`TextField`}),` vient de la marque : `,(0,c.jsx)(t.code,{children:`vue-tsc`}),` vérifie la ref.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`7-écrivez-une-liste`,children:`7. Écrivez une liste`}),`
`,(0,c.jsxs)(t.p,{children:[`La page `,(0,c.jsx)(t.code,{children:`requests.html`}),` de l'exemple liste des demandes : des filtres, un tableau trié et sélectionnable, une pagination et un tiroir d'édition (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0033-retours-d-un-%C3%A9cran-d-application--docs`,children:`ADR 0033`}),`).`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-vue`,children:`<acme-table
  label="Demandes"
  selectable
  :sort-key="sort.key"
  :sort-direction="sort.direction"
  :values="selection"
  @u-sort="onSort"
  @change="onSelect"
>
  <acme-table-row slot="head">
    <acme-table-header-cell sort-key="amount" align="end">Montant</acme-table-header-cell>
  </acme-table-row>
  <acme-table-row v-for="request in shown" :key="request.id" :value="request.id">
    <acme-table-cell align="end">{{ request.amount }}</acme-table-cell>
  </acme-table-row>
</acme-table>
`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`acme.define(Table)`}),` enregistre aussi les lignes et les cellules. `,(0,c.jsx)(t.code,{children:`Stepper`}),` enregistre ses étapes, `,(0,c.jsx)(t.code,{children:`TagGroup`}),` ses tags.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`u-sort`}),` donne la clé et le sens. L'application trie ses données avec `,(0,c.jsx)(t.code,{children:`sortRows()`}),`, puis Vue rend les lignes.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`change`}),` du tableau donne la sélection dans `,(0,c.jsx)(t.code,{children:`values`}),`. Elle garde les lignes des autres pages. Vérifiez que `,(0,c.jsx)(t.code,{children:`event.target`}),` est le tableau : un contrôle d'une cellule émet aussi `,(0,c.jsx)(t.code,{children:`change`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Un attribut nombre s'écrit sans `,(0,c.jsx)(t.code,{children:`:`}),` : `,(0,c.jsx)(t.code,{children:`<acme-table-cell colspan="7">`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Un bouton par ligne a un nom propre à sa ligne. Ajoutez le reste en texte caché, l'espace hors du `,(0,c.jsx)(t.code,{children:`<span>`}),` : Vue retire l'espace au début d'un élément.`]}),`
`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-vue`,children:`<acme-button
  @click="edit(request)"
>Modifier <span class="visually-hidden">{{ request.id }}</span></acme-button>
`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Une option « Tous » de valeur `,(0,c.jsx)(t.code,{children:`""`}),` vaut « rien de choisi » dans un `,(0,c.jsx)(t.code,{children:`select`}),`. Donnez au champ un `,(0,c.jsx)(t.code,{children:`placeholder`}),` qui l'affiche : `,(0,c.jsx)(t.code,{children:`placeholder="Tous les états"`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`toggle-button`}),` émet `,(0,c.jsx)(t.code,{children:`change`}),` : lisez `,(0,c.jsx)(t.code,{children:`pressed`}),` dans `,(0,c.jsx)(t.code,{children:`$event.target`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`acme-page`}),` donne le cadre : `,(0,c.jsx)(t.code,{children:`slot="banner"`}),`, `,(0,c.jsx)(t.code,{children:`slot="header"`}),`, `,(0,c.jsx)(t.code,{children:`slot="navigation"`}),`, `,(0,c.jsx)(t.code,{children:`slot="footer"`}),`, et le contenu (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0034-structure-de-page--docs`,children:`ADR 0034`}),`). Après la fermeture d'un `,(0,c.jsx)(t.code,{children:`acme-notice`}),`, appelez `,(0,c.jsx)(t.code,{children:`focusContent()`}),` de la page, par une ref.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`vue-tsc`}),` 3.3 lit mal le template après un attribut qui contient `,(0,c.jsx)(t.code,{children:`//`}),`, sur une balise de la marque. Les expressions suivantes échouent, comme si elles étaient des refs (« Property 'value' does not exist »). Écrivez l'URL dans le script, et liez-la : `,(0,c.jsx)(t.code,{children:`:href="HELP_URL"`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`8-vérifiez`,children:`8. Vérifiez`}),`
`,(0,c.jsxs)(t.p,{children:[`À la racine du dépôt, lancez `,(0,c.jsx)(t.code,{children:`npm run example`}),`. Après ACME, la commande installe l'application, vérifie ses types avec `,(0,c.jsx)(t.code,{children:`vue-tsc`}),`, la construit et la teste dans Chromium. Le test vérifie que :`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`vue-tsc`}),` vérifie les propriétés et les événements des balises `,(0,c.jsx)(t.code,{children:`acme-`}),`, et refuse trois fautes de `,(0,c.jsx)(t.code,{children:`src/TypeCheck.vue`}),` ;`]}),`
`,(0,c.jsxs)(t.li,{children:[`l'application enregistre seulement les composants qu'elle utilise, sous le préfixe `,(0,c.jsx)(t.code,{children:`acme`}),` ;`]}),`
`,(0,c.jsx)(t.li,{children:`aucune erreur ne s'affiche avant une interaction ;`}),`
`,(0,c.jsx)(t.li,{children:`un formulaire invalide n'est pas soumis : les erreurs s'affichent, et le premier champ a le focus ;`}),`
`,(0,c.jsx)(t.li,{children:`l'icône d'erreur se télécharge avec la première erreur ;`}),`
`,(0,c.jsx)(t.li,{children:`la saisie met à jour le modèle, et le modèle met à jour les champs ;`}),`
`,(0,c.jsx)(t.li,{children:`les lignes saisies dans la zone de texte arrivent dans le modèle, et son indice suit le modèle ;`}),`
`,(0,c.jsx)(t.li,{children:`l'autocomplete propose les villes qui correspondent au texte, et la suggestion choisie arrive dans le modèle ;`}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`v-model.trim`}),` nettoie la valeur quand l'utilisateur quitte le champ ;`]}),`
`,(0,c.jsxs)(t.li,{children:[`le message de `,(0,c.jsx)(t.code,{children:`setCustomValidity()`}),` s'affiche ;`]}),`
`,(0,c.jsx)(t.li,{children:`un formulaire valide soumet les valeurs des champs ;`}),`
`,(0,c.jsx)(t.li,{children:`le reset vide les champs et le modèle ;`}),`
`,(0,c.jsx)(t.li,{children:`sur la page des demandes : le tri, la sélection sur deux pages, le bouton réactivé, les filtres et leurs tags, la ligne de détail, l'enregistrement dans le tiroir, puis le focus rendu au bouton qui l'a ouvert.`}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[`Pour essayer les deux pages dans un navigateur, lancez `,(0,c.jsx)(t.code,{children:`npm run dev`}),` dans `,(0,c.jsx)(t.code,{children:`examples/acme-vue-app`}),`, après `,(0,c.jsx)(t.code,{children:`npm run example`}),`.`]})]})}function s(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),r(),i()})))()}l();export{s as default};