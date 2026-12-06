import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t}from"./chunk-W22LQPXL-2iraCNOQ.js";import{C as n,S as r,x as i,y as a}from"./iframe-Dk-EjHG6.js";function o(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...n(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(a,{title:`Documentation/ADR/0019 Nombres, dates et curseurs`}),`
`,(0,c.jsx)(t.h1,{id:`adr-0019--nombres-dates-et-curseurs`,children:`ADR 0019 — Nombres, dates et curseurs`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Statut :`}),` accepté · `,(0,c.jsx)(t.strong,{children:`Date :`}),` 20 novembre 2026`]}),`
`,(0,c.jsx)(t.h2,{id:`contexte`,children:`Contexte`}),`
`,(0,c.jsxs)(t.p,{children:[`Un formulaire demande une quantité, une date ou une valeur sur une échelle. Le socle a `,(0,c.jsx)(t.code,{children:`text-field`}),`, sans bornes ni pas.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`<input type="number">`}),`, `,(0,c.jsx)(t.code,{children:`type="date"`}),` et `,(0,c.jsx)(t.code,{children:`type="range"`}),` existent dans toute la `,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-r%C3%A9f%C3%A9rence-support-navigateurs--docs`,children:`matrice`}),`. Le navigateur valide `,(0,c.jsx)(t.code,{children:`min`}),`, `,(0,c.jsx)(t.code,{children:`max`}),` et `,(0,c.jsx)(t.code,{children:`step`}),`, et donne ses messages dans sa langue.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`<input type="date">`}),` affiche la date au format de l'utilisateur et propose son calendrier. Sa valeur suit le format de HTML : `,(0,c.jsx)(t.code,{children:`YYYY-MM-DD`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`<input type="number">`}),` a le rôle `,(0,c.jsx)(t.code,{children:`spinbutton`}),`. Ses flèches et ArrowUp et ArrowDown font varier la valeur.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`<input type="range">`}),` a le rôle `,(0,c.jsx)(t.code,{children:`slider`}),`. Sa valeur n'est jamais vide : sans valeur, il prend le milieu de ses bornes.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Le guide d'API demande une valeur au format de HTML et le natif d'abord (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-r%C3%A9f%C3%A9rence-api-des-composants--docs`,children:`API des composants`}),`).`]}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`ce-que-font-les-bibliothèques`,children:`Ce que font les bibliothèques`}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Bibliothèque`}),(0,c.jsx)(`th`,{children:`Nombre`}),(0,c.jsx)(`th`,{children:`Curseur`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Web Awesome`}),(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`wa-number-input`}),` : un `,(0,c.jsx)(t.code,{children:`<input type="number">`}),` natif, avec `,(0,c.jsx)(t.code,{children:`inputmode`})]}),(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`wa-slider`}),` : un élément `,(0,c.jsx)(t.code,{children:`role="slider"`}),` dessiné, une ou deux poignées`]})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Spectrum Web Components`}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`sp-number-field`}),` : un champ texte, lu et formaté par `,(0,c.jsx)(t.code,{children:`@internationalized/number`}),` selon la
langue`]})}),(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`sp-slider`}),` : des poignées dessinées, une valeur formatée`]})]})]})]}),`
`,(0,c.jsx)(t.h2,{id:`d1--des-contrôles-natifs`,children:`D1 — Des contrôles natifs`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option A — Des contrôles dessinés`}),`, comme Spectrum. Le formatage selon la langue et deux poignées sont possibles, mais la validation, ses messages et l'accessibilité sont à écrire.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option B — Les contrôles natifs`}),`, comme `,(0,c.jsx)(t.code,{children:`wa-number-input`}),`. Le navigateur valide, annonce et donne ses messages.`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Décision : B.`}),` `,(0,c.jsx)(t.code,{children:`number-field`}),`, `,(0,c.jsx)(t.code,{children:`date-field`}),` et `,(0,c.jsx)(t.code,{children:`slider`}),` rendent un `,(0,c.jsx)(t.code,{children:`<input>`}),` natif de leur type.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Un code fait de chiffres (code postal, numéro de carte) reste un `,(0,c.jsx)(t.code,{children:`text-field`}),` : ce n'est pas une quantité.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`min`}),`, `,(0,c.jsx)(t.code,{children:`max`}),` et `,(0,c.jsx)(t.code,{children:`step`}),` sont des chaînes, comme en HTML : un nombre, ou une date (`,(0,c.jsx)(t.code,{children:`YYYY-MM-DD`}),`).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`date-field`}),` n'a pas de calendrier propre : celui du navigateur suffit. `,(0,c.jsx)(t.code,{children:`date-picker`}),` dessine le sien (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0023-calendrier-et-date-picker--docs`,children:`ADR 0023`}),`).`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d2--le-curseur`,children:`D2 — Le curseur`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Le curseur restyle le `,(0,c.jsx)(t.code,{children:`<input type="range">`}),` natif : sa piste, la partie remplie avant le pouce, et le pouce. Firefox dessine la partie remplie (`,(0,c.jsx)(t.code,{children:`::-moz-range-progress`}),`). Ailleurs, un dégradé la dessine.`]}),`
`,(0,c.jsxs)(t.li,{children:[`La propriété `,(0,c.jsx)(t.code,{children:`value`}),` suit la valeur du contrôle natif : jamais vide, arrondie au pas, dans les bornes.`]}),`
`,(0,c.jsx)(t.li,{children:`La valeur s'affiche après la piste, masquée aux technologies d'assistance : le contrôle natif l'annonce déjà.`}),`
`,(0,c.jsxs)(t.li,{children:[`En texte de droite à gauche, la piste se remplit depuis la droite. Le script lit le sens du texte : `,(0,c.jsx)(t.code,{children:`:dir()`}),` manque à Chrome avant 120.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`les-briques`,children:`Les briques`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`RangeFieldBase`}),` étend `,(0,c.jsx)(t.code,{children:`FieldBase`}),`. Elle porte `,(0,c.jsx)(t.code,{children:`min`}),`, `,(0,c.jsx)(t.code,{children:`max`}),` et `,(0,c.jsx)(t.code,{children:`step`}),`, et rend l'input natif de chaque champ (`,(0,c.jsx)(t.code,{children:`renderInput(type)`}),`). `,(0,c.jsx)(t.code,{children:`number-field`}),`, `,(0,c.jsx)(t.code,{children:`date-field`}),` et `,(0,c.jsx)(t.code,{children:`slider`}),` l'étendent.`]}),`
`,(0,c.jsx)(t.h2,{id:`conséquences`,children:`Conséquences`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Code :`}),` `,(0,c.jsx)(t.code,{children:`RangeFieldBase`}),`, `,(0,c.jsx)(t.code,{children:`NumberField`}),`, `,(0,c.jsx)(t.code,{children:`DateField`}),` et `,(0,c.jsx)(t.code,{children:`Slider`}),`, dans `,(0,c.jsx)(t.code,{children:`packages/components/src/components/`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Tokens :`}),` le groupe `,(0,c.jsx)(t.code,{children:`slider`}),`. Les deux autres champs prennent ceux de `,(0,c.jsx)(t.code,{children:`field`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Tests :`}),` `,(0,c.jsx)(t.code,{children:`range-field-base.test.ts`}),` (clavier réel, Chromium) et les stories dans trois moteurs. Les touches synthétiques des stories ne font pas varier un contrôle natif.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Plan :`}),` la feuille de route prévoyait `,(0,c.jsx)(t.code,{children:`state/number.ts`}),`. Les contrôles natifs n'en ont pas besoin.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Limites :`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Un nombre ne se formate pas selon la langue : `,(0,c.jsx)(t.code,{children:`3.5`}),`, pas `,(0,c.jsx)(t.code,{children:`3,5`}),`. Le navigateur accepte la saisie selon la sienne.`]}),`
`,(0,c.jsx)(t.li,{children:`Un curseur a une seule poignée.`}),`
`]}),`
`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`questions-ouvertes`,children:`Questions ouvertes`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Formatage :`}),` résolu par `,(0,c.jsx)(t.code,{children:`formatOptions`}),` (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0036-nombres-format%C3%A9s--docs`,children:`ADR 0036`}),`).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Intervalle :`}),` un curseur à deux poignées, pour un prix minimal et maximal.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Heure :`}),` `,(0,c.jsx)(t.code,{children:`time-field`}),` et `,(0,c.jsx)(t.code,{children:`datetime-field`}),`, sur `,(0,c.jsx)(t.code,{children:`RangeFieldBase`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`sources`,children:`Sources`}),`
`,(0,c.jsx)(t.p,{children:`Consultées le 20 novembre 2026.`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://github.com/shoelace-style/webawesome/blob/next/packages/webawesome/src/components/number-input/number-input.ts`,rel:`nofollow`,children:`number-input.ts`}),` et `,(0,c.jsx)(t.a,{href:`https://github.com/shoelace-style/webawesome/blob/next/packages/webawesome/src/components/slider/slider.ts`,rel:`nofollow`,children:`slider.ts`}),` (Web Awesome).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://github.com/adobe/spectrum-web-components/blob/main/1st-gen/packages/number-field/src/NumberField.ts`,rel:`nofollow`,children:`NumberField.ts`}),` et `,(0,c.jsx)(t.a,{href:`https://github.com/adobe/spectrum-web-components/blob/main/1st-gen/packages/slider/src/Slider.ts`,rel:`nofollow`,children:`Slider.ts`}),` (Adobe, Spectrum Web Components).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://html.spec.whatwg.org/multipage/input.html#range-state-(type=range)`,rel:`nofollow`,children:(0,c.jsx)(t.code,{children:`<input type="range">`})}),` (WHATWG, HTML) : la valeur par défaut est le milieu des bornes.`]}),`
`]})]})}function s(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),r(),i()})))()}l();export{s as default};