import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t}from"./chunk-W22LQPXL-2iraCNOQ.js";import{C as n,S as r,x as i,y as a}from"./iframe-Dk-EjHG6.js";function o(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,ul:`ul`,...n(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(a,{title:`Documentation/Guides/Ouvrir et fermer une modale`}),`
`,(0,c.jsx)(t.h1,{id:`ouvrir-et-fermer-une-modale`,children:`Ouvrir et fermer une modale`}),`
`,(0,c.jsxs)(t.p,{children:[`Ce guide ouvre une modale depuis un bouton, puis depuis le script, et réagit à sa fermeture. Les exemples utilisent le préfixe `,(0,c.jsx)(t.code,{children:`u`}),`. Une marque utilise le sien : `,(0,c.jsx)(t.code,{children:`acme-modal`}),`, `,(0,c.jsx)(t.code,{children:`acme-button`}),`.`]}),`
`,(0,c.jsxs)(t.p,{children:[`L'API complète est dans la page du composant, Components/Modal. Les raisons de ces choix sont dans l'`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0008-commandes-et-modale--docs`,children:`ADR 0008`}),`.`]}),`
`,(0,c.jsx)(t.h2,{id:`ouvrir-la-modale-depuis-un-bouton`,children:`Ouvrir la modale depuis un bouton`}),`
`,(0,c.jsxs)(t.ol,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Donnez un `,(0,c.jsx)(t.code,{children:`id`}),` à la modale.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Donnez au bouton `,(0,c.jsx)(t.code,{children:`commandfor`}),`, avec cet `,(0,c.jsx)(t.code,{children:`id`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Donnez au bouton `,(0,c.jsx)(t.code,{children:`command="--show-modal"`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-html`,children:`<u-button commandfor="profile" command="--show-modal">Modifier le profil</u-button>

<u-modal id="profile" label="Modifier le profil">
  <p>Contenu de la modale</p>
</u-modal>
`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Un `,(0,c.jsx)(t.code,{children:`<button>`}),` natif prend les mêmes attributs : `,(0,c.jsx)(t.code,{children:`<button type="button" commandfor="profile" command="--show-modal">`}),`.`]}),`
`,(0,c.jsx)(t.li,{children:`Le bouton et la modale sont dans le même arbre : le document, ou le même shadow root.`}),`
`,(0,c.jsxs)(t.li,{children:[`Hors de cet arbre, passez la modale à la propriété `,(0,c.jsx)(t.code,{children:`commandForElement`}),` du bouton.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Dans les navigateurs sans Invoker Commands, le socle charge un polyfill. L'application n'a rien à faire (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-r%C3%A9f%C3%A9rence-support-navigateurs--docs`,children:`Support navigateurs`}),`).`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`fermer-la-modale-avec-une-réponse`,children:`Fermer la modale avec une réponse`}),`
`,(0,c.jsxs)(t.ol,{children:[`
`,(0,c.jsx)(t.li,{children:`Ajoutez dans la modale un bouton par réponse.`}),`
`,(0,c.jsxs)(t.li,{children:[`Donnez à chaque bouton `,(0,c.jsx)(t.code,{children:`commandfor`}),`, `,(0,c.jsx)(t.code,{children:`command="--close"`}),` et une `,(0,c.jsx)(t.code,{children:`value`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Placez `,(0,c.jsx)(t.code,{children:`autofocus`}),` sur la réponse sans risque.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Lisez la réponse dans `,(0,c.jsx)(t.code,{children:`value`}),` de l'événement `,(0,c.jsx)(t.code,{children:`u-close`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-html`,children:`<u-button commandfor="delete" command="--show-modal" variant="danger">Supprimer</u-button>

<u-modal id="delete" label="Supprimer le fichier ?">
  <p>Le fichier est supprimé définitivement.</p>
  <u-button commandfor="delete" command="--close" value="cancel" variant="secondary" autofocus>
    Annuler
  </u-button>
  <u-button commandfor="delete" command="--close" value="delete" variant="danger">
    Supprimer
  </u-button>
</u-modal>
`})}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-js`,children:`document.querySelector("#delete").addEventListener("u-close", (event) => {
  if (event.value === "delete") {
    deleteFile();
  }
});
`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`La propriété `,(0,c.jsx)(t.code,{children:`returnValue`}),` de la modale contient la même réponse.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Échap, le clic extérieur et le bouton de fermeture ferment sans réponse : `,(0,c.jsx)(t.code,{children:`value`}),` est vide.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Sans `,(0,c.jsx)(t.code,{children:`autofocus`}),` dans le contenu, le bouton de fermeture reçoit le focus.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Le bouton de fermeture affiche une icône. Traduisez son nom accessible avec `,(0,c.jsx)(t.code,{children:`close-label`}),` : `,(0,c.jsx)(t.code,{children:`<u-modal close-label="Fermer">`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`ouvrir-et-fermer-la-modale-depuis-le-script`,children:`Ouvrir et fermer la modale depuis le script`}),`
`,(0,c.jsxs)(t.ol,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Appelez `,(0,c.jsx)(t.code,{children:`showModal()`}),` pour ouvrir la modale.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Appelez `,(0,c.jsx)(t.code,{children:`close()`}),` pour la fermer, avec une réponse si besoin.`]}),`
`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-js`,children:`const modal = document.querySelector("#profile");

modal.showModal();
modal.close("saved");
`})}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Script`}),(0,c.jsx)(`th`,{children:`Commande`}),(0,c.jsx)(`th`,{children:`Effet`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`showModal()`}),`, `,(0,c.jsx)(t.code,{children:`open = true`})]}),(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`--show-modal`})}),(0,c.jsx)(`td`,{children:`Ouvre la modale`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`close(réponse)`}),`, `,(0,c.jsx)(t.code,{children:`open = false`})]}),(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`--close`})}),(0,c.jsxs)(`td`,{children:[`Ferme la modale, puis émet `,(0,c.jsx)(t.code,{children:`u-close`})]})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`requestClose(réponse)`})}),(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`--request-close`})}),(0,c.jsxs)(`td`,{children:[`Émet `,(0,c.jsx)(t.code,{children:`u-cancel`}),`, puis ferme la modale si personne ne l'annule`]})]})]})]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`open`}),` suit l'état réel : il passe à `,(0,c.jsx)(t.code,{children:`false`}),` quand l'utilisateur ferme la modale.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`u-close`}),` part après la transition de sortie.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`ouvrir-la-modale-dans-une-application-vue`,children:`Ouvrir la modale dans une application Vue`}),`
`,(0,c.jsxs)(t.ol,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Donnez une `,(0,c.jsx)(t.code,{children:`ref`}),` à la modale.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Appelez `,(0,c.jsx)(t.code,{children:`showModal()`}),` sur cette `,(0,c.jsx)(t.code,{children:`ref`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-vue`,children:`<script setup lang="ts">
import { ref } from "vue";
import type { Modal, ModalCloseEvent } from "@acme/design-system";

const profile = ref<Modal>();

function onClose(event: ModalCloseEvent) {
  if (event.value === "saved") {
    // …
  }
}
<\/script>

<template>
  <acme-button @click="profile?.showModal()">Modifier le profil</acme-button>
  <acme-modal ref="profile" label="Modifier le profil" @u-close="onClose">…</acme-modal>
</template>
`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Les attributs `,(0,c.jsx)(t.code,{children:`commandfor`}),` et `,(0,c.jsx)(t.code,{children:`command`}),` fonctionnent aussi dans un template Vue.`]}),`
`,(0,c.jsxs)(t.li,{children:[`La configuration de Vue pour les composants d'une marque est dans `,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-guides-utiliser-une-marque-dans-une-application-vue--docs`,children:`Utiliser une marque dans une application Vue`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`garder-la-modale-ouverte`,children:`Garder la modale ouverte`}),`
`,(0,c.jsx)(t.p,{children:`Un formulaire avec des modifications non enregistrées garde la modale ouverte.`}),`
`,(0,c.jsxs)(t.ol,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Écoutez `,(0,c.jsx)(t.code,{children:`u-cancel`}),` sur la modale.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Appelez `,(0,c.jsx)(t.code,{children:`event.preventDefault()`}),` tant que le formulaire a des modifications.`]}),`
`,(0,c.jsx)(t.li,{children:`Affichez un message qui dit pourquoi la modale reste ouverte.`}),`
`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-js`,children:`modal.addEventListener("u-cancel", (event) => {
  if (form.dataset.dirty === "true") {
    event.preventDefault();
    message.hidden = false;
  }
});
`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Le bouton de fermeture, Échap, le clic extérieur et `,(0,c.jsx)(t.code,{children:`requestClose()`}),` émettent `,(0,c.jsx)(t.code,{children:`u-cancel`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`event.reason`}),` dit sa cause : `,(0,c.jsx)(t.code,{children:`close-press`}),`, `,(0,c.jsx)(t.code,{children:`escape-key`}),`, `,(0,c.jsx)(t.code,{children:`outside-press`}),`, `,(0,c.jsx)(t.code,{children:`back`}),` ou `,(0,c.jsx)(t.code,{children:`imperative`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`back`}),` est une demande de fermeture du système sans Échap : le bouton ou le geste retour d'Android.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`requestClose()`}),` et la commande `,(0,c.jsx)(t.code,{children:`--request-close`}),` ont la cause `,(0,c.jsx)(t.code,{children:`imperative`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`close()`}),` et `,(0,c.jsx)(t.code,{children:`--close`}),` ferment sans `,(0,c.jsx)(t.code,{children:`u-cancel`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Échap pressé deux fois sans autre interaction force la fermeture : `,(0,c.jsx)(t.code,{children:`event.cancelable`}),` vaut alors `,(0,c.jsx)(t.code,{children:`false`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`choisir-ce-qui-ferme-la-modale`,children:`Choisir ce qui ferme la modale`}),`
`,(0,c.jsxs)(t.ol,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Donnez à la modale l'attribut `,(0,c.jsx)(t.code,{children:`closedby`}),`.`]}),`
`]}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:(0,c.jsx)(t.code,{children:`closedby`})}),(0,c.jsx)(`th`,{children:`Ferment la modale`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`closerequest`}),` (défaut)`]}),(0,c.jsx)(`td`,{children:`Échap, le geste retour, le bouton de fermeture, les commandes, les méthodes`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`any`})}),(0,c.jsx)(`td`,{children:`La même liste, et un clic à l'extérieur`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`none`})}),(0,c.jsx)(`td`,{children:`Le bouton de fermeture, les commandes, les méthodes`})]})]})]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`La modale gère elle-même le clic extérieur, dans tous les navigateurs : elle en connaît ainsi la cause. Son `,(0,c.jsx)(t.code,{children:`<dialog>`}),` porte `,(0,c.jsx)(t.code,{children:`closedby="closerequest"`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Safari n'a pas `,(0,c.jsx)(t.code,{children:`closedby`}),` : la modale y gère aussi `,(0,c.jsx)(t.code,{children:`none`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`changer-lanimation`,children:`Changer l'animation`}),`
`,(0,c.jsxs)(t.ol,{children:[`
`,(0,c.jsx)(t.li,{children:`Posez les tokens de la modale sur sa balise, dans la feuille de l'application.`}),`
`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-css`,children:`u-modal {
  --u-modal-scale-closed: 1; /* un fondu seul */
  --u-modal-transition-duration: var(--u-motion-duration-fast);
}
`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`En mouvement réduit, la modale apparaît et disparaît sans transition.`}),`
`,(0,c.jsx)(t.li,{children:`Les tokens de la modale sont dans la page du composant, Components/Modal.`}),`
`]})]})}function s(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),r(),i()})))()}l();export{s as default};