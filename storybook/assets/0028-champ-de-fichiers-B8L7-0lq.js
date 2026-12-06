import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t}from"./chunk-W22LQPXL-2iraCNOQ.js";import{C as n,S as r,x as i,y as a}from"./iframe-Dk-EjHG6.js";function o(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...n(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(a,{title:`Documentation/ADR/0028 Champ de fichiers`}),`
`,(0,c.jsx)(t.h1,{id:`adr-0028--champ-de-fichiers`,children:`ADR 0028 — Champ de fichiers`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Statut :`}),` accepté · `,(0,c.jsx)(t.strong,{children:`Date :`}),` 21 novembre 2026`]}),`
`,(0,c.jsx)(t.h2,{id:`contexte`,children:`Contexte`}),`
`,(0,c.jsx)(t.p,{children:`Un formulaire demande des pièces justificatives : un justificatif de domicile, des bulletins de salaire.`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`<input type="file">`}),` ouvre le sélecteur du système, au clavier comme au pointeur. Il accepte aussi un fichier déposé sur lui.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`::file-selector-button`}),` style son bouton dans toute la `,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-r%C3%A9f%C3%A9rence-support-navigateurs--docs`,children:`matrice`}),`. Le navigateur écrit son texte, « Aucun fichier choisi », dans sa propre langue.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`ElementInternals.setFormValue()`}),` accepte un `,(0,c.jsx)(t.code,{children:`FormData`}),` : un champ du socle envoie des fichiers.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`DataTransfer`}),` construit une liste de fichiers, que `,(0,c.jsx)(t.code,{children:`input.files`}),` accepte.`]}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`ce-que-font-les-bibliothèques`,children:`Ce que font les bibliothèques`}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Bibliothèque`}),(0,c.jsx)(`th`,{children:`Contrôle`}),(0,c.jsx)(`th`,{children:`Dépôt`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`DSFR`}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[`L'`,(0,c.jsx)(t.code,{children:`<input type="file">`}),` natif, un libellé, une aide avec les formats et la taille, des
messages dans une live region. `,(0,c.jsx)(t.code,{children:`accept`}),` est conseillé, et ne remplace pas la vérification
du serveur.`]})}),(0,c.jsx)(`td`,{children:`Aucun, hors de l'input.`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`React Aria`}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`FileTrigger`}),` : un input caché, qu'un bouton ouvre. `,(0,c.jsx)(t.code,{children:`acceptedFileTypes`}),`,
`,(0,c.jsx)(t.code,{children:`allowsMultiple`}),`, `,(0,c.jsx)(t.code,{children:`onSelect`}),`.`]})}),(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`DropZone`}),` : une zone, et un bouton caché pour le clavier et le collage.`]})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Spectrum Web Components`}),(0,c.jsx)(`td`,{children:`—`}),(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`sp-dropzone`}),` : les événements du glisser-déposer, annulables, sans input.`]})]})]})]}),`
`,(0,c.jsx)(t.h2,{id:`d1--linput-natif`,children:`D1 — L'input natif`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option A — L'input natif`}),`, comme le DSFR. Le clavier, les lecteurs d'écran et le dépôt sur l'input sont ceux du navigateur.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option B — Un input caché et un bouton`}),`, comme React Aria. Le texte du bouton est celui du socle, mais le bouton refait ce que l'input fait déjà.`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Décision : A.`}),` `,(0,c.jsx)(t.code,{children:`file-field`}),` étend `,(0,c.jsx)(t.code,{children:`FieldBase`}),` : libellé, aide, erreur et validité sont ceux des champs (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0007-champs-de-formulaire--docs`,children:`ADR 0007`}),`).`]}),`
`,(0,c.jsx)(t.h2,{id:`d2--la-liste-des-fichiers`,children:`D2 — La liste des fichiers`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Sous l'input, un `,(0,c.jsx)(t.code,{children:`tag-group`}),` liste les fichiers choisis (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0027-indicateurs-et-tags--docs`,children:`ADR 0027`}),`). `,(0,c.jsx)(t.code,{children:`fileMessage(file)`}),` écrit leur nom et leur taille, dans la langue de la page.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Chaque tag retire son fichier : l'utilisateur corrige un choix de plusieurs fichiers sans tout reprendre. Le retrait émet `,(0,c.jsx)(t.code,{children:`input`}),`, puis `,(0,c.jsx)(t.code,{children:`change`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Le champ donne à l'input les fichiers restants, par un `,(0,c.jsx)(t.code,{children:`DataTransfer`}),` : la validité du navigateur les suit.`]}),`
`,(0,c.jsx)(t.li,{children:`Le focus va au fichier suivant, puis à l'input après le dernier.`}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d3--le-formulaire`,children:`D3 — Le formulaire`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Le formulaire reçoit chaque fichier sous `,(0,c.jsx)(t.code,{children:`name`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`required`}),` demande un fichier, par la validité de l'input.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`accept`}),` filtre le sélecteur, comme sur l'input natif. Le serveur vérifie les fichiers.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`value`}),` est celle de l'input natif ; `,(0,c.jsx)(t.code,{children:`files`}),` donne les fichiers.`]}),`
`,(0,c.jsx)(t.li,{children:`Un champ en lecture seule montre ses fichiers, sans bouton.`}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`conséquences`,children:`Conséquences`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Code :`}),` `,(0,c.jsx)(t.code,{children:`FileField`}),`, sur `,(0,c.jsx)(t.code,{children:`FieldBase`}),`, avec `,(0,c.jsx)(t.code,{children:`TagGroup`}),` et `,(0,c.jsx)(t.code,{children:`Tag`}),` en dépendances.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Tokens :`}),` le groupe `,(0,c.jsx)(t.code,{children:`file-field`}),`, pour le bouton de l'input.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Tests :`}),` les stories dans trois moteurs. Elles choisissent les fichiers par un `,(0,c.jsx)(t.code,{children:`DataTransfer`}),`, comme le sélecteur : `,(0,c.jsx)(t.code,{children:`userEvent.upload()`}),` remplace `,(0,c.jsx)(t.code,{children:`files`}),` par un accesseur en lecture seule.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Limites :`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Le texte de l'input est celui du navigateur, dans sa langue.`}),`
`,(0,c.jsxs)(t.li,{children:[`Le champ ne vérifie pas le format d'un fichier déposé sur l'input : `,(0,c.jsx)(t.code,{children:`accept`}),` filtre le sélecteur.`]}),`
`]}),`
`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`questions-ouvertes`,children:`Questions ouvertes`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Taille maximale :`}),` `,(0,c.jsx)(t.code,{children:`max-size`}),`, et un message par fichier trop lourd.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Formats :`}),` un message pour un fichier hors d'`,(0,c.jsx)(t.code,{children:`accept`}),`, déposé.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Zone de dépôt :`}),` une zone plus grande que l'input, avec un bouton pour le clavier.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Envoi progressif :`}),` une `,(0,c.jsx)(t.code,{children:`progress`}),` par fichier, pendant son envoi à un serveur.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`sources`,children:`Sources`}),`
`,(0,c.jsx)(t.p,{children:`Consultées le 21 novembre 2026.`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://github.com/GouvernementFR/dsfr/blob/main/src/dsfr/component/upload/_part/doc/accessibility/index.md`,rel:`nofollow`,children:`Accessibilité`}),` et `,(0,c.jsx)(t.a,{href:`https://github.com/GouvernementFR/dsfr/blob/main/src/dsfr/component/upload/_part/doc/code/index.md`,rel:`nofollow`,children:`code`}),` de l'ajout de fichier (DSFR).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://github.com/adobe/react-spectrum/blob/main/packages/react-aria-components/src/FileTrigger.tsx`,rel:`nofollow`,children:`FileTrigger.tsx`}),` et `,(0,c.jsx)(t.a,{href:`https://github.com/adobe/react-spectrum/blob/main/packages/react-aria-components/src/DropZone.tsx`,rel:`nofollow`,children:`DropZone.tsx`}),` (Adobe, React Aria).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://github.com/adobe/spectrum-web-components/blob/main/1st-gen/packages/dropzone/src/Dropzone.ts`,rel:`nofollow`,children:`Dropzone.ts`}),` (Adobe, Spectrum Web Components).`]}),`
`]})]})}function s(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),r(),i()})))()}l();export{s as default};