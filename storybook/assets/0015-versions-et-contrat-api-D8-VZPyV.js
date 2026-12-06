import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t}from"./chunk-W22LQPXL-2iraCNOQ.js";import{C as n,S as r,x as i,y as a}from"./iframe-Dk-EjHG6.js";function o(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,ul:`ul`,...n(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(a,{title:`Documentation/ADR/0015 Versions et contrat API`}),`
`,(0,c.jsx)(t.h1,{id:`adr-0015--versions-et-contrat-dapi`,children:`ADR 0015 — Versions et contrat d'API`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Statut :`}),` proposé, mise en œuvre reportée à la version finale du socle · `,(0,c.jsx)(t.strong,{children:`Date :`}),` 16 novembre 2026`]}),`
`,(0,c.jsx)(t.h2,{id:`report`,children:`Report`}),`
`,(0,c.jsxs)(t.p,{children:[`Cet ADR n'est pas appliqué au POC. Les packages restent privés, en version `,(0,c.jsx)(t.code,{children:`0.0.0`}),`, sans outil de version.`]}),`
`,(0,c.jsx)(t.p,{children:`À mettre en place pour la version finale du socle, avant sa première publication :`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Changesets, et une version par package (D1) ;`}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`api-diff`}),`, la comparaison du manifest avec la dernière version publiée (D2) ;`]}),`
`,(0,c.jsxs)(t.li,{children:[`la dépréciation par `,(0,c.jsx)(t.code,{children:`@deprecated`}),` et `,(0,c.jsx)(t.code,{children:`$deprecated`}),` (D3) ;`]}),`
`,(0,c.jsx)(t.li,{children:`l'annonce des noms ajoutés au catalogue (D4) ;`}),`
`,(0,c.jsxs)(t.li,{children:[`le contrôle des archives par `,(0,c.jsx)(t.code,{children:`publint`}),` et `,(0,c.jsx)(t.code,{children:`arethetypeswrong`}),` (D5).`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[`Déjà appliqué au POC, le 17 novembre 2026 : `,(0,c.jsx)(t.code,{children:`scripts/pack-manifest.mjs`}),` retire la condition `,(0,c.jsx)(t.code,{children:`@unicorne/source`}),` des archives (D5). `,(0,c.jsx)(t.code,{children:`npm run example`}),` le vérifie.`]}),`
`,(0,c.jsx)(t.h2,{id:`contexte`,children:`Contexte`}),`
`,(0,c.jsxs)(t.p,{children:[`L'`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0001-architecture-multi-marque--docs`,children:`ADR 0001`}),` (D3) fixe la règle : aucune rupture d'un élément public hors version majeure. Il demande un versionnement semver et un changelog à la première publication (D6). L'`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0003-packages-tokens-et-composants--docs`,children:`ADR 0003`}),` (D4) donne une version à chaque package.`]}),`
`,(0,c.jsx)(t.p,{children:`Aucun outil n'applique encore ces règles. Plusieurs marques vont dépendre du socle : une rupture non signalée les casse toutes.`}),`
`,(0,c.jsx)(t.p,{children:`Faits vérifiés le 16 novembre 2026 dans le dépôt :`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Les trois packages sont privés, en version `,(0,c.jsx)(t.code,{children:`0.0.0`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`@unicorne/components`}),` déclare ses pairs en `,(0,c.jsx)(t.code,{children:`^0.0.0`}),` (`,(0,c.jsx)(t.code,{children:`packages/components/package.json:90-95`}),`). Cette plage n'accepte que la version `,(0,c.jsx)(t.code,{children:`0.0.0`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`api:check`}),` régénère le manifest et le compare à l'index git (`,(0,c.jsx)(t.code,{children:`packages/components/package.json:80`}),`). Il ne le compare à aucune version publiée.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Le manifest liste 63 entrées publiques et 57 entrées `,(0,c.jsx)(t.code,{children:`protected`}),`, mixins et interfaces compris.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`packages/components/src/api-contract.test.ts`}),` vérifie les parts, les slots, les tokens et les attributs. Il ne lit aucun membre `,(0,c.jsx)(t.code,{children:`protected`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Une marque republie le socle par `,(0,c.jsx)(t.code,{children:`export *`}),` (`,(0,c.jsx)(t.code,{children:`examples/acme-design-system/src/index.ts:5`}),`).`]}),`
`,(0,c.jsxs)(t.li,{children:[`Un composant de marque qui porte le nom d'un composant du socle fait échouer `,(0,c.jsx)(t.code,{children:`defineComponents()`}),`. Le guide de marque demande de vérifier le catalogue à chaque mise à jour.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Les archives de `,(0,c.jsx)(t.code,{children:`@unicorne/tokens`}),` et de `,(0,c.jsx)(t.code,{children:`@unicorne/icons`}),` publient la condition `,(0,c.jsx)(t.code,{children:`@unicorne/source`}),` vers 4 fichiers absents de l'archive.`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:`Faits vérifiés le 16 novembre 2026, avec leurs sources en fin de page :`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Spectrum Web Components :`}),` ses packages partagent une version, 1.12.6.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Format DTCG 2025.10 :`}),` un token ou un groupe porte `,(0,c.jsx)(t.code,{children:`$deprecated`}),`, un booléen ou une explication.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Porsche Design System :`}),` son chargeur refuse un préfixe déjà enregistré par une autre version.`]}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`critères-de-décision`,children:`Critères de décision`}),`
`,(0,c.jsxs)(t.ol,{children:[`
`,(0,c.jsx)(t.li,{children:`Une rupture de l'API publique ne passe pas la CI sans une version majeure.`}),`
`,(0,c.jsxs)(t.li,{children:[`Les membres `,(0,c.jsx)(t.code,{children:`protected`}),` documentés sont dans ce contrôle, comme les tokens.`]}),`
`,(0,c.jsx)(t.li,{children:`Une marque sait quelles versions du socle elle accepte.`}),`
`,(0,c.jsx)(t.li,{children:`Un élément retiré est annoncé une version majeure avant.`}),`
`,(0,c.jsx)(t.li,{children:`Le web, iOS et Android gardent leur rythme (ADR 0003, D4).`}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d1--les-versions`,children:`D1 — Les versions`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option A — Une version commune aux trois packages`}),`, comme Spectrum Web Components. Un changement de valeur de token publie aussi les composants. L'ADR 0003 (D4) l'écarte pour les plateformes natives.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option B — Une version par package, avec Changesets.`}),` Chaque PR décrit son changement et son niveau. La publication calcule les versions et écrit les changelogs.`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Décision : B.`}),` Elle confirme l'ADR 0003 (D4) et lui donne son outil.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`La première publication est `,(0,c.jsx)(t.code,{children:`1.0.0`}),` pour les trois packages.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`@unicorne/components`}),` déclare ses pairs par leur plage majeure : `,(0,c.jsx)(t.code,{children:`^1.0.0`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Une marque déclare le socle en `,(0,c.jsx)(t.code,{children:`dependencies`}),`, par sa plage majeure.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Une page utilise une seule version majeure de `,(0,c.jsx)(t.code,{children:`@unicorne/tokens`}),` (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0013-port%C3%A9es-de-marque-et-de-th%C3%A8me--docs`,children:`ADR 0013`}),`, D4).`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d2--la-porte-de-rupture`,children:`D2 — La porte de rupture`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option A — La relecture du diff du manifest (statu quo).`}),` Un relecteur décide si un changement est une rupture. Le critère 1 dépend de lui.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option B — Une comparaison automatique avec la dernière version publiée.`}),` Un script lit le manifest publié et le manifest courant. Il classe chaque différence, et la compare au niveau du changeset.`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:(0,c.jsx)(t.strong,{children:`Décision : B.`})}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Différence`}),(0,c.jsx)(`th`,{children:`Niveau exigé`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[`Retrait ou renommage : attribut, propriété, méthode, slot, part, token, événement, membre
`,(0,c.jsx)(t.code,{children:`protected`})]})}),(0,c.jsx)(`td`,{children:`Majeur`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Changement du type d'une propriété ou de la signature d'une méthode`}),(0,c.jsx)(`td`,{children:`Majeur`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Retrait d'un composant du catalogue, ou d'un export`}),(0,c.jsx)(`td`,{children:`Majeur`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Ajout d'un composant au catalogue`}),(0,c.jsx)(`td`,{children:`Mineur, avec l'annonce de D4`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Ajout d'un membre, d'une part, d'un token`}),(0,c.jsx)(`td`,{children:`Mineur`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Changement de la valeur d'un token`}),(0,c.jsx)(`td`,{children:`Correctif (ADR 0003, D4)`})]})]})]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`scripts/api-diff.mjs`}),` compare `,(0,c.jsx)(t.code,{children:`custom-elements.json`}),`, la carte `,(0,c.jsx)(t.code,{children:`exports`}),` et la liste des tokens.`]}),`
`,(0,c.jsxs)(t.li,{children:[`La même commande compare les noms de tokens de `,(0,c.jsx)(t.code,{children:`@unicorne/tokens`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`api:check`}),` reste : il vérifie que le manifest commité est à jour.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Avant la première publication, la référence est le manifest de la branche `,(0,c.jsx)(t.code,{children:`master`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d3--la-dépréciation`,children:`D3 — La dépréciation`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option A — Retirer à la version majeure, sans annonce.`}),` Une marque découvre la rupture en montant de version : le critère 4 échoue.`]}),`
`,(0,c.jsx)(t.li,{children:(0,c.jsx)(t.strong,{children:`Option B — Annoncer une version majeure avant.`})}),`
`]}),`
`,(0,c.jsx)(t.p,{children:(0,c.jsx)(t.strong,{children:`Décision : B.`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Un membre déprécié porte `,(0,c.jsx)(t.code,{children:`@deprecated`}),` dans sa JSDoc, avec son remplaçant. Le manifest le publie.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Un token déprécié porte `,(0,c.jsx)(t.code,{children:`$deprecated`}),` dans sa source DTCG, avec son remplaçant. Il reste un alias du nouveau token.`]}),`
`,(0,c.jsx)(t.li,{children:`Un composant avertit une fois, dans la console, quand une application utilise un membre déprécié.`}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`api-diff`}),` refuse le retrait d'un élément qui n'était pas déprécié dans la version publiée.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d4--les-noms-du-catalogue`,children:`D4 — Les noms du catalogue`}),`
`,(0,c.jsxs)(t.p,{children:[`Le socle ajoute `,(0,c.jsx)(t.code,{children:`card`}),` à son catalogue. La marque qui avait déjà sa `,(0,c.jsx)(t.code,{children:`card`}),` échoue à l'enregistrement, dans une version mineure.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:(0,c.jsx)(t.strong,{children:`Option A — Laisser les marques vérifier (statu quo).`})}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option B — Annoncer chaque nom une version mineure avant.`}),` Le changelog liste les noms que la version suivante ajoute.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option C — Séparer les espaces de noms.`}),` Un composant de marque porte toujours un nom à deux mots : `,(0,c.jsx)(t.code,{children:`acme-product-card`}),`.`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Décision : B.`}),` `,(0,c.jsx)(t.code,{children:`api-diff`}),` écrit cette liste dans le changelog. L'option C reste un conseil du guide de marque, pas une règle.`]}),`
`,(0,c.jsxs)(t.p,{children:[`Une marque qui étend ensuite le composant du socle garde son nom : `,(0,c.jsx)(t.code,{children:`AcmeCard extends Card`}),` passe par `,(0,c.jsx)(t.code,{children:`overrides`}),`.`]}),`
`,(0,c.jsx)(t.h2,{id:`d5--ce-quune-archive-publie`,children:`D5 — Ce qu'une archive publie`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`La condition `,(0,c.jsx)(t.code,{children:`@unicorne/source`}),` sort des cartes `,(0,c.jsx)(t.code,{children:`exports`}),` publiées : un script d'empaquetage la retire.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`npm run example`}),` lance `,(0,c.jsx)(t.code,{children:`publint`}),` et `,(0,c.jsx)(t.code,{children:`arethetypeswrong`}),` sur chaque archive.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Le `,(0,c.jsx)(t.code,{children:`dist/`}),` reste non minifié : l'application minifie.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`récapitulatif`,children:`Récapitulatif`}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Décision`}),(0,c.jsx)(`th`,{children:`Choix`}),(0,c.jsx)(`th`,{children:`Pourquoi`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`D1 — Versions`}),(0,c.jsx)(`td`,{children:`Une par package, avec Changesets ; pairs en plage majeure`}),(0,c.jsx)(`td`,{children:`Chaque plateforme garde son rythme ; une marque sait ce qu'elle accepte`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`D2 — Porte de rupture`}),(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`api-diff`}),` contre la dernière version publiée`]}),(0,c.jsxs)(`td`,{children:[`Une rupture exige un changeset majeur, membres `,(0,c.jsx)(t.code,{children:`protected`}),` compris`]})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`D3 — Dépréciation`}),(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`@deprecated`}),` et `,(0,c.jsx)(t.code,{children:`$deprecated`}),`, une version majeure avant le retrait`]}),(0,c.jsx)(`td`,{children:`Une marque voit venir chaque retrait`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`D4 — Noms du catalogue`}),(0,c.jsx)(`td`,{children:`Annoncés une version mineure avant`}),(0,c.jsx)(`td`,{children:`Un ajout du socle ne casse pas une marque par surprise`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`D5 — Archives`}),(0,c.jsxs)(`td`,{children:[`Sans condition de développement, vérifiées par `,(0,c.jsx)(t.code,{children:`publint`})]}),(0,c.jsx)(`td`,{children:`L'archive ne cite que des fichiers qu'elle contient`})]})]})]}),`
`,(0,c.jsx)(t.p,{children:`Cet ADR ne remplace aucune décision. Il outille l'ADR 0001 (D3, D6) et l'ADR 0003 (D4).`}),`
`,(0,c.jsx)(t.h2,{id:`conséquences`,children:`Conséquences`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Dépôt :`}),` `,(0,c.jsx)(t.code,{children:`.changeset/`}),`, `,(0,c.jsx)(t.code,{children:`scripts/api-diff.mjs`}),`, et un job de publication dans `,(0,c.jsx)(t.code,{children:`.github/workflows/`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Packages :`}),` `,(0,c.jsx)(t.code,{children:`"private": true`}),` retiré à la première publication. Plages `,(0,c.jsx)(t.code,{children:`^1.0.0`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`CI :`}),` `,(0,c.jsx)(t.code,{children:`npm run check`}),` lance `,(0,c.jsx)(t.code,{children:`api:diff`}),`. `,(0,c.jsx)(t.code,{children:`npm run example`}),` lance `,(0,c.jsx)(t.code,{children:`publint`}),` et `,(0,c.jsx)(t.code,{children:`arethetypeswrong`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Marques :`}),` ACME déclare une plage majeure, et lit la liste des noms annoncés.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Documentation :`}),` le skill `,(0,c.jsx)(t.code,{children:`component-api-docs`}),`, le guide de marque et `,(0,c.jsx)(t.code,{children:`AGENTS.md`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`questions-ouvertes`,children:`Questions ouvertes`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Types TypeScript :`}),` le manifest ne porte pas tous les types exportés. Un contrôle des déclarations `,(0,c.jsx)(t.code,{children:`.d.ts`}),` le compléterait.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Artifactory :`}),` la publication y est configurée hors de ce dépôt (ADR 0001, D6).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Versions natives :`}),` un tag `,(0,c.jsx)(t.code,{children:`@unicorne/tokens@x.y.z`}),` publie aussi Maven et le registre Swift (ADR 0004, D6). Changesets doit produire ce tag.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Marques en retard :`}),` combien de versions majeures du socle reçoivent des correctifs.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`sources`,children:`Sources`}),`
`,(0,c.jsx)(t.p,{children:`Consultées le 16 novembre 2026.`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://registry.npmjs.org/@spectrum-web-components/button/latest`,rel:`nofollow`,children:`@spectrum-web-components/button`}),` (npm), version 1.12.6 : ses dépendances internes sont toutes en 1.12.6.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://www.designtokens.org/tr/2025.10/format/`,rel:`nofollow`,children:`Design Tokens Format Module 2025.10`}),` (DTCG), sections 5.2.4 et 6.3 : « The `,(0,c.jsx)(t.code,{children:`$deprecated`}),` property MAY be used to mark a token as deprecated, and optionally explain the reason ».`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://designsystem.porsche.com/v4/partials/loader-script`,rel:`nofollow`,children:`Loader script`}),` (Porsche Design System, version 4) : « prefix […] is already registered with version […] of the Porsche Design System. Please use a different one. »`]}),`
`]})]})}function s(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),r(),i()})))()}l();export{s as default};