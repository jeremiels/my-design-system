import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t}from"./chunk-W22LQPXL-2iraCNOQ.js";import{C as n,S as r,x as i,y as a}from"./iframe-Dk-EjHG6.js";function o(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...n(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(a,{title:`Documentation/Guides/Créer un design system de marque`}),`
`,(0,c.jsx)(t.h1,{id:`créer-un-design-system-de-marque`,children:`Créer un design system de marque`}),`
`,(0,c.jsxs)(t.p,{children:[`Ce guide crée un design system de marque : un package qui dépend du socle, l'étend et le republie sous son propre préfixe. Les applications de la marque ne dépendent que de lui. Le modèle est décrit dans l'`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0001-architecture-multi-marque--docs`,children:`ADR 0001`}),`.`]}),`
`,(0,c.jsxs)(t.p,{children:[`L'exemple complet est `,(0,c.jsx)(t.code,{children:`examples/acme-design-system`}),`. Les extraits de ce guide en sont tirés, simplifiés.`]}),`
`,(0,c.jsx)(t.h2,{id:`prérequis`,children:`Prérequis`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Node 26 et npm 11.12, ou une version plus récente.`}),`
`,(0,c.jsxs)(t.li,{children:[`Les archives du socle. Le socle n'est pas publié : à la racine du dépôt, lancez `,(0,c.jsx)(t.code,{children:`npm run build`}),`, puis `,(0,c.jsx)(t.code,{children:`npm pack -w @unicorne/tokens -w @unicorne/icons -w @unicorne/components -w @unicorne/config`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`1-déclarez-les-dépendances`,children:`1. Déclarez les dépendances`}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-json`,children:`{
  "dependencies": {
    "@unicorne/components": "file:../unicorne-components-0.0.0.tgz",
    "@unicorne/icons": "file:../unicorne-icons-0.0.0.tgz",
    "@unicorne/tokens": "file:../unicorne-tokens-0.0.0.tgz"
  },
  "devDependencies": {
    "@unicorne/config": "file:../unicorne-config-0.0.0.tgz",
    "@terrazzo/cli": "^2.10.0",
    "@terrazzo/token-tools": "^2.10.0",
    "svgo": "^4.1.0"
  },
  "peerDependencies": { "lit": "^3.3.3" }
}
`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`@unicorne/tokens`}),` contient les tokens et leur outillage. `,(0,c.jsx)(t.code,{children:`@unicorne/components`}),` contient les composants (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0003-packages-tokens-et-composants--docs`,children:`ADR 0003`}),`). `,(0,c.jsx)(t.code,{children:`@unicorne/icons`}),` contient les icônes et leur générateur (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0005-ic%C3%B4nes--docs`,children:`ADR 0005`}),`).`]}),`
`,(0,c.jsx)(t.li,{children:`Lit est une peer dependency : l'application en fournit une seule copie.`}),`
`,(0,c.jsx)(t.li,{children:`Terrazzo génère le CSS des tokens de la marque, avec le plugin du socle. SVGO optimise ses icônes, avec le générateur du socle.`}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`@unicorne/config`}),` contient les outils du socle : TypeScript, lint, format, Vite, Vitest, Storybook et CI (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-r%C3%A9f%C3%A9rence-outils-partag%C3%A9s--docs`,children:`Outils partagés`}),`).`]}),`
`,(0,c.jsxs)(t.li,{children:[`Dans `,(0,c.jsx)(t.code,{children:`tsconfig.json`}),`, étendez la config du socle : `,(0,c.jsx)(t.code,{children:`"extends": "@unicorne/config/tsconfig.json"`}),`. Elle règle les décorateurs de Lit.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Dans un fichier `,(0,c.jsx)(t.code,{children:`.d.ts`}),`, ajoutez les types des imports CSS : `,(0,c.jsx)(t.code,{children:`/// <reference types="@unicorne/components/css-modules" />`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`2-configurez-le-build`,children:`2. Configurez le build`}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-ts`,children:`// vite.config.ts
import { mergeConfig } from "vite";
import { brandLibrary } from "@unicorne/config/vite";

export default mergeConfig(
  brandLibrary({
    root: import.meta.dirname,
    versions: { __ACME_VERSION__: "package.json" },
    entries: {
      index: "src/index.ts",
      define: "src/define.ts",
      styles: "src/styles.css",
      reset: "src/reset.css",
    },
  }),
  {},
);
`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`brandLibrary()`}),` ajoute `,(0,c.jsx)(t.code,{children:`cssImportAttributes()`}),`, qui compile les imports `,(0,c.jsx)(t.code,{children:`with { type: "css" }`}),`.`]}),`
`,(0,c.jsx)(t.li,{children:`Il garde Lit et le socle en dépendances : le build de la marque ne les copie pas.`}),`
`,(0,c.jsxs)(t.li,{children:[`Il abaisse le code au `,(0,c.jsx)(t.code,{children:`browserslist`}),` du `,(0,c.jsx)(t.code,{children:`package.json`}),` : `,(0,c.jsx)(t.code,{children:`["extends @unicorne/config/browserslist-config"]`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Le second argument de `,(0,c.jsx)(t.code,{children:`mergeConfig()`}),` remplace n'importe quelle option.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Lancez Terrazzo et le générateur d'icônes avant Vite : `,(0,c.jsx)(t.code,{children:`"build": "tz build && unicorne-icons icons --out src/icons --export acmeIcons --manifest icon-manifest.json && vite build && …"`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`3-écrivez-les-tokens-de-la-marque`,children:`3. Écrivez les tokens de la marque`}),`
`,(0,c.jsxs)(t.p,{children:[`Les règles des tokens et du format DTCG sont dans `,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-r%C3%A9f%C3%A9rence-tokens-et-couches-css--docs`,children:`Tokens et couches CSS`}),`.`]}),`
`,(0,c.jsxs)(t.ol,{children:[`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[`Écrivez vos palettes dans `,(0,c.jsx)(t.code,{children:`tokens/primitive/palette.tokens.json`}),`. Gardez les pas du socle, de 100 à 900.`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-json`,children:`{
  "palette": {
    "$type": "color",
    "brand": {
      "600": {
        "$value": {
          "colorSpace": "srgb",
          "components": [0.4771, 0.2917, 0.7303],
          "hex": "#7a4aba"
        }
      }
    }
  }
}
`})}),`
`,(0,c.jsx)(t.p,{children:`Le pas 600 porte un texte blanc, le pas 300 un texte presque noir. Les deux thèmes du socle en dépendent.`}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsx)(t.p,{children:`Changez un token sémantique seulement si la marque change une intention. ACME change la police du texte :`}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-json`,children:`{ "font": { "family": { "body": { "$value": "{font-family.serif}" } } } }
`})}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsx)(t.p,{children:`Rangez vos fichiers comme ceux du socle. La place d'un fichier donne son set ou son modifier :`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`primitive/<nom>.tokens.json`}),` : le set `,(0,c.jsx)(t.code,{children:`primitive`}),` ;`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`semantic/<nom>.tokens.json`}),` : le set `,(0,c.jsx)(t.code,{children:`semantic`}),` ;`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`semantic/theme.dark.tokens.json`}),` : le contexte `,(0,c.jsx)(t.code,{children:`dark`}),` du modifier `,(0,c.jsx)(t.code,{children:`theme`}),` ;`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`component/<composant>/<composant>.tokens.json`}),` : le set `,(0,c.jsx)(t.code,{children:`component`}),` ;`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`component/<composant>/<attribut>.<valeur>.tokens.json`}),` : le contexte `,(0,c.jsx)(t.code,{children:`<valeur>`}),` du modifier `,(0,c.jsx)(t.code,{children:`<composant>-<attribut>`}),`.`]}),`
`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsx)(t.p,{children:`Configurez Terrazzo avec le plugin du socle :`}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-ts`,children:`// terrazzo.config.ts
import { defineConfig } from "@terrazzo/cli";
import { brandResolver, tokenManifest, tokensCss } from "@unicorne/tokens/terrazzo-plugin";

export default defineConfig({
  tokens: [brandResolver({ name: "acme", sources: "./tokens" })],
  outDir: "./src/",
  plugins: [
    tokensCss({ brand: "acme", layer: "u.tokens.brand", page: "theme.css" }),
    tokenManifest({ file: "../token-manifest.json", classPrefix: "acme" }),
  ],
});
`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`brandResolver()`}),` écrit `,(0,c.jsx)(t.code,{children:`tokens/.acme.resolver.json`}),` : les sets et les modifiers du socle, puis vos fichiers. Vous ne listez aucun fichier du socle.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`brand: "acme"`}),` place vos tokens sur `,(0,c.jsx)(t.code,{children:`[data-brand="acme"]`}),`, et limite la sortie à vos fichiers.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`layer: "u.tokens.brand"`}),` place les tokens de la marque après ceux du socle.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Un modifier d'un composant de la marque se déclare dans `,(0,c.jsx)(t.code,{children:`brandResolver()`}),` : `,(0,c.jsx)(t.code,{children:`modifiers: { "card-size": { default: "medium" } }`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`tokenManifest()`}),` écrit `,(0,c.jsx)(t.code,{children:`token-manifest.json`}),` : chaque token, avec les valeurs de la marque. Ses outils de documentation le lisent (section 9). Donnez-lui les mêmes `,(0,c.jsx)(t.code,{children:`components`}),` qu'à `,(0,c.jsx)(t.code,{children:`tokensCss()`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`theme.css`}),` contient une classe par style de texte, sous le préfixe de la marque : `,(0,c.jsx)(t.code,{children:`.acme-text-heading-xl`}),`. `,(0,c.jsx)(t.code,{children:`classPrefix: "acme"`}),` donne ces classes au manifest (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0051-styles-de-texte--docs`,children:`ADR 0051`}),`).`]}),`
`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[`Ignorez `,(0,c.jsx)(t.code,{children:`tokens/.*.resolver.json`}),`, `,(0,c.jsx)(t.code,{children:`src/theme.css`}),` et `,(0,c.jsx)(t.code,{children:`token-manifest.json`}),` dans git : le build les écrit. Publiez `,(0,c.jsx)(t.code,{children:`token-manifest.json`}),` : ajoutez-le aux `,(0,c.jsx)(t.code,{children:`files`}),` du `,(0,c.jsx)(t.code,{children:`package.json`}),`.`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[`Lancez `,(0,c.jsx)(t.code,{children:`npx tz build`}),`. Le plugin écrit `,(0,c.jsx)(t.code,{children:`src/theme.css`}),`, ou échoue si un token enfreint la règle de son niveau.`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[`Importez `,(0,c.jsx)(t.code,{children:`theme.css`}),` après `,(0,c.jsx)(t.code,{children:`tokens.css`}),`. Importé avant, `,(0,c.jsx)(t.code,{children:`u.tokens.brand`}),` passe sous `,(0,c.jsx)(t.code,{children:`u.tokens.base`}),`.`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-css`,children:`/* src/styles.css : la feuille que chargent les applications de la marque */
@import "@unicorne/components/styles.css";
@import "@unicorne/tokens/tokens.css";
@import "./theme.css";
`})}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[`Publiez aussi `,(0,c.jsx)(t.code,{children:`theme.css`}),` seul, dans une entrée `,(0,c.jsx)(t.code,{children:`./theme.css`}),`. Une page d'un autre design system le charge pour une zone de votre marque.`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsx)(t.p,{children:`Republiez le reset optionnel, pour que les applications ne dépendent que de la marque :`}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-css`,children:`/* src/reset.css */
@import "@unicorne/components/reset.css";
`})}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[`Vérifiez le contraste dans les deux thèmes, avec `,(0,c.jsx)(t.code,{children:`contrastFailures()`}),` :`]}),`
`]}),`
`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-ts`,children:`import { contrastFailures } from "@unicorne/tokens/testing";

for (const theme of ["light", "dark"]) {
  document.documentElement.dataset.theme = theme;
  expect(contrastFailures()).toEqual([]);
}
`})}),`
`,(0,c.jsxs)(t.p,{children:[`Les paires mesurées et leurs minimums sont dans `,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-r%C3%A9f%C3%A9rence-tokens-et-couches-css--docs`,children:`Tokens et couches CSS`}),`.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Application de la marque :`}),` elle pose `,(0,c.jsx)(t.code,{children:`data-brand="acme"`}),` sur `,(0,c.jsx)(t.code,{children:`<html>`}),`. Sans cet attribut, la page affiche le socle.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Zone de la marque dans une autre page :`}),` la page charge votre `,(0,c.jsx)(t.code,{children:`theme.css`}),` et pose `,(0,c.jsx)(t.code,{children:`data-brand="acme"`}),` sur un conteneur. Vérifiez le contraste avec `,(0,c.jsx)(t.code,{children:`contrastFailures(conteneur)`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Thème d'une zone :`}),` `,(0,c.jsx)(t.code,{children:`data-theme="dark"`}),` ou `,(0,c.jsx)(t.code,{children:`data-theme="light"`}),` sur un conteneur. Les règles sont dans `,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-r%C3%A9f%C3%A9rence-tokens-et-couches-css--docs`,children:`Tokens et couches CSS`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Composants propres à la marque :`}),` ajoutez leurs paires à celles du socle : `,(0,c.jsx)(t.code,{children:`contrastFailures(document.body, [...contrastPairs, { foreground, background, minimum }])`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`4-étendez-un-composant-du-socle`,children:`4. Étendez un composant du socle`}),`
`,(0,c.jsxs)(t.ol,{children:[`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[`Changez la valeur par défaut d'un token du composant dans `,(0,c.jsx)(t.code,{children:`tokens/component/button/button.tokens.json`}),` :`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-json`,children:`{ "button": { "border-radius": { "$value": "{radius.full}" } } }
`})}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[`Donnez au plugin la feuille du groupe : `,(0,c.jsx)(t.code,{children:`components: { button: { file: "components/acme-button/acme-button.tokens.css" } }`}),`.`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsx)(t.p,{children:`Étendez la classe, et adoptez la feuille générée après celles du socle :`}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-ts`,children:`import { Button } from "@unicorne/components";
import acmeButtonStyles from "./acme-button.css" with { type: "css" };
import acmeButtonTokens from "./acme-button.tokens.css" with { type: "css" };

/**
 * @element acme-button
 * @tokens button - The tokens ACME changes.
 */
export class AcmeButton extends Button {
  static styles = [Button.styles ?? [], acmeButtonTokens, acmeButtonStyles];
}
`})}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsx)(t.p,{children:`Stylez les éléments internes par leurs parts, dans la feuille de la classe :`}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-css`,children:`/* acme-button.css */
[part~="button"] {
  text-transform: uppercase;
}
`})}),`
`]}),`
`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Les classes internes du socle (`,(0,c.jsx)(t.code,{children:`.button`}),`) ne sont pas une API.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Les tokens, parts, slots, événements et membres `,(0,c.jsx)(t.code,{children:`protected`}),` documentés sont l'API publique du socle. Le test de contrat du socle vérifie les parts.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`5-ajoutez-un-composant-de-marque`,children:`5. Ajoutez un composant de marque`}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-ts`,children:`import { Button, DSBaseElement } from "@unicorne/components";
import { html } from "lit/static-html.js";

/**
 * @element acme-card
 * @tokens card - Its tokens.
 */
export class AcmeCard extends DSBaseElement {
  static override componentName = "card";
  static override dependencies = [Button];

  render() {
    const button = this.tagFor(Button);
    return html\`<article><slot></slot><\${button}>Action</\${button}></article>\`;
  }
}
`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`componentName`}),` donne la balise : `,(0,c.jsx)(t.code,{children:`acme-card`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Déclarez dans `,(0,c.jsx)(t.code,{children:`dependencies`}),` chaque composant rendu, et obtenez sa balise avec `,(0,c.jsx)(t.code,{children:`tagFor()`}),`. La carte rend ainsi le bouton de la marque.`]}),`
`,(0,c.jsxs)(t.li,{children:[`N'écrivez jamais une balise en dur, et n'appelez pas `,(0,c.jsx)(t.code,{children:`document.createElement`}),` pour un composant.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Écrivez ses tokens dans le groupe DTCG `,(0,c.jsx)(t.code,{children:`card`}),`, avec une `,(0,c.jsx)(t.code,{children:`$description`}),` chacun. Ce sont des alias de tokens sémantiques.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Préfixez-les avec le nom de la marque : `,(0,c.jsx)(t.code,{children:`components: { card: { file: "…/acme-card.tokens.css", prefix: "acme" } }`}),` donne `,(0,c.jsx)(t.code,{children:`--acme-card-padding`}),`.`]}),`
`,(0,c.jsx)(t.li,{children:`Adoptez la feuille générée avant celle du composant, comme à l'étape 4.`}),`
`,(0,c.jsxs)(t.li,{children:[`Choisissez un nom absent du catalogue du socle. Si le catalogue contient un composant de même nom que `,(0,c.jsx)(t.code,{children:`AcmeCard`}),` ne l'étend pas, `,(0,c.jsx)(t.code,{children:`defineComponents()`}),` lève une erreur. Vérifiez le catalogue à chaque mise à jour du socle.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`6-remplacez-et-ajoutez-des-icônes`,children:`6. Remplacez et ajoutez des icônes`}),`
`,(0,c.jsxs)(t.p,{children:[`Les règles des fichiers SVG sont dans `,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-r%C3%A9f%C3%A9rence-ic%C3%B4nes--docs`,children:`Icônes`}),`.`]}),`
`,(0,c.jsxs)(t.ol,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Écrivez vos icônes dans `,(0,c.jsx)(t.code,{children:`icons/`}),`, un fichier `,(0,c.jsx)(t.code,{children:`<nom>.svg`}),` par icône, sur une grille de 24 × 24.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Décrivez chaque icône dans `,(0,c.jsx)(t.code,{children:`icons/<nom>.json`}),` : `,(0,c.jsx)(t.code,{children:`description`}),`, `,(0,c.jsx)(t.code,{children:`tags`}),`, `,(0,c.jsx)(t.code,{children:`categories`}),`. Une icône qui remplace celle du socle peut s'en passer : elle garde ses métadonnées.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Pour remplacer une icône du socle, donnez au fichier le nom de cette icône : `,(0,c.jsx)(t.code,{children:`icons/information.svg`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Lancez `,(0,c.jsx)(t.code,{children:`npx unicorne-icons icons --out src/icons --export acmeIcons --manifest icon-manifest.json`}),`. La commande écrit `,(0,c.jsx)(t.code,{children:`src/icons/`}),` et le manifest d'icônes, ou liste les fichiers refusés.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Ignorez `,(0,c.jsx)(t.code,{children:`src/icons/`}),` et `,(0,c.jsx)(t.code,{children:`icon-manifest.json`}),` dans git : le build les génère. Publiez `,(0,c.jsx)(t.code,{children:`icon-manifest.json`}),` : ajoutez-le aux `,(0,c.jsx)(t.code,{children:`files`}),` du `,(0,c.jsx)(t.code,{children:`package.json`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Passez-les à votre design system, à l'étape 7 : `,(0,c.jsx)(t.code,{children:`icons: acmeIcons`}),`, et leurs anciens noms : `,(0,c.jsx)(t.code,{children:`iconAliases: acmeIconAliases`}),` (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0049-alias-d-ic%C3%B4nes--docs`,children:`ADR 0049`}),`). Passez le manifest à sa documentation, à l'étape 9 : `,(0,c.jsx)(t.code,{children:`icons: await readIconManifest(…)`}),`.`]}),`
`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Vos icônes passent par-dessus celles du socle, nom par nom.`}),`
`,(0,c.jsxs)(t.li,{children:[`Chaque composant de l'enregistrement rend vos icônes : `,(0,c.jsx)(t.code,{children:`acme-alert`}),` rend `,(0,c.jsx)(t.code,{children:`acme-icon`}),`, avec votre `,(0,c.jsx)(t.code,{children:`information`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Vite découpe chaque icône en un chunk de votre `,(0,c.jsx)(t.code,{children:`dist/`}),`. Une application télécharge seulement les icônes qu'elle affiche.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Une icône du socle que vous ne remplacez pas reste dans `,(0,c.jsx)(t.code,{children:`@unicorne/icons`}),`, et se charge depuis ce package.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`7-déclarez-le-design-system-et-republiez`,children:`7. Déclarez le design system et republiez`}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-ts`,children:`// src/design-system.ts : n'enregistre rien, n'importe aucun composant
import { designSystem } from "@unicorne/components";
import { acmeIcons } from "./icons/index.js";

