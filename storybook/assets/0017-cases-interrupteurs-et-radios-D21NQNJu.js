import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t}from"./chunk-W22LQPXL-2iraCNOQ.js";import{C as n,S as r,x as i,y as a}from"./iframe-Dk-EjHG6.js";function o(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,ul:`ul`,...n(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(a,{title:`Documentation/ADR/0017 Cases à cocher, interrupteurs et radios`}),`
`,(0,c.jsx)(t.h1,{id:`adr-0017--cases-à-cocher-interrupteurs-et-radios`,children:`ADR 0017 — Cases à cocher, interrupteurs et radios`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Statut :`}),` accepté · `,(0,c.jsx)(t.strong,{children:`Date :`}),` 20 novembre 2026`]}),`
`,(0,c.jsx)(t.h2,{id:`contexte`,children:`Contexte`}),`
`,(0,c.jsxs)(t.p,{children:[`Un formulaire demande une case à cocher, un interrupteur et un groupe de radios. Le socle n'a que des champs de texte (`,(0,c.jsx)(t.code,{children:`FieldBase`}),`, `,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0007-champs-de-formulaire--docs`,children:`ADR 0007`}),`).`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Une case et une radio ont leur libellé après le contrôle. Un groupe a un libellé, un indice et une erreur pour tous ses choix.`}),`
`,(0,c.jsx)(t.li,{children:`Des radios natives ne forment un groupe que dans le même arbre. Une radio par shadow root reste seule dans son groupe.`}),`
`,(0,c.jsxs)(t.li,{children:[`Le pattern ARIA du groupe est `,(0,c.jsx)(t.code,{children:`radiogroup`}),` : Tab atteint la radio cochée, les flèches cochent la suivante et la précédente.`]}),`
`,(0,c.jsxs)(t.li,{children:[`HTML n'applique pas `,(0,c.jsx)(t.code,{children:`readonly`}),` à une case ni à une radio. ARIA accepte `,(0,c.jsx)(t.code,{children:`aria-readonly`}),` sur `,(0,c.jsx)(t.code,{children:`checkbox`}),` et `,(0,c.jsx)(t.code,{children:`radiogroup`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Une radio native `,(0,c.jsx)(t.code,{children:`required`}),`, cachée dans un shadow root, donne le message du navigateur sans bloquer le formulaire de la page. Vérifié le 20 novembre 2026 dans Chromium 158, Firefox 159 et WebKit 27.2.`]}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`ce-que-font-les-bibliothèques`,children:`Ce que font les bibliothèques`}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Bibliothèque`}),(0,c.jsx)(`th`,{children:`Case et interrupteur`}),(0,c.jsx)(`th`,{children:`Groupe de radios`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Web Awesome`}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[`Un `,(0,c.jsx)(t.code,{children:`<input type="checkbox">`}),` natif dans le shadow root. L'interrupteur y ajoute
`,(0,c.jsx)(t.code,{children:`role="switch"`}),`. Le libellé est le slot par défaut.`]})}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[`Le groupe est le contrôle de formulaire : `,(0,c.jsx)(t.code,{children:`name`}),`, `,(0,c.jsx)(t.code,{children:`value`}),`, `,(0,c.jsx)(t.code,{children:`required`}),`. Chaque `,(0,c.jsx)(t.code,{children:`wa-radio`}),` a
`,(0,c.jsx)(t.code,{children:`role="radio"`}),` sur son hôte. Le groupe gère le tabindex et les flèches.`]})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Spectrum Web Components`}),(0,c.jsxs)(`td`,{children:[`Un `,(0,c.jsx)(t.code,{children:`<input type="checkbox">`}),` natif, `,(0,c.jsx)(t.code,{children:`role="switch"`}),` pour l'interrupteur`]}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`role="radiogroup"`}),` sur l'hôte, `,(0,c.jsx)(t.code,{children:`RovingTabindexController`}),`, la valeur dans `,(0,c.jsx)(t.code,{children:`selected`}),`. Chaque
`,(0,c.jsx)(t.code,{children:`sp-radio`}),` a `,(0,c.jsx)(t.code,{children:`role="radio"`}),` sur son hôte.`]})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Material Web`}),(0,c.jsxs)(`td`,{children:[`Un `,(0,c.jsx)(t.code,{children:`<input type="checkbox">`}),` natif`]}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[`Pas d'élément de groupe : chaque radio est un contrôle de formulaire, groupé par `,(0,c.jsx)(t.code,{children:`name`}),` par
un `,(0,c.jsx)(t.code,{children:`SingleSelectionController`})]})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Vercel UI`}),(0,c.jsx)(`td`,{children:`Un comportement de case, rendu par l'adaptateur`}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[`Le groupe porte la valeur. Ses changements ont une cause : `,(0,c.jsx)(t.code,{children:`item-press`}),`, `,(0,c.jsx)(t.code,{children:`list-navigation`}),`,
`,(0,c.jsx)(t.code,{children:`reset`})]})})]})]})]}),`
`,(0,c.jsx)(t.h3,{id:`critères`,children:`Critères`}),`
`,(0,c.jsxs)(t.ol,{children:[`
`,(0,c.jsx)(t.li,{children:`La sémantique native d'abord, puis le pattern ARIA.`}),`
`,(0,c.jsxs)(t.li,{children:[`Le libellé, l'indice, l'erreur et la validation de `,(0,c.jsx)(t.code,{children:`FieldBase`}),`, sans copie.`]}),`
`,(0,c.jsx)(t.li,{children:`Un groupe a un libellé, un indice et une erreur, comme un champ.`}),`
`,(0,c.jsxs)(t.li,{children:[`Le même nom pour la même idée, dans le code et dans Figma (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-r%C3%A9f%C3%A9rence-api-des-composants--docs`,children:`API des composants`}),`).`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d1--la-case-et-linterrupteur`,children:`D1 — La case et l'interrupteur`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option A — Un rôle sur l'hôte.`}),` L'hôte porte `,(0,c.jsx)(t.code,{children:`role="checkbox"`}),` et `,(0,c.jsx)(t.code,{children:`aria-checked`}),`. L'état indéterminé, la validation et ses messages sont à écrire.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option B — Une case native dans le shadow root.`}),` Le navigateur donne l'état, l'état indéterminé (`,(0,c.jsx)(t.code,{children:`mixed`}),`), la validation et son message. Les quatre bibliothèques font ce choix.`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Décision : B.`}),` `,(0,c.jsx)(t.code,{children:`ToggleBase`}),` étend `,(0,c.jsx)(t.code,{children:`FieldBase`}),` : son contrôle natif est un `,(0,c.jsx)(t.code,{children:`<input type="checkbox">`}),`.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`La case native est invisible, posée sur le contrôle dessiné : elle reçoit le clic et le focus.`}),`
`,(0,c.jsxs)(t.li,{children:[`L'interrupteur est la même case, avec `,(0,c.jsx)(t.code,{children:`role="switch"`}),`. Il s'annonce activé ou désactivé.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`ToggleBase`}),` remplace la mise en page de `,(0,c.jsx)(t.code,{children:`FieldBase`}),` : le contrôle, puis le libellé, l'indice et l'erreur.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Une case soumet `,(0,c.jsx)(t.code,{children:`value`}),` (`,(0,c.jsx)(t.code,{children:`on`}),` par défaut) quand elle est cochée, rien sinon. L'attribut `,(0,c.jsx)(t.code,{children:`checked`}),` est l'état par défaut, que la réinitialisation remet.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Une case `,(0,c.jsx)(t.code,{children:`readonly`}),` garde son état : `,(0,c.jsx)(t.code,{children:`ToggleBase`}),` annule le clic et pose `,(0,c.jsx)(t.code,{children:`aria-readonly`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d2--le-libellé`,children:`D2 — Le libellé`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option A — Le slot par défaut`}),`, comme Web Awesome et Spectrum. Le libellé accepte un lien.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[`Option B — La propriété `,(0,c.jsx)(t.code,{children:`label`})]}),`, comme les champs. Elle devient une propriété de texte dans Figma (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0016-api-partag%C3%A9e-entre-le-code-et-figma--docs`,children:`ADR 0016`}),`).`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Décision : B.`}),` Une case, un interrupteur, une radio et un groupe ont `,(0,c.jsx)(t.code,{children:`label`}),`, comme un champ. Le libellé reste du texte, comme dans l'ADR 0007.`]}),`
`,(0,c.jsx)(t.h2,{id:`d3--le-groupe-de-radios`,children:`D3 — Le groupe de radios`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option A — Le groupe rend des radios natives`}),`, à partir de données. Le groupe natif fonctionne seul, mais une radio n'est plus un composant : Figma n'a pas d'équivalent.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option B — Chaque radio est un contrôle de formulaire`}),`, comme Material Web. Le groupe n'a ni libellé, ni indice, ni erreur commune : le critère 3 échoue.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option C — Le groupe est le contrôle de formulaire`}),`, et ses enfants `,(0,c.jsx)(t.code,{children:`radio`}),` portent `,(0,c.jsx)(t.code,{children:`role="radio"`}),`. Web Awesome, Spectrum et Vercel UI font ce choix.`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:(0,c.jsx)(t.strong,{children:`Décision : C.`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`radio-group`}),` soumet `,(0,c.jsx)(t.code,{children:`value`}),` sous `,(0,c.jsx)(t.code,{children:`name`}),`. Ses radios n'ont pas de comportement de formulaire.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Le groupe coche la radio dont la `,(0,c.jsx)(t.code,{children:`value`}),` est la sienne. Une radio hors d'un groupe ne fait rien.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`RovingFocusController`}),` donne le tabindex : 0 à la radio cochée, ou à la première radio activée, -1 aux autres.`]}),`
`,(0,c.jsx)(t.li,{children:`Les flèches cochent la radio suivante ou précédente, en bouclant, dans le sens du texte. Espace et le clic cochent aussi.`}),`
`,(0,c.jsxs)(t.li,{children:[`Chaque choix de l'utilisateur émet `,(0,c.jsx)(t.code,{children:`input`}),`, puis `,(0,c.jsx)(t.code,{children:`change`}),`, sur le groupe.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Le libellé du groupe nomme l'élément `,(0,c.jsx)(t.code,{children:`role="radiogroup"`}),`, dans le même shadow root. Les radios sont ses enfants dans l'arbre aplati.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Un groupe `,(0,c.jsx)(t.code,{children:`readonly`}),` garde sa valeur : les flèches déplacent seulement le focus.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d4--le-message-dun-groupe-vide`,children:`D4 — Le message d'un groupe vide`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option A — Un texte par défaut, en anglais.`}),` Il diffère du message des champs, qui vient du navigateur.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option B — Le message d'une radio native cachée`}),`, dans le shadow root du groupe. Il est dans la langue du navigateur, comme celui d'un champ.`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Décision : B.`}),` `,(0,c.jsx)(t.code,{children:`error-message`}),` le remplace, comme pour un champ.`]}),`
`,(0,c.jsx)(t.h2,{id:`d5--le-groupe-de-cases`,children:`D5 — Le groupe de cases`}),`
`,(0,c.jsxs)(t.p,{children:[`Sa valeur est une liste. Le guide d'API veut une `,(0,c.jsx)(t.code,{children:`value`}),` de type chaîne.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option A — Chaque case se soumet seule`}),`, sous le `,(0,c.jsx)(t.code,{children:`name`}),` du groupe. Le groupe n'a pas de valeur : ni l'application ni le formulaire ne le lisent comme un contrôle.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option B — Le groupe soumet une entrée par valeur cochée`}),`, sous son `,(0,c.jsx)(t.code,{children:`name`}),`, comme un `,(0,c.jsx)(t.code,{children:`<select multiple>`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:(0,c.jsx)(t.strong,{children:`Décision : B.`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`values`}),` porte les valeurs cochées : un tableau, propriété seule. La poser coche les cases de ces valeurs.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`value`}),` donne la première valeur cochée, comme la `,(0,c.jsx)(t.code,{children:`value`}),` d'un `,(0,c.jsx)(t.code,{children:`<select multiple>`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Les cases n'ont pas de `,(0,c.jsx)(t.code,{children:`name`}),` : le groupe soumet leurs valeurs. L'attribut `,(0,c.jsx)(t.code,{children:`checked`}),` de chaque case reste son état par défaut.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Un groupe `,(0,c.jsx)(t.code,{children:`required`}),` bloque son formulaire tant qu'aucune case n'est cochée.`]}),`
`,(0,c.jsx)(t.li,{children:`Un groupe désactivé ou en lecture seule le transmet à ses cases, après son rendu.`}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`les-briques`,children:`Les briques`}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Brique`}),(0,c.jsx)(`th`,{children:`Rôle`}),(0,c.jsx)(`th`,{children:`Composants`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`FieldBase`})}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[`Son rendu se découpe : `,(0,c.jsx)(t.code,{children:`renderLabel()`}),`, `,(0,c.jsx)(t.code,{children:`renderHint()`}),`, `,(0,c.jsx)(t.code,{children:`renderControl()`}),`, `,(0,c.jsx)(t.code,{children:`renderError()`}),`.
`,(0,c.jsx)(t.code,{children:`syncValidity()`}),` donne la validité, l'erreur affichée la lit sur l'hôte.`]})}),(0,c.jsx)(`td`,{children:`Tous les champs`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`ToggleBase`}),`, base abstraite`]}),(0,c.jsxs)(`td`,{children:[`La case native, sa mise en page, `,(0,c.jsx)(t.code,{children:`checked`}),`, `,(0,c.jsx)(t.code,{children:`readonly`})]}),(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`checkbox`}),`, `,(0,c.jsx)(t.code,{children:`switch`})]})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`ChoiceGroupBase`}),`, base abstraite`]}),(0,c.jsxs)(`td`,{children:[`Le rôle du groupe, son libellé, ses enfants, `,(0,c.jsx)(t.code,{children:`orientation`}),`, la validité de `,(0,c.jsx)(t.code,{children:`value`})]}),(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`radio-group`}),`, `,(0,c.jsx)(t.code,{children:`checkbox-group`})]})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`RovingFocusController`})}),(0,c.jsxs)(`td`,{children:[`Le tabindex mobile et les flèches, sur `,(0,c.jsx)(t.code,{children:`state/collection.ts`})]}),(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`radio-group`}),`, puis onglets, barre d'outils, menu`]})]})]})]}),`
`,(0,c.jsx)(t.h2,{id:`récapitulatif`,children:`Récapitulatif`}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Décision`}),(0,c.jsx)(`th`,{children:`1. Natif d'abord`}),(0,c.jsx)(`th`,{children:`2. Sans copie`}),(0,c.jsx)(`th`,{children:`3. Groupe complet`}),(0,c.jsx)(`th`,{children:`4. Même nom`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`D1 — Case native`}),(0,c.jsx)(`td`,{children:`Oui`}),(0,c.jsxs)(`td`,{children:[`Oui : `,(0,c.jsx)(t.code,{children:`FieldBase`})]}),(0,c.jsx)(`td`,{children:`—`}),(0,c.jsx)(`td`,{children:`Oui`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsxs)(`td`,{children:[`D2 — `,(0,c.jsx)(t.code,{children:`label`})]}),(0,c.jsx)(`td`,{children:`—`}),(0,c.jsx)(`td`,{children:`Oui`}),(0,c.jsx)(`td`,{children:`—`}),(0,c.jsx)(`td`,{children:`Oui`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`D3 — Groupe contrôle de formulaire`}),(0,c.jsx)(`td`,{children:`Pattern ARIA`}),(0,c.jsxs)(`td`,{children:[`Oui : `,(0,c.jsx)(t.code,{children:`FieldBase`})]}),(0,c.jsx)(`td`,{children:`Oui`}),(0,c.jsxs)(`td`,{children:[`Oui : `,(0,c.jsx)(t.code,{children:`radio`}),`, `,(0,c.jsx)(t.code,{children:`radio-group`})]})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`D4 — Radio native cachée`}),(0,c.jsx)(`td`,{children:`Oui`}),(0,c.jsx)(`td`,{children:`Oui`}),(0,c.jsx)(`td`,{children:`Oui`}),(0,c.jsx)(`td`,{children:`—`})]})]})]}),`
`,(0,c.jsx)(t.h2,{id:`conséquences`,children:`Conséquences`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Code :`}),` `,(0,c.jsx)(t.code,{children:`ToggleBase`}),`, `,(0,c.jsx)(t.code,{children:`Checkbox`}),`, `,(0,c.jsx)(t.code,{children:`Switch`}),`, `,(0,c.jsx)(t.code,{children:`ChoiceGroupBase`}),`, `,(0,c.jsx)(t.code,{children:`Radio`}),`, `,(0,c.jsx)(t.code,{children:`RadioGroup`}),`, `,(0,c.jsx)(t.code,{children:`CheckboxGroup`}),` et `,(0,c.jsx)(t.code,{children:`RovingFocusController`}),`, dans `,(0,c.jsx)(t.code,{children:`packages/components/src/`}),`. `,(0,c.jsx)(t.code,{children:`withDisabled`}),` porte `,(0,c.jsx)(t.code,{children:`groupDisabled`}),`, l'état désactivé que donne un groupe.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Tokens :`}),` les groupes `,(0,c.jsx)(t.code,{children:`toggle`}),`, `,(0,c.jsx)(t.code,{children:`checkbox`}),`, `,(0,c.jsx)(t.code,{children:`switch`}),`, `,(0,c.jsx)(t.code,{children:`radio`}),` et `,(0,c.jsx)(t.code,{children:`choice-group`}),`, et le token sémantique `,(0,c.jsx)(t.code,{children:`size.choice`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Tests :`}),` les stories des quatre composants, `,(0,c.jsx)(t.code,{children:`toggle-base.test.ts`}),`, `,(0,c.jsx)(t.code,{children:`radio-group.test.ts`}),`, `,(0,c.jsx)(t.code,{children:`checkbox-group.test.ts`}),` et `,(0,c.jsx)(t.code,{children:`roving-focus.test.ts`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Limites :`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Le libellé est du texte : un lien vers des conditions d'utilisation n'y entre pas.`}),`
`,(0,c.jsxs)(t.li,{children:[`Une radio pose son `,(0,c.jsx)(t.code,{children:`role`}),` et son `,(0,c.jsx)(t.code,{children:`aria-checked`}),` sur son hôte, comme Web Awesome et Spectrum.`]}),`
`,(0,c.jsx)(t.li,{children:`Rendu par un serveur, le groupe ne voit pas ses enfants : ses radios sont cochées à l'hydratation.`}),`
`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Documentation :`}),` cet ADR, `,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-r%C3%A9f%C3%A9rence-contr%C3%B4leurs-et-%C3%A9tat--docs`,children:`Contrôleurs et état`}),`, `,(0,c.jsx)(t.code,{children:`AGENTS.md`}),` et la JSDoc des composants.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`questions-ouvertes`,children:`Questions ouvertes`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Libellé riche :`}),` un slot `,(0,c.jsx)(t.code,{children:`label`}),`, prioritaire sur la propriété, pour un lien.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Description d'une radio :`}),` un `,(0,c.jsx)(t.code,{children:`hint`}),` par radio, lu avec elle.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Figma :`}),` les fichiers `,(0,c.jsx)(t.code,{children:`checkbox.figma.ts`}),`, `,(0,c.jsx)(t.code,{children:`switch.figma.ts`}),`, `,(0,c.jsx)(t.code,{children:`radio-group.figma.ts`}),` et `,(0,c.jsx)(t.code,{children:`checkbox-group.figma.ts`}),` (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0016-api-partag%C3%A9e-entre-le-code-et-figma--docs`,children:`ADR 0016`}),`).`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`sources`,children:`Sources`}),`
`,(0,c.jsx)(t.p,{children:`Consultées le 20 novembre 2026.`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://github.com/shoelace-style/webawesome/blob/next/packages/webawesome/src/components/checkbox/checkbox.ts`,rel:`nofollow`,children:`checkbox.ts`}),`, `,(0,c.jsx)(t.a,{href:`https://github.com/shoelace-style/webawesome/blob/next/packages/webawesome/src/components/switch/switch.ts`,rel:`nofollow`,children:`switch.ts`}),`, `,(0,c.jsx)(t.a,{href:`https://github.com/shoelace-style/webawesome/blob/next/packages/webawesome/src/components/radio-group/radio-group.ts`,rel:`nofollow`,children:`radio-group.ts`}),` et `,(0,c.jsx)(t.a,{href:`https://github.com/shoelace-style/webawesome/blob/next/packages/webawesome/src/components/radio/radio.ts`,rel:`nofollow`,children:`radio.ts`}),` (Web Awesome).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://github.com/adobe/spectrum-web-components/blob/main/1st-gen/packages/radio/src/RadioGroup.ts`,rel:`nofollow`,children:`RadioGroup.ts`}),`, `,(0,c.jsx)(t.a,{href:`https://github.com/adobe/spectrum-web-components/blob/main/1st-gen/packages/radio/src/Radio.ts`,rel:`nofollow`,children:`Radio.ts`}),` et `,(0,c.jsx)(t.a,{href:`https://github.com/adobe/spectrum-web-components/blob/main/1st-gen/packages/switch/src/Switch.ts`,rel:`nofollow`,children:`Switch.ts`}),` (Adobe, Spectrum Web Components).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://github.com/material-components/material-web/blob/main/radio/internal/radio.ts`,rel:`nofollow`,children:`radio.ts`}),` et `,(0,c.jsx)(t.a,{href:`https://github.com/material-components/material-web/blob/main/radio/internal/single-selection-controller.ts`,rel:`nofollow`,children:`single-selection-controller.ts`}),` (Google, Material Web).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://github.com/vercel-labs/ui/blob/main/packages/core/src/components/radio/radio.ts`,rel:`nofollow`,children:`radio.ts`}),` (Vercel UI).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://www.w3.org/WAI/ARIA/apg/patterns/radio/`,rel:`nofollow`,children:`Radio Group Pattern`}),` (W3C, ARIA Authoring Practices Guide) : Tab, les flèches, Espace.`]}),`
`]})]})}function s(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),r(),i()})))()}l();export{s as default};