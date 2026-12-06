import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t}from"./chunk-W22LQPXL-2iraCNOQ.js";import{C as n,S as r,x as i,y as a}from"./iframe-Dk-EjHG6.js";function o(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...n(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(a,{title:`Documentation/ADR/0013 Portées de marque et de thème`}),`
`,(0,c.jsx)(t.h1,{id:`adr-0013--portées-de-marque-et-de-thème`,children:`ADR 0013 — Portées de marque et de thème`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Statut :`}),` accepté · `,(0,c.jsx)(t.strong,{children:`Date :`}),` 16 novembre 2026`]}),`
`,(0,c.jsx)(t.h2,{id:`contexte`,children:`Contexte`}),`
`,(0,c.jsxs)(t.p,{children:[`L'`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0001-architecture-multi-marque--docs`,children:`ADR 0001`}),` (D4) prévoit qu'un thème s'applique à `,(0,c.jsx)(t.code,{children:`:root`}),`, ou à un conteneur quand plusieurs marques partagent une page. L'`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0002-tokens-au-format-dtcg--docs`,children:`ADR 0002`}),` (D7) fait écrire à chaque marque un resolver qui liste les fichiers du socle.`]}),`
`,(0,c.jsx)(t.p,{children:`Trois cas sont confirmés :`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`La carte produit d'une marque s'affiche dans la page d'un autre design system.`}),`
`,(0,c.jsx)(t.li,{children:`Le contenu principal d'une page a un autre thème que sa navigation.`}),`
`,(0,c.jsx)(t.li,{children:`Une opération change le thème d'une page ou d'une zone.`}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[`Les tokens servent aussi iOS et Android (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0004-plateformes-natives-et-figma--docs`,children:`ADR 0004`}),`). L'entreprise n'a pas le plan Enterprise de Figma : ni collections étendues, ni API REST des variables.`]}),`
`,(0,c.jsx)(t.p,{children:`Faits vérifiés le 16 novembre 2026 dans le dépôt :`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Les primitives sont déclarées sur `,(0,c.jsx)(t.code,{children:`:root`}),` seul (`,(0,c.jsx)(t.code,{children:`packages/tokens/css/tokens.css:3`}),`).`]}),`
`,(0,c.jsxs)(t.li,{children:[`Les tokens sémantiques sont déclarés sur `,(0,c.jsx)(t.code,{children:`:root`}),` et sur tout `,(0,c.jsx)(t.code,{children:`[data-brand]`}),` (`,(0,c.jsx)(t.code,{children:`tokens.css:108-109`}),`).`]}),`
`,(0,c.jsxs)(t.li,{children:[`Le thème sombre vise `,(0,c.jsx)(t.code,{children:`:root[data-theme="dark"]`}),` et ses `,(0,c.jsx)(t.code,{children:`[data-brand]`}),` (`,(0,c.jsx)(t.code,{children:`tokens.css:226-227`}),`).`]}),`
`,(0,c.jsxs)(t.li,{children:[`Mesuré dans Chromium : un conteneur `,(0,c.jsx)(t.code,{children:`data-theme="dark"`}),` d'une page claire garde `,(0,c.jsx)(t.code,{children:`--u-color-surface-default`}),` à `,(0,c.jsx)(t.code,{children:`#fff`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`L'option `,(0,c.jsx)(t.code,{children:`scope`}),` du plugin choisit `,(0,c.jsx)(t.code,{children:`:root`}),` ou un conteneur, au build (`,(0,c.jsx)(t.code,{children:`terrazzo-plugin.ts:181-183`}),`).`]}),`
`,(0,c.jsxs)(t.li,{children:[`La feuille d'ACME importe les couches du socle, ses tokens, puis son thème (`,(0,c.jsx)(t.code,{children:`examples/acme-design-system/src/styles.css:5-7`}),`).`]}),`
`,(0,c.jsxs)(t.li,{children:[`Le resolver d'ACME cite 10 fichiers du socle par leur chemin (`,(0,c.jsx)(t.code,{children:`examples/acme-design-system/tokens/acme.resolver.json`}),`).`]}),`
`,(0,c.jsxs)(t.li,{children:[`Le lecteur du resolver exige un fichier de tokens entier par `,(0,c.jsx)(t.code,{children:`$ref`}),` (`,(0,c.jsx)(t.code,{children:`packages/tokens/plugins/dtcg-sources.ts:99`}),`).`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:`Faits vérifiés le 16 novembre 2026, avec leurs sources en fin de page :`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Spectrum Web Components :`}),` l'élément `,(0,c.jsx)(t.code,{children:`sp-theme`}),` donne ses tokens à son sous-arbre. Il s'imbrique : une zone claire dans une page sombre.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Carbon :`}),` sa documentation prévoit des sections dans le thème opposé.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Web Awesome :`}),` sa documentation place les classes de thème sur l'élément `,(0,c.jsx)(t.code,{children:`html`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[(0,c.jsx)(t.code,{children:`light-dark()`}),` :`]}),` Chrome 123, Firefox 120, Safari 17.5. Il est hors de la matrice.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Resolver DTCG 2025.10 :`}),` un `,(0,c.jsx)(t.code,{children:`$ref`}),` vise un autre document, ou une partie de ce document. La spec ne définit pas l'extension d'un resolver par un autre.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Terrazzo 2.10, essayé :`}),` un `,(0,c.jsx)(t.code,{children:`$ref`}),` vers `,(0,c.jsx)(t.code,{children:`u.resolver.json#/sets/primitive`}),` échoue. Les chemins relatifs du resolver référencé sont mal résolus.`]}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`critères-de-décision`,children:`Critères de décision`}),`
`,(0,c.jsxs)(t.ol,{children:[`
`,(0,c.jsx)(t.li,{children:`Un conteneur change de marque.`}),`
`,(0,c.jsx)(t.li,{children:`Un conteneur change de thème, clair ou sombre, quel que soit le thème de la page.`}),`
`,(0,c.jsx)(t.li,{children:`Une marque invitée ne reçoit aucune valeur de la marque hôte.`}),`
`,(0,c.jsx)(t.li,{children:`Une page charge les tokens du socle une seule fois.`}),`
`,(0,c.jsx)(t.li,{children:`Les sources DTCG restent sans sélecteur ni attribut du web (ADR 0003).`}),`
`,(0,c.jsx)(t.li,{children:`Le flux Figma fonctionne sans le plan Enterprise (ADR 0004, D2).`}),`
`,(0,c.jsxs)(t.li,{children:[`Tout fonctionne dans la `,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-r%C3%A9f%C3%A9rence-support-navigateurs--docs`,children:`matrice`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d1--la-portée-du-thème-dune-marque`,children:`D1 — La portée du thème d'une marque`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[`Option A — `,(0,c.jsx)(t.code,{children:`:root`}),` ou un conteneur, choisi au build (statu quo).`]}),` Une marque hôte et invitée publie deux feuilles, de deux builds.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[`Option B — Toujours `,(0,c.jsx)(t.code,{children:`[data-brand="<marque>"]`}),`.`]}),` L'application hôte pose l'attribut sur `,(0,c.jsx)(t.code,{children:`html`}),`. Une zone invitée le pose sur son conteneur.`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:(0,c.jsx)(t.strong,{children:`Décision : B.`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Une seule feuille sert les deux cas.`}),`
`,(0,c.jsxs)(t.li,{children:[`L'option `,(0,c.jsx)(t.code,{children:`scope`}),` du plugin disparaît. Le plugin déduit le sélecteur d'une option `,(0,c.jsx)(t.code,{children:`brand`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Sans `,(0,c.jsx)(t.code,{children:`data-brand`}),`, une page affiche le socle.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d2--lisolation-dune-marque-invitée`,children:`D2 — L'isolation d'une marque invitée`}),`
`,(0,c.jsxs)(t.p,{children:[`Un `,(0,c.jsx)(t.code,{children:`var()`}),` se résout sur l'élément qui déclare la custom property. Un conteneur `,(0,c.jsx)(t.code,{children:`[data-brand]`}),` redéclare les tokens sémantiques, mais hérite des primitives de son parent.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option A — Hériter (statu quo).`}),` Une marque invitée reçoit les palettes et les polices que la marque hôte change, et qu'elle ne change pas elle-même : le critère 3 échoue.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option B — Chaque marque émet tous les tokens.`}),` Sa feuille grossit de toute la feuille du socle, et fige une version des valeurs du socle.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[`Option C — Le socle redéclare ses primitives sur `,(0,c.jsx)(t.code,{children:`[data-brand]`}),`.`]}),` Chaque conteneur de marque repart des valeurs du socle, puis applique les siennes.`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Décision : C.`}),` La feuille garde sa taille : le sélecteur des primitives devient `,(0,c.jsx)(t.code,{children:`:root, [data-brand]`}),`.`]}),`
`,(0,c.jsx)(t.h2,{id:`d3--le-thème-clair-ou-sombre-sur-un-conteneur`,children:`D3 — Le thème clair ou sombre sur un conteneur`}),`
`,(0,c.jsxs)(t.h3,{id:`option-a--sur-html-seul-statu-quo`,children:[`Option A — Sur `,(0,c.jsx)(t.code,{children:`html`}),` seul (statu quo)`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Contre :`}),` le critère 2 échoue.`]}),`
`]}),`
`,(0,c.jsxs)(t.h3,{id:`option-b--data-theme-sur-tout-élément`,children:[`Option B — `,(0,c.jsx)(t.code,{children:`data-theme`}),` sur tout élément`]}),`
`,(0,c.jsxs)(t.p,{children:[`Le plugin émet le contexte `,(0,c.jsx)(t.code,{children:`dark`}),` sur `,(0,c.jsx)(t.code,{children:`[data-theme="dark"]`}),`, et le contexte `,(0,c.jsx)(t.code,{children:`light`}),` sur `,(0,c.jsx)(t.code,{children:`[data-theme="light"]`}),`.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Pour :`}),` fonctionne dans toute la matrice. Les sources DTCG ne changent pas.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Contre :`}),` la feuille déclare aussi les couleurs claires une seconde fois, pour une zone claire dans une page sombre.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Contre :`}),` les sélecteurs distinguent deux niveaux de thème, pas trois. Un conteneur `,(0,c.jsx)(t.code,{children:`[data-brand]`}),` sous trois thèmes alternés garde le thème clair.`]}),`
`]}),`
`,(0,c.jsxs)(t.h3,{id:`option-c--light-dark-et-color-scheme`,children:[`Option C — `,(0,c.jsx)(t.code,{children:`light-dark()`}),` et `,(0,c.jsx)(t.code,{children:`color-scheme`})]}),`
`,(0,c.jsxs)(t.p,{children:[`Chaque couleur sémantique vaut `,(0,c.jsx)(t.code,{children:`light-dark(clair, sombre)`}),`. Un conteneur change de thème par `,(0,c.jsx)(t.code,{children:`color-scheme`}),`.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Pour :`}),` l'emboîtement est illimité, et la feuille ne répète rien.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Contre :`}),` absent avant Chrome 123 et Safari 17.5 : le critère 7 échoue.`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Décision : B`}),`, et C quand la matrice atteint Safari 17.5 (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0011-matrice-navigateurs--docs`,children:`ADR 0011`}),`).`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`color-scheme`}),` suit `,(0,c.jsx)(t.code,{children:`data-theme`}),` sur le conteneur, comme sur `,(0,c.jsx)(t.code,{children:`html`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Sans attribut, une zone suit son parent. La préférence du système s'applique à `,(0,c.jsx)(t.code,{children:`html`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Un conteneur `,(0,c.jsx)(t.code,{children:`[data-brand]`}),` prend le thème de la zone la plus proche, sur deux niveaux : une marque dans une zone claire d'une page sombre est claire.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Un conteneur `,(0,c.jsx)(t.code,{children:`[data-brand]`}),` porte aussi `,(0,c.jsx)(t.code,{children:`data-theme`}),`, quand il a son propre thème.`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:`Sur iOS et Android, une zone injecte un autre objet de tokens dans son sous-arbre (ADR 0004, D5). Les sources ne changent pas.`}),`
`,(0,c.jsx)(t.h2,{id:`d4--les-feuilles-quune-marque-publie`,children:`D4 — Les feuilles qu'une marque publie`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option A — Une feuille complète (statu quo).`}),` Une marque invitée recharge les couches et les tokens du socle : le critère 4 échoue.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option B — Deux feuilles.`}),` `,(0,c.jsx)(t.code,{children:`styles.css`}),` reste la feuille complète de l'application hôte. `,(0,c.jsx)(t.code,{children:`theme.css`}),` contient les seules valeurs de la marque.`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:(0,c.jsx)(t.strong,{children:`Décision : B.`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`L'application hôte charge `,(0,c.jsx)(t.code,{children:`styles.css`}),` de sa marque.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Une zone invitée ajoute le `,(0,c.jsx)(t.code,{children:`theme.css`}),` de sa marque, rien d'autre.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Une page utilise une seule version majeure de `,(0,c.jsx)(t.code,{children:`@unicorne/tokens`}),`. Le nom d'un token est son API (ADR 0003, D4).`]}),`
`,(0,c.jsxs)(t.li,{children:[`Une opération est un thème de marque dérivé : `,(0,c.jsx)(t.code,{children:`[data-brand="courses-u-noel"]`}),`, avec les seules valeurs qu'elle change.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d5--le-resolver-dune-marque`,children:`D5 — Le resolver d'une marque`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option A — La marque liste les fichiers du socle (statu quo).`}),` L'arborescence de `,(0,c.jsx)(t.code,{children:`packages/tokens/src/`}),` devient une API. Un fichier ajouté au socle manque dans chaque marque, sans erreur.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[`Option B — Un `,(0,c.jsx)(t.code,{children:`$ref`}),` vers les sets du resolver du socle.`]}),` La spec le permet. Terrazzo 2.10 échoue, et `,(0,c.jsx)(t.code,{children:`dtcg-sources.ts`}),` le refuse.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option C — Le socle génère le resolver de la marque.`}),` Une fonction de `,(0,c.jsx)(t.code,{children:`@unicorne/tokens`}),` lit `,(0,c.jsx)(t.code,{children:`u.resolver.json`}),` et ajoute les fichiers de la marque à chaque set.`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:(0,c.jsx)(t.strong,{children:`Décision : C.`})}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-ts`,children:`// terrazzo.config.ts d'une marque
import { brandResolver, tokensCss } from "@unicorne/tokens/terrazzo-plugin";

export default defineConfig({
  // Écrit tokens/.acme.resolver.json : les sets et modifiers du socle, puis les fichiers de la marque.
  tokens: [brandResolver({ name: "acme", sources: "./tokens" })],
  plugins: [tokensCss({ brand: "acme", page: "theme.css", emit: brandOnly })],
});
`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`La marque range ses fichiers comme le socle : `,(0,c.jsx)(t.code,{children:`primitive/`}),`, `,(0,c.jsx)(t.code,{children:`semantic/`}),`, `,(0,c.jsx)(t.code,{children:`component/<composant>/`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Le resolver généré est ignoré par git, comme `,(0,c.jsx)(t.code,{children:`theme.css`}),`.`]}),`
`,(0,c.jsx)(t.li,{children:`L'option B la remplace quand Terrazzo résout ces références.`}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`figma-sans-le-plan-enterprise`,children:`Figma sans le plan Enterprise`}),`
`,(0,c.jsx)(t.p,{children:`Cette section applique l'ADR 0004 (D2). Elle ne le modifie pas.`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Git reste la source. Le build écrit un fichier DTCG par mode Figma.`}),`
`,(0,c.jsx)(t.li,{children:`Chaque marque a son fichier Figma, une copie de celui du socle. Elle y importe ses fichiers à la main, ou avec un plugin.`}),`
`,(0,c.jsx)(t.li,{children:`Une opération est un mode de plus dans la collection de la marque.`}),`
`,(0,c.jsx)(t.li,{children:`Aucune étape ne demande une collection étendue ni l'API REST.`}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`récapitulatif`,children:`Récapitulatif`}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Décision`}),(0,c.jsx)(`th`,{children:`Choix`}),(0,c.jsx)(`th`,{children:`Pourquoi`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`D1 — Portée d'une marque`}),(0,c.jsxs)(`td`,{children:[`Toujours `,(0,c.jsx)(t.code,{children:`[data-brand="<marque>"]`})]}),(0,c.jsx)(`td`,{children:`Une feuille pour une marque hôte et pour une marque invitée`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`D2 — Isolation`}),(0,c.jsxs)(`td`,{children:[`Les primitives du socle sur `,(0,c.jsx)(t.code,{children:`:root, [data-brand]`})]}),(0,c.jsx)(`td`,{children:`Une marque invitée repart du socle, pas de la marque hôte`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`D3 — Thème sur un conteneur`}),(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`data-theme`}),` sur tout élément ; `,(0,c.jsx)(t.code,{children:`light-dark()`}),` plus tard`]}),(0,c.jsx)(`td`,{children:`Une zone sombre dans une page claire, dans toute la matrice`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`D4 — Feuilles`}),(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`styles.css`}),` pour l'hôte, `,(0,c.jsx)(t.code,{children:`theme.css`}),` pour une zone invitée`]}),(0,c.jsx)(`td`,{children:`Les tokens du socle une seule fois par page`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`D5 — Resolver`}),(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`brandResolver()`}),`, généré depuis celui du socle`]}),(0,c.jsx)(`td`,{children:`L'arborescence du socle n'est pas une API`})]})]})]}),`
`,(0,c.jsx)(t.p,{children:`Cet ADR remplace la dernière phrase de l'ADR 0001 (D4) sur l'application des thèmes. Il remplace l'ADR 0002 (D7) pour l'écriture du resolver d'une marque.`}),`
`,(0,c.jsx)(t.h2,{id:`conséquences`,children:`Conséquences`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Code :`}),` `,(0,c.jsx)(t.code,{children:`packages/tokens/plugins/terrazzo-plugin.ts`}),` (sélecteurs, option `,(0,c.jsx)(t.code,{children:`brand`}),`, `,(0,c.jsx)(t.code,{children:`brandResolver()`}),`), `,(0,c.jsx)(t.code,{children:`dtcg-sources.ts`}),`, et `,(0,c.jsx)(t.code,{children:`packages/tokens/css/tokens.css`}),` régénéré.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Tests :`}),` `,(0,c.jsx)(t.code,{children:`terrazzo-plugin.test.ts`}),` couvre les nouveaux sélecteurs. `,(0,c.jsx)(t.code,{children:`tokens.test.ts`}),` mesure le contraste dans une zone sombre d'une page claire.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`ACME :`}),` `,(0,c.jsx)(t.code,{children:`tokens/acme.resolver.json`}),` disparaît. Le package exporte `,(0,c.jsx)(t.code,{children:`./theme.css`}),`. Son test affiche une zone ACME dans une page du socle.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Applications :`}),` l'application hôte pose `,(0,c.jsx)(t.code,{children:`data-brand`}),` sur `,(0,c.jsx)(t.code,{children:`html`}),`. C'est une rupture pour l'application Vue d'exemple.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Contraste :`}),` `,(0,c.jsx)(t.code,{children:`contrastFailures(conteneur)`}),` vérifie chaque zone.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Documentation :`}),` `,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-r%C3%A9f%C3%A9rence-tokens-et-couches-css--docs`,children:`Tokens et couches CSS`}),`, `,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-explication-architecture-css--docs`,children:`Architecture CSS`}),`, le guide de marque et le skill `,(0,c.jsx)(t.code,{children:`design-tokens`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`questions-ouvertes`,children:`Questions ouvertes`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Triple emboîtement :`}),` une marque sous deux changements de thème. `,(0,c.jsx)(t.code,{children:`light-dark()`}),` ou `,(0,c.jsx)(t.code,{children:`@scope`}),` le résolvent, hors de la matrice.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Deux versions majeures de tokens sur une page :`}),` une marque invitée en retard d'une version majeure lit des noms que l'hôte ne déclare pas. La règle de D4 l'interdit, sans le détecter.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Tokens de composant d'une marque invitée :`}),` ils vivent dans le shadow root de ses composants. Ils ne demandent aucune feuille de page.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Modes Figma :`}),` le nombre de modes par collection dépend du plan. Il borne le nombre d'opérations d'une marque.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[(0,c.jsx)(t.code,{children:`color-scheme`}),` d'une zone :`]}),` les champs natifs d'une zone sombre suivent `,(0,c.jsx)(t.code,{children:`color-scheme`}),`. Le rendu est à vérifier dans les trois moteurs.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`sources`,children:`Sources`}),`
`,(0,c.jsx)(t.p,{children:`Consultées le 16 novembre 2026.`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://opensource.adobe.com/spectrum-web-components/tools/theme/`,rel:`nofollow`,children:`sp-theme`}),` (Adobe, Spectrum Web Components) : « provides Spectrum design tokens (CSS custom properties) to everything in its DOM scope », « it is necessary to embed one theme within another ».`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://carbondesignsystem.com/elements/themes/code/`,rel:`nofollow`,children:`Themes, code`}),` (IBM, Carbon) : « Some designs include a sections in the opposite theme ».`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://webawesome.com/docs/themes/`,rel:`nofollow`,children:`Themes`}),` (Web Awesome), version 3.14.0 : « Then apply the following classes to the `,(0,c.jsx)(t.code,{children:`<html>`}),` element ».`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://web-platform-dx.github.io/web-features-explorer/features/light-dark/`,rel:`nofollow`,children:`light-dark()`}),` (web-features explorer) : Chrome 123, Firefox 120, Safari 17.5.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://www.designtokens.org/tr/2025.10/resolver/`,rel:`nofollow`,children:`Design Tokens Resolver Module 2025.10`}),` (DTCG), section 4.2 : cibles d'un `,(0,c.jsx)(t.code,{children:`$ref`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`@terrazzo/cli`}),` 2.10, installé dans le dépôt : essai d'un `,(0,c.jsx)(t.code,{children:`$ref`}),` vers un set d'un autre resolver.`]}),`
`]})]})}function s(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),r(),i()})))()}l();export{s as default};