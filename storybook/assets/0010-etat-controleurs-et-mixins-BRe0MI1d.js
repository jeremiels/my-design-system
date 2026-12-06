import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t}from"./chunk-W22LQPXL-2iraCNOQ.js";import{C as n,S as r,x as i,y as a}from"./iframe-Dk-EjHG6.js";function o(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...n(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(a,{title:`Documentation/ADR/0010 État, contrôleurs et mixins`}),`
`,(0,c.jsx)(t.h1,{id:`adr-0010--état-contrôleurs-et-mixins`,children:`ADR 0010 — État, contrôleurs et mixins`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Statut :`}),` accepté · `,(0,c.jsx)(t.strong,{children:`Date :`}),` 16 novembre 2026`]}),`
`,(0,c.jsx)(t.h2,{id:`contexte`,children:`Contexte`}),`
`,(0,c.jsxs)(t.p,{children:[`Le socle partage le comportement par des mixins `,(0,c.jsx)(t.code,{children:`withX`}),` et des classes de base (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0001-architecture-multi-marque--docs`,children:`ADR 0001`}),`, D3 ; `,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0009-autocomplete-combobox-et-popovers-ancr%C3%A9s--docs`,children:`ADR 0009`}),`, D3). L'état, sa connexion au DOM et le rendu vivent dans les mêmes classes.`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`Autocomplete`}),` en montre la limite :`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Sa chaîne d'héritage empile 5 mixins et 3 bases : `,(0,c.jsx)(t.code,{children:`withListbox(ComboboxBase)`}),`, `,(0,c.jsx)(t.code,{children:`withAnchoredPopover(withExitTransition(FieldBase))`}),`, `,(0,c.jsx)(t.code,{children:`withInternals(withDisabled(DSBaseElement))`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Son état tient dans 6 champs, sur 4 fichiers : `,(0,c.jsx)(t.code,{children:`open`}),`, `,(0,c.jsx)(t.code,{children:`activeIndex`}),`, `,(0,c.jsx)(t.code,{children:`#typed`}),`, `,(0,c.jsx)(t.code,{children:`#changed`}),`, `,(0,c.jsx)(t.code,{children:`interacted`}),` et `,(0,c.jsx)(t.code,{children:`error`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Deux attributs du DOM portent aussi de l'état : `,(0,c.jsx)(t.code,{children:`data-open`}),` et `,(0,c.jsx)(t.code,{children:`data-closing`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Ses transitions lisent le DOM : `,(0,c.jsx)(t.code,{children:`Autocomplete.willUpdate()`}),` ouvre la liste selon le focus du shadow root (`,(0,c.jsx)(t.code,{children:`autocomplete.ts:115-123`}),`).`]}),`
`,(0,c.jsxs)(t.li,{children:[`Ses briques se lient par des `,(0,c.jsx)(t.code,{children:`id`}),` : `,(0,c.jsx)(t.code,{children:`withListbox`}),` nomme sa liste par `,(0,c.jsx)(t.code,{children:`#label`}),` (`,(0,c.jsx)(t.code,{children:`withListbox.ts:141`}),`), et `,(0,c.jsx)(t.code,{children:`ComboboxBase`}),` renvoie `,(0,c.jsx)(t.code,{children:`listbox`}),` (`,(0,c.jsx)(t.code,{children:`combobox-base.ts:95`}),`).`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:`Certaines architectures séparent trois couches :`}),`
`,(0,c.jsxs)(t.ol,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`L'état :`}),` une fonction sans DOM ni framework.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`La connexion :`}),` elle relie l'état au DOM, à l'ARIA et aux événements.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Le composant :`}),` il rend et stylise.`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:`Un select, un menu et un date picker arrivent. Chacun a au moins trois dimensions d'état.`}),`
`,(0,c.jsx)(t.p,{children:`Faits vérifiés le 16 novembre 2026, avec leurs sources en fin de page :`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`React Spectrum :`}),` `,(0,c.jsx)(t.code,{children:`react-stately`}),` porte l'état, sans hypothèse sur la plateforme. `,(0,c.jsx)(t.code,{children:`react-aria`}),` porte le comportement et l'accessibilité. Les composants s'appuient sur les deux.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Zag.js 1.48.0 :`}),` une machine par composant, une fonction `,(0,c.jsx)(t.code,{children:`connect`}),`, et un adaptateur par framework. Les adaptateurs officiels sont React, Preact, Solid, Vue, Svelte et JavaScript sans framework.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Zag.js et Lit :`}),` aucun adaptateur officiel. `,(0,c.jsx)(t.code,{children:`@zag-js/lit`}),` n'existe pas sur npm. La discussion chakra-ui/zag#1210 liste trois obstacles : `,(0,c.jsx)(t.code,{children:`getRootNode`}),` à fournir dans un shadow root, machines initialisées avant le rendu, bug en mode contrôlé.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[`Poids de Zag.js, mesuré (machine et `,(0,c.jsx)(t.code,{children:`connect`}),`, minifié, gzip) :`]}),` `,(0,c.jsx)(t.code,{children:`combobox`}),` 29,4 kB, `,(0,c.jsx)(t.code,{children:`select`}),` 28,2 kB, `,(0,c.jsx)(t.code,{children:`menu`}),` 29,0 kB, `,(0,c.jsx)(t.code,{children:`dialog`}),` 15,5 kB, `,(0,c.jsx)(t.code,{children:`date-picker`}),` 37,7 kB.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Poids du socle, mesuré :`}),` `,(0,c.jsx)(t.code,{children:`autocomplete`}),` entier pèse 7,0 kB, sans Lit.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Floating UI :`}),` `,(0,c.jsx)(t.code,{children:`@zag-js/popper`}),` l'importe de façon statique. Le socle le charge seulement là où l'ancrage CSS manque (ADR 0009, D2).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Lit :`}),` sa documentation conseille un contrôleur, sauf pour une API publique sur le composant ou un accès fin au cycle de vie.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Spectrum Web Components :`}),` 9 reactive controllers publiés, dont `,(0,c.jsx)(t.code,{children:`RovingTabindexController`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Tests du socle :`}),` les 155 tests du projet `,(0,c.jsx)(t.code,{children:`browser`}),` tournent dans Chromium. Aucun test ne vérifie la logique d'état dans Node.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Forme des mixins :`}),` chacun duplique ses membres dans une `,(0,c.jsx)(t.code,{children:`declare class`}),`, et se termine par `,(0,c.jsx)(t.code,{children:`as unknown as Constructor<…>`}),`. L'analyseur du manifest impose de les appliquer dans `,(0,c.jsx)(t.code,{children:`extends`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`critères-de-décision`,children:`Critères de décision`}),`
`,(0,c.jsxs)(t.ol,{children:[`
`,(0,c.jsx)(t.li,{children:`La logique d'état d'un composant composite se teste dans Node, sans navigateur.`}),`
`,(0,c.jsxs)(t.li,{children:[`Une marque étend toujours un composant par sous-classe et membres `,(0,c.jsx)(t.code,{children:`protected`}),` (ADR 0001, D3).`]}),`
`,(0,c.jsx)(t.li,{children:`Une application ne télécharge que ce que ses navigateurs demandent (ADR 0009, critère 5).`}),`
`,(0,c.jsxs)(t.li,{children:[`Le contrat entre deux briques est typé. Il ne repose ni sur un `,(0,c.jsx)(t.code,{children:`id`}),` ni sur un attribut du DOM.`]}),`
`,(0,c.jsxs)(t.li,{children:[`L'état initial se calcule sans DOM, pour le rendu serveur (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0014-vue-et-rendu-serveur--docs`,children:`ADR 0014`}),`).`]}),`
`,(0,c.jsx)(t.li,{children:`Le manifest documente toujours l'API publique (ADR 0001, D5).`}),`
`,(0,c.jsx)(t.li,{children:`C'est simple pour les équipes de marque comme pour les agents.`}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d1--où-vit-létat-dun-composant-composite`,children:`D1 — Où vit l'état d'un composant composite`}),`
`,(0,c.jsx)(t.p,{children:`Un composant composite a plusieurs dimensions d'état qui interagissent : un popup, une option active, une saisie.`}),`
`,(0,c.jsx)(t.h3,{id:`option-a--statu-quo--létat-dans-les-classes`,children:`Option A — Statu quo : l'état dans les classes`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Pour :`}),` une seule forme à connaître : des classes et des mixins.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Contre :`}),` chaque composant à popup ajoute ses champs et ses conditions dans `,(0,c.jsx)(t.code,{children:`willUpdate()`}),`. Les critères 1, 4 et 5 échouent.`]}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`option-b--zagjs`,children:`Option B — Zag.js`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Pour :`}),` des machines écrites et testées par d'autres, pour le combobox, le select, le menu et le date picker.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Contre :`}),` un combobox pèse 4 fois `,(0,c.jsx)(t.code,{children:`autocomplete`}),`. Floating UI se télécharge dans tous les navigateurs : le critère 3 échoue.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Contre :`}),` aucun adaptateur Lit. Le socle écrit et maintient le sien.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Contre :`}),` `,(0,c.jsx)(t.code,{children:`connect`}),` renvoie des sacs de propriétés à appliquer aux éléments. Une marque ne surcharge plus `,(0,c.jsx)(t.code,{children:`renderOption()`}),` ni `,(0,c.jsx)(t.code,{children:`selectOption()`}),` : le critère 2 échoue.`]}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`option-c--un-statechart-maison`,children:`Option C — Un statechart maison`}),`
`,(0,c.jsx)(t.p,{children:`Un interpréteur du socle : états hiérarchiques, états parallèles, gardes, actions.`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Pour :`}),` aucune dépendance. Un modèle complet.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Contre :`}),` un interpréteur à écrire, à tester et à documenter. Aucun composant prévu n'a d'état hiérarchique.`]}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`option-d--des-fonctions-détat-pures`,children:`Option D — Des fonctions d'état pures`}),`
`,(0,c.jsxs)(t.p,{children:[`Un module par famille, dans `,(0,c.jsx)(t.code,{children:`packages/components/src/state/`}),`. Il exporte un type d'état, un type d'événement et une fonction de transition. Il n'importe ni Lit ni le DOM.`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-ts`,children:`// state/combobox.ts
export interface ComboboxState {
  open: boolean;
  activeIndex: number;
  typed: boolean;
  focused: boolean;
}

export type ComboboxEvent =
  | { type: "input"; text: string; matches: number }
  | { type: "options"; matches: number }
  | { type: "move"; to: ListboxMove; enabled: readonly number[] }
  | { type: "escape" }
  | { type: "blur" };

export function comboboxReducer(state: ComboboxState, event: ComboboxEvent): ComboboxState {
  switch (event.type) {
    case "input":
      return {
        ...state,
        typed: true,
        activeIndex: -1,
        open: event.text !== "" && event.matches > 0,
      };
    case "escape":
      return { ...state, open: false, typed: false, activeIndex: -1 };
    // …
  }
}
`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Pour :`}),` chaque transition est un cas d'un `,(0,c.jsx)(t.code,{children:`switch`}),`, testé dans Node en quelques millisecondes.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Pour :`}),` aucun poids de bibliothèque. Aucune dépendance.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Pour :`}),` l'état initial se calcule sur le serveur.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Contre :`}),` le socle écrit chaque fonction lui-même, date picker compris.`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Décision : D`}),`, pour les composants composites. Les composants simples gardent leur forme.`]}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Composant`}),(0,c.jsx)(`th`,{children:`Dimensions d'état`}),(0,c.jsx)(`th`,{children:`Module d'état`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`button`}),`, `,(0,c.jsx)(t.code,{children:`button-link`}),`, `,(0,c.jsx)(t.code,{children:`alert`}),`, `,(0,c.jsx)(t.code,{children:`icon`})]}),(0,c.jsx)(`td`,{children:`Aucune ou une`}),(0,c.jsx)(`td`,{children:`Non`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`text-field`}),`, `,(0,c.jsx)(t.code,{children:`textarea`})]}),(0,c.jsx)(`td`,{children:`La validation`}),(0,c.jsx)(`td`,{children:`Non`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`modal`})}),(0,c.jsx)(`td`,{children:`Ouvert, en sortie`}),(0,c.jsxs)(`td`,{children:[`Non : le `,(0,c.jsx)(t.code,{children:`dialog`}),` natif porte l'état`]})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`autocomplete`})}),(0,c.jsx)(`td`,{children:`Ouvert, option active, saisie`}),(0,c.jsxs)(`td`,{children:[`Oui : `,(0,c.jsx)(t.code,{children:`state/listbox.ts`}),`, `,(0,c.jsx)(t.code,{children:`state/combobox.ts`})]})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Select, menu, date picker, onglets`}),(0,c.jsx)(`td`,{children:`Trois ou plus`}),(0,c.jsx)(`td`,{children:`Oui`})]})]})]}),`
`,(0,c.jsx)(t.h2,{id:`d2--mixin-ou-reactive-controller`,children:`D2 — Mixin ou reactive controller`}),`
`,(0,c.jsx)(t.h3,{id:`option-a--tout-en-mixins-statu-quo`,children:`Option A — Tout en mixins (statu quo)`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Pour :`}),` une seule forme. Les membres apparaissent dans le manifest de chaque composant.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Contre :`}),` un comportement sans API publique allonge la chaîne d'héritage. Chaque mixin demande une `,(0,c.jsx)(t.code,{children:`declare class`}),` et un cast.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Contre :`}),` deux mixins qui se connaissent se lient par des `,(0,c.jsx)(t.code,{children:`id`}),` : le critère 4 échoue.`]}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`option-b--tout-en-contrôleurs`,children:`Option B — Tout en contrôleurs`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Contre :`}),` un contrôleur ne déclare ni propriété réactive, ni attribut, ni feuille. `,(0,c.jsx)(t.code,{children:`disabled`}),` et `,(0,c.jsx)(t.code,{children:`commandfor`}),` resteraient à écrire dans chaque composant.`]}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`option-c--un-mixin-pour-une-api-publique-un-contrôleur-sinon`,children:`Option C — Un mixin pour une API publique, un contrôleur sinon`}),`
`,(0,c.jsx)(t.p,{children:`C'est le conseil de la documentation de Lit.`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Pour :`}),` un contrôleur est un objet du composant. Il reçoit ses éléments et ses fonctions de rappel par son constructeur : le contrat est typé.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Pour :`}),` la règle de l'analyseur ne concerne plus que les mixins qui restent.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Contre :`}),` un contrôleur n'ajoute pas de feuille. Le composant liste la feuille du contrôleur dans `,(0,c.jsx)(t.code,{children:`static styles`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Contre :`}),` un contrôleur n'apparaît pas dans le manifest. Le composant réexpose à la main chaque point d'extension : `,(0,c.jsx)(t.code,{children:`renderOption()`}),`, `,(0,c.jsx)(t.code,{children:`selectOption()`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Contre :`}),` une équipe de marque connaît deux formes, et la règle qui choisit entre elles.`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:(0,c.jsx)(t.strong,{children:`Décision : C.`})}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Brique actuelle`}),(0,c.jsx)(`th`,{children:`API publique`}),(0,c.jsx)(`th`,{children:`Forme cible`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`withDisabled`})}),(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`disabled`}),`, `,(0,c.jsx)(t.code,{children:`formDisabledCallback()`})]}),(0,c.jsx)(`td`,{children:`Mixin`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`withInternals`})}),(0,c.jsxs)(`td`,{children:[`Aucune, mais `,(0,c.jsx)(t.code,{children:`attachInternals()`}),` s'appelle une seule fois, dans le constructeur`]}),(0,c.jsx)(`td`,{children:`Mixin`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`withInvoker`})}),(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`commandfor`}),`, `,(0,c.jsx)(t.code,{children:`command`}),`, `,(0,c.jsx)(t.code,{children:`commandForElement`})]}),(0,c.jsx)(`td`,{children:`Mixin`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`withCommands`})}),(0,c.jsx)(`td`,{children:`Aucune`}),(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`CommandsController`}),`, avec une fonction de rappel`]})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`withExitTransition`})}),(0,c.jsx)(`td`,{children:`Aucune`}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[`Trois fonctions : `,(0,c.jsx)(t.code,{children:`closeWithTransition()`}),`, `,(0,c.jsx)(t.code,{children:`cancelExitTransition()`}),` et `,(0,c.jsx)(t.code,{children:`isClosing()`}),`. Elles
ne tiennent aucun état d'un hôte`]})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`withAnchoredPopover`})}),(0,c.jsx)(`td`,{children:`Aucune`}),(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`AnchoredPopoverController`}),`, et la feuille `,(0,c.jsx)(t.code,{children:`anchoredPopoverStyles`}),` exportée`]})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`withListbox`})}),(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`options`})}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`ListboxController`}),` : il rend la liste et lit les enfants `,(0,c.jsx)(t.code,{children:`option`}),`. L'hôte tient l'option
active, par `,(0,c.jsx)(t.code,{children:`comboboxReducer()`}),`. Le composant déclare `,(0,c.jsx)(t.code,{children:`options`}),` et garde les membres
`,(0,c.jsx)(t.code,{children:`protected`}),` de rendu`]})})]})]})]}),`
`,(0,c.jsxs)(t.p,{children:[`Un composant garde ses points d'extension. `,(0,c.jsx)(t.code,{children:`Autocomplete`}),` déclare `,(0,c.jsx)(t.code,{children:`protected renderOption()`}),` et `,(0,c.jsx)(t.code,{children:`protected selectOption()`}),`, et les passe à son contrôleur.`]}),`
`,(0,c.jsx)(t.h2,{id:`d3--le-contrat-entre-deux-briques`,children:`D3 — Le contrat entre deux briques`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[`Option A — Des `,(0,c.jsx)(t.code,{children:`id`}),` et des attributs convenus (statu quo).`]}),` `,(0,c.jsx)(t.code,{children:`#label`}),`, `,(0,c.jsx)(t.code,{children:`#control`}),`, `,(0,c.jsx)(t.code,{children:`listbox`}),`, `,(0,c.jsx)(t.code,{children:`data-open`}),`, `,(0,c.jsx)(t.code,{children:`data-closing`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option B — Des paramètres typés.`}),` Un contrôleur reçoit des fonctions qui renvoient ses éléments, et expose son état par des accesseurs.`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:(0,c.jsx)(t.strong,{children:`Décision : B.`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`ListboxController`}),` reçoit l'`,(0,c.jsx)(t.code,{children:`id`}),` de l'élément qui le nomme. Il ne suppose plus `,(0,c.jsx)(t.code,{children:`#label`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`isClosing(element)`}),` dit si un élément est en sortie. `,(0,c.jsx)(t.code,{children:`Modal`}),` et `,(0,c.jsx)(t.code,{children:`ComboboxBase`}),` ne lisent plus `,(0,c.jsx)(t.code,{children:`data-closing`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`AnchoredPopoverController`}),` expose `,(0,c.jsx)(t.code,{children:`isOpen(popover)`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`ListboxController`}),` expose son `,(0,c.jsx)(t.code,{children:`id`}),`, que `,(0,c.jsx)(t.code,{children:`Autocomplete`}),` donne à `,(0,c.jsx)(t.code,{children:`aria-controls`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`FieldBase`}),` exporte les `,(0,c.jsx)(t.code,{children:`id`}),` de son template dans une constante typée, `,(0,c.jsx)(t.code,{children:`fieldIds`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`récapitulatif`,children:`Récapitulatif`}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Décision`}),(0,c.jsx)(`th`,{children:`Choix`}),(0,c.jsx)(`th`,{children:`Pourquoi`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`D1 — État`}),(0,c.jsxs)(`td`,{children:[`Des fonctions pures dans `,(0,c.jsx)(t.code,{children:`src/state/`}),`, pour les composants composites`]}),(0,c.jsx)(`td`,{children:`Testable dans Node, sans poids de bibliothèque, calculable sur le serveur`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`D2 — Connexion`}),(0,c.jsx)(`td`,{children:`Un mixin pour une API publique, un contrôleur sinon`}),(0,c.jsx)(`td`,{children:`Moins d'héritage ; la règle de l'analyseur ne touche plus que 3 mixins`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`D3 — Contrat`}),(0,c.jsx)(`td`,{children:`Des paramètres typés et des accesseurs`}),(0,c.jsxs)(`td`,{children:[`Aucun `,(0,c.jsx)(t.code,{children:`id`}),` ni attribut convenu entre deux briques`]})]})]})]}),`
`,(0,c.jsxs)(t.p,{children:[`Cet ADR remplace l'ADR 0008 (D4) pour `,(0,c.jsx)(t.code,{children:`withCommands`}),` et `,(0,c.jsx)(t.code,{children:`withExitTransition`}),`. Il remplace l'ADR 0009 (D3) pour `,(0,c.jsx)(t.code,{children:`withAnchoredPopover`}),` et `,(0,c.jsx)(t.code,{children:`withListbox`}),`. `,(0,c.jsx)(t.code,{children:`ComboboxBase`}),`, `,(0,c.jsx)(t.code,{children:`FieldBase`}),` et `,(0,c.jsx)(t.code,{children:`ButtonBase`}),` restent des bases abstraites.`]}),`
`,(0,c.jsx)(t.h2,{id:`conséquences`,children:`Conséquences`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Code :`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`packages/components/src/state/listbox.ts`}),` et `,(0,c.jsx)(t.code,{children:`state/combobox.ts`}),` ;`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`packages/components/src/controllers/`}),` : trois contrôleurs, et les fonctions de sortie animée ;`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`ComboboxBase`}),`, `,(0,c.jsx)(t.code,{children:`Autocomplete`}),` et `,(0,c.jsx)(t.code,{children:`Modal`}),` les utilisent.`]}),`
`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Tests :`}),` le projet Vitest `,(0,c.jsx)(t.code,{children:`unit`}),` inclut `,(0,c.jsx)(t.code,{children:`packages/components/src/state/**/*.test.ts`}),`. Les tests des contrôleurs restent dans le projet `,(0,c.jsx)(t.code,{children:`browser`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`API :`}),` les membres `,(0,c.jsx)(t.code,{children:`protected`}),` de quatre mixins disparaissent des composants. `,(0,c.jsx)(t.code,{children:`options`}),` reste publique.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Manifest :`}),` un contrôleur n'y apparaît pas. Les membres `,(0,c.jsx)(t.code,{children:`protected`}),` du composant y restent.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Marques :`}),` un composant de marque crée un contrôleur dans son constructeur, au lieu d'appliquer un mixin.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Documentation :`}),` la référence `,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-r%C3%A9f%C3%A9rence-mixins--docs`,children:`Mixins`}),`, `,(0,c.jsx)(t.code,{children:`AGENTS.md`}),`, et les skills `,(0,c.jsx)(t.code,{children:`lit-mixin`}),` et `,(0,c.jsx)(t.code,{children:`lit-component`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[(0,c.jsx)(t.code,{children:`customStates`}),` :`]}),` `,(0,c.jsx)(t.code,{children:`withInternals`}),` le garde. `,(0,c.jsx)(t.code,{children:`FieldBase`}),` l'utilise pour l'état `,(0,c.jsx)(t.code,{children:`user-invalid`}),` (17 novembre 2026).`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`questions-ouvertes`,children:`Questions ouvertes`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Date picker :`}),` si sa fonction d'état dépasse un `,(0,c.jsx)(t.code,{children:`switch`}),` lisible, l'option C redevient un choix.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Adaptateur Lit de Zag.js :`}),` un adaptateur officiel et un Floating UI chargé à la demande changeraient l'option B.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Styles d'un contrôleur :`}),` un test de contrat peut vérifier qu'un composant adopte la feuille de chaque contrôleur qu'il crée.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`sources`,children:`Sources`}),`
`,(0,c.jsx)(t.p,{children:`Consultées le 16 novembre 2026.`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://react-spectrum.adobe.com/architecture.html`,rel:`nofollow`,children:`React Spectrum, architecture`}),` et `,(0,c.jsx)(t.a,{href:`https://react-aria.adobe.com/hooks`,rel:`nofollow`,children:`React Aria Hooks`}),` (Adobe) : `,(0,c.jsx)(t.code,{children:`react-stately`}),`, `,(0,c.jsx)(t.code,{children:`react-aria`}),` et les composants.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://zagjs.com/overview/introduction`,rel:`nofollow`,children:`Zag.js, introduction`}),` et `,(0,c.jsx)(t.a,{href:`https://zagjs.com/guides/framework-adapters`,rel:`nofollow`,children:`Framework adapters`}),` (Zag.js) : adaptateurs officiels, « Don't implement the machine interpreter from scratch ».`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://registry.npmjs.org/@zag-js/combobox/latest`,rel:`nofollow`,children:`@zag-js/combobox`}),` (npm), version 1.48.0 : ses dépendances, dont `,(0,c.jsx)(t.code,{children:`@zag-js/popper`}),`. Les poids sont mesurés avec esbuild, sur les versions 1.48.0.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://www.github.com/chakra-ui/zag/discussions/1210`,rel:`nofollow`,children:`Integration with web components #1210`}),` (chakra-ui/zag, de février 2024 à septembre 2025) : `,(0,c.jsx)(t.code,{children:`getRootNode`}),`, initialisation, mode contrôlé.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://lit.dev/docs/composition/overview/`,rel:`nofollow`,children:`Component composition`}),` (Lit) : « Any public fields or methods defined by the mixin are part of the component's API ».`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://github.com/adobe/spectrum-web-components/tree/main/1st-gen/tools/reactive-controllers`,rel:`nofollow`,children:`Reactive controllers`}),` (Adobe, Spectrum Web Components) : les 9 contrôleurs.`]}),`
`]})]})}function s(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),r(),i()})))()}l();export{s as default};