export const acme = designSystem({
  prefix: "acme",
  catalog: ["button", "alert", "modal", "icon", "text-field", "textarea", "autocomplete", "card"],
  overrides: {
    button: () =>
      import("./components/acme-button/acme-button.js").then((module) => module.AcmeButton),
  },
  icons: acmeIcons,
  labels: { closeLabel: "Fermer", errorLabel: "Erreur :" },
  version: __ACME_VERSION__,
});
`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`designSystem({ prefix: "acme" })`}),` seul propose tout le socle, sans surcharge.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`labels`}),` donne la valeur par défaut d'une propriété, par nom, à chaque composant qui a cette propriété : les textes de la langue de la marque. Un attribut de l'élément l'emporte.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`version`}),` est la version du package de la marque. Votre build la remplace : `,(0,c.jsx)(t.code,{children:`define: { __ACME_VERSION__: … }`}),` dans `,(0,c.jsx)(t.code,{children:`vite.config.ts`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`catalog`}),` liste les composants qu'une application peut demander. ACME ne propose pas `,(0,c.jsx)(t.code,{children:`button-link`}),`. Sans `,(0,c.jsx)(t.code,{children:`catalog`}),`, une application peut demander tout composant.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Un composant s'enregistre avec les composants qu'il rend, listés ou non : `,(0,c.jsx)(t.code,{children:`acme-card`}),` enregistre `,(0,c.jsx)(t.code,{children:`acme-button`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`overrides`}),` remplace un composant dans tout l'enregistrement : `,(0,c.jsx)(t.code,{children:`acme-modal`}),` et `,(0,c.jsx)(t.code,{children:`acme-card`}),` rendent `,(0,c.jsx)(t.code,{children:`AcmeButton`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Une surcharge donnée par `,(0,c.jsx)(t.code,{children:`import()`}),` se télécharge avec le premier composant enregistré qui la rend.`]}),`
`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-ts`,children:`// src/define.ts : tout le catalogue, pour une application qui utilise tout
import {
  Alert,
  Autocomplete,
  Button,
  Icon,
  Modal,
  Textarea,
  TextField,
} from "@unicorne/components";
import { AcmeCard } from "./components/acme-card/acme-card.js";
import { acme } from "./design-system.js";

