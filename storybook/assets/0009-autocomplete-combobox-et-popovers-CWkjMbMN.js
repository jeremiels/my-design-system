import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t}from"./chunk-W22LQPXL-2iraCNOQ.js";import{C as n,S as r,x as i,y as a}from"./iframe-Dk-EjHG6.js";function o(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...n(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(a,{title:`Documentation/ADR/0009 Autocomplete, combobox et popovers ancrés`}),`
`,(0,c.jsx)(t.h1,{id:`adr-0009--autocomplete-combobox-et-popovers-ancrés`,children:`ADR 0009 — Autocomplete, combobox et popovers ancrés`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Statut :`}),` accepté · `,(0,c.jsx)(t.strong,{children:`Date :`}),` 14 novembre 2026`]}),`
`,(0,c.jsx)(t.h2,{id:`contexte`,children:`Contexte`}),`
`,(0,c.jsx)(t.p,{children:`Une application a besoin d'un champ texte qui propose des valeurs pendant la saisie : une ville, un produit. Le socle n'a aucun popup attaché à un élément. Un select, un multi-select, un date picker, un menu et une infobulle en demandent un aussi.`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`<input list>`}),` et `,(0,c.jsx)(t.code,{children:`<datalist>`}),` proposent des valeurs nativement. Leur liste n'est pas stylable, et son filtrage appartient au navigateur.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Le pattern ARIA est le combobox : le focus reste dans l'input, `,(0,c.jsx)(t.code,{children:`aria-activedescendant`}),` désigne l'option active et `,(0,c.jsx)(t.code,{children:`aria-controls`}),` désigne le listbox.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`aria-activedescendant`}),` et `,(0,c.jsx)(t.code,{children:`aria-controls`}),` cherchent leur `,(0,c.jsx)(t.code,{children:`id`}),` dans l'arbre de l'input (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0007-champs-de-formulaire--docs`,children:`ADR 0007`}),`).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`ariaActiveDescendantElement`}),` vise seulement un élément d'un arbre ancêtre. Il existe depuis Chrome et Edge 135, Firefox 136 et Safari 16.4.`]}),`
`,(0,c.jsx)(t.li,{children:`Aucun polyfill ne crée de relation dans l'arbre d'accessibilité : le navigateur le construit seul.`}),`
`,(0,c.jsx)(t.li,{children:`Au 14 novembre 2026, le Popover API existe depuis Chrome et Edge 114, Firefox 125 et Safari 17.`}),`
`,(0,c.jsxs)(t.li,{children:[`Au 14 novembre 2026, CSS anchor positioning (`,(0,c.jsx)(t.code,{children:`position-area`}),`, `,(0,c.jsx)(t.code,{children:`position-try-fallbacks`}),`) existe depuis Chrome et Edge 129, Firefox 147 et Safari 26.`]}),`
`,(0,c.jsxs)(t.li,{children:[`La `,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-r%C3%A9f%C3%A9rence-support-navigateurs--docs`,children:`matrice`}),` exige Chrome 111, Firefox 115 et Safari 16.4.`]}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`ce-que-font-les-bibliothèques`,children:`Ce que font les bibliothèques`}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Composant`}),(0,c.jsx)(`th`,{children:`Options`}),(0,c.jsx)(`th`,{children:`Input et option active`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsxs)(`td`,{children:[`Spectrum, `,(0,c.jsx)(t.code,{children:`sp-combobox`})]}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[`Une propriété `,(0,c.jsx)(t.code,{children:`options`}),`, ou des `,(0,c.jsx)(t.code,{children:`sp-menu-item`}),` slottés. La propriété est prioritaire. Le
slot est masqué, et des copies des options sont rendues dans le shadow root.`]})}),(0,c.jsxs)(`td`,{children:[`Dans le même shadow root : `,(0,c.jsx)(t.code,{children:`aria-activedescendant`}),` y fonctionne`]})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsxs)(`td`,{children:[`Web Awesome, `,(0,c.jsx)(t.code,{children:`wa-select`})]}),(0,c.jsxs)(`td`,{children:[`Des `,(0,c.jsx)(t.code,{children:`wa-option`}),` dans le light DOM`]}),(0,c.jsx)(`td`,{children:`Le vrai focus passe sur l'option : impossible dans un champ où l'on tape`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsxs)(`td`,{children:[`Web Awesome, `,(0,c.jsx)(t.code,{children:`wa-combobox`}),` (Pro)`]}),(0,c.jsxs)(`td`,{children:[`Des `,(0,c.jsx)(t.code,{children:`wa-option`}),` dans le light DOM, ou une fonction `,(0,c.jsx)(t.code,{children:`dataSource`})]}),(0,c.jsx)(`td`,{children:`Une live region annonce l'option active`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsxs)(`td`,{children:[`Vaadin, `,(0,c.jsx)(t.code,{children:`vaadin-combo-box`})]}),(0,c.jsxs)(`td`,{children:[`Une propriété `,(0,c.jsx)(t.code,{children:`items`}),`, ou une fonction `,(0,c.jsx)(t.code,{children:`dataProvider`})]}),(0,c.jsxs)(`td`,{children:[`L'input natif est dans le light DOM (`,(0,c.jsx)(t.code,{children:`slot="input"`}),`)`]})]})]})]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`wa-popup`}),`, le popup de Web Awesome, est un `,(0,c.jsx)(t.code,{children:`popover="manual"`}),`. Floating UI le positionne.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Lion place aussi ses options, des `,(0,c.jsx)(t.code,{children:`lion-option`}),`, dans le light DOM.`]}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`critères-de-décision`,children:`Critères de décision`}),`
`,(0,c.jsxs)(t.ol,{children:[`
`,(0,c.jsx)(t.li,{children:`Le combobox est accessible dans toute la matrice : nom, liste contrôlée, option active.`}),`
`,(0,c.jsx)(t.li,{children:`Une application donne les suggestions en HTML ou en données, d'un serveur par exemple.`}),`
`,(0,c.jsxs)(t.li,{children:[`Un composant ne modifie pas les enfants que le framework de l'application gère (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0007-champs-de-formulaire--docs`,children:`ADR 0007`}),`, critère 4).`]}),`
`,(0,c.jsx)(t.li,{children:`Le popup reste sous son champ et au-dessus de la page, dans toute la matrice.`}),`
`,(0,c.jsx)(t.li,{children:`Une application ne télécharge que ce que ses navigateurs demandent.`}),`
`,(0,c.jsx)(t.li,{children:`Les futurs composants à popup reprennent les mêmes briques.`}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d1--les-sources-des-options`,children:`D1 — Les sources des options`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[`Option A — Une propriété `,(0,c.jsx)(t.code,{children:`options`}),` seule :`]}),` des données. Une page HTML sans script ne donne pas de suggestions : le critère 2 échoue en partie.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[`Option B — Des enfants `,(0,c.jsx)(t.code,{children:`<option>`}),` du light DOM, désignés tels quels :`]}),` `,(0,c.jsx)(t.code,{children:`aria-activedescendant`}),` ne les atteint pas avant Chrome 135 et Firefox 136. Le critère 1 échoue.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option C — L'input dans le light DOM, comme Vaadin :`}),` le composant crée un enfant que le framework ne connaît pas. Le critère 3 échoue.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[`Option D — La propriété `,(0,c.jsx)(t.code,{children:`options`}),` et les enfants `,(0,c.jsx)(t.code,{children:`<option>`}),`, lus comme données :`]}),` la liste rend ses propres copies, dans le shadow root de l'input. C'est le choix de Spectrum.`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:(0,c.jsx)(t.strong,{children:`Décision : D.`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`options`}),` est prioritaire. Sans elle, les options sont les enfants `,(0,c.jsx)(t.code,{children:`<option>`}),` de l'hôte : leur `,(0,c.jsx)(t.code,{children:`value`}),`, leur `,(0,c.jsx)(t.code,{children:`label`}),` ou leur texte, et `,(0,c.jsx)(t.code,{children:`disabled`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Le composant lit ces enfants par un `,(0,c.jsx)(t.code,{children:`<slot hidden>`}),` et un `,(0,c.jsx)(t.code,{children:`MutationObserver`}),`. Il ne les modifie jamais.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`<option>`}),` est l'élément natif : aucun composant `,(0,c.jsx)(t.code,{children:`option`}),` à enregistrer.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Une option choisie revient dans `,(0,c.jsx)(t.code,{children:`u-select`}),`, avec les champs propres à l'application.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d2--le-popup-et-son-placement`,children:`D2 — Le popup et son placement`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[`Option A — `,(0,c.jsx)(t.code,{children:`popover="auto"`}),` :`]}),` un clic dans l'input, hors du popover, le ferme. L'ouverture ferme aussi les autres popovers `,(0,c.jsx)(t.code,{children:`auto`}),` de la page.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[`Option B — `,(0,c.jsx)(t.code,{children:`popover="manual"`}),` et CSS anchor positioning seul :`]}),` sans ancrage CSS, le popover reste au centre du viewport. Le critère 4 échoue dans Firefox avant 147 et Safari avant 26.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[`Option C — `,(0,c.jsx)(t.code,{children:`@oddbird/css-anchor-positioning`}),` :`]}),` ce polyfill ne gère pas `,(0,c.jsx)(t.code,{children:`position-area`}),` avec `,(0,c.jsx)(t.code,{children:`position-try-fallbacks`}),`.`]}),`
`,(0,c.jsx)(t.li,{children:(0,c.jsxs)(t.strong,{children:[`Option D — `,(0,c.jsx)(t.code,{children:`popover="manual"`}),`, CSS anchor positioning, et Floating UI chargé à la demande là où l'ancrage manque.`]})}),`
`]}),`
`,(0,c.jsx)(t.p,{children:(0,c.jsx)(t.strong,{children:`Décision : D.`})}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Navigateurs`}),(0,c.jsx)(`th`,{children:`Top layer`}),(0,c.jsx)(`th`,{children:`Placement`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Chrome et Edge 129, Firefox 147, Safari 26`}),(0,c.jsx)(`td`,{children:`Popover API`}),(0,c.jsxs)(`td`,{children:[`CSS : `,(0,c.jsx)(t.code,{children:`position-area`}),`, `,(0,c.jsx)(t.code,{children:`position-try-fallbacks`}),`, `,(0,c.jsx)(t.code,{children:`anchor-size()`})]})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Chrome et Edge 114 à 128, Firefox 125 à 146, Safari 17 à 18`}),(0,c.jsx)(`td`,{children:`Popover API`}),(0,c.jsxs)(`td`,{children:[`Floating UI (`,(0,c.jsx)(t.code,{children:`@floating-ui/dom`}),`), chargé avec `,(0,c.jsx)(t.code,{children:`import()`})]})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Chrome et Edge 111 à 113, Firefox 115 à 124, Safari 16.4 à 16.x`}),(0,c.jsxs)(`td`,{children:[`Aucun : `,(0,c.jsx)(t.code,{children:`position: fixed`}),` et `,(0,c.jsx)(t.code,{children:`--u-z-index-overlay`})]}),(0,c.jsxs)(`td`,{children:[`Floating UI, chargé avec `,(0,c.jsx)(t.code,{children:`import()`})]})]})]})]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Le composant décide de la fermeture : Escape, le focus qui quitte le champ, un choix.`}),`
`,(0,c.jsxs)(t.li,{children:[`Escape ferme seulement le popup. Son `,(0,c.jsx)(t.code,{children:`keydown`}),` annulé laisse ouverte une `,(0,c.jsx)(t.code,{children:`u-modal`}),` autour du champ.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`@floating-ui/dom`}),` est une dépendance de `,(0,c.jsx)(t.code,{children:`@unicorne/components`}),`, hors du build. Le bundler de l'application en fait un chunk, comme `,(0,c.jsx)(t.code,{children:`invokers-polyfill`}),` (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0008-commandes-et-modale--docs`,children:`ADR 0008`}),`, D2).`]}),`
`,(0,c.jsx)(t.li,{children:`Le premier composant connecté charge Floating UI, là où l'ancrage manque. Le popup s'affiche une fois positionné.`}),`
`,(0,c.jsxs)(t.li,{children:[`Un popover fermé est masqué par `,(0,c.jsx)(t.code,{children:`display: none !important`}),`. Ni un `,(0,c.jsx)(t.code,{children:`display`}),` du composant ni un `,(0,c.jsx)(t.code,{children:`::part()`}),` de marque ne l'affichent.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d3--les-briques`,children:`D3 — Les briques`}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-ts`,children:`export abstract class ComboboxBase extends withAnchoredPopover(withExitTransition(FieldBase)) {
  protected abstract renderCombobox(): unknown; // the control, role="combobox"
  protected abstract renderPopup(): unknown; // the popup's content
}

export class Autocomplete extends withListbox(ComboboxBase) {
  static override componentName = "autocomplete";
}
`})}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Brique`}),(0,c.jsx)(`th`,{children:`Rôle`}),(0,c.jsx)(`th`,{children:`Composants à venir`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`withAnchoredPopover`}),`, mixin`]}),(0,c.jsx)(`td`,{children:`Le popover dans le top layer, ancré sous un élément, et ses replis`}),(0,c.jsx)(`td`,{children:`Select, date picker, menu, infobulle`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`withListbox`}),`, mixin`]}),(0,c.jsxs)(`td`,{children:[`Les options, leur rendu, l'option active, `,(0,c.jsx)(t.code,{children:`aria-activedescendant`})]}),(0,c.jsx)(`td`,{children:`Select, multi-select, listbox autonome`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`ComboboxBase`}),`, base abstraite`]}),(0,c.jsx)(`td`,{children:(0,c.jsx)(t.p,{children:`Un champ dont le contrôle ouvre un popup : ARIA du combobox, ouverture, fermeture, clavier
commun`})}),(0,c.jsx)(`td`,{children:`Select, date picker`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`Autocomplete`}),`, composant`]}),(0,c.jsx)(`td`,{children:`Le texte libre et le filtrage des suggestions`}),(0,c.jsx)(`td`,{children:`—`})]})]})]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Un comportement de plusieurs familles est un mixin. Le comportement d'une famille est une base abstraite, comme `,(0,c.jsx)(t.code,{children:`FieldBase`}),` et `,(0,c.jsx)(t.code,{children:`ButtonBase`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`ComboboxBase`}),` étend `,(0,c.jsx)(t.code,{children:`FieldBase`}),` : un combobox a le libellé, l'indice, l'erreur et le comportement de formulaire d'un champ.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Le contenu du popup reste libre : une liste d'options pour `,(0,c.jsx)(t.code,{children:`withListbox`}),`, une grille pour un date picker.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Les tokens suivent le même découpage : le groupe `,(0,c.jsx)(t.code,{children:`combobox`}),` pour le popup, le groupe `,(0,c.jsx)(t.code,{children:`listbox`}),` pour les options.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d4--la-valeur-de-lautocomplete`,children:`D4 — La valeur de l'autocomplete`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`La valeur est le texte de l'input, libre, comme avec `,(0,c.jsx)(t.code,{children:`<input list>`}),`. Une suggestion choisie remplit la valeur.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Le choix envoie `,(0,c.jsx)(t.code,{children:`u-select`}),` (`,(0,c.jsx)(t.code,{children:`ListboxSelectEvent`}),`), annulable, puis `,(0,c.jsx)(t.code,{children:`input`}),` et `,(0,c.jsx)(t.code,{children:`change`}),`, comme une saisie.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`filter`}),` choisit les suggestions affichées : `,(0,c.jsx)(t.code,{children:`contains`}),` (par défaut), `,(0,c.jsx)(t.code,{children:`starts-with`}),`, ou `,(0,c.jsx)(t.code,{children:`none`}),` quand l'application filtre elle-même.`]}),`
`,(0,c.jsx)(t.li,{children:`La comparaison ignore la casse et les accents : « evry » trouve « Évry ».`}),`
`,(0,c.jsxs)(t.li,{children:[`Les suggestions du navigateur (`,(0,c.jsx)(t.code,{children:`autocomplete`}),`) sont désactivées par défaut : elles couvriraient la liste.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`récapitulatif`,children:`Récapitulatif`}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Option`}),(0,c.jsx)(`th`,{children:`1. Accessible dans la matrice`}),(0,c.jsx)(`th`,{children:`2. HTML ou données`}),(0,c.jsx)(`th`,{children:`3. Enfants du framework intacts`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsxs)(`td`,{children:[`D1 A — `,(0,c.jsx)(t.code,{children:`options`}),` seule`]}),(0,c.jsx)(`td`,{children:`Oui`}),(0,c.jsx)(`td`,{children:`En partie : pas de HTML`}),(0,c.jsx)(`td`,{children:`Oui`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsxs)(`td`,{children:[`D1 B — `,(0,c.jsx)(t.code,{children:`<option>`}),` désignés tels quels`]}),(0,c.jsx)(`td`,{children:`Non`}),(0,c.jsx)(`td`,{children:`Oui`}),(0,c.jsx)(`td`,{children:`Oui`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`D1 C — input dans le light DOM`}),(0,c.jsx)(`td`,{children:`Oui`}),(0,c.jsx)(`td`,{children:`Oui`}),(0,c.jsx)(`td`,{children:`Non`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.strong,{children:[`D1 D — `,(0,c.jsx)(t.code,{children:`options`}),` et `,(0,c.jsx)(t.code,{children:`<option>`}),` copiés`]})}),(0,c.jsx)(`td`,{children:`Oui`}),(0,c.jsx)(`td`,{children:`Oui`}),(0,c.jsx)(`td`,{children:`Oui`})]})]})]}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Option`}),(0,c.jsx)(`th`,{children:`4. Sous le champ, au-dessus de la page`}),(0,c.jsx)(`th`,{children:`5. Téléchargé seulement si nécessaire`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsxs)(`td`,{children:[`D2 A — `,(0,c.jsx)(t.code,{children:`popover="auto"`})]}),(0,c.jsx)(`td`,{children:`Se ferme au clic dans l'input`}),(0,c.jsx)(`td`,{children:`Oui`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`D2 B — ancrage CSS seul`}),(0,c.jsx)(`td`,{children:`Non, avant Firefox 147 et Safari 26`}),(0,c.jsx)(`td`,{children:`Oui`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`D2 C — polyfill d'anchor positioning`}),(0,c.jsxs)(`td`,{children:[`En partie : sans `,(0,c.jsx)(t.code,{children:`position-try-fallbacks`})]}),(0,c.jsx)(`td`,{children:`Oui`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.strong,{children:`D2 D — ancrage CSS et Floating UI`})}),(0,c.jsx)(`td`,{children:`Oui, hors du top layer avant Chrome 114, Firefox 125 et Safari 17`}),(0,c.jsx)(`td`,{children:`Oui`})]})]})]}),`
`,(0,c.jsx)(t.h2,{id:`conséquences`,children:`Conséquences`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Code :`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`withAnchoredPopover`}),` et `,(0,c.jsx)(t.code,{children:`withListbox`}),`, dans `,(0,c.jsx)(t.code,{children:`packages/components/src/mixins/`}),` ;`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`packages/components/src/polyfills/anchor-positioning.ts`}),` ;`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`ComboboxBase`}),` (`,(0,c.jsx)(t.code,{children:`src/bases/combobox/`}),`), `,(0,c.jsx)(t.code,{children:`Autocomplete`}),` (`,(0,c.jsx)(t.code,{children:`src/components/autocomplete/`}),`) et `,(0,c.jsx)(t.code,{children:`ListboxSelectEvent`}),` (`,(0,c.jsx)(t.code,{children:`src/events/listbox-select.ts`}),`).`]}),`
`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`API :`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`u-autocomplete`}),` rejoint le catalogue ; ACME le propose.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Le `,(0,c.jsx)(t.code,{children:`<label>`}),` de `,(0,c.jsx)(t.code,{children:`FieldBase`}),` reçoit `,(0,c.jsx)(t.code,{children:`id="label"`}),`, qui nomme le listbox.`]}),`
`,(0,c.jsxs)(t.li,{children:[`L'événement `,(0,c.jsx)(t.code,{children:`u-select`}),` porte l'option choisie dans `,(0,c.jsx)(t.code,{children:`option`}),`.`]}),`
`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Tokens :`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`les groupes `,(0,c.jsx)(t.code,{children:`combobox`}),` et `,(0,c.jsx)(t.code,{children:`listbox`}),` ;`]}),`
`,(0,c.jsxs)(t.li,{children:[`les tokens sémantiques `,(0,c.jsx)(t.code,{children:`size.popup`}),` et `,(0,c.jsx)(t.code,{children:`z-index.overlay`}),` ;`]}),`
`,(0,c.jsxs)(t.li,{children:[`les primitives `,(0,c.jsx)(t.code,{children:`dimension.6400`}),` et `,(0,c.jsx)(t.code,{children:`z-index.1000`}),`.`]}),`
`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Dépendance :`}),` `,(0,c.jsx)(t.code,{children:`@floating-ui/dom`}),` (MIT).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Tests :`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`les stories de `,(0,c.jsx)(t.code,{children:`autocomplete`}),` dans les trois moteurs ;`]}),`
`,(0,c.jsx)(t.li,{children:`les tests des deux mixins ;`}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`src/polyfills/anchor-positioning.test.ts`}),`, sans Popover API ni ancrage CSS ;`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`src/components/autocomplete/autocomplete.test.ts`}),`, qui presse le vrai Escape dans une modale ;`]}),`
`,(0,c.jsxs)(t.li,{children:[`le test d'ACME et celui de l'application Vue `,(0,c.jsx)(t.code,{children:`examples/acme-vue-app`}),`.`]}),`
`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Limites :`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Avant Chrome 114, Firefox 125 et Safari 17, un ancêtre qui coupe son débordement coupe le popup : le `,(0,c.jsx)(t.code,{children:`<dialog>`}),` de `,(0,c.jsx)(t.code,{children:`u-modal`}),`, par exemple.`]}),`
`,(0,c.jsxs)(t.li,{children:[`L'analyseur du manifest lit `,(0,c.jsx)(t.code,{children:`@tokens`}),` sur une classe, pas sur un mixin. Un composant qui applique `,(0,c.jsx)(t.code,{children:`withListbox`}),` écrit `,(0,c.jsx)(t.code,{children:`@tokens listbox`}),`.`]}),`
`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Documentation :`}),` cet ADR, la référence `,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-r%C3%A9f%C3%A9rence-mixins--docs`,children:`Mixins`}),`, la matrice, `,(0,c.jsx)(t.code,{children:`AGENTS.md`}),` et les skills `,(0,c.jsx)(t.code,{children:`lit-mixin`}),` et `,(0,c.jsx)(t.code,{children:`lit-component`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`questions-ouvertes`,children:`Questions ouvertes`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Annonces :`}),` résolu. `,(0,c.jsx)(t.code,{children:`ComboboxBase`}),` annonce le nombre de suggestions et leur absence (`,(0,c.jsx)(t.code,{children:`AnnounceController`}),`), et le chargement (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0026-grandes-listes-et-options-charg%C3%A9es--docs`,children:`ADR 0026`}),`).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Suggestions asynchrones :`}),` résolu par `,(0,c.jsx)(t.code,{children:`loadOptions`}),` (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0026-grandes-listes-et-options-charg%C3%A9es--docs`,children:`ADR 0026`}),`).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Affichage :`}),` la mise en évidence du texte trouvé, l'autocomplétion dans l'input, les `,(0,c.jsx)(t.code,{children:`<optgroup>`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Valeur imposée :`}),` résolue par `,(0,c.jsx)(t.code,{children:`select`}),` (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0018-select--docs`,children:`ADR 0018`}),`) et `,(0,c.jsx)(t.code,{children:`combobox`}),` (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0025-combobox-%C3%A0-valeur-impos%C3%A9e--docs`,children:`ADR 0025`}),`). Le `,(0,c.jsx)(t.code,{children:`<select>`}),` personnalisable (`,(0,c.jsx)(t.code,{children:`appearance: base-select`}),`) remplace `,(0,c.jsx)(t.code,{children:`select`}),` une fois dans toute la matrice.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Reference Target dans toute la matrice :`}),` des options du light DOM deviennent possibles sans copie.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Soumission implicite :`}),` résolu. Entrée dans un champ d'une ligne envoie son formulaire, comme un `,(0,c.jsx)(t.code,{children:`<input>`}),` natif (`,(0,c.jsx)(t.code,{children:`FieldBase.submitOnEnter()`}),`).`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`sources`,children:`Sources`}),`
`,(0,c.jsx)(t.p,{children:`Consultées le 14 novembre 2026.`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://www.w3.org/WAI/ARIA/apg/patterns/combobox/`,rel:`nofollow`,children:`Combobox Pattern`}),` (W3C, ARIA Authoring Practices Guide) : le focus dans l'input, `,(0,c.jsx)(t.code,{children:`aria-activedescendant`}),`, le clavier.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://github.com/adobe/spectrum-web-components/blob/main/1st-gen/packages/combobox/src/Combobox.ts`,rel:`nofollow`,children:`Combobox.ts`}),` (Adobe, Spectrum Web Components) : `,(0,c.jsx)(t.code,{children:`this.availableOptions = this.options || this.optionEls`}),`, et un `,(0,c.jsx)(t.code,{children:`<slot hidden>`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://webawesome.com/docs/components/combobox`,rel:`nofollow`,children:`Combobox`}),` (Web Awesome) : les `,(0,c.jsx)(t.code,{children:`wa-option`}),` du light DOM, `,(0,c.jsx)(t.code,{children:`dataSource`}),`, une live region polie.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://github.com/shoelace-style/webawesome/blob/next/packages/webawesome/src/components/select/select.ts`,rel:`nofollow`,children:`select.ts`}),` et `,(0,c.jsx)(t.a,{href:`https://github.com/shoelace-style/webawesome/blob/next/packages/webawesome/src/components/popup/popup.ts`,rel:`nofollow`,children:`popup.ts`}),` (Web Awesome) : le focus sur l'option, Floating UI et `,(0,c.jsx)(t.code,{children:`popover="manual"`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://github.com/vaadin/web-components/blob/main/packages/combo-box/src/vaadin-combo-box.js`,rel:`nofollow`,children:`vaadin-combo-box.js`}),` (Vaadin) : `,(0,c.jsx)(t.code,{children:`<slot name="input">`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://lion.js.org/components/combobox/overview/`,rel:`nofollow`,children:`Combobox`}),` (Lion) : les `,(0,c.jsx)(t.code,{children:`lion-option`}),` enfants.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://alice.pages.igalia.com/blog/how-shadow-dom-and-accessibility-are-in-conflict/`,rel:`nofollow`,children:`How Shadow DOM and accessibility are in conflict`}),` (Igalia) : un listbox dans un shadow root, hors d'atteinte d'un input extérieur.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://github.com/WICG/webcomponents/blob/gh-pages/proposals/reference-target-explainer.md`,rel:`nofollow`,children:`Reference target explainer`}),` (WICG) : `,(0,c.jsx)(t.code,{children:`aria-activedescendant`}),` vers un shadow root, le cas du combobox.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://web.dev/blog/web-platform-01-2026`,rel:`nofollow`,children:`New to the web platform in January`}),` (web.dev) : CSS anchor positioning dans Firefox 147.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://web-platform-dx.github.io/web-features-explorer/features/anchor-positioning`,rel:`nofollow`,children:`Anchor positioning`}),` (web-features explorer).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://www.npmjs.com/package/@floating-ui/dom`,rel:`nofollow`,children:`@floating-ui/dom`}),` (Floating UI, licence MIT), version 1.8.0.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`viewport-aware-dropdowns`}),`, `,(0,c.jsx)(t.code,{children:`menu`}),` et `,(0,c.jsx)(t.code,{children:`ime-safe-enter-submit`}),` (skill `,(0,c.jsx)(t.code,{children:`modern-web-guidance`}),`) : le Popover API et l'anchor positioning détectés avant tout repli, `,(0,c.jsx)(t.code,{children:`inset: auto`}),` et `,(0,c.jsx)(t.code,{children:`margin: 0`}),` sur un popover ancré, les limites du polyfill, `,(0,c.jsx)(t.code,{children:`isComposing`}),` et `,(0,c.jsx)(t.code,{children:`keyCode`}),` 229.`]}),`
`]})]})}function s(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),r(),i()})))()}l();export{s as default};