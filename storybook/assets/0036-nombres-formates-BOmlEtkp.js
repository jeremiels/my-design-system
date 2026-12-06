import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t}from"./chunk-W22LQPXL-2iraCNOQ.js";import{C as n,S as r,x as i,y as a}from"./iframe-Dk-EjHG6.js";function o(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...n(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(a,{title:`Documentation/ADR/0036 Nombres formatés`}),`
`,(0,c.jsx)(t.h1,{id:`adr-0036--nombres-formatés`,children:`ADR 0036 — Nombres formatés`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Statut :`}),` accepté · `,(0,c.jsx)(t.strong,{children:`Date :`}),` 21 novembre 2026 · Répond à une question ouverte de l'`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0019-nombres-dates-et-curseurs--docs`,children:`ADR 0019`})]}),`
`,(0,c.jsx)(t.h2,{id:`contexte`,children:`Contexte`}),`
`,(0,c.jsxs)(t.p,{children:[`Un formulaire demande un montant, un taux, une distance. L'usager lit `,(0,c.jsx)(t.code,{children:`1 250,50 €`}),` mieux que `,(0,c.jsx)(t.code,{children:`1250.5`}),`.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`number-field`}),` rend un `,(0,c.jsx)(t.code,{children:`<input type="number">`}),` (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0019-nombres-dates-et-curseurs--docs`,children:`ADR 0019`}),`). Il n'affiche ni groupe, ni devise, ni unité, et son séparateur décimal suit la langue du navigateur.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`Intl.NumberFormat`}),` formate un nombre dans une langue : devise, pourcentage, unité. `,(0,c.jsx)(t.code,{children:`formatToParts()`}),` donne ses séparateurs.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Un `,(0,c.jsx)(t.code,{children:`<input type="text">`}),` peut porter `,(0,c.jsx)(t.code,{children:`role="spinbutton"`}),`, avec `,(0,c.jsx)(t.code,{children:`aria-valuenow`}),` et `,(0,c.jsx)(t.code,{children:`aria-valuetext`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`ce-que-font-les-bibliothèques`,children:`Ce que font les bibliothèques`}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Bibliothèque`}),(0,c.jsx)(`th`,{children:`Format`}),(0,c.jsx)(`th`,{children:`Saisie`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Spectrum Web Components`}),(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`sp-number-field`}),` : `,(0,c.jsx)(t.code,{children:`formatOptions`}),`, des options de `,(0,c.jsx)(t.code,{children:`Intl.NumberFormat`}),`.`]}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[`Un input de texte, `,(0,c.jsx)(t.code,{children:`inputmode`}),` selon les options. Le texte est lu dans la langue, au fil de
la saisie, par `,(0,c.jsx)(t.code,{children:`NumberParser`}),` de `,(0,c.jsx)(t.code,{children:`@internationalized/number`}),`.`]})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`React Aria`}),(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`NumberField`}),` : `,(0,c.jsx)(t.code,{children:`formatOptions`}),`, et `,(0,c.jsx)(t.code,{children:`@internationalized/number`}),`.`]}),(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`useSpinButton`}),` sur l'input de texte, `,(0,c.jsx)(t.code,{children:`inputMode`}),` selon les options.`]})]})]})]}),`
`,(0,c.jsxs)(t.h2,{id:`d1--formatoptions-et-le-nombre-seul-pendant-la-saisie`,children:[`D1 — `,(0,c.jsx)(t.code,{children:`formatOptions`}),`, et le nombre seul pendant la saisie`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option A — Le format pendant la saisie aussi`}),`, comme Spectrum. Le curseur se déplace quand un groupe apparaît, et l'analyseur doit accepter chaque état intermédiaire.`]}),`
`,(0,c.jsx)(t.li,{children:(0,c.jsx)(t.strong,{children:`Option B — Le format sans le focus, le nombre seul avec.`})}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Décision : B.`}),` `,(0,c.jsx)(t.code,{children:`formatOptions`}),` prend les options de `,(0,c.jsx)(t.code,{children:`Intl.NumberFormat`}),`, comme Spectrum et React Aria.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Sans le focus, le champ montre `,(0,c.jsx)(t.code,{children:`1 250,50 €`}),`, dans la langue de la page (`,(0,c.jsx)(t.code,{children:`lang`}),`).`]}),`
`,(0,c.jsxs)(t.li,{children:[`Avec le focus, l'usager modifie `,(0,c.jsx)(t.code,{children:`1250,5`}),` : le nombre seul, sans groupe ni symbole. Un pourcentage s'y lit multiplié par cent.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Le texte se lit dans la langue de la page. Un `,(0,c.jsx)(t.code,{children:`1 250,50 €`}),` collé se lit aussi : les groupes, les espaces et les symboles partent.`]}),`
`,(0,c.jsxs)(t.li,{children:[`La valeur reste au format de HTML, `,(0,c.jsx)(t.code,{children:`1250.5`}),` : le formulaire et l'application la reçoivent ainsi.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Sans `,(0,c.jsx)(t.code,{children:`formatOptions`}),`, le champ garde son `,(0,c.jsx)(t.code,{children:`<input type="number">`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d2--un-input-de-texte-et-la-validation-du-navigateur`,children:`D2 — Un input de texte, et la validation du navigateur`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Le contrôle est un `,(0,c.jsx)(t.code,{children:`<input type="text" inputmode="decimal" role="spinbutton">`}),`. `,(0,c.jsx)(t.code,{children:`aria-valuenow`}),` donne le nombre, `,(0,c.jsx)(t.code,{children:`aria-valuetext`}),` le texte formaté.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Flèche haut et Flèche bas changent la valeur d'un pas, comme sur l'input natif : `,(0,c.jsx)(t.code,{children:`stepNumber()`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Un `,(0,c.jsx)(t.code,{children:`<input type="number">`}),` caché reçoit la valeur, `,(0,c.jsx)(t.code,{children:`min`}),`, `,(0,c.jsx)(t.code,{children:`max`}),` et `,(0,c.jsx)(t.code,{children:`step`}),`. Sa validité et ses messages sont ceux du navigateur.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Un texte qui n'est pas un nombre vide la valeur, comme l'input natif. Le champ est alors invalide (`,(0,c.jsx)(t.code,{children:`badInput`}),`), avec `,(0,c.jsx)(t.code,{children:`badInputMessage(texte)`}),`, ou `,(0,c.jsx)(t.code,{children:`error-message`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`state/number.ts`}),` lit et écrit les nombres, sans DOM : ses tests tournent dans Node.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`conséquences`,children:`Conséquences`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Code :`}),` `,(0,c.jsx)(t.code,{children:`formatOptions`}),` et `,(0,c.jsx)(t.code,{children:`badInputMessage`}),` de `,(0,c.jsx)(t.code,{children:`NumberField`}),`, `,(0,c.jsx)(t.code,{children:`state/number.ts`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Tests :`}),` `,(0,c.jsx)(t.code,{children:`state/number.test.ts`}),` dans Node, `,(0,c.jsx)(t.code,{children:`number-field.test.ts`}),` avec le vrai clavier, la story `,(0,c.jsx)(t.code,{children:`Formatted`}),` dans trois moteurs.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Limites :`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Les flèches d'un input natif ne s'affichent pas : le clavier et la saisie changent la valeur.`}),`
`,(0,c.jsx)(t.li,{children:`Un pourcentage se garde à douze décimales près.`}),`
`,(0,c.jsx)(t.li,{children:`Une valeur posée par l'application pendant la saisie s'affiche à la sortie du champ.`}),`
`]}),`
`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`questions-ouvertes`,children:`Questions ouvertes`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Boutons + et − :`}),` deux `,(0,c.jsx)(t.code,{children:`button`}),` autour du champ, pour le pointeur, comme Spectrum.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Format pendant la saisie :`}),` les groupes au fil de la frappe.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`sources`,children:`Sources`}),`
`,(0,c.jsx)(t.p,{children:`Consultées le 21 novembre 2026.`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://github.com/adobe/spectrum-web-components/blob/main/1st-gen/packages/number-field/src/NumberField.ts`,rel:`nofollow`,children:`NumberField.ts`}),` (Adobe, Spectrum Web Components).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://github.com/adobe/react-spectrum/blob/main/packages/react-aria-components/src/NumberField.tsx`,rel:`nofollow`,children:`NumberField.tsx`}),` et `,(0,c.jsx)(t.a,{href:`https://github.com/adobe/react-spectrum/blob/main/packages/react-aria/src/numberfield/useNumberField.ts`,rel:`nofollow`,children:`useNumberField.ts`}),` (Adobe, React Aria).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat`,rel:`nofollow`,children:`Intl.NumberFormat`}),` (MDN).`]}),`
`]})]})}function s(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),r(),i()})))()}l();export{s as default};