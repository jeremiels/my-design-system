import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t}from"./chunk-W22LQPXL-2iraCNOQ.js";import{C as n,S as r,x as i,y as a}from"./iframe-Dk-EjHG6.js";function o(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...n(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(a,{title:`Documentation/Référence/Contrôleurs et état`}),`
`,(0,c.jsx)(t.h1,{id:`contrôleurs-et-état`,children:`Contrôleurs et état`}),`
`,(0,c.jsxs)(t.p,{children:[`Un composant composite sépare trois couches (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0010-%C3%A9tat-contr%C3%B4leurs-et-mixins--docs`,children:`ADR 0010`}),`) :`]}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Couche`}),(0,c.jsx)(`th`,{children:`Emplacement`}),(0,c.jsx)(`th`,{children:`Contenu`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`État`}),(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`packages/components/src/state/`})}),(0,c.jsx)(`td`,{children:`Des fonctions pures, sans DOM ni Lit, testées dans Node`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Connexion`}),(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`packages/components/src/controllers/`})}),(0,c.jsx)(`td`,{children:`Des reactive controllers de Lit : le DOM, l'ARIA, les événements`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Composant`}),(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`packages/components/src/components/`})}),(0,c.jsx)(`td`,{children:`Les propriétés publiques, le rendu, les styles`})]})]})]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Un contrôleur est un objet que le composant crée. Il n'ajoute ni propriété ni attribut au composant.`}),`
`,(0,c.jsxs)(t.li,{children:[`Un comportement qui a une API publique est un mixin : voir `,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-r%C3%A9f%C3%A9rence-mixins--docs`,children:`Mixins`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`@unicorne/components`}),` exporte les contrôleurs, leurs feuilles et les fonctions d'état. Les marques les utilisent dans leurs propres composants.`]}),`
`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-ts`,children:`import {
  AnchoredPopoverController,
  anchoredPopoverStyles,
  DSBaseElement,
} from "@unicorne/components";

export class AcmeMenu extends DSBaseElement {
  static styles = [DSBaseElement.styles ?? [], anchoredPopoverStyles, acmeMenuStyles];

  #popover = new AnchoredPopoverController(this);
}
`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Créez un contrôleur dans un champ de la classe, ou dans son constructeur.`}),`
`,(0,c.jsxs)(t.li,{children:[`Un contrôleur n'adopte aucune feuille. Ajoutez la feuille qu'il exporte à `,(0,c.jsx)(t.code,{children:`static styles`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Un contrôleur n'apparaît pas dans le manifest. Le composant déclare les membres `,(0,c.jsx)(t.code,{children:`protected`}),` qu'une marque surcharge, et les passe au contrôleur.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`commandscontroller`,children:`CommandsController`}),`
`,(0,c.jsxs)(t.p,{children:[`Permet à un composant de recevoir des commandes : d'un `,(0,c.jsx)(t.code,{children:`<button commandfor command>`}),` natif, ou d'un composant avec `,(0,c.jsx)(t.code,{children:`withInvoker`}),`. `,(0,c.jsx)(t.code,{children:`Modal`}),` le crée.`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-ts`,children:`export class AcmeDrawer extends DSBaseElement {
  constructor() {
    super();
    new CommandsController(this, (event) => this.handleCommand(event));
  }

  protected handleCommand(event: CommandEvent) {
    if (event.command === "--toggle-drawer") {
      this.open = !this.open;
    }
  }
}
`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Le second argument reçoit chaque commande : `,(0,c.jsx)(t.code,{children:`event.command`}),` est son nom, `,(0,c.jsx)(t.code,{children:`event.source`}),` le bouton.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Nommez les commandes d'un composant avec le préfixe `,(0,c.jsx)(t.code,{children:`--`}),`. Le navigateur n'envoie jamais une commande intégrée (`,(0,c.jsx)(t.code,{children:`show-modal`}),`) à un custom element.`]}),`
`,(0,c.jsx)(t.li,{children:`Ignorez les commandes inconnues : le polyfill envoie aussi les commandes intégrées.`}),`
`,(0,c.jsx)(t.li,{children:`Là où Invoker Commands manquent, le premier composant connecté charge le polyfill. Les boutons natifs de la page en ont besoin.`}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`anchoredpopovercontroller`,children:`AnchoredPopoverController`}),`
`,(0,c.jsxs)(t.p,{children:[`Affiche un popover du shadow root dans le top layer, ancré sous un autre élément du même shadow root : la liste d'un autocomplete, un menu, une infobulle. `,(0,c.jsx)(t.code,{children:`ComboboxBase`}),` le crée.`]}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Membre`}),(0,c.jsx)(`th`,{children:`Description`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`open(popover, ancre)`})}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[`Affiche `,(0,c.jsx)(t.code,{children:`popover`}),` dans le top layer, sous `,(0,c.jsx)(t.code,{children:`ancre`}),`. La promesse se résout une fois le popover
affiché et positionné.`]})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`close(popover)`})}),(0,c.jsxs)(`td`,{children:[`Masque `,(0,c.jsx)(t.code,{children:`popover`}),` tout de suite`]})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`isOpen(popover)`})}),(0,c.jsxs)(`td`,{children:[`Dit si `,(0,c.jsx)(t.code,{children:`popover`}),` est ouvert`]})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`anchoredPopoverStyles`})}),(0,c.jsxs)(`td`,{children:[`La feuille du contrôleur, exportée à part : le composant l'ajoute à `,(0,c.jsx)(t.code,{children:`static styles`})]})]})]})]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-ts`,children:`export class AcmeMenu extends DSBaseElement {
  static styles = [DSBaseElement.styles ?? [], anchoredPopoverStyles, acmeMenuStyles];

  #popover = new AnchoredPopoverController(this);

  render() {
    return html\`
      <button id="trigger" type="button" @click=\${this.#toggle}>Actions</button>
      <div class="menu" popover="manual"><slot></slot></div>
    \`;
  }

  #toggle = () => {
    const menu = this.renderRoot.querySelector<HTMLElement>(".menu")!;
    const trigger = this.renderRoot.querySelector<HTMLElement>("#trigger")!;
    if (this.#popover.isOpen(menu)) {
      this.#popover.close(menu);
    } else {
      void this.#popover.open(menu, trigger);
    }
  };
}
`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Chaque `,(0,c.jsx)(t.code,{children:`[popover]`}),` du shadow root est un `,(0,c.jsx)(t.code,{children:`popover="manual"`}),` ancré. Le composant décide de sa fermeture : Escape, un clic à l'extérieur, un choix. `,(0,c.jsx)(t.code,{children:`DismissController`}),` détecte les trois premiers.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Le contrôleur pose `,(0,c.jsx)(t.code,{children:`data-open`}),` sur le popover ouvert, dans tous les navigateurs. La feuille du composant écrit l'état ouvert sur `,(0,c.jsx)(t.code,{children:`[data-open]`}),`, pas sur `,(0,c.jsx)(t.code,{children:`:popover-open`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Un popover fermé est masqué par `,(0,c.jsx)(t.code,{children:`display: none !important`}),`. Ni le `,(0,c.jsx)(t.code,{children:`display`}),` du composant ni un `,(0,c.jsx)(t.code,{children:`::part()`}),` de marque ne l'affichent.`]}),`
`,(0,c.jsx)(t.li,{children:`Le popover se place sous son ancre, aligné sur son bord de début, au moins aussi large. Il se retourne au-dessus quand il déborderait du viewport.`}),`
`,(0,c.jsx)(t.li,{children:`Sa marge de bloc est l'espace entre l'ancre et lui.`}),`
`,(0,c.jsx)(t.li,{children:`Le contrôleur ferme les popovers qu'il a ouverts quand le composant quitte le document.`}),`
`,(0,c.jsx)(t.li,{children:`Le contrôleur ne fournit aucun token : la feuille du composant peint le popover.`}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`support-navigateurs`,children:`Support navigateurs`}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Navigateurs`}),(0,c.jsx)(`th`,{children:`Placement`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Chrome et Edge 129, Firefox 147, Safari 26`}),(0,c.jsxs)(`td`,{children:[`CSS anchor positioning : `,(0,c.jsx)(t.code,{children:`position-area`}),`, `,(0,c.jsx)(t.code,{children:`position-try-fallbacks`}),` et `,(0,c.jsx)(t.code,{children:`anchor-size()`})]})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Chrome et Edge 114 à 128, Firefox 125 à 146, Safari 17 à 18`}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[`Top layer, et Floating UI (`,(0,c.jsx)(t.code,{children:`@floating-ui/dom`}),`) chargé avec `,(0,c.jsx)(t.code,{children:`import()`}),` au premier composant
connecté. Le popover se réduit aussi à l'espace disponible.`]})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Chrome et Edge 111 à 113, Firefox 115 à 124, Safari 16.4 à 16.x`}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[`Pas de top layer : le popover est fixé au-dessus de la page (`,(0,c.jsx)(t.code,{children:`--u-z-index-overlay`}),`), et
Floating UI le positionne. Un ancêtre qui coupe son débordement le coupe aussi.`]})})]})]})]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`src/polyfills/anchor-positioning.ts`}),` détecte les deux API à chaque appel : `,(0,c.jsx)(t.code,{children:`cssAnchors()`}),` et `,(0,c.jsx)(t.code,{children:`supportsPopover()`}),`.`]}),`
`,(0,c.jsx)(t.li,{children:`Une application dont les navigateurs ancrent en CSS ne télécharge jamais Floating UI.`}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`listboxcontroller`,children:`ListboxController`}),`
`,(0,c.jsxs)(t.p,{children:[`Rend une liste d'options dans le shadow root, `,(0,c.jsx)(t.code,{children:`role="listbox"`}),`. Son option active suit le clavier, et le focus reste sur un contrôle : l'input d'un autocomplete, le bouton d'un select. `,(0,c.jsx)(t.code,{children:`EditableComboboxBase`}),` et `,(0,c.jsx)(t.code,{children:`Select`}),` le créent.`]}),`
`,(0,c.jsx)(t.p,{children:`Le contrôleur relie la liste au DOM. Il ne tient aucun état : le composant lui donne les options et l'index de l'option active.`}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Option du constructeur`}),(0,c.jsx)(`th`,{children:`Description`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`labelledBy`})}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[`L'`,(0,c.jsx)(t.code,{children:`id`}),` de l'élément du shadow root qui nomme la liste : `,(0,c.jsx)(t.code,{children:`fieldIds.label`}),` pour un champ`]})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`options()`})}),(0,c.jsx)(`td`,{children:`Les options que la liste affiche, dans l'ordre`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`activeIndex()`})}),(0,c.jsx)(`td`,{children:`L'index de l'option active, -1 sans option active`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`activate(index)`})}),(0,c.jsx)(`td`,{children:`Appelé quand le pointeur passe sur une option activée`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`select(option)`})}),(0,c.jsx)(`td`,{children:`Appelé quand l'utilisateur clique une option activée`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`renderOption(option, index)`})}),(0,c.jsxs)(`td`,{children:[`Optionnel : rend le contenu d'une option. Par défaut, son `,(0,c.jsx)(t.code,{children:`label`}),` ou sa `,(0,c.jsx)(t.code,{children:`value`})]})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`id`})}),(0,c.jsxs)(`td`,{children:[`Optionnel : l'`,(0,c.jsx)(t.code,{children:`id`}),` de la liste. Par défaut, `,(0,c.jsx)(t.code,{children:`listbox`})]})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`multiple()`}),`, `,(0,c.jsx)(t.code,{children:`selected(option, index)`})]}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[`Optionnels : une liste à plusieurs choix. Elle porte `,(0,c.jsx)(t.code,{children:`aria-multiselectable`}),`, et
`,(0,c.jsx)(t.code,{children:`aria-selected`}),` dit le choix de chaque option.`]})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`busy()`})}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[`Optionnel : les options se chargent. La liste porte `,(0,c.jsx)(t.code,{children:`aria-busy`}),`, et peut rester vide pendant
ce temps.`]})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`status()`})}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[`Optionnel : le texte d'une ligne à la fin de la liste, la part `,(0,c.jsx)(t.code,{children:`status`}),`. Une chaîne vide ne
rend aucune ligne.`]})})]})]})]}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Membre`}),(0,c.jsx)(`th`,{children:`Description`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`render()`})}),(0,c.jsxs)(`td`,{children:[`Rend la liste et le slot masqué des enfants `,(0,c.jsx)(t.code,{children:`<option>`})]})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`id`})}),(0,c.jsxs)(`td`,{children:[`L'`,(0,c.jsx)(t.code,{children:`id`}),` de la liste, pour l'`,(0,c.jsx)(t.code,{children:`aria-controls`}),` du contrôle`]})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`activeDescendant`})}),(0,c.jsxs)(`td`,{children:[`Pour le contrôle : son `,(0,c.jsx)(t.code,{children:`aria-activedescendant`}),`, l'`,(0,c.jsx)(t.code,{children:`id`}),` de l'option active ou `,(0,c.jsx)(t.code,{children:`nothing`})]})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`activeOption`})}),(0,c.jsxs)(`td`,{children:[`L'option active, ou `,(0,c.jsx)(t.code,{children:`undefined`})]})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`childOptions`})}),(0,c.jsxs)(`td`,{children:[`Les enfants `,(0,c.jsx)(t.code,{children:`<option>`}),` de l'hôte, en données`]})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`listboxStyles`}),`, `,(0,c.jsx)(t.code,{children:`listboxTokens`})]}),(0,c.jsxs)(`td`,{children:[`Les feuilles du contrôleur, exportées à part : les tokens d'abord dans `,(0,c.jsx)(t.code,{children:`static styles`})]})]})]})]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`aria-activedescendant`}),` ne vise qu'un élément de son arbre (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0007-champs-de-formulaire--docs`,children:`ADR 0007`}),`). La liste rend donc ses propres copies des options, dans le shadow root du contrôle.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Le contrôleur lit les enfants `,(0,c.jsx)(t.code,{children:`<option>`}),` et suit leurs changements. Il ne les modifie jamais : un framework continue de les rendre.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Un hôte rendu par un serveur lit ses enfants après son premier rendu. Ce rendu est alors celui du serveur (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0014-vue-et-rendu-serveur--docs`,children:`ADR 0014`}),`).`]}),`
`,(0,c.jsx)(t.li,{children:`Un appui du pointeur sur la liste garde le focus sur le contrôle.`}),`
`,(0,c.jsx)(t.li,{children:`La liste défile jusqu'à l'option active quand son index change.`}),`
`,(0,c.jsxs)(t.li,{children:[`L'option active porte `,(0,c.jsx)(t.code,{children:`data-active`}),`. Sans `,(0,c.jsx)(t.code,{children:`multiple()`}),`, elle porte aussi `,(0,c.jsx)(t.code,{children:`aria-selected="true"`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`La ligne de `,(0,c.jsx)(t.code,{children:`status()`}),` reste visible en bas de la liste qui défile. Elle est masquée aux technologies d'assistance : annoncez son texte par une live region.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Les tokens `,(0,c.jsx)(t.code,{children:`--u-listbox-*`}),` viennent de `,(0,c.jsx)(t.code,{children:`@unicorne/tokens`}),` (`,(0,c.jsx)(t.code,{children:`src/component/listbox/`}),`). Le composant les documente avec `,(0,c.jsx)(t.code,{children:`@tokens listbox`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`rovingfocuscontroller`,children:`RovingFocusController`}),`
`,(0,c.jsxs)(t.p,{children:[`Donne un tabindex mobile aux éléments d'un composant composite : Tab atteint un élément, les flèches déplacent le focus vers les autres. `,(0,c.jsx)(t.code,{children:`RadioGroup`}),`, `,(0,c.jsx)(t.code,{children:`Tabs`}),`, `,(0,c.jsx)(t.code,{children:`Toolbar`}),` et `,(0,c.jsx)(t.code,{children:`Menu`}),` le créent.`]}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Option du constructeur`}),(0,c.jsx)(`th`,{children:`Description`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`items()`})}),(0,c.jsx)(`td`,{children:`Les éléments, dans l'ordre : les radios d'un groupe, les onglets d'une liste`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`activeIndex()`})}),(0,c.jsx)(`td`,{children:(0,c.jsx)(t.p,{children:`L'index de l'élément que Tab atteint. -1, ou un élément désactivé : le premier élément
activé.`})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`axis()`})}),(0,c.jsxs)(`td`,{children:[`Les flèches qui déplacent le focus : `,(0,c.jsx)(t.code,{children:`vertical`}),`, `,(0,c.jsx)(t.code,{children:`horizontal`}),` ou `,(0,c.jsx)(t.code,{children:`both`})]})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`homeEnd`})}),(0,c.jsx)(`td`,{children:`Home et End vont au premier et au dernier élément`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`moved(index)`})}),(0,c.jsx)(`td`,{children:`Appelé une fois le focus déplacé par le clavier : un groupe de radios coche l'élément`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`isDisabled(élément)`})}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[`Optionnel : dit si l'utilisateur n'atteint pas l'élément. Par défaut, `,(0,c.jsx)(t.code,{children:`:disabled`}),` ou
`,(0,c.jsx)(t.code,{children:`aria-disabled="true"`}),`.`]})})]})]})]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Le contrôleur pose le `,(0,c.jsx)(t.code,{children:`tabindex`}),` des éléments après chaque rendu de l'hôte : 0 pour l'élément que Tab atteint, -1 pour les autres.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Rendez l'hôte de nouveau quand ses éléments changent, au `,(0,c.jsx)(t.code,{children:`slotchange`}),` de son slot.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Un déplacement boucle aux extrémités, saute les éléments désactivés et suit le sens du texte (`,(0,c.jsx)(t.code,{children:`state/collection.ts`}),`).`]}),`
`,(0,c.jsx)(t.li,{children:`L'élément d'une touche est le plus proche de sa cible : les éléments peuvent s'imbriquer, comme dans un arbre.`}),`
`,(0,c.jsx)(t.li,{children:`Une touche avec Alt, Ctrl ou Meta reste à la page.`}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`dismisscontroller`,children:`DismissController`}),`
`,(0,c.jsxs)(t.p,{children:[`Ferme un popup de son hôte, et dit pourquoi : Échap, un appui hors de l'hôte, le focus qui le quitte. `,(0,c.jsx)(t.code,{children:`ComboboxBase`}),` le crée, pour Échap et le focus.`]}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Option du constructeur`}),(0,c.jsx)(`th`,{children:`Description`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`active(reason)`})}),(0,c.jsx)(`td`,{children:`Dit si cette cause ferme maintenant : le popup est ouvert, par exemple`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`dismiss(reason)`})}),(0,c.jsxs)(`td`,{children:[`Ferme le popup. `,(0,c.jsx)(t.code,{children:`reason`}),` vaut `,(0,c.jsx)(t.code,{children:`escape-key`}),`, `,(0,c.jsx)(t.code,{children:`outside-press`}),` ou `,(0,c.jsx)(t.code,{children:`focus-out`}),`.`]})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`escapeKey`})}),(0,c.jsx)(`td`,{children:`Échap dans l'hôte ferme`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`outsidePress`})}),(0,c.jsx)(`td`,{children:`Un appui hors de l'hôte ferme`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`focusOut`})}),(0,c.jsx)(`td`,{children:`Le focus qui quitte l'hôte ferme`})]})]})]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-ts`,children:`export class AcmeMenu extends DSBaseElement {
  constructor() {
    super();
    new DismissController(this, {
      active: () => this.open,
      dismiss: (reason) => this.hide(reason),
      escapeKey: true,
      outsidePress: true,
      focusOut: true,
    });
  }
}
`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Le composant choisit les causes, et transmet `,(0,c.jsx)(t.code,{children:`reason`}),` à son événement (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-r%C3%A9f%C3%A9rence-api-des-composants--docs`,children:`API des composants`}),`, section 5).`]}),`
`,(0,c.jsx)(t.li,{children:`Le contrôleur empêche l'action par défaut d'Échap et arrête sa propagation : une modale autour de l'hôte reste ouverte.`}),`
`,(0,c.jsx)(t.li,{children:`Échap ne ferme rien pendant qu'une méthode de saisie compose le texte.`}),`
`,(0,c.jsx)(t.li,{children:`Un appui hors de l'hôte descend et remonte hors de lui. Une sélection de texte qui finit dehors ne ferme rien.`}),`
`,(0,c.jsx)(t.li,{children:`Le chemin de l'événement traverse les shadow roots. Un popup du shadow root, dans le top layer, est dans l'hôte.`}),`
`,(0,c.jsx)(t.li,{children:`Le focus qui passe à un enfant de l'hôte ne le quitte pas.`}),`
`,(0,c.jsxs)(t.li,{children:[`Un appui dehors qui déplace le focus ferme tout de suite, avec la cause `,(0,c.jsx)(t.code,{children:`outside-press`}),`, et non `,(0,c.jsx)(t.code,{children:`focus-out`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Une modale n'en a pas besoin : le navigateur ferme le `,(0,c.jsx)(t.code,{children:`<dialog>`}),`, et seul le `,(0,c.jsx)(t.code,{children:`<dialog>`}),` reçoit un appui sur son `,(0,c.jsx)(t.code,{children:`::backdrop`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`hoverintentcontroller`,children:`HoverIntentController`}),`
`,(0,c.jsxs)(t.p,{children:[`Montre un popup tant que le pointeur reste sur son hôte, ou que le focus du clavier y est. `,(0,c.jsx)(t.code,{children:`Tooltip`}),` le crée.`]}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Option du constructeur`}),(0,c.jsx)(`th`,{children:`Description`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`show(reason)`})}),(0,c.jsxs)(`td`,{children:[`Montre le popup : `,(0,c.jsx)(t.code,{children:`hover`}),` ou `,(0,c.jsx)(t.code,{children:`focus-in`})]})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`hide()`})}),(0,c.jsx)(`td`,{children:`Cache le popup : le pointeur est parti`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`showDelay`}),`, `,(0,c.jsx)(t.code,{children:`hideDelay`})]}),(0,c.jsx)(`td`,{children:`Les délais, en millisecondes : 300 et 100 par défaut`})]})]})]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Un passage bref du pointeur ne montre rien.`}),`
`,(0,c.jsx)(t.li,{children:`Le pointeur va du déclencheur au popup sans le cacher : le popup descend de l'hôte.`}),`
`,(0,c.jsxs)(t.li,{children:[`Le focus du clavier (`,(0,c.jsx)(t.code,{children:`:focus-visible`}),`) montre tout de suite, pas un clic.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Le focus qui part est le rôle de `,(0,c.jsx)(t.code,{children:`DismissController`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`overflowcontroller`,children:`OverflowController`}),`
`,(0,c.jsxs)(t.p,{children:[`Dit si le contenu d'un conteneur qui défile dépasse son début ou sa fin, et le fait défiler. `,(0,c.jsx)(t.code,{children:`Tabs`}),` le crée, pour ses boutons de défilement, et `,(0,c.jsx)(t.code,{children:`Table`}),`, pour sa zone qui défile.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Le constructeur reçoit l'hôte et une fonction qui donne le conteneur.`}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`start`}),` et `,(0,c.jsx)(t.code,{children:`end`}),` disent si du contenu dépasse le début ou la fin, dans le sens du texte.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`scroll("start" | "end")`}),` fait défiler le conteneur de la plus grande part de sa largeur.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`scrolls`}),` dit si le conteneur défile, sur l'un ou l'autre axe. `,(0,c.jsx)(t.code,{children:`Table`}),` rend alors sa zone focalisable.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Le contrôleur mesure après chaque rendu de l'hôte, à chaque changement de taille (`,(0,c.jsx)(t.code,{children:`ResizeObserver`}),`) et à chaque défilement. Il rend l'hôte de nouveau quand une mesure change.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`directioncontroller`,children:`DirectionController`}),`
`,(0,c.jsxs)(t.p,{children:[`Lit la direction du texte de son hôte à sa connexion : `,(0,c.jsx)(t.code,{children:`:dir()`}),` manque à la `,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-r%C3%A9f%C3%A9rence-support-navigateurs--docs`,children:`matrice`}),`. `,(0,c.jsx)(t.code,{children:`Calendar`}),`, `,(0,c.jsx)(t.code,{children:`Pagination`}),`, `,(0,c.jsx)(t.code,{children:`Tabs`}),`, `,(0,c.jsx)(t.code,{children:`BreadcrumbItem`}),` et `,(0,c.jsx)(t.code,{children:`TreeItem`}),` le créent, pour leurs chevrons (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0032-bouton-bascule-divulgation-et-chevrons--docs`,children:`ADR 0032`}),`).`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Le constructeur reçoit l'hôte.`}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`rtl`}),` dit si le texte va de droite à gauche.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`side("start" | "end")`}),` donne le côté physique, `,(0,c.jsx)(t.code,{children:`left`}),` ou `,(0,c.jsx)(t.code,{children:`right`}),` : `,(0,c.jsx)(t.code,{children:'chevron-${side("end")}'}),`.`]}),`
`,(0,c.jsx)(t.li,{children:`Le contrôleur rend l'hôte de nouveau quand la direction change à une connexion. Le premier rendu, sur un serveur aussi, va de gauche à droite.`}),`
`,(0,c.jsxs)(t.li,{children:[`Une touche fléchée lit la direction au moment de l'appui : `,(0,c.jsx)(t.code,{children:`calendar`}),` et `,(0,c.jsx)(t.code,{children:`tree`}),` la lisent dans leur gestionnaire de clavier.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`loadcontroller`,children:`LoadController`}),`
`,(0,c.jsxs)(t.p,{children:[`Charge des données pour son hôte, d'un serveur par exemple, un chargement à la fois (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0026-grandes-listes-et-options-charg%C3%A9es--docs`,children:`ADR 0026`}),`). `,(0,c.jsx)(t.code,{children:`EditableComboboxBase`}),` le crée, pour `,(0,c.jsx)(t.code,{children:`loadOptions`}),`.`]}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Membre`}),(0,c.jsx)(`th`,{children:`Description`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`new LoadController(hôte, {delay, slowDelay})`})}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`delay()`}),` : les millisecondes entre le dernier `,(0,c.jsx)(t.code,{children:`load()`}),` et le début de sa tâche, `,(0,c.jsx)(t.code,{children:`0`}),` par
défaut. `,(0,c.jsx)(t.code,{children:`slowDelay`}),` : la durée d'une tâche avant `,(0,c.jsx)(t.code,{children:`slow`}),`, `,(0,c.jsx)(t.code,{children:`500`}),` par défaut.`]})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`load(task)`})}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[`Lance `,(0,c.jsx)(t.code,{children:`task(signal)`}),` après le délai. Remplace le chargement précédent : annule sa tâche
et ignore sa réponse.`]})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`clear()`})}),(0,c.jsxs)(`td`,{children:[`Annule le chargement et oublie `,(0,c.jsx)(t.code,{children:`value`})]})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`value`})}),(0,c.jsxs)(`td`,{children:[`La réponse de la dernière tâche résolue, ou `,(0,c.jsx)(t.code,{children:`undefined`})]})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`pending`}),`, `,(0,c.jsx)(t.code,{children:`loading`}),`, `,(0,c.jsx)(t.code,{children:`slow`})]}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[`Un chargement attend son délai ou tourne ; une tâche tourne ; elle tourne depuis plus de
`,(0,c.jsx)(t.code,{children:`slowDelay`})]})})]})]})]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`value`}),` garde l'ancienne réponse jusqu'à la nouvelle.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Une tâche rejetée vide `,(0,c.jsx)(t.code,{children:`value`}),`. Son erreur atteint les gestionnaires d'erreurs de la page (`,(0,c.jsx)(t.code,{children:`reportError()`}),`).`]}),`
`,(0,c.jsxs)(t.li,{children:[`L'hôte se rend de nouveau à chaque changement de `,(0,c.jsx)(t.code,{children:`pending`}),`, `,(0,c.jsx)(t.code,{children:`loading`}),`, `,(0,c.jsx)(t.code,{children:`slow`}),` et `,(0,c.jsx)(t.code,{children:`value`}),`.`]}),`
`,(0,c.jsx)(t.li,{children:`La déconnexion de l'hôte annule le chargement.`}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`announcecontroller`,children:`AnnounceController`}),`
`,(0,c.jsxs)(t.p,{children:[`Rend une live region dans le shadow root de son hôte. Les technologies d'assistance lisent ce que reçoit `,(0,c.jsx)(t.code,{children:`announce()`}),`, sans que le focus bouge : le nombre de suggestions, une page chargée, un message enregistré. `,(0,c.jsx)(t.code,{children:`ComboboxBase`}),` le crée.`]}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Membre`}),(0,c.jsx)(`th`,{children:`Description`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`new AnnounceController(hôte, {politeness})`})}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`polite`}),` par défaut (`,(0,c.jsx)(t.code,{children:`role="status"`}),`). `,(0,c.jsx)(t.code,{children:`assertive`}),` (`,(0,c.jsx)(t.code,{children:`role="alert"`}),`) interrompt le lecteur
d'écran, pour une erreur qui ne peut pas attendre.`]})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`render()`})}),(0,c.jsx)(`td`,{children:`Rend la région`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`announce(message)`})}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[`Annonce `,(0,c.jsx)(t.code,{children:`message`}),` au prochain rendu de l'hôte. `,(0,c.jsx)(t.code,{children:`""`}),` vide la région, sans rien annoncer.`]})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`message`})}),(0,c.jsxs)(`td`,{children:[`Le dernier message annoncé, `,(0,c.jsx)(t.code,{children:`""`}),` sans message`]})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`announceStyles`})}),(0,c.jsx)(`td`,{children:`La feuille du contrôleur : elle masque la région à l'écran`})]})]})]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Rendez la région dès le premier rendu. Une région ajoutée avec son texte n'est pas annoncée.`}),`
`,(0,c.jsx)(t.li,{children:`Le même message, deux fois de suite, est annoncé deux fois : le contrôleur change le texte de la région.`}),`
`,(0,c.jsx)(t.li,{children:`La région se vide quand l'hôte quitte le document.`}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`ComboboxBase`}),` annonce chaque nouveau `,(0,c.jsx)(t.code,{children:`popupStatus`}),`, le nombre de suggestions d'`,(0,c.jsx)(t.code,{children:`autocomplete`}),` par exemple.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`sortie-animée`,children:`Sortie animée`}),`
`,(0,c.jsxs)(t.p,{children:[`Trois fonctions animent la sortie d'un élément du top layer, un `,(0,c.jsx)(t.code,{children:`<dialog>`}),` ou un popover, dans toute la matrice. `,(0,c.jsx)(t.code,{children:`Modal`}),` et `,(0,c.jsx)(t.code,{children:`ComboboxBase`}),` les appellent. Ce ne sont pas des contrôleurs : elles ne tiennent aucun état d'un composant.`]}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Fonction`}),(0,c.jsx)(`th`,{children:`Description`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`closeWithTransition(élément, fermer)`})}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[`Appelle `,(0,c.jsx)(t.code,{children:`fermer`}),` (`,(0,c.jsx)(t.code,{children:`dialog.close()`}),`, `,(0,c.jsx)(t.code,{children:`hidePopover()`}),`) à la fin de la transition de sortie de
l'élément`]})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`cancelExitTransition(élément)`})}),(0,c.jsx)(`td`,{children:`Arrête une sortie en cours : l'élément reste ouvert`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`isClosing(élément)`})}),(0,c.jsx)(`td`,{children:`Dit si l'élément est en sortie`})]})]})]}),`
`,(0,c.jsx)(t.p,{children:`La feuille du composant écrit la transition :`}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-css`,children:`dialog {
  opacity: 0;
  transition-property: opacity, display, overlay;
  transition-duration: var(--u-modal-transition-duration);
  transition-behavior: allow-discrete;
}
dialog[open]:where(:not([data-closing])) {
  opacity: 1;
}
@starting-style {
  dialog[open]:where(:not([data-closing])) {
    opacity: 0;
  }
}
`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`L'état fermé est sur l'élément. L'état ouvert est sur `,(0,c.jsx)(t.code,{children:`[open]`}),`, `,(0,c.jsx)(t.code,{children:`:popover-open`}),` ou le `,(0,c.jsx)(t.code,{children:`[data-open]`}),` d'`,(0,c.jsx)(t.code,{children:`AnchoredPopoverController`}),`, suivi de `,(0,c.jsx)(t.code,{children:`:where(:not([data-closing]))`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`L'entrée part de l'état fermé, écrit dans `,(0,c.jsx)(t.code,{children:`@starting-style`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`display`}),` et `,(0,c.jsx)(t.code,{children:`overlay`}),` sont dans `,(0,c.jsx)(t.code,{children:`transition-property`}),`, avec `,(0,c.jsx)(t.code,{children:`transition-behavior: allow-discrete`}),` dans sa propre déclaration.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`closeWithTransition()`}),` attend les animations finies de l'élément et de son `,(0,c.jsx)(t.code,{children:`::backdrop`}),`, pas celles de son contenu. Elle attend 2 secondes au plus.`]}),`
`,(0,c.jsx)(t.li,{children:`Sans transition, en mouvement réduit par exemple, l'élément se ferme tout de suite.`}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`support-navigateurs-1`,children:`Support navigateurs`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Chrome et Edge 117 ont `,(0,c.jsx)(t.code,{children:`overlay`}),` : la fonction ferme l'élément tout de suite, et le CSS anime la sortie.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Firefox et Safari n'ont pas `,(0,c.jsx)(t.code,{children:`overlay`}),`. La fonction pose `,(0,c.jsx)(t.code,{children:`data-closing`}),` : l'élément rejoint son état fermé dans le top layer, puis se ferme.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Sans `,(0,c.jsx)(t.code,{children:`@starting-style`}),` (Chrome avant 117, Firefox avant 129, Safari avant 17.5), l'entrée est instantanée.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`état-dune-collection`,children:`État d'une collection`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`packages/components/src/state/collection.ts`}),` calcule l'élément actif d'une collection : les options d'une liste, les membres d'un composant composite (radios, onglets, éléments de menu).`]}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Fonction`}),(0,c.jsx)(`th`,{children:`Description`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`moveIndex(éléments, index, déplacement)`})}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[`L'index de l'élément actif après un déplacement : `,(0,c.jsx)(t.code,{children:`next`}),`, `,(0,c.jsx)(t.code,{children:`previous`}),`, `,(0,c.jsx)(t.code,{children:`first`}),`, `,(0,c.jsx)(t.code,{children:`last`}),` ou
`,(0,c.jsx)(t.code,{children:`none`})]})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`enabledIndexes(éléments)`})}),(0,c.jsx)(`td`,{children:`Les index des éléments activés`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`collectionKeyMove(touche, { axis, direction, homeEnd })`})}),(0,c.jsxs)(`td`,{children:[`Le déplacement d'une touche, `,(0,c.jsx)(t.code,{children:`undefined`}),` pour une touche qui ne déplace rien`]})]})]})]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Un déplacement boucle aux extrémités et saute les éléments désactivés.`}),`
`,(0,c.jsx)(t.li,{children:`Sans élément activé, aucun élément n'est actif : l'index vaut -1.`}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`axis`}),` choisit les flèches : ArrowDown et ArrowUp pour `,(0,c.jsx)(t.code,{children:`vertical`}),`, ArrowRight et ArrowLeft pour `,(0,c.jsx)(t.code,{children:`horizontal`}),`, les quatre pour `,(0,c.jsx)(t.code,{children:`both`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`direction`}),` vaut `,(0,c.jsx)(t.code,{children:`ltr`}),` par défaut. En `,(0,c.jsx)(t.code,{children:`rtl`}),`, ArrowLeft va à l'élément suivant.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`homeEnd`}),` fait de Home et End des déplacements. Il vaut `,(0,c.jsx)(t.code,{children:`false`}),` par défaut : dans un input, ces touches déplacent le curseur.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`recherche-par-saisie`,children:`Recherche par saisie`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`packages/components/src/state/typeahead.ts`}),` trouve l'élément dont le libellé commence par le texte tapé. `,(0,c.jsx)(t.code,{children:`Select`}),` et `,(0,c.jsx)(t.code,{children:`Menu`}),` l'utilisent.`]}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Membre`}),(0,c.jsx)(`th`,{children:`Description`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`typeahead(état, touche, instant, éléments, index)`})}),(0,c.jsx)(`td`,{children:(0,c.jsx)(t.p,{children:`Ajoute la touche au texte tapé, et renvoie le nouvel état et l'index de l'élément trouvé, -1
sans élément`})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`isTypeaheadKey(événement, état, instant)`})}),(0,c.jsx)(`td`,{children:`Dit si une touche tape un caractère pour la recherche`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`emptyTypeahead`})}),(0,c.jsx)(`td`,{children:`L'état sans texte tapé`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`normalizeText(texte)`})}),(0,c.jsxs)(`td`,{children:[`Le texte sans casse ni accents. Le filtre d'`,(0,c.jsx)(t.code,{children:`autocomplete`}),` l'utilise aussi.`]})]})]})]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Le texte tapé dure 500 ms (`,(0,c.jsx)(t.code,{children:`TYPEAHEAD_DELAY`}),`) après chaque touche.`]}),`
`,(0,c.jsx)(t.li,{children:`Un seul caractère cherche après l'élément actif, en bouclant. Le même caractère tapé de nouveau passe à l'élément suivant qui commence par lui.`}),`
`,(0,c.jsx)(t.li,{children:`Les éléments désactivés sont sautés.`}),`
`,(0,c.jsx)(t.li,{children:`Espace continue un texte tapé. Seule, elle reste au composant : elle choisit l'élément actif.`}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`sélection`,children:`Sélection`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`packages/components/src/state/selection.ts`}),` tient les valeurs choisies parmi des éléments. `,(0,c.jsx)(t.code,{children:`Select`}),` l'utilise avec `,(0,c.jsx)(t.code,{children:`multiple`}),`, `,(0,c.jsx)(t.code,{children:`Table`}),` avec `,(0,c.jsx)(t.code,{children:`selectable`}),`.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`toggleValue(éléments, valeurs, valeur)`}),` choisit la valeur, ou la retire, dans l'ordre des éléments. Un élément désactivé ne change rien : le même tableau revient.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`orderedValues(éléments, valeurs)`}),` range les valeurs dans l'ordre des éléments, sans les valeurs inconnues.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`toggleAll(éléments, valeurs)`}),` choisit tous les éléments activés, ou aucun quand ils le sont tous. Les éléments désactivés gardent leur choix.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`dates-dun-calendrier`,children:`Dates d'un calendrier`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`packages/components/src/state/calendar.ts`}),` calcule les dates de `,(0,c.jsx)(t.code,{children:`calendar`}),` et de `,(0,c.jsx)(t.code,{children:`date-picker`}),`. Une date est `,(0,c.jsx)(t.code,{children:`{ year, month, day }`}),`, sans heure ni fuseau horaire.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`parseDate(texte)`}),` et `,(0,c.jsx)(t.code,{children:`formatDate(date)`}),` lisent et écrivent le format de HTML, `,(0,c.jsx)(t.code,{children:`YYYY-MM-DD`}),`. Une date impossible donne `,(0,c.jsx)(t.code,{children:`undefined`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`addDays()`}),` et `,(0,c.jsx)(t.code,{children:`addMonths()`}),` déplacent une date. Un mois plus court donne son dernier jour.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`isWithin()`}),` et `,(0,c.jsx)(t.code,{children:`clampDate()`}),` tiennent une date entre `,(0,c.jsx)(t.code,{children:`min`}),` et `,(0,c.jsx)(t.code,{children:`max`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`monthWeeks(année, mois, premierJour)`}),` donne les semaines d'un mois. Un jour d'un mois voisin vaut `,(0,c.jsx)(t.code,{children:`undefined`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`calendarKeyMove(touche, date, options)`}),` donne la date d'une touche de la grille, dans le sens du texte.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`parseRange(texte)`}),` et `,(0,c.jsx)(t.code,{children:`formatRange(période)`}),` lisent et écrivent un intervalle ISO 8601, `,(0,c.jsx)(t.code,{children:`YYYY-MM-DD/YYYY-MM-DD`}),` (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0037-p%C3%A9riodes-de-dates--docs`,children:`ADR 0037`}),`). `,(0,c.jsx)(t.code,{children:`orderRange(a, b)`}),` met deux dates dans l'ordre, `,(0,c.jsx)(t.code,{children:`isInRange(date, période)`}),` dit si une date en fait partie.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`nœuds-dun-arbre`,children:`Nœuds d'un arbre`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`packages/components/src/state/tree.ts`}),` donne les nœuds d'un arbre. `,(0,c.jsx)(t.code,{children:`Tree`}),` lit ses éléments comme des nœuds `,(0,c.jsx)(t.code,{children:`{ expanded, children }`}),`.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`visibleNodes(racines)`}),` donne les nœuds visibles, dans l'ordre : les racines, et les enfants des nœuds ouverts.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`parentOf(racines, nœud)`}),` donne le parent d'un nœud, `,(0,c.jsx)(t.code,{children:`undefined`}),` pour une racine.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`tri-dun-tableau`,children:`Tri d'un tableau`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`packages/components/src/state/table.ts`}),` tient le tri d'un tableau (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0030-tableau--docs`,children:`ADR 0030`}),`). `,(0,c.jsx)(t.code,{children:`Table`}),` montre le tri ; l'application trie ses lignes.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`nextSort(tri, clé)`}),` donne le tri après un appui sur l'en-tête de la colonne `,(0,c.jsx)(t.code,{children:`clé`}),` : l'autre sens sur la colonne qui trie, croissant sur une autre.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`sortRows(lignes, tri, langue)`}),` renvoie une copie des lignes triées : les objets de l'application, que ses `,(0,c.jsx)(t.code,{children:`table-row`}),` montrent. Les nombres et les dates se comparent comme tels, le texte dans l'ordre de la langue, avec ses nombres. Les valeurs vides vont à la fin, dans les deux sens.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`nombres-formatés`,children:`Nombres formatés`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`packages/components/src/state/number.ts`}),` lit et écrit les nombres d'un `,(0,c.jsx)(t.code,{children:`number-field`}),` qui a `,(0,c.jsx)(t.code,{children:`formatOptions`}),` (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0036-nombres-format%C3%A9s--docs`,children:`ADR 0036`}),`). La langue est celle de la page.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`formatNumber(valeur, langue, options)`}),` montre la valeur, au format de HTML, avec `,(0,c.jsx)(t.code,{children:`Intl.NumberFormat`}),` : `,(0,c.jsx)(t.code,{children:`1 250,50 €`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`editableNumber(valeur, langue, options)`}),` donne le texte que l'utilisateur modifie : le nombre seul, sans groupe ni symbole, `,(0,c.jsx)(t.code,{children:`1250,5`}),`. Un pourcentage est multiplié par cent.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`parseNumber(texte, langue, options)`}),` lit le texte d'un utilisateur, au format de HTML : `,(0,c.jsx)(t.code,{children:`1250.5`}),` pour `,(0,c.jsx)(t.code,{children:`1 250,50 €`}),`. Elle renvoie `,(0,c.jsx)(t.code,{children:`""`}),` pour un texte vide, `,(0,c.jsx)(t.code,{children:`undefined`}),` pour un texte qui n'est pas un nombre.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`stepNumber(valeur, sens, bornes)`}),` donne la valeur après un pas, comme les flèches d'un `,(0,c.jsx)(t.code,{children:`<input type="number">`}),` : sur la grille du pas depuis `,(0,c.jsx)(t.code,{children:`min`}),`, entre `,(0,c.jsx)(t.code,{children:`min`}),` et `,(0,c.jsx)(t.code,{children:`max`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`file-des-toasts`,children:`File des toasts`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`packages/components/src/state/toast.ts`}),` tient les messages d'un `,(0,c.jsx)(t.code,{children:`toaster`}),`, le plus récent à la fin.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`addToast(file, message, max)`}),` ajoute un message avec l'id suivant. Au-delà de `,(0,c.jsx)(t.code,{children:`max`}),`, les plus anciens partent : `,(0,c.jsx)(t.code,{children:`dropped`}),` les donne.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`removeToast(file, id)`}),` retire un message. La même file revient pour un id inconnu.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`emptyToastQueue`}),` est la file vide.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`état-dun-combobox`,children:`État d'un combobox`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`packages/components/src/state/combobox.ts`}),` décrit le popup d'un combobox. `,(0,c.jsx)(t.code,{children:`comboboxReducer(état, événement, contexte)`}),` renvoie l'état suivant. `,(0,c.jsx)(t.code,{children:`ComboboxBase`}),` tient cet état et envoie les événements par `,(0,c.jsx)(t.code,{children:`dispatch()`}),`.`]}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Champ de l'état`}),(0,c.jsx)(`th`,{children:`Sens`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`open`})}),(0,c.jsx)(`td`,{children:`Le popup est ouvert`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`activeIndex`})}),(0,c.jsx)(`td`,{children:`L'index de l'élément actif du popup, -1 sans élément actif`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`typed`})}),(0,c.jsx)(`td`,{children:(0,c.jsx)(t.p,{children:`L'utilisateur a saisi du texte depuis la dernière fermeture : le popup suit son contenu`})})]})]})]}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Événement`}),(0,c.jsx)(`th`,{children:`Origine`}),(0,c.jsx)(`th`,{children:`Effet`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`open`})}),(0,c.jsxs)(`td`,{children:[`ArrowDown, ArrowUp, `,(0,c.jsx)(t.code,{children:`showPopup()`})]}),(0,c.jsx)(`td`,{children:`Ouvre le popup s'il a du contenu, et y entre au premier ou au dernier élément`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`request`})}),(0,c.jsxs)(`td`,{children:[`La propriété `,(0,c.jsx)(t.code,{children:`open`}),`, écrite par l'application`]}),(0,c.jsx)(`td`,{children:`Ouvre au prochain rendu si le popup a du contenu, ou ferme`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`close`})}),(0,c.jsx)(`td`,{children:`Escape, Tab, un choix, la perte du focus, un reset`}),(0,c.jsx)(`td`,{children:`Ferme le popup, sans élément actif`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`input`})}),(0,c.jsx)(`td`,{children:`Une saisie`}),(0,c.jsx)(`td`,{children:`Ouvre le popup s'il a du contenu. Un texte vide le ferme`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`items`})}),(0,c.jsx)(`td`,{children:`D'autres options`}),(0,c.jsx)(`td`,{children:`Retire l'élément actif`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`sync`})}),(0,c.jsx)(`td`,{children:`Chaque rendu`}),(0,c.jsx)(`td`,{children:(0,c.jsx)(t.p,{children:`Ferme un popup vide ou désactivé. Ouvre un popup qui reçoit du contenu pendant la saisie`})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`move`})}),(0,c.jsx)(`td`,{children:`Les flèches, popup ouvert`}),(0,c.jsx)(`td`,{children:`Déplace l'élément actif`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`activate`})}),(0,c.jsx)(`td`,{children:`Le pointeur, Home, End`}),(0,c.jsx)(`td`,{children:`Active un élément. Un élément désactivé ne change rien. -1 retire l'élément actif`})]})]})]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Le contexte donne ce que la fonction ne peut pas lire : `,(0,c.jsx)(t.code,{children:`disabled`}),`, `,(0,c.jsx)(t.code,{children:`hasContent`}),`, `,(0,c.jsx)(t.code,{children:`items`}),`, `,(0,c.jsx)(t.code,{children:`hasText`}),` et `,(0,c.jsx)(t.code,{children:`focused`}),`.`]}),`
`,(0,c.jsx)(t.li,{children:`La fonction renvoie le même objet quand rien ne change. Le composant compare les références.`}),`
`,(0,c.jsxs)(t.li,{children:[`Les tests de ces fonctions tournent dans Node : `,(0,c.jsx)(t.code,{children:`npx vitest run --configLoader native --project unit packages/components/src/state`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),r(),i()})))()}l();export{s as default};