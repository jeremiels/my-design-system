import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t}from"./chunk-W22LQPXL-2iraCNOQ.js";import{C as n,S as r,x as i,y as a}from"./iframe-Dk-EjHG6.js";function o(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...n(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(a,{title:`Documentation/Premiers pas`}),`
`,(0,c.jsx)(t.h1,{id:`premiers-pas`,children:`Premiers pas`}),`
`,(0,c.jsx)(t.p,{children:`Dans ce tutoriel, vous affichez des composants du socle dans une application Vite. Vous changez ensuite un token, puis le thème. Comptez dix minutes.`}),`
`,(0,c.jsxs)(t.p,{children:[`Le socle n'est pas publié. L'application installe ses trois packages depuis les archives que produit `,(0,c.jsx)(t.code,{children:`npm pack`}),`, comme le ferait un registre.`]}),`
`,(0,c.jsx)(t.h2,{id:`prérequis`,children:`Prérequis`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Node 26 et npm 11.12, ou une version plus récente.`}),`
`,(0,c.jsxs)(t.li,{children:[`Ce dépôt, avec ses dépendances installées (`,(0,c.jsx)(t.code,{children:`npm install`}),`).`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`1-empaquetez-le-socle`,children:`1. Empaquetez le socle`}),`
`,(0,c.jsx)(t.p,{children:`À la racine du dépôt, lancez :`}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-sh`,children:`npm run build
npm pack -w @unicorne/tokens -w @unicorne/icons -w @unicorne/components
`})}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`npm pack`}),` crée trois archives :`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`unicorne-tokens-0.0.0.tgz`}),` : les tokens, pour toutes les plateformes ;`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`unicorne-icons-0.0.0.tgz`}),` : les icônes ;`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`unicorne-components-0.0.0.tgz`}),` : les composants web.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`2-créez-lapplication`,children:`2. Créez l'application`}),`
`,(0,c.jsx)(t.p,{children:`À côté du dépôt, créez un dossier et installez Vite, Lit et le socle :`}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-sh`,children:`mkdir mon-app && cd mon-app
npm init -y
npm pkg set type=module
npm install vite lit ../my-design-system/unicorne-tokens-0.0.0.tgz ../my-design-system/unicorne-icons-0.0.0.tgz ../my-design-system/unicorne-components-0.0.0.tgz
`})}),`
`,(0,c.jsxs)(t.p,{children:[`Lit, `,(0,c.jsx)(t.code,{children:`@unicorne/tokens`}),` et `,(0,c.jsx)(t.code,{children:`@unicorne/icons`}),` sont des peer dependencies de `,(0,c.jsx)(t.code,{children:`@unicorne/components`}),` : l'application les installe une seule fois.`]}),`
`,(0,c.jsx)(t.h2,{id:`3-chargez-les-styles-et-enregistrez-les-composants`,children:`3. Chargez les styles et enregistrez les composants`}),`
`,(0,c.jsxs)(t.p,{children:[`Créez `,(0,c.jsx)(t.code,{children:`main.js`}),` :`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-js`,children:`import "@unicorne/components/styles.css";
import "@unicorne/tokens/tokens.css";
import "@unicorne/components/define";
`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`styles.css`}),` déclare les couches de cascade du socle.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`tokens.css`}),` contient les valeurs des tokens. Sans cette feuille, les composants s'affichent sans couleurs ni espacements.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`define`}),` enregistre tout le catalogue avec le préfixe `,(0,c.jsx)(t.code,{children:`u`}),` : `,(0,c.jsx)(t.code,{children:`u-button`}),`, `,(0,c.jsx)(t.code,{children:`u-modal`}),`…`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`4-affichez-des-composants`,children:`4. Affichez des composants`}),`
`,(0,c.jsxs)(t.p,{children:[`Créez `,(0,c.jsx)(t.code,{children:`index.html`}),` :`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-html`,children:`<!doctype html>
<html lang="fr">
  <head>
    <meta charset="UTF-8" />
    <meta name="color-scheme" content="light dark" />
    <title>Mon app</title>
    <script type="module" src="./main.js"><\/script>
  </head>
  <body>
    <u-button>Enregistrer</u-button>
    <u-button variant="danger">Supprimer</u-button>

    <u-button commandfor="confirm" command="--show-modal">Ouvrir la modale</u-button>
    <u-modal id="confirm" label="Confirmation">
      <p>Voulez-vous continuer ?</p>
    </u-modal>

    <u-alert variant="success">Modifications enregistrées.</u-alert>
  </body>
</html>
`})}),`
`,(0,c.jsx)(t.p,{children:`Lancez le serveur de développement :`}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-sh`,children:`npx vite
`})}),`
`,(0,c.jsxs)(t.p,{children:[`Ouvrez l'adresse affichée (`,(0,c.jsx)(t.code,{children:`http://localhost:5173`}),`). Vous voyez deux boutons, bleu et rouge, un troisième bouton qui ouvre la modale, et une alerte verte avec son icône.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`L'attribut `,(0,c.jsx)(t.code,{children:`variant`}),` choisit la couleur du bouton.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Les attributs `,(0,c.jsx)(t.code,{children:`commandfor`}),` et `,(0,c.jsx)(t.code,{children:`command`}),` du troisième bouton ouvrent la modale, sans script.`]}),`
`,(0,c.jsxs)(t.li,{children:[`L'attribut `,(0,c.jsx)(t.code,{children:`label`}),` donne son nom accessible à la modale.`]}),`
`,(0,c.jsx)(t.li,{children:`L'alerte affiche l'icône de sa variante. Le navigateur télécharge seulement le module de cette icône, pas tout le set.`}),`
`,(0,c.jsxs)(t.li,{children:[`La balise `,(0,c.jsx)(t.code,{children:`meta`}),` `,(0,c.jsx)(t.code,{children:`color-scheme`}),` annonce les thèmes clair et sombre au navigateur, avant le chargement des feuilles.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`5-réagissez-à-la-fermeture-de-la-modale`,children:`5. Réagissez à la fermeture de la modale`}),`
`,(0,c.jsxs)(t.p,{children:[`Ajoutez à `,(0,c.jsx)(t.code,{children:`main.js`}),` :`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-js`,children:`document.querySelector("u-modal").addEventListener("u-close", () => {
  console.log("Modale fermée");
});
`})}),`
`,(0,c.jsxs)(t.p,{children:[`Ouvrez la modale, puis fermez-la avec Échap ou avec son bouton de fermeture. La console affiche « Modale fermée ». Les autres façons d'ouvrir et de fermer la modale sont dans `,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-guides-ouvrir-et-fermer-une-modale--docs`,children:`Ouvrir et fermer une modale`}),`.`]}),`
`,(0,c.jsx)(t.h2,{id:`6-changez-un-token`,children:`6. Changez un token`}),`
`,(0,c.jsxs)(t.p,{children:[`Créez `,(0,c.jsx)(t.code,{children:`style.css`}),` :`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-css`,children:`u-button {
  --u-button-border-radius: 0;
}
`})}),`
`,(0,c.jsxs)(t.p,{children:[`Importez-la à la fin de `,(0,c.jsx)(t.code,{children:`main.js`}),` :`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-js`,children:`import "./style.css";
`})}),`
`,(0,c.jsx)(t.p,{children:`Les boutons perdent leurs coins arrondis. Un token posé sur l'hôte s'applique à toutes les variantes du composant.`}),`
`,(0,c.jsx)(t.h2,{id:`7-passez-en-thème-sombre`,children:`7. Passez en thème sombre`}),`
`,(0,c.jsxs)(t.p,{children:[`Ajoutez `,(0,c.jsx)(t.code,{children:`data-theme="dark"`}),` à la balise `,(0,c.jsx)(t.code,{children:`<html>`}),` :`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-html`,children:`<html lang="fr" data-theme="dark"></html>
`})}),`
`,(0,c.jsx)(t.p,{children:`Les couleurs des boutons s'éclaircissent. Le fond de la page passe en sombre. Sans cet attribut, le thème suit la préférence du système.`}),`
`,(0,c.jsxs)(t.p,{children:[`Le même attribut sur un conteneur change le thème d'une zone de la page : `,(0,c.jsx)(t.code,{children:`<nav data-theme="dark">`}),`.`]}),`
`,(0,c.jsx)(t.h2,{id:`et-ensuite`,children:`Et ensuite`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Les attributs, slots, parts, tokens et événements de chaque composant sont dans sa page, sous `,(0,c.jsx)(t.strong,{children:`Components`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Les tokens et leurs niveaux sont décrits dans `,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-r%C3%A9f%C3%A9rence-tokens-et-couches-css--docs`,children:`Tokens et couches CSS`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Les briques des composants, à réutiliser dans les vôtres, sont dans `,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-r%C3%A9f%C3%A9rence-mixins--docs`,children:`Mixins`}),` et `,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-r%C3%A9f%C3%A9rence-contr%C3%B4leurs-et-%C3%A9tat--docs`,children:`Contrôleurs et état`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Pour créer votre propre design system à partir du socle, suivez `,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-guides-cr%C3%A9er-un-design-system-de-marque--docs`,children:`Créer un design system de marque`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),r(),i()})))()}l();export{s as default};