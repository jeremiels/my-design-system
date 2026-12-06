import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t}from"./chunk-W22LQPXL-2iraCNOQ.js";import{C as n,S as r,x as i,y as a}from"./iframe-Dk-EjHG6.js";function o(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...n(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(a,{title:`Documentation/ADR/0018 Select`}),`
`,(0,c.jsx)(t.h1,{id:`adr-0018--select`,children:`ADR 0018 — Select`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Statut :`}),` accepté · `,(0,c.jsx)(t.strong,{children:`Date :`}),` 20 novembre 2026`]}),`
`,(0,c.jsx)(t.h2,{id:`contexte`,children:`Contexte`}),`
`,(0,c.jsxs)(t.p,{children:[`Un formulaire demande de choisir une valeur dans une liste fermée : un pays, une civilité. `,(0,c.jsx)(t.code,{children:`autocomplete`}),` accepte un texte libre (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0009-autocomplete-combobox-et-popovers-ancr%C3%A9s--docs`,children:`ADR 0009`}),`).`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Un `,(0,c.jsx)(t.code,{children:`<select>`}),` natif a une liste que le navigateur dessine. Ni ses options ni son popup ne se stylent.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Le `,(0,c.jsx)(t.code,{children:`<select>`}),` personnalisable (`,(0,c.jsx)(t.code,{children:`appearance: base-select`}),`) existe dans Chrome 135 et Safari 27, pas dans Firefox. La `,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-r%C3%A9f%C3%A9rence-support-navigateurs--docs`,children:`matrice`}),` exige Chrome 111, Firefox 115 et Safari 16.4.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Le pattern ARIA est le combobox « select-only » : un élément `,(0,c.jsx)(t.code,{children:`role="combobox"`}),` focusable, sans saisie, et `,(0,c.jsx)(t.code,{children:`aria-activedescendant`}),` vers l'option active.`]}),`
`,(0,c.jsx)(t.li,{children:`La même touche tapée deux fois passe à l'option suivante qui commence par cette lettre : c'est la recherche par saisie (typeahead) de l'APG.`}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`ComboboxBase`}),`, `,(0,c.jsx)(t.code,{children:`ListboxController`}),` et `,(0,c.jsx)(t.code,{children:`state/collection.ts`}),` existent : le plan de migration fait du select la preuve qu'ils se réutilisent.`]}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`ce-que-font-les-bibliothèques`,children:`Ce que font les bibliothèques`}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Bibliothèque`}),(0,c.jsx)(`th`,{children:`Contrôle`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsxs)(`td`,{children:[`Material Web, `,(0,c.jsx)(t.code,{children:`md-select`})]}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[`Un élément `,(0,c.jsx)(t.code,{children:`role="combobox"`}),`, `,(0,c.jsx)(t.code,{children:`tabindex="0"`}),`, `,(0,c.jsx)(t.code,{children:`aria-haspopup="listbox"`}),`. Une recherche par
saisie, réglable par `,(0,c.jsx)(t.code,{children:`typeahead-delay`}),`.`]})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsxs)(`td`,{children:[`Web Awesome, `,(0,c.jsx)(t.code,{children:`wa-select`})]}),(0,c.jsxs)(`td`,{children:[`Un `,(0,c.jsx)(t.code,{children:`<input readonly>`}),` avec `,(0,c.jsx)(t.code,{children:`role="combobox"`}),`, et un second input caché pour la validation`]})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsxs)(`td`,{children:[`Spectrum Web Components, `,(0,c.jsx)(t.code,{children:`sp-picker`})]}),(0,c.jsxs)(`td`,{children:[`Un `,(0,c.jsx)(t.code,{children:`<button aria-haspopup>`}),` qui ouvre un menu`]})]})]})]}),`
`,(0,c.jsx)(t.h2,{id:`d1--le-contrôle`,children:`D1 — Le contrôle`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[`Option A — Un `,(0,c.jsx)(t.code,{children:`<select>`}),` natif stylé.`]}),` Le popup reste celui du navigateur : il ne suit ni les tokens ni les marques.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[`Option B — Un `,(0,c.jsx)(t.code,{children:`<input readonly>`})]}),`, comme Web Awesome. Un lecteur d'écran l'annonce comme un champ de saisie en lecture seule.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[`Option C — Un `,(0,c.jsx)(t.code,{children:`<button>`})]}),`, comme Spectrum. Son clic et sa touche Espace se mêlent aux touches du combobox.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[`Option D — Un `,(0,c.jsx)(t.code,{children:`<div role="combobox" tabindex="0">`})]}),`, comme Material Web et l'APG.`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Décision : D`}),`, sur `,(0,c.jsx)(t.code,{children:`ComboboxBase`}),`.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`Select`}),` étend `,(0,c.jsx)(t.code,{children:`ComboboxBase`}),` et crée un `,(0,c.jsx)(t.code,{children:`ListboxController`}),`, sans les modifier.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Le contrôle porte `,(0,c.jsx)(t.code,{children:`aria-labelledby`}),` vers le libellé : un `,(0,c.jsx)(t.code,{children:`<label for>`}),` ne nomme pas un `,(0,c.jsx)(t.code,{children:`<div>`}),`. Un clic sur le libellé donne le focus au contrôle.`]}),`
`,(0,c.jsxs)(t.li,{children:[`La valeur est toujours une option, ou `,(0,c.jsx)(t.code,{children:`""`}),`. Le contrôle affiche le libellé de l'option choisie, ou `,(0,c.jsx)(t.code,{children:`placeholder`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Le choix émet `,(0,c.jsx)(t.code,{children:`input`}),`, puis `,(0,c.jsx)(t.code,{children:`change`}),`, comme un `,(0,c.jsx)(t.code,{children:`<select>`}),` natif. Il n'émet pas `,(0,c.jsx)(t.code,{children:`u-select`}),` : choisir, c'est changer la valeur.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d2--les-touches`,children:`D2 — Les touches`}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Liste`}),(0,c.jsx)(`th`,{children:`Touche`}),(0,c.jsx)(`th`,{children:`Effet`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Fermée`}),(0,c.jsx)(`td`,{children:`ArrowDown, Entrée, Espace`}),(0,c.jsx)(`td`,{children:`Ouvre la liste sur l'option choisie`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Fermée`}),(0,c.jsx)(`td`,{children:`ArrowUp, Home ; End`}),(0,c.jsx)(`td`,{children:`Ouvre la liste sur la première option ; sur la dernière`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Ouverte`}),(0,c.jsx)(`td`,{children:`Les flèches, Home, End`}),(0,c.jsx)(`td`,{children:`Déplacent l'option active, en sautant les options désactivées`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Ouverte`}),(0,c.jsx)(`td`,{children:`Entrée, Espace, Tab, Alt+ArrowUp`}),(0,c.jsx)(`td`,{children:`Choisissent l'option active et ferment la liste`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Ouverte`}),(0,c.jsx)(`td`,{children:`Échap`}),(0,c.jsxs)(`td`,{children:[`Ferme la liste sans changer la valeur (`,(0,c.jsx)(t.code,{children:`DismissController`}),`)`]})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Toutes`}),(0,c.jsx)(`td`,{children:`Un caractère`}),(0,c.jsx)(`td`,{children:`Recherche par saisie : ouvre la liste et active l'option trouvée`})]})]})]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`La recherche par saisie vit dans `,(0,c.jsx)(t.code,{children:`state/typeahead.ts`}),`, une fonction pure : un menu, une liste ou un arbre la réutilisent.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Le texte tapé dure 500 ms après chaque touche. Il ignore la casse et les accents, comme le filtre d'`,(0,c.jsx)(t.code,{children:`autocomplete`}),`.`]}),`
`,(0,c.jsx)(t.li,{children:`Espace continue un texte tapé. Seule, elle choisit l'option active.`}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d3--la-validation`,children:`D3 — La validation`}),`
`,(0,c.jsxs)(t.p,{children:[`Un select `,(0,c.jsx)(t.code,{children:`required`}),` sans valeur bloque son formulaire. Son message vient d'un `,(0,c.jsx)(t.code,{children:`<select required>`}),` natif caché dans son shadow root : il est dans la langue du navigateur. `,(0,c.jsx)(t.code,{children:`error-message`}),` le remplace.`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`FieldBase.syncValueValidity()`}),` partage cette règle avec `,(0,c.jsx)(t.code,{children:`ChoiceGroupBase`}),` (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0017-cases-%C3%A0-cocher-interrupteurs-et-radios--docs`,children:`ADR 0017`}),`).`]}),`
`,(0,c.jsx)(t.h2,{id:`d4--le-choix-multiple`,children:`D4 — Le choix multiple`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`multiple`}),` permet de choisir plusieurs options, comme un `,(0,c.jsx)(t.code,{children:`<select multiple>`}),`. La convention de l'`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0017-cases-%C3%A0-cocher-interrupteurs-et-radios--docs`,children:`ADR 0017`}),` s'applique : `,(0,c.jsx)(t.code,{children:`values`}),` porte les valeurs choisies, `,(0,c.jsx)(t.code,{children:`value`}),` la première, et le formulaire reçoit une entrée par valeur.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Entrée, Espace et le clic choisissent une option ou la retirent. La liste reste ouverte. Tab et Échap la ferment.`}),`
`,(0,c.jsxs)(t.li,{children:[`La liste porte `,(0,c.jsx)(t.code,{children:`aria-multiselectable`}),`. `,(0,c.jsx)(t.code,{children:`aria-selected`}),` dit le choix de chaque option, et une case le montre devant elle.`]}),`
`,(0,c.jsxs)(t.li,{children:[`L'option active, que nomme `,(0,c.jsx)(t.code,{children:`aria-activedescendant`}),`, porte `,(0,c.jsx)(t.code,{children:`data-active`}),` : `,(0,c.jsx)(t.code,{children:`aria-selected`}),` ne la marque plus.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Les `,(0,c.jsx)(t.code,{children:`selected`}),` des enfants `,(0,c.jsx)(t.code,{children:`<option>`}),` sont les choix par défaut. La réinitialisation du formulaire les remet.`]}),`
`,(0,c.jsx)(t.li,{children:`Le contrôle affiche les libellés choisis, séparés par des virgules.`}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`state/selection.ts`}),` garde l'ordre des options et ignore une option désactivée.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`conséquences`,children:`Conséquences`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Code :`}),` `,(0,c.jsx)(t.code,{children:`Select`}),` (`,(0,c.jsx)(t.code,{children:`packages/components/src/components/select/`}),`), `,(0,c.jsx)(t.code,{children:`state/typeahead.ts`}),`, et `,(0,c.jsx)(t.code,{children:`FieldBase.syncValueValidity()`}),`. `,(0,c.jsx)(t.code,{children:`autocomplete`}),` compare son texte avec `,(0,c.jsx)(t.code,{children:`normalizeText()`}),` de `,(0,c.jsx)(t.code,{children:`state/typeahead.ts`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Tokens :`}),` le groupe `,(0,c.jsx)(t.code,{children:`select`}),` : le chevron, le placeholder et la graisse de l'option choisie. La boîte du contrôle est celle de `,(0,c.jsx)(t.code,{children:`field`}),`, la liste celle de `,(0,c.jsx)(t.code,{children:`listbox`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Tests :`}),` `,(0,c.jsx)(t.code,{children:`select.test.ts`}),` (clavier réel, Chromium), les stories dans trois moteurs, `,(0,c.jsx)(t.code,{children:`state/typeahead.test.ts`}),` dans Node.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Limites :`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Rendu par un serveur, le select ne voit pas ses enfants `,(0,c.jsx)(t.code,{children:`<option>`}),` : il affiche son placeholder jusqu'à l'hydratation, comme `,(0,c.jsx)(t.code,{children:`autocomplete`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Les options sont du texte : ni groupe (`,(0,c.jsx)(t.code,{children:`<optgroup>`}),`), ni icône.`]}),`
`]}),`
`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`questions-ouvertes`,children:`Questions ouvertes`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Étiquettes :`}),` les choix multiples affichés en étiquettes qu'on retire une à une, quand la liste des libellés déborde.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[(0,c.jsx)(t.code,{children:`<select>`}),` personnalisable :`]}),` il remplace ce composant quand Firefox l'aura et que la matrice l'atteindra.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Groupes d'options :`}),` `,(0,c.jsx)(t.code,{children:`<optgroup>`}),`, rendus comme `,(0,c.jsx)(t.code,{children:`role="group"`}),` dans la liste.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`sources`,children:`Sources`}),`
`,(0,c.jsx)(t.p,{children:`Consultées le 20 novembre 2026.`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://www.w3.org/WAI/ARIA/apg/patterns/combobox/examples/combobox-select-only/`,rel:`nofollow`,children:`Select-Only Combobox Example`}),` (W3C, ARIA Authoring Practices Guide) : les touches et la recherche par saisie.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://github.com/material-components/material-web/blob/main/select/internal/select.ts`,rel:`nofollow`,children:`select.ts`}),` et `,(0,c.jsx)(t.a,{href:`https://github.com/material-components/material-web/blob/main/menu/internal/controllers/typeaheadController.ts`,rel:`nofollow`,children:`typeaheadController.ts`}),` (Google, Material Web).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://github.com/shoelace-style/webawesome/blob/next/packages/webawesome/src/components/select/select.ts`,rel:`nofollow`,children:`select.ts`}),` (Web Awesome).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://github.com/adobe/spectrum-web-components/blob/main/1st-gen/packages/picker/src/Picker.ts`,rel:`nofollow`,children:`Picker.ts`}),` (Adobe, Spectrum Web Components).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://web-platform-dx.github.io/web-features-explorer/features/customizable-select/`,rel:`nofollow`,children:`Customizable select`}),` (web-features explorer) : Chrome 135, Safari 27.`]}),`
`]})]})}function s(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),r(),i()})))()}l();export{s as default};