void acme.define(Button, Alert, Modal, Icon, TextField, Textarea, Autocomplete, AcmeCard);
`})}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-ts`,children:`// src/index.ts : le socle, republié avec le design system de la marque
export * from "@unicorne/components";
export type { AcmeButton } from "./components/acme-button/acme-button.js";
export * from "./components/acme-card/acme-card.js";
export type { AcmeCatalog } from "./catalog.js";
export { acme } from "./design-system.js";
`})}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-ts`,children:`// src/catalog.ts : le catalogue de la marque, en types
import type { Catalog } from "@unicorne/components";

export interface AcmeCatalog extends Omit<Catalog, "button" | "button-link"> {
  button: { element: AcmeButton; events: {} };
  card: { element: AcmeCard; events: {} };
}

// src/define.ts : les types de \`document.querySelector("acme-button")\`
declare global {
  interface HTMLElementTagNameMap extends TagNameMap<"acme", AcmeCatalog> {}
}

// src/vue.ts : une entrée de types, pour les applications Vue
declare module "vue" {
  interface GlobalComponents extends VueElements<"acme", AcmeCatalog> {}
}
`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`AcmeCatalog`}),` décrit chaque balise une fois : son élément et ses événements. Les types des balises en dérivent.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Publiez `,(0,c.jsx)(t.code,{children:`src/vue.ts`}),` dans une entrée `,(0,c.jsx)(t.code,{children:`./vue`}),`, de types seulement : `,(0,c.jsx)(t.code,{children:`"./vue": { "types": "./dist/vue.d.ts" }`}),`. `,(0,c.jsx)(t.code,{children:`VueElements`}),` vient de `,(0,c.jsx)(t.code,{children:`@unicorne/components/vue`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`N'exportez pas depuis `,(0,c.jsx)(t.code,{children:`index.ts`}),` la classe d'une surcharge chargée par `,(0,c.jsx)(t.code,{children:`import()`}),` : `,(0,c.jsx)(t.code,{children:`index.js`}),` la contiendrait. Publiez-la dans sa propre entrée, comme `,(0,c.jsx)(t.code,{children:`./acme-button`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Déclarez `,(0,c.jsx)(t.code,{children:`"sideEffects": ["**/*.css", "./dist/define.js"]`}),` dans `,(0,c.jsx)(t.code,{children:`package.json`}),`. Le bundler d'une application retire alors les modules qu'elle n'importe pas.`]}),`
`,(0,c.jsx)(t.li,{children:`Partagez une seule copie de la marque entre les applications d'une page. Un second enregistrement garde les balises déjà définies. Son avertissement cite les versions des deux copies.`}),`
`,(0,c.jsxs)(t.li,{children:[`Une application qui ne peut pas partager sa copie l'enregistre sous son propre préfixe : `,(0,c.jsx)(t.code,{children:`acme.withPrefix("acme2").define(Alert)`}),`. Ses balises sont `,(0,c.jsx)(t.code,{children:`acme2-alert`}),`, et son thème reste `,(0,c.jsx)(t.code,{children:`[data-brand="acme"]`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:`Une application enregistre ce qu'elle utilise :`}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-ts`,children:`import { acme, Alert } from "@acme/design-system";

await acme.define(Alert); // acme-alert et acme-icon, sans le bouton d'ACME
`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`define()`}),` se résout quand chaque balise est définie. Pendant le chargement, l'application stylise `,(0,c.jsx)(t.code,{children:`:not(:defined)`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Une application qui utilise tout le catalogue importe `,(0,c.jsx)(t.code,{children:`@acme/design-system/define`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Les règles de `,(0,c.jsx)(t.code,{children:`define()`}),` sont dans sa JSDoc, et ses raisons dans l'`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0006-design-system-de-marque--docs`,children:`ADR 0006`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Une application Vue suit le guide `,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-guides-utiliser-une-marque-dans-une-application-vue--docs`,children:`Utiliser une marque dans une application Vue`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`8-générez-le-manifest`,children:`8. Générez le manifest`}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-js`,children:`// custom-elements-manifest.config.mjs
import { tokensManifest } from "@unicorne/components/cem-plugin";
import { brandResolver } from "@unicorne/tokens/dtcg-sources";

export default {
  globs: ["src/**/*.ts"],
  // The modules of its documentation tools (Node) and of A2UI document no component.
  exclude: [
    "src/define.ts",
    "src/**/*.d.ts",
    "src/docs.ts",
    "src/brand.ts",
    "src/a2ui.ts",
    "src/a2ui-mappings.ts",
  ],
  outdir: ".",
  litelement: true,
  dependencies: true,
  plugins: [
    tokensManifest({
      resolver: brandResolver({ name: "acme", sources: "tokens" }),
      components: { card: { prefix: "acme" } },
      emit: (file) => !file.includes("/node_modules/"),
    }),
  ],
};
`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`dependencies: true`}),` inclut le manifest du socle. Un composant qui étend le socle est documenté avec ce qu'il hérite : attributs, tokens, parts.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`tokensManifest()`}),` documente les tokens de chaque classe qui porte `,(0,c.jsx)(t.code,{children:`@tokens`}),`, depuis les sources DTCG de la marque.`]}),`
`,(0,c.jsxs)(t.li,{children:[`L'analyseur affiche `,(0,c.jsx)(t.code,{children:`Cannot resolve './x.js'`}),` pour les sources TypeScript. Ce message est sans effet.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`9-publiez-les-outils-de-documentation`,children:`9. Publiez les outils de documentation`}),`
`,(0,c.jsxs)(t.p,{children:[`La marque publie sa commande et son serveur MCP, `,(0,c.jsx)(t.code,{children:`acme`}),` et `,(0,c.jsx)(t.code,{children:`acme-mcp`}),`, sur sa documentation : celle du socle, étendue par la sienne : composants, tokens et icônes. Ils ne parlent que d'elle. Suivez la section 6 du guide `,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-guides-consulter-la-documentation-en-ligne-de-commande-et-par-mcp--docs`,children:`Consulter la documentation en ligne de commande et par MCP`}),`.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Gardez le catalogue et les textes de `,(0,c.jsx)(t.code,{children:`designSystem()`}),` dans un module sans import, `,(0,c.jsx)(t.code,{children:`src/brand.ts`}),` : la documentation les lit dans Node.`]}),`
`,(0,c.jsx)(t.li,{children:`Écrivez les descriptions de ses composants pour leurs utilisateurs. Une note pour les auteurs de la marque va dans un commentaire du code.`}),`
`,(0,c.jsxs)(t.li,{children:[`Publiez aussi son site de documentation, déclaré dans `,(0,c.jsx)(t.code,{children:`unicorne.config.ts`}),` : suivez le guide `,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-guides-publier-le-site-de-documentation--docs`,children:`Publier le site de documentation`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`10-publiez-le-catalogue-a2ui`,children:`10. Publiez le catalogue A2UI`}),`
`,(0,c.jsxs)(t.p,{children:[`Une application de la marque peut afficher l'interface d'un agent, dessinée par les composants de la marque (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0052-interfaces-g%C3%A9n%C3%A9r%C3%A9es-par-un-agent--docs`,children:`ADR 0052`}),`). La marque publie son catalogue A2UI, et l'entrée qui le rend.`]}),`
`,(0,c.jsxs)(t.ol,{children:[`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[`Ajoutez `,(0,c.jsx)(t.code,{children:`@unicorne/a2ui`}),` aux dépendances. Ajoutez `,(0,c.jsx)(t.code,{children:`@a2ui/web_core`}),` 0.15.0 aux devDependencies et aux peer dependencies facultatives.`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[`Écrivez les correspondances de la marque dans un module sans import, `,(0,c.jsx)(t.code,{children:`src/a2ui-mappings.ts`}),` :`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-ts`,children:`import type { A2uiMappingLayer } from "@unicorne/a2ui/document";

export const acmeCatalogId = "https://acme.example/a2ui/v1/catalog.json";
export const acmeMappings: A2uiMappingLayer = {
  Card: { component: "card", attributes: ["heading"], children: "children" },
};
`})}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[`Exportez-les depuis `,(0,c.jsx)(t.code,{children:`src/docs.ts`}),`, et ajoutez la commande `,(0,c.jsx)(t.code,{children:`a2ui`}),` à la CLI de la marque :`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-js`,children:`// bin/acme.js
commands: { a2ui: a2uiCommand({ catalogId: acmeCatalogId, mappings: acmeMappings }) },
`})}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[`Écrivez le catalogue A2UI à la fin du build : `,(0,c.jsx)(t.code,{children:`… && cem analyze && node bin/acme.js a2ui > a2ui-catalog.json`}),`.`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[`Écrivez l'entrée du renderer, `,(0,c.jsx)(t.code,{children:`src/a2ui.ts`}),` :`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-ts`,children:`import { a2uiCatalog, socleComponents, type A2uiCatalogDocument } from "@unicorne/a2ui";

export const acmeA2uiCatalog = (document: A2uiCatalogDocument) =>
  a2uiCatalog({
    designSystem: acme,
    document,
    components: { ...socleComponents, card: AcmeCard },
    mappings: acmeMappings,
  });
`})}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[`Ajoutez `,(0,c.jsx)(t.code,{children:`src/a2ui.ts`}),` aux entrées de Vite, et `,(0,c.jsx)(t.code,{children:`/^@a2ui\\//`}),` à `,(0,c.jsx)(t.code,{children:`external`}),`.`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[`Exportez `,(0,c.jsx)(t.code,{children:`./a2ui`}),` et `,(0,c.jsx)(t.code,{children:`./a2ui-catalog.json`}),`. Ajoutez `,(0,c.jsx)(t.code,{children:`a2ui-catalog.json`}),` à `,(0,c.jsx)(t.code,{children:`files`}),`.`]}),`
`]}),`
`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Le catalogue A2UI reprend les correspondances du socle dont le composant est dans le catalogue de la marque.`}),`
`,(0,c.jsxs)(t.li,{children:[`Une correspondance du même nom remplace celle du socle. `,(0,c.jsx)(t.code,{children:`{ Badge: null }`}),` la retire.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Une correspondance donne ce que la documentation ignore. Sa JSDoc, `,(0,c.jsx)(t.code,{children:`ComponentMapping`}),`, en décrit les champs.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Une application suit le guide `,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-guides-afficher-l-interface-d-un-agent--docs`,children:`Afficher l'interface d'un agent`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`11-héritez-des-outils-du-socle`,children:`11. Héritez des outils du socle`}),`
`,(0,c.jsxs)(t.ol,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Écrivez `,(0,c.jsx)(t.code,{children:`oxlint.config.ts`}),` : `,(0,c.jsx)(t.code,{children:`defineConfig({ extends: [unicorne], rules: {…} })`}),`, avec `,(0,c.jsx)(t.code,{children:`unicorne`}),` de `,(0,c.jsx)(t.code,{children:`@unicorne/config/oxlint`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Écrivez `,(0,c.jsx)(t.code,{children:`oxfmt.config.ts`}),` : `,(0,c.jsx)(t.code,{children:`{ ...unicorne, ignorePatterns: [...] }`}),`, avec `,(0,c.jsx)(t.code,{children:`unicorne`}),` de `,(0,c.jsx)(t.code,{children:`@unicorne/config/oxfmt`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Écrivez `,(0,c.jsx)(t.code,{children:`vitest.config.ts`}),` : `,(0,c.jsx)(t.code,{children:`mergeConfig(viteConfig, unicorneVitest({ root, projects }))`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Écrivez `,(0,c.jsx)(t.code,{children:`.storybook/main.ts`}),` : `,(0,c.jsx)(t.code,{children:`defineMain({ ...unicorneMain({ configDir, catalog, stories, dsds }) })`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Écrivez `,(0,c.jsx)(t.code,{children:`.storybook/preview.ts`}),` : chargez les styles, enregistrez le catalogue, attendez ses balises, puis appelez `,(0,c.jsx)(t.code,{children:`unicornePreview()`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Ajoutez `,(0,c.jsx)(t.code,{children:`./src/define.ts`}),` à `,(0,c.jsx)(t.code,{children:`sideEffects`}),` : le build de Storybook garde alors l'enregistrement.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Déclarez dans `,(0,c.jsx)(t.code,{children:`devDependencies`}),` les outils de ces fichiers (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-r%C3%A9f%C3%A9rence-outils-partag%C3%A9s--docs`,children:`Outils partagés`}),`, section « Outils de la marque »).`]}),`
`,(0,c.jsxs)(t.li,{children:[`Ajoutez le script `,(0,c.jsx)(t.code,{children:`check`}),` : lint, format, `,(0,c.jsx)(t.code,{children:`tsc`}),`, `,(0,c.jsx)(t.code,{children:`unicorne-config dsds`}),`, `,(0,c.jsx)(t.code,{children:`unicorne-config compat`}),`, `,(0,c.jsx)(t.code,{children:`vitest run`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Écrivez `,(0,c.jsx)(t.code,{children:`.nvmrc`}),` (`,(0,c.jsx)(t.code,{children:`26`}),`) et `,(0,c.jsx)(t.code,{children:`.github/workflows/ci.yml`}),`, qui appelle le workflow du socle : `,(0,c.jsx)(t.code,{children:`uses: <dépôt du socle>/.github/workflows/design-system.yml@<ref>`}),`.`]}),`
`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Le Storybook rejoue les stories du socle du catalogue, sous le préfixe de la marque. `,(0,c.jsx)(t.code,{children:`stories: { "toggle-button": null }`}),` en retire.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Une story de la marque s'ajoute par un nom : `,(0,c.jsx)(t.code,{children:`stories: { card: "../src/components/acme-card/*.stories.ts" }`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Chaque entrée et ses options sont dans `,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-r%C3%A9f%C3%A9rence-outils-partag%C3%A9s--docs`,children:`Outils partagés`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`12-vérifiez`,children:`12. Vérifiez`}),`
`,(0,c.jsxs)(t.p,{children:[`À la racine du dépôt du socle, lancez `,(0,c.jsx)(t.code,{children:`npm run example`}),`. La commande empaquette les huit packages du socle, puis installe, construit et teste ACME. Le test vérifie que :`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`le `,(0,c.jsx)(t.code,{children:`dist/`}),` d'ACME importe `,(0,c.jsx)(t.code,{children:`@unicorne/components`}),` au lieu de le copier ;`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`dist/theme.css`}),` contient les seules valeurs d'ACME, sur `,(0,c.jsx)(t.code,{children:`[data-brand="acme"]`}),` ;`]}),`
`,(0,c.jsx)(t.li,{children:`dans une page du socle, une zone ACME affiche les valeurs d'ACME, et le reste de la page celles du socle ;`}),`
`,(0,c.jsx)(t.li,{children:`une zone sombre d'une page claire est sombre et garde un contraste AA, et une zone claire d'une page sombre est claire ;`}),`
`,(0,c.jsx)(t.li,{children:`une zone ACME dans une zone sombre affiche le pas sombre de la palette d'ACME ;`}),`
`,(0,c.jsx)(t.li,{children:`les tokens d'ACME atteignent les composants du socle, et gardent un contraste AA dans les deux thèmes ;`}),`
`,(0,c.jsxs)(t.li,{children:[`les styles d'`,(0,c.jsx)(t.code,{children:`AcmeButton`}),` s'ajoutent à ceux du socle ;`]}),`
`,(0,c.jsxs)(t.li,{children:[`la carte d'ACME lit ses tokens `,(0,c.jsx)(t.code,{children:`--acme-card-*`}),` ;`]}),`
`,(0,c.jsxs)(t.li,{children:[`la modale et la carte d'ACME rendent `,(0,c.jsx)(t.code,{children:`AcmeButton`}),` ;`]}),`
`,(0,c.jsxs)(t.li,{children:[`l'alerte d'ACME rend l'icône `,(0,c.jsx)(t.code,{children:`information`}),` d'ACME, et `,(0,c.jsx)(t.code,{children:`acme-icon`}),` rend l'icône `,(0,c.jsx)(t.code,{children:`star`}),` d'ACME ;`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`acme-text-field`}),` reçoit le thème d'ACME, soumet sa valeur avec son formulaire et la valide ;`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`acme-textarea`}),` reçoit le thème d'ACME et soumet sa valeur avec son formulaire ;`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`acme-autocomplete`}),` propose ses enfants `,(0,c.jsx)(t.code,{children:`<option>`}),`, dans le thème d'ACME, et soumet la suggestion choisie ;`]}),`
`,(0,c.jsxs)(t.li,{children:[`ACME ne propose pas `,(0,c.jsx)(t.code,{children:`button-link`}),` : `,(0,c.jsx)(t.code,{children:`acme.define(ButtonLink)`}),` est rejeté ;`]}),`
`,(0,c.jsxs)(t.li,{children:[`une application qui enregistre seulement `,(0,c.jsx)(t.code,{children:`Alert`}),` définit `,(0,c.jsx)(t.code,{children:`acme-alert`}),` et `,(0,c.jsx)(t.code,{children:`acme-icon`}),`, et ne télécharge pas le bouton d'ACME ;`]}),`
`,(0,c.jsxs)(t.li,{children:[`le `,(0,c.jsx)(t.code,{children:`dist/`}),` d'ACME contient ses icônes en chunks séparés, et aucune icône du socle ;`]}),`
`,(0,c.jsx)(t.li,{children:`la page télécharge seulement les icônes du socle qu'elle affiche ;`}),`
`,(0,c.jsx)(t.li,{children:`la page ne télécharge pas Floating UI, car Chromium ancre les popovers en CSS ;`}),`
`,(0,c.jsxs)(t.li,{children:[`aucune balise `,(0,c.jsx)(t.code,{children:`u-`}),` n'est enregistrée ;`]}),`
`,(0,c.jsxs)(t.li,{children:[`le manifest d'ACME documente ce qu'`,(0,c.jsx)(t.code,{children:`AcmeButton`}),` hérite du socle ;`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`acme`}),` liste le catalogue d'ACME, montre un composant avec ses textes, vérifie du markup, et a sa commande `,(0,c.jsx)(t.code,{children:`texts`}),` ;`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`acme-mcp`}),` répond à un client MCP, avec son outil `,(0,c.jsx)(t.code,{children:`get_texts`}),` ;`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`a2ui-catalog.json`}),` offre la carte d'ACME, et aucun composant hors de son catalogue ; `,(0,c.jsx)(t.code,{children:`acme a2ui`}),` affiche ce document ;`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`dist/a2ui.js`}),` importe les adaptateurs du socle, et `,(0,c.jsx)(t.code,{children:`dist/index.js`}),` n'importe rien d'A2UI ;`]}),`
`,(0,c.jsx)(t.li,{children:`la documentation d'ACME ne nomme ni le socle, ni ses ADR, ni ses classes ;`}),`
`,(0,c.jsx)(t.li,{children:`ACME, copié hors du dépôt, s'installe et se construit avec les seuls outils qu'il déclare ;`}),`
`,(0,c.jsxs)(t.li,{children:[`le `,(0,c.jsx)(t.code,{children:`check`}),` d'ACME passe : lint, format, types, DSDS, `,(0,c.jsx)(t.code,{children:`compat`}),`, ses tests et les stories du socle en `,(0,c.jsx)(t.code,{children:`acme-*`}),` ;`]}),`
`,(0,c.jsxs)(t.li,{children:[`le Storybook d'ACME rend `,(0,c.jsx)(t.code,{children:`acme-button`}),` sur la page du bouton du socle, et la carte d'ACME ;`]}),`
`,(0,c.jsxs)(t.li,{children:[`le Storybook d'ACME n'a ni `,(0,c.jsx)(t.code,{children:`button-link`}),`, hors de son catalogue, ni `,(0,c.jsx)(t.code,{children:`toggle-button`}),`, qu'il retire.`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[`Une marque dont une application rend ses pages sur un serveur suit le guide `,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-guides-rendre-une-marque-sur-un-serveur--docs`,children:`Rendre une marque sur un serveur`}),`.`]}),`
`,(0,c.jsxs)(t.p,{children:[`La commande empaquette ensuite ACME, puis installe, construit et teste l'application Vue `,(0,c.jsx)(t.code,{children:`examples/acme-vue-app`}),` (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-guides-utiliser-une-marque-dans-une-application-vue--docs`,children:`Utiliser une marque dans une application Vue`}),`).`]})]})}function s(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),r(),i()})))()}l();export{s as default};