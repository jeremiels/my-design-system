import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t}from"./chunk-W22LQPXL-2iraCNOQ.js";import{C as n,S as r,x as i,y as a}from"./iframe-Dk-EjHG6.js";function o(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...n(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(a,{title:`Documentation/ADR/0006 Design system de marque`}),`
`,(0,c.jsx)(t.h1,{id:`adr-0006--design-system-de-marque`,children:`ADR 0006 — Design system de marque`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Statut :`}),` accepté · `,(0,c.jsx)(t.strong,{children:`Date :`}),` 13 novembre 2026`]}),`
`,(0,c.jsx)(t.h2,{id:`contexte`,children:`Contexte`}),`
`,(0,c.jsxs)(t.p,{children:[`Une marque étend le socle et le republie sous son préfixe (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0001-architecture-multi-marque--docs`,children:`ADR 0001`}),`). Avant cet ADR, elle appelle `,(0,c.jsx)(t.code,{children:`defineComponents()`}),` dans son module `,(0,c.jsx)(t.code,{children:`define`}),`, avec toutes ses surcharges, et ce module enregistre tout son catalogue.`]}),`
`,(0,c.jsxs)(t.p,{children:[`L'`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0005-ic%C3%B4nes--docs`,children:`ADR 0005`}),` pose un principe : une application charge seulement ce qu'elle utilise. Il laisse une question ouverte : `,(0,c.jsx)(t.code,{children:`defineComponents()`}),` refuse une surcharge d'un composant non demandé. Une application ACME ne peut donc pas enregistrer une partie du catalogue avec les surcharges d'ACME.`]}),`
`,(0,c.jsx)(t.p,{children:`Le besoin est le suivant :`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Une marque déclare son design system rapidement. Sans autre précision, il propose tout le socle.`}),`
`,(0,c.jsx)(t.li,{children:`Elle peut ne proposer qu'une partie du socle.`}),`
`,(0,c.jsx)(t.li,{children:`Elle ajoute ses propres composants. Certains rendent des composants du socle : la carte d'ACME rend un bouton.`}),`
`,(0,c.jsx)(t.li,{children:`Elle remplace des composants et des icônes du socle.`}),`
`,(0,c.jsx)(t.li,{children:`L'application prend ce dont elle a besoin, et ne télécharge que cela.`}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`critères-de-décision`,children:`Critères de décision`}),`
`,(0,c.jsxs)(t.ol,{children:[`
`,(0,c.jsx)(t.li,{children:`Une marque déclare son design system en une expression, sans lister le socle.`}),`
`,(0,c.jsx)(t.li,{children:`Une application enregistre une partie du catalogue, avec les surcharges et les icônes de la marque.`}),`
`,(0,c.jsx)(t.li,{children:`Une application télécharge seulement les composants et les surcharges qu'elle enregistre.`}),`
`,(0,c.jsx)(t.li,{children:`Deux marques coexistent sur une page (ADR 0001, critère 4).`}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`defineComponents()`}),` reste disponible et synchrone, pour le socle, Storybook et les tests.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d1--où-vit-la-définition-dune-marque`,children:`D1 — Où vit la définition d'une marque`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[`Option A — `,(0,c.jsx)(t.code,{children:`defineComponents()`}),` accepte les surcharges inutilisées.`]}),` L'application doit alors connaître et importer toutes les surcharges de la marque : le critère 3 échoue.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option B — Un module de définition par composant chez la marque`}),` (`,(0,c.jsx)(t.code,{children:`@acme/design-system/alert`}),`). Chaque module importe les surcharges de ses dépendances. La marque écrit et tient à jour un module par composant.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[`Option C — `,(0,c.jsx)(t.code,{children:`designSystem()`}),`, une déclaration sans effet de bord.`]}),` La marque déclare son préfixe, son catalogue, ses surcharges et ses icônes. L'application appelle `,(0,c.jsx)(t.code,{children:`define()`}),` avec les classes qu'elle utilise.`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:(0,c.jsx)(t.strong,{children:`Décision : C.`})}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-ts`,children:`// @acme/design-system
export const acme = designSystem({
  prefix: "acme",
  catalog: ["button", "alert", "modal", "icon", "card"],
  overrides: {
    button: () => import("./acme-button.js").then((module) => module.AcmeButton),
  },
  icons: acmeIcons,
});

// Une application qui n'affiche que des alertes
import { acme, Alert } from "@acme/design-system";
await acme.define(Alert);
`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`designSystem({ prefix: "acme" })`}),` propose tout le socle, sans surcharge.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`define()`}),` enregistre les composants donnés et ceux qu'ils rendent, avec les classes de la marque. Il appelle `,(0,c.jsx)(t.code,{children:`defineComponents()`}),`, qui reste inchangé.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Le module `,(0,c.jsx)(t.code,{children:`define`}),` de la marque enregistre tout son catalogue, pour une application qui utilise tout.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d2--chargement-des-surcharges`,children:`D2 — Chargement des surcharges`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option A — Des surcharges statiques.`}),` `,(0,c.jsx)(t.code,{children:`define()`}),` est synchrone. Mais chaque surcharge est dans le bundle de l'application, même pour un composant qu'elle n'enregistre pas : le critère 3 échoue.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option B — Des surcharges chargées à la demande.`}),` Une surcharge est une classe, ou une fonction qui la charge par `,(0,c.jsx)(t.code,{children:`import()`}),`. `,(0,c.jsx)(t.code,{children:`define()`}),` charge seulement les surcharges des composants qu'il enregistre.`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:(0,c.jsx)(t.strong,{children:`Décision : B.`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`define()`}),` est asynchrone. Il se résout quand chaque balise est définie.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Une application stylise `,(0,c.jsx)(t.code,{children:`:not(:defined)`}),` pendant le chargement.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Un design system charge chaque surcharge une fois, et enregistre toujours la même classe. Un second `,(0,c.jsx)(t.code,{children:`define()`}),` reste donc silencieux.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Une surcharge qui échoue à se charger rejette `,(0,c.jsx)(t.code,{children:`define()`}),`. L'appel suivant la recharge.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d3--catalogue-dune-marque`,children:`D3 — Catalogue d'une marque`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option A — Une liste de classes.`}),` Le module de la marque importe alors chaque classe listée : une application les télécharge toutes, et le critère 3 échoue.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option B — Une liste de noms`}),`, `,(0,c.jsx)(t.code,{children:`catalog`}),`. Elle n'importe rien.`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:(0,c.jsx)(t.strong,{children:`Décision : B.`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`catalog`}),` liste les composants qu'une application peut demander directement.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Sans `,(0,c.jsx)(t.code,{children:`catalog`}),`, une application peut demander tout composant.`]}),`
`,(0,c.jsx)(t.li,{children:`Les composants qu'un composant demandé rend s'enregistrent avec lui, listés ou non.`}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d4--icônes-dune-marque`,children:`D4 — Icônes d'une marque`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[`Option A — Une sous-classe d'`,(0,c.jsx)(t.code,{children:`Icon`})]}),`, passée dans `,(0,c.jsx)(t.code,{children:`overrides`}),` (ADR 0005, D3). La marque écrit une classe pour changer des données.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option B — Un set restreint.`}),` La marque choisit les icônes du socle qu'elle garde. Il faut alors vérifier que chaque composant a ses icônes.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[`Option C — L'option `,(0,c.jsx)(t.code,{children:`icons`}),`, fusionnée par-dessus le set du socle.`]}),` Elle remplace et ajoute des icônes par nom.`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Décision : C.`}),` `,(0,c.jsx)(t.code,{children:`designSystem()`}),` enregistre `,(0,c.jsx)(t.code,{children:`icon`}),` avec une sous-classe qui porte ces icônes, par-dessus celles d'`,(0,c.jsx)(t.code,{children:`Icon`}),` ou de sa surcharge. Chaque icône reste chargée à la demande (ADR 0005, D2).`]}),`
`,(0,c.jsx)(t.h2,{id:`récapitulatif`,children:`Récapitulatif`}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Décision`}),(0,c.jsx)(`th`,{children:`Choix`}),(0,c.jsx)(`th`,{children:`Pourquoi`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`D1 — Définition`}),(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`designSystem()`}),`, puis `,(0,c.jsx)(t.code,{children:`define()`}),` par l'application`]}),(0,c.jsx)(`td`,{children:`La marque déclare ; l'application prend ce qu'elle utilise`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`D2 — Surcharges`}),(0,c.jsxs)(`td`,{children:[`Une classe ou un `,(0,c.jsx)(t.code,{children:`import()`}),` ; `,(0,c.jsx)(t.code,{children:`define()`}),` asynchrone`]}),(0,c.jsx)(`td`,{children:`Seules les surcharges utiles se téléchargent`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`D3 — Catalogue`}),(0,c.jsx)(`td`,{children:`Une liste de noms ; les dépendances suivent leur composant`}),(0,c.jsx)(`td`,{children:`La déclaration n'importe aucun composant`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`D4 — Icônes`}),(0,c.jsxs)(`td`,{children:[`L'option `,(0,c.jsx)(t.code,{children:`icons`}),`, fusionnée`]}),(0,c.jsx)(`td`,{children:`Aucune classe à écrire pour changer des icônes`})]})]})]}),`
`,(0,c.jsx)(t.h2,{id:`conséquences`,children:`Conséquences`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Code :`}),` `,(0,c.jsx)(t.code,{children:`designSystem()`}),` dans `,(0,c.jsx)(t.code,{children:`@unicorne/components`}),`. ACME déclare `,(0,c.jsx)(t.code,{children:`acme`}),` dans `,(0,c.jsx)(t.code,{children:`src/design-system.ts`}),`, sans `,(0,c.jsx)(t.code,{children:`button-link`}),`, et publie son bouton dans l'entrée `,(0,c.jsx)(t.code,{children:`./acme-button`}),`. La sous-classe `,(0,c.jsx)(t.code,{children:`AcmeIcon`}),` disparaît.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Tests :`}),` le registre teste `,(0,c.jsx)(t.code,{children:`designSystem()`}),`. ACME vérifie qu'un enregistrement partiel ne télécharge pas son bouton.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Documentation :`}),` amendements de l'ADR 0001 et de l'ADR 0005, le guide de marque, la charte, `,(0,c.jsx)(t.code,{children:`AGENTS.md`}),`, et les skills `,(0,c.jsx)(t.code,{children:`icons`}),` et `,(0,c.jsx)(t.code,{children:`create-component`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`questions-ouvertes`,children:`Questions ouvertes`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Préchargement :`}),` une application peut précharger une surcharge qu'elle enregistre plus tard, avec un `,(0,c.jsx)(t.code,{children:`modulepreload`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[(0,c.jsx)(t.code,{children:`define()`}),` sans argument :`]}),` il enregistrerait tout le catalogue. Le design system devrait alors connaître les classes du socle, et les importer.`]}),`
`]})]})}function s(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),r(),i()})))()}l();export{s as default};