import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t}from"./chunk-W22LQPXL-2iraCNOQ.js";import{C as n,S as r,x as i,y as a}from"./iframe-Dk-EjHG6.js";function o(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,ul:`ul`,...n(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(a,{title:`Documentation/Guides/Publier le site de documentation`}),`
`,(0,c.jsx)(t.h1,{id:`publier-le-site-de-documentation`,children:`Publier le site de documentation`}),`
`,(0,c.jsxs)(t.p,{children:[`Ce guide publie le site de documentation d'un design system : ses composants, ses tokens, ses icônes, ses pages éditoriales et son éditeur. Le site se construit depuis les documents DSDS. Il est dessiné par les composants du design system, à ses couleurs. Les exemples utilisent ACME. `,(0,c.jsx)(t.code,{children:`unicorne-site`}),` construit le site que déclare son `,(0,c.jsx)(t.code,{children:`unicorne.config.ts`}),`. Les raisons de ces choix sont dans l'`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0041-site-de-documentation-et-%C3%A9dition--docs`,children:`ADR 0041`}),`. Les options, les URL et le format de la navigation sont dans la `,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-r%C3%A9f%C3%A9rence-site-de-documentation--docs`,children:`référence du site`}),`.`]}),`
`,(0,c.jsx)(t.h2,{id:`prérequis`,children:`Prérequis`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Le design system publie ses outils de documentation : `,(0,c.jsx)(t.code,{children:`loadAcmeDocs()`}),` (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-guides-cr%C3%A9er-un-design-system-de-marque--docs`,children:`Créer un design system de marque`}),`, étape 9).`]}),`
`,(0,c.jsxs)(t.li,{children:[`Il dépend de `,(0,c.jsx)(t.code,{children:`@unicorne/site`}),` et de Vite.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Il est construit : `,(0,c.jsx)(t.code,{children:`npm run build`}),` écrit `,(0,c.jsx)(t.code,{children:`dist/index.js`}),`, `,(0,c.jsx)(t.code,{children:`dist/styles.css`}),` et `,(0,c.jsx)(t.code,{children:`dist/docs.js`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Son module principal exporte son design system, `,(0,c.jsx)(t.code,{children:`acme`}),`, et la classe de chaque composant.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`1-écrivez-une-page-éditoriale`,children:`1. Écrivez une page éditoriale`}),`
`,(0,c.jsxs)(t.ol,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Créez un document DSDS de `,(0,c.jsx)(t.code,{children:`kind: entry`}),` dans `,(0,c.jsx)(t.code,{children:`pages/`}),` : `,(0,c.jsx)(t.code,{children:`pages/presenter-une-offre.dsds.yaml`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Donnez-lui un `,(0,c.jsx)(t.code,{children:`id`}),`, un `,(0,c.jsx)(t.code,{children:`name`}),` et une `,(0,c.jsx)(t.code,{children:`description`}),`. L'`,(0,c.jsx)(t.code,{children:`id`}),` donne l'URL de la page.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Écrivez ses sections : du texte libre (`,(0,c.jsx)(t.code,{children:`freeform`}),`) ou des règles (`,(0,c.jsx)(t.code,{children:`guidelines`}),`).`]}),`
`,(0,c.jsxs)(t.li,{children:[`Ajoutez le document aux `,(0,c.jsx)(t.code,{children:`refs`}),` du document racine, avec `,(0,c.jsx)(t.code,{children:`rel: file`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Lancez `,(0,c.jsx)(t.code,{children:`unicorne-config dsds`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-yaml`,children:`kind: entry
id: presenter-une-offre
name: Présenter une offre
description: Une offre se présente dans une carte.
sections:
  - kind: section
    for: all
    freeform:
      - title: Une carte par offre
        body: Une liste d'offres montre une carte par offre : voir <dsds:card>.
`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Le texte libre est du Markdown. `,(0,c.jsx)(t.code,{children:`<dsds:card>`}),` mène à la page du composant.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Une image vit dans `,(0,c.jsx)(t.code,{children:`pages/media/`}),`. Le site la publie avec la page.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Une marque reprend une page du socle par son `,(0,c.jsx)(t.code,{children:`id`}),`, dans sa navigation. Une page de la marque du même `,(0,c.jsx)(t.code,{children:`id`}),` la remplace.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`2-ajoutez-un-exemple-de-composant`,children:`2. Ajoutez un exemple de composant`}),`
`,(0,c.jsxs)(t.ol,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Écrivez le fragment HTML dans un fichier : `,(0,c.jsx)(t.code,{children:`pages/media/carte-d-offre.html`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Citez-le dans les `,(0,c.jsx)(t.code,{children:`examples`}),` d'un bloc de texte libre, avec `,(0,c.jsx)(t.code,{children:`showcase.kind: html`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Lancez `,(0,c.jsx)(t.code,{children:`check`}),` sur le fragment : `,(0,c.jsx)(t.code,{children:`npx acme check pages/media/carte-d-offre.html`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-yaml`,children:`examples:
  - title: L'offre annuelle
    showcase:
      kind: html
      url: media/carte-d-offre.html
      alt: Une carte titrée Abonnement annuel, avec un bouton.
`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Le site rend le fragment avec les composants du design system, puis montre son code.`}),`
`,(0,c.jsxs)(t.li,{children:[`Un fragment n'a pas de script. Une modale s'ouvre par `,(0,c.jsx)(t.code,{children:`commandfor`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Le document d'un composant a ses exemples dans `,(0,c.jsx)(t.code,{children:`src/components/<nom>/examples/`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`3-rangez-les-composants`,children:`3. Rangez les composants`}),`
`,(0,c.jsxs)(t.ol,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Donnez un `,(0,c.jsx)(t.code,{children:`metadata.group`}),` au document DSDS de chaque composant : `,(0,c.jsx)(t.code,{children:`group: Contenu`}),`.`]}),`
`,(0,c.jsx)(t.li,{children:`Reprenez les groupes du socle : Actions, Contenu, Formulaires, Mise en page, Navigation, Retours, Superpositions.`}),`
`]}),`
`,(0,c.jsx)(t.p,{children:`Un composant sans groupe va dans « Autres ».`}),`
`,(0,c.jsx)(t.h2,{id:`4-écrivez-la-navigation`,children:`4. Écrivez la navigation`}),`
`,(0,c.jsxs)(t.ol,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Créez `,(0,c.jsx)(t.code,{children:`navigation.yaml`}),` à côté du document racine.`]}),`
`,(0,c.jsx)(t.li,{children:`Listez les entrées de l'en-tête, puis leurs pages.`}),`
`,(0,c.jsxs)(t.li,{children:[`Nommez une page par son `,(0,c.jsx)(t.code,{children:`id`}),`, ou une rubrique générée : `,(0,c.jsx)(t.code,{children:`components`}),`, `,(0,c.jsx)(t.code,{children:`tokens`}),`, `,(0,c.jsx)(t.code,{children:`icons`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-yaml`,children:`- label: Fondations
  items:
    - page: principes-de-la-couleur
    - generated: tokens
- generated: components
- generated: icons
- label: Patterns
  items:
    - page: presenter-une-offre
`})}),`
`,(0,c.jsx)(t.p,{children:`La construction échoue sur une page absente, ou au-delà du troisième niveau.`}),`
`,(0,c.jsx)(t.h2,{id:`5-déclarez-le-site`,children:`5. Déclarez le site`}),`
`,(0,c.jsxs)(t.ol,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Installez `,(0,c.jsx)(t.code,{children:`@unicorne/site`}),` dans les `,(0,c.jsx)(t.code,{children:`devDependencies`}),` : une application de la marque ne l'installe pas.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Déclarez le site dans `,(0,c.jsx)(t.code,{children:`unicorne.config.ts`}),`, par `,(0,c.jsx)(t.code,{children:`site()`}),` de `,(0,c.jsx)(t.code,{children:`@unicorne/site/config`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Publiez `,(0,c.jsx)(t.code,{children:`navigation.yaml`}),` et `,(0,c.jsx)(t.code,{children:`pages/`}),` dans `,(0,c.jsx)(t.code,{children:`files`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-ts`,children:`import { defineConfig } from "@unicorne/config";
import { site } from "@unicorne/site/config";

export default defineConfig({
  site: site({
    docs: () => import("./dist/docs.js").then((module) => module.loadAcmeDocs()),
    navigation: "./navigation.yaml",
    components: "./dist/index.js",
    styles: ["./dist/styles.css"],
    brand: "acme",
  }),
});
`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Un chemin commence par `,(0,c.jsx)(t.code,{children:`.`}),` : il part du dossier de `,(0,c.jsx)(t.code,{children:`unicorne.config.ts`}),`. Une autre chaîne est un nom de package : `,(0,c.jsx)(t.code,{children:`@acme/design-system`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`docs`}),` charge la documentation à la construction seulement. `,(0,c.jsx)(t.code,{children:`unicorne-config`}),` lit le même fichier sans la charger.`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`components`}),` donne les composants du site : `,(0,c.jsx)(t.code,{children:`page`}),`, `,(0,c.jsx)(t.code,{children:`header`}),`, `,(0,c.jsx)(t.code,{children:`footer`}),`, `,(0,c.jsx)(t.code,{children:`side-nav`}),`, `,(0,c.jsx)(t.code,{children:`side-nav-item`}),`, `,(0,c.jsx)(t.code,{children:`link`}),`, `,(0,c.jsx)(t.code,{children:`badge`}),`, `,(0,c.jsx)(t.code,{children:`table`}),`, `,(0,c.jsx)(t.code,{children:`icon`}),`, `,(0,c.jsx)(t.code,{children:`text-field`}),` et `,(0,c.jsx)(t.code,{children:`notice`}),`, et ceux des exemples. Chaque page enregistre les composants de ses balises, par `,(0,c.jsx)(t.code,{children:`acme.define()`}),`.`]}),`
`,(0,c.jsx)(t.h2,{id:`6-ajoutez-un-bloc-de-la-marque`,children:`6. Ajoutez un bloc de la marque`}),`
`,(0,c.jsxs)(t.p,{children:[`Un bloc hors de DSDS est une section d'un `,(0,c.jsx)(t.code,{children:`kind`}),` à espace de noms : une carte, un encadré. Le site le dessine, et l'éditeur l'offre dans son menu `,(0,c.jsx)(t.code,{children:`/`}),`.`]}),`
`,(0,c.jsxs)(t.ol,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Écrivez `,(0,c.jsx)(t.code,{children:`src/site-blocks.ts`}),`. Il exporte `,(0,c.jsx)(t.code,{children:`blocks`}),`, chaque bloc avec son `,(0,c.jsx)(t.code,{children:`kind`}),`, son `,(0,c.jsx)(t.code,{children:`label`}),`, ses `,(0,c.jsx)(t.code,{children:`fields`}),` et son `,(0,c.jsx)(t.code,{children:`render`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Ajoutez-le aux entrées de la construction : `,(0,c.jsx)(t.code,{children:`"site-blocks": "src/site-blocks.ts"`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Déclarez le module construit dans le site : `,(0,c.jsx)(t.code,{children:`blocks: ["./dist/site-blocks.js"]`}),`.`]}),`
`,(0,c.jsx)(t.li,{children:`Écrivez le bloc dans une page :`}),`
`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-yaml`,children:`- kind: acme.highlight
  for: all
  items:
    - heading: Une offre, un choix
      body: Une carte mène à un seul choix. Deux choix demandent deux cartes.
`})}),`
`,(0,c.jsxs)(t.p,{children:[`Les clés d'un bloc et de ses champs sont dans la `,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-r%C3%A9f%C3%A9rence-site-de-documentation--docs`,children:`référence du site`}),`. Le socle a son encadré, `,(0,c.jsx)(t.code,{children:`dev.unicorne.callout`}),` : `,(0,c.jsx)(t.code,{children:`callout: null`}),` le retire.`]}),`
`,(0,c.jsx)(t.h2,{id:`7-construisez-et-servez-le-site`,children:`7. Construisez et servez le site`}),`
`,(0,c.jsxs)(t.ol,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Construisez le site : `,(0,c.jsx)(t.code,{children:`npx unicorne-site build --out site`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Servez le dossier `,(0,c.jsx)(t.code,{children:`site/`}),` par n'importe quel serveur de fichiers statiques.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Pour un site servi sous un chemin, passez-le : `,(0,c.jsx)(t.code,{children:`npx unicorne-site build --out site --base /docs/`}),`.`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[`Le socle déclare son site dans le `,(0,c.jsx)(t.code,{children:`unicorne.config.ts`}),` de la racine : `,(0,c.jsx)(t.code,{children:`npm run site`}),` construit le site du socle dans `,(0,c.jsx)(t.code,{children:`site/`}),`, depuis les sources, et son Storybook dans `,(0,c.jsx)(t.code,{children:`site/storybook/`}),`. Le socle n'a pas de versions.`]}),`
`,(0,c.jsx)(t.p,{children:`Pour publier le Storybook avec le site :`}),`
`,(0,c.jsxs)(t.ol,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Construisez-le dans le dossier du site : `,(0,c.jsx)(t.code,{children:`npm run build-storybook -- -o site/storybook`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Ajoutez son lien à `,(0,c.jsx)(t.code,{children:`navigation.yaml`}),` : `,(0,c.jsx)(t.code,{children:`label: Storybook`}),`, `,(0,c.jsx)(t.code,{children:`href: storybook/`}),`. Un `,(0,c.jsx)(t.code,{children:`href`}),` relatif part de la racine du site.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`8-publiez-les-versions`,children:`8. Publiez les versions`}),`
`,(0,c.jsxs)(t.p,{children:[`Le site a un dossier par version mineure publiée, `,(0,c.jsx)(t.code,{children:`2.3`}),`, construit depuis son tag ou sa branche de maintenance, et `,(0,c.jsx)(t.code,{children:`next`}),` pour la branche principale.`]}),`
`,(0,c.jsxs)(t.ol,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Construisez la prochaine version : `,(0,c.jsx)(t.code,{children:`npx unicorne-site build --out site/next --version next`}),`.`]}),`
`,(0,c.jsx)(t.li,{children:`Pour une version publiée, ouvrez son tag dans un worktree, puis construisez-la :`}),`
`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-sh`,children:`git worktree add ../acme-2.3 v2.3
cd ../acme-2.3
npm ci
npm run build
npx unicorne-site build --out ../acme-design-system/site/2.3 --version 2.3
`})}),`
`,(0,c.jsxs)(t.ol,{start:`3`,children:[`
`,(0,c.jsxs)(t.li,{children:[`Revenez au dépôt, puis écrivez la racine des versions : `,(0,c.jsx)(t.code,{children:`npx unicorne-site versions --out site`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Publiez le dossier `,(0,c.jsx)(t.code,{children:`site/`}),` en entier, chez un hébergeur qui sert `,(0,c.jsx)(t.code,{children:`404.html`}),` pour un chemin absent.`]}),`
`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Une version publiée garde son dossier. Seule la nouvelle se construit, puis `,(0,c.jsx)(t.code,{children:`versions`}),` réécrit la racine.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Le Storybook d'une version va dans son dossier : `,(0,c.jsx)(t.code,{children:`site/2.3/storybook/`}),`. À la racine, `,(0,c.jsx)(t.code,{children:`versions`}),` le prendrait pour une version.`]}),`
`,(0,c.jsx)(t.li,{children:`Une version se construit avec son propre code : une version publiée avant le site n'en a pas.`}),`
`,(0,c.jsxs)(t.li,{children:[`La racine mène à la dernière version, la plus récente. `,(0,c.jsx)(t.code,{children:`--latest 2.3`}),` en choisit une autre.`]}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`sur-github-pages`,children:`Sur GitHub Pages`}),`
`,(0,c.jsxs)(t.p,{children:[`Le workflow réutilisable du socle, `,(0,c.jsx)(t.code,{children:`publish-site.yml`}),`, construit le site que déclare `,(0,c.jsx)(t.code,{children:`unicorne.config.ts`}),` et son Storybook, puis les publie dans la branche `,(0,c.jsx)(t.code,{children:`gh-pages`}),`.`]}),`
`,(0,c.jsxs)(t.ol,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Écrivez `,(0,c.jsx)(t.code,{children:`.github/workflows/site.yml`}),`, qui appelle le workflow du socle :`]}),`
`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-yaml`,children:`name: Site

on:
  push:
    branches: [main, "release/**"]
    tags: ["v*"]

permissions:
  contents: write
  pages: read

jobs:
  publish:
    uses: <dépôt du socle>/.github/workflows/publish-site.yml@<ref>
    with:
      auth: https://auth.example
      maintenance: release/
`})}),`
`,(0,c.jsxs)(t.ol,{start:`2`,children:[`
`,(0,c.jsxs)(t.li,{children:[`Poussez sur `,(0,c.jsx)(t.code,{children:`main`}),` : le workflow crée la branche `,(0,c.jsx)(t.code,{children:`gh-pages`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Dans les réglages du dépôt, à « Pages », choisissez « Deploy from a branch », la branche `,(0,c.jsx)(t.code,{children:`gh-pages`}),`, à sa racine. Le site de `,(0,c.jsx)(t.code,{children:`next`}),` paraît sous `,(0,c.jsx)(t.code,{children:`https://<organisation>.github.io/<dépôt>/next/`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Poussez un tag `,(0,c.jsx)(t.code,{children:`v2.3.0`}),` : la version `,(0,c.jsx)(t.code,{children:`2.3`}),` paraît à côté, et la racine mène à elle.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Fusionnez une correction sur `,(0,c.jsx)(t.code,{children:`release/2.3`}),` : le dossier `,(0,c.jsx)(t.code,{children:`2.3`}),` se reconstruit.`]}),`
`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Une version garde son dossier dans `,(0,c.jsx)(t.code,{children:`gh-pages`}),` : un déploiement de Pages remplace tout le site.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Un dossier est une version mineure. Les tags `,(0,c.jsx)(t.code,{children:`v2.3.0`}),` et `,(0,c.jsx)(t.code,{children:`v2.3.1`}),` et la branche `,(0,c.jsx)(t.code,{children:`release/2.3`}),` publient tous `,(0,c.jsx)(t.code,{children:`2.3`}),`. Un autre tag publie `,(0,c.jsx)(t.code,{children:`next`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`next`}),` a l'éditeur, sur la branche par défaut du dépôt. `,(0,c.jsx)(t.code,{children:`maintenance`}),` passe le préfixe des branches de maintenance : l'éditeur les corrige, et un push sur l'une republie sa version.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Chaque dossier a `,(0,c.jsx)(t.code,{children:`docs.json`}),`, la documentation que lisent la commande et le serveur MCP de sa version (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-guides-consulter-la-documentation-en-ligne-de-commande-et-par-mcp--docs`,children:`Consulter la documentation en ligne de commande et par MCP`}),`).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`storybook`}),` nomme le script npm de Storybook, `,(0,c.jsx)(t.code,{children:`build-storybook`}),` par défaut. Une chaîne vide n'en construit aucun.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`versioned: false`}),` publie un seul site, sans versions : le socle le fait (`,(0,c.jsx)(t.code,{children:`site.yml`}),`).`]}),`
`,(0,c.jsxs)(t.li,{children:[`Le site se construit pour le chemin du site de Pages. Avant Pages, c'est `,(0,c.jsx)(t.code,{children:`/<dépôt>/`}),`, ou `,(0,c.jsx)(t.code,{children:`/`}),` pour un dépôt `,(0,c.jsx)(t.code,{children:`<organisation>.github.io`}),`. `,(0,c.jsx)(t.code,{children:`base-path`}),` donne un autre chemin.`]}),`
`,(0,c.jsx)(t.li,{children:`Le service d'échange OAuth ne tourne pas sur Pages : hébergez-le à part.`}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`9-activez-léditeur`,children:`9. Activez l'éditeur`}),`
`,(0,c.jsx)(t.h3,{id:`sur-ce-poste`,children:`Sur ce poste`}),`
`,(0,c.jsxs)(t.ol,{children:[`
`,(0,c.jsxs)(t.li,{children:[`À la racine du dépôt de la marque, lancez `,(0,c.jsx)(t.code,{children:`npx unicorne-site dev`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Ouvrez `,(0,c.jsx)(t.code,{children:`http://localhost:4321/`}),`, puis une page de la marque.`]}),`
`,(0,c.jsx)(t.li,{children:`Cliquez sur « Modifier cette page » : l'éditeur ouvre son document, sans connexion.`}),`
`,(0,c.jsx)(t.li,{children:`Modifiez ses blocs, puis cliquez sur « Enregistrer ». Le fichier est écrit dans le dépôt, et les autres onglets du site se rechargent.`}),`
`,(0,c.jsx)(t.li,{children:`Relisez le diff, puis commitez-le avec git.`}),`
`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Survolez un bloc : `,(0,c.jsx)(t.code,{children:`+`}),` ajoute un bloc après lui, `,(0,c.jsx)(t.code,{children:`⋮⋮`}),` le glisse ailleurs ou ouvre ses actions, dont « Transformer en ». Sur une ligne vide, `,(0,c.jsx)(t.code,{children:`/`}),` ouvre le menu des blocs.`]}),`
`,(0,c.jsx)(t.li,{children:`Sélectionnez du texte : une barre le met en gras, en italique, en code, ou en fait un lien.`}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`--port 4400`}),` change le port.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Le serveur répond sur `,(0,c.jsx)(t.code,{children:`localhost`}),` seulement. Il n'écrit que dans le dépôt, hors de `,(0,c.jsx)(t.code,{children:`.git`}),` et de `,(0,c.jsx)(t.code,{children:`node_modules`}),`.`]}),`
`,(0,c.jsx)(t.li,{children:`Un fichier modifié hors de l'éditeur apparaît aussi : les onglets du site se rechargent.`}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[`Le socle a sa commande : `,(0,c.jsx)(t.code,{children:`npm run site:dev`}),`.`]}),`
`,(0,c.jsx)(t.h3,{id:`en-ligne`,children:`En ligne`}),`
`,(0,c.jsxs)(t.ol,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Passez le dépôt des documents à la commande de la prochaine version : `,(0,c.jsx)(t.code,{children:`npx unicorne-site build --out site/next --version next --repository acme/acme-design-system`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Pour GitHub Enterprise, ajoutez la racine de son API : `,(0,c.jsx)(t.code,{children:`--api https://github.example/api/v3`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Ajoutez le service d'échange OAuth de Sveltia CMS : `,(0,c.jsx)(t.code,{children:`--auth https://auth.example`}),`.`]}),`
`,(0,c.jsx)(t.li,{children:`Ouvrez une page de la marque, puis cliquez sur « Modifier cette page ». Connectez-vous : l'éditeur ouvre son document.`}),`
`,(0,c.jsx)(t.li,{children:`Modifiez ses blocs, puis cliquez sur « Enregistrer et proposer ». Le champ « Document » ouvre un autre document.`}),`
`,(0,c.jsx)(t.li,{children:`Pour une nouvelle page, cliquez sur « Nouvelle page ». Donnez son titre et sa place dans la navigation.`}),`
`,(0,c.jsxs)(t.li,{children:[`Pour corriger une version publiée, passez le préfixe de ses branches de maintenance : `,(0,c.jsx)(t.code,{children:`--maintenance release/`}),`. Choisissez la version dans le champ « Version ».`]}),`
`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Sans `,(0,c.jsx)(t.code,{children:`--auth`}),`, un jeton d'accès de GitHub connecte : pour un essai. Créez un jeton à accès fin, avec les droits Contents et Pull requests en écriture sur le dépôt.`]}),`
`,(0,c.jsxs)(t.li,{children:[`L'enregistrement ouvre la branche `,(0,c.jsx)(t.code,{children:`docs/<id>`}),` et sa PR. La relecture se fait dans la PR.`]}),`
`,(0,c.jsxs)(t.li,{children:[`L'éditeur ouvre les documents du dossier courant, hors `,(0,c.jsx)(t.code,{children:`node_modules`}),`, et la navigation.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Une nouvelle page va dans `,(0,c.jsx)(t.code,{children:`pages/`}),`, à côté de `,(0,c.jsx)(t.code,{children:`design-system.dsds.yaml`}),`. Ailleurs, passez ce document par l'option `,(0,c.jsx)(t.code,{children:`editor.document`}),` de `,(0,c.jsx)(t.code,{children:`createSite()`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`10-vérifiez`,children:`10. Vérifiez`}),`
`,(0,c.jsxs)(t.ol,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Lancez le test du site d'ACME : `,(0,c.jsx)(t.code,{children:`npm run test:site`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Pour les trois moteurs, passez `,(0,c.jsx)(t.code,{children:`SITE_ENGINES=chromium,firefox,webkit`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:`Le test charge chaque page, puis vérifie :`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`l'hydratation des composants, sans erreur ;`}),`
`,(0,c.jsx)(t.li,{children:`axe, sans violation ;`}),`
`,(0,c.jsx)(t.li,{children:`les balises d'ACME seulement, et aucun nom du socle ;`}),`
`,(0,c.jsx)(t.li,{children:`chaque lien vers une page du site ;`}),`
`,(0,c.jsx)(t.li,{children:`le bloc d'ACME, dessiné par sa carte ;`}),`
`,(0,c.jsxs)(t.li,{children:[`les deux versions du site d'ACME, `,(0,c.jsx)(t.code,{children:`next`}),` et `,(0,c.jsx)(t.code,{children:`1.0`}),` : la racine mène à `,(0,c.jsx)(t.code,{children:`1.0`}),`, le champ « Version » garde la page ouverte, et une page absente mène à l'accueil de sa version ;`]}),`
`,(0,c.jsxs)(t.li,{children:[`l'éditeur, sur un GitHub en mémoire : une modification de la page d'ACME devient une PR, une nouvelle page entre dans le document racine et dans la navigation, et le menu `,(0,c.jsx)(t.code,{children:`/`}),` offre le bloc d'ACME.`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`npm run example`}),` le lance sur ACME, construit hors du dépôt.`]})]})}function s(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),r(),i()})))()}l();export{s as default};