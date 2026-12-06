import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t}from"./chunk-W22LQPXL-2iraCNOQ.js";import{C as n,S as r,x as i,y as a}from"./iframe-Dk-EjHG6.js";function o(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,ul:`ul`,...n(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(a,{title:`Documentation/ADR/0041 Site de documentation et édition`}),`
`,(0,c.jsx)(t.h1,{id:`adr-0041--site-de-documentation-et-édition`,children:`ADR 0041 — Site de documentation et édition`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Statut :`}),` accepté le 6 décembre 2026 · `,(0,c.jsx)(t.strong,{children:`Date :`}),` 22 novembre 2026 · `,(0,c.jsx)(t.strong,{children:`Révision :`}),` 5 décembre 2026 (D9 et D12) · `,(0,c.jsx)(t.strong,{children:`Mise en œuvre :`}),` 5 décembre 2026, le site en lecture seule, les trois jalons de l'éditeur, puis les versions du site ; 6 décembre 2026, l'éditeur sur le poste, le menu de bloc, la barre de mise en forme, puis la documentation publiée pour les outils, un contrat de données, trois couches, un seul rendu sur Vite et la déclaration du site`]}),`
`,(0,c.jsx)(t.h2,{id:`contexte`,children:`Contexte`}),`
`,(0,c.jsx)(t.p,{children:`Les applications d'une marque ont besoin d'une documentation complète : ses composants, leurs règles d'usage, ses fondations et ses patterns. Les designers de la marque écrivent une grande partie de ce contenu, et ils ne codent pas. La DSI veut une seule source de vérité.`}),`
`,(0,c.jsx)(t.p,{children:`Le besoin a deux parties, qui se décident séparément :`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Lire :`}),` un site par design system, au nom de la marque.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Écrire :`}),` un chemin d'édition pour les designers.`]}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`ce-qui-existe-dans-le-socle`,children:`Ce qui existe dans le socle`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`@unicorne/catalog`}),` fusionne le manifest et les documents DSDS en un modèle : `,(0,c.jsx)(t.code,{children:`DesignSystemDocs`}),` (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0039-outils-de-documentation--docs`,children:`ADR 0039`}),`).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`extendDocs()`}),` donne la vue d'une marque. Elle ne nomme ni le socle, ni ses ADR, ni ses classes.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Deux outils lisent ce modèle : la commande (`,(0,c.jsx)(t.code,{children:`unicorne`}),`, `,(0,c.jsx)(t.code,{children:`acme`}),`) et le serveur MCP (`,(0,c.jsx)(t.code,{children:`unicorne-mcp`}),`, `,(0,c.jsx)(t.code,{children:`acme-mcp`}),`). `,(0,c.jsx)(t.code,{children:`check`}),` vérifie les règles d'usage que le markup montre (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0040-r%C3%A8gles-d-usage-v%C3%A9rifi%C3%A9es--docs`,children:`ADR 0040`}),`).`]}),`
`,(0,c.jsxs)(t.li,{children:[`Storybook affiche les règles DSDS dans la page de chaque composant (`,(0,c.jsx)(t.code,{children:`@unicorne/config/storybook`}),`). Il montre les balises `,(0,c.jsx)(t.code,{children:`u-`}),` et les ADR du socle, et il s'adresse aux développeurs.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Storybook génère ses contrôles depuis le manifest (`,(0,c.jsx)(t.code,{children:`setCustomElementsManifest`}),`).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`@unicorne/tokens/dtcg-sources`}),` lit un resolver et ses sources DTCG : chaque token, son niveau et son alias. Aucune source ne porte de `,(0,c.jsx)(t.code,{children:`$description`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`unicorne-icons`}),` optimise les SVG du socle et ceux d'une marque. Le jeu d'une marque reprend celui du socle.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`@unicorne/catalog`}),` ne lit ni les tokens ni les icônes.`]}),`
`,(0,c.jsx)(t.li,{children:`ACME n'a aucun site.`}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`ce-que-dsds-décrit`,children:`Ce que DSDS décrit`}),`
`,(0,c.jsx)(t.p,{children:`Faits vérifiés dans le schéma DSDS 0.23.1 :`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Entrées :`}),` `,(0,c.jsx)(t.code,{children:`system`}),`, `,(0,c.jsx)(t.code,{children:`component`}),`, `,(0,c.jsx)(t.code,{children:`token`}),`, `,(0,c.jsx)(t.code,{children:`theme`}),` et `,(0,c.jsx)(t.code,{children:`entry`}),`. Une `,(0,c.jsx)(t.code,{children:`entry`}),` porte une fondation ou un pattern.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Sections :`}),` une section libre contient du Markdown, des sous-entrées et des `,(0,c.jsx)(t.code,{children:`examples`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Règle :`}),` une règle de `,(0,c.jsx)(t.code,{children:`guidelines`}),` a un `,(0,c.jsx)(t.code,{children:`id`}),` stable, facultatif, et un `,(0,c.jsx)(t.code,{children:`example`}),`. L'exemple suit le niveau de la règle : celui d'une règle `,(0,c.jsx)(t.code,{children:`must-not`}),` montre ce qu'il ne faut pas faire.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Visuel :`}),` le `,(0,c.jsx)(t.code,{children:`showcase`}),` d'un exemple est une image, une vidéo ou du `,(0,c.jsx)(t.code,{children:`html`}),`, désigné par une URL.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Token :`}),` une entrée `,(0,c.jsx)(t.code,{children:`token`}),` ne stocke pas la valeur. Son `,(0,c.jsx)(t.code,{children:`source`}),` pointe vers le fichier DTCG, et ses `,(0,c.jsx)(t.code,{children:`combos`}),` disent avec quels tokens il se combine.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Groupe :`}),` `,(0,c.jsx)(t.code,{children:`metadata.group`}),` range une entrée dans un groupe : `,(0,c.jsx)(t.code,{children:`color.action`}),` pour des tokens, `,(0,c.jsx)(t.code,{children:`action`}),` pour des composants.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Outils :`}),` DSDS est un format, pas un outil de publication. Il ne cite aucun générateur de site, et aucune plateforme de documentation qui l'importe.`]}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`ce-qui-existe-ailleurs`,children:`Ce qui existe ailleurs`}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Outil`}),(0,c.jsx)(`th`,{children:`Où vit le contenu`}),(0,c.jsx)(`th`,{children:`Écriture depuis l'extérieur`}),(0,c.jsx)(`th`,{children:`Limite pour le socle`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`zeroheight`}),(0,c.jsx)(`td`,{children:`Dans zeroheight`}),(0,c.jsx)(`td`,{children:(0,c.jsx)(t.p,{children:`Son serveur MCP crée et modifie des pages, en brouillon (MCP-Write). Il ne crée ni
styleguide, ni token, ni fichier Storybook.`})}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[`Une seconde source : `,(0,c.jsx)(t.code,{children:`check`}),` et le MCP du socle ne lisent pas ce que les designers y
écrivent. Un styleguide par marque, socle recopié compris.`]})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Supernova`}),(0,c.jsx)(`td`,{children:`Dans Supernova`}),(0,c.jsx)(`td`,{children:`Une synchronisation du Markdown d'un dépôt, d'après sa page produit`}),(0,c.jsx)(`td`,{children:`Une seconde source, comme zeroheight. Sa documentation technique n'est pas publique.`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Knapsack`}),(0,c.jsx)(`td`,{children:(0,c.jsx)(t.p,{children:`Dans sa base, ou dans le dépôt de l'équipe : les pages en YAML et JSON, au format de
Knapsack`})}),(0,c.jsx)(`td`,{children:(0,c.jsx)(t.p,{children:`Chaque modification est un commit. Une branche de Knapsack est une branche git, et une
demande de relecture ouvre une PR.`})}),(0,c.jsx)(`td`,{children:(0,c.jsx)(t.p,{children:`Un second format à côté de DSDS. Les fichiers envoyés restent sur son CDN. Sa documentation
ne cite pas GitHub Enterprise.`})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Decap CMS 3.18`}),(0,c.jsx)(`td`,{children:`Dans le dépôt : Markdown, YAML ou JSON`}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[`Editorial workflow : une branche `,(0,c.jsx)(t.code,{children:`cms/<collection>/<entrée>`}),` et une PR par entrée.
GitHub Enterprise par `,(0,c.jsx)(t.code,{children:`api_root`}),`, avec un serveur OAuth à héberger.`]})}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[`Son format `,(0,c.jsx)(t.code,{children:`yaml`}),` change l'ordre des clés et replie les lignes longues (spike ci-dessous).`]})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Sveltia CMS`}),(0,c.jsx)(`td`,{children:`Dans le dépôt`}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[`Editorial workflow, comme Decap. GitHub Enterprise par `,(0,c.jsx)(t.code,{children:`api_root`}),`, avec un token personnel
ou un authenticator sur Cloudflare Workers.`]})}),(0,c.jsx)(`td`,{children:(0,c.jsx)(t.p,{children:`La branche est fixée dans la configuration. L'interface accepte un logo et un titre : ses
thèmes sont sur sa feuille de route. L'aperçu est un composant React.`})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Keystatic`}),(0,c.jsx)(`td`,{children:`Dans le dépôt : YAML ou JSON`}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[`Des branches, par une GitHub App. Un éditeur à blocs, avec un menu `,(0,c.jsx)(t.code,{children:`/`}),`, stockable dans le
YAML (`,(0,c.jsx)(t.code,{children:`fields.mdx.inline`}),`).`]})}),(0,c.jsx)(`td`,{children:`Sa documentation ne cite ni GitHub Enterprise, ni les PR.`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Pages CMS 3`}),(0,c.jsx)(`td`,{children:`Dans le dépôt : Markdown, YAML, JSON ou TOML`}),(0,c.jsx)(`td`,{children:`Un commit par enregistrement. Un menu de branches.`}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[`Sa documentation ne cite pas GitHub Enterprise. Il retire les clés non déclarées, sauf avec
`,(0,c.jsx)(t.code,{children:`settings.content.merge`}),`. Aucun aperçu.`]})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`TinaCMS`}),(0,c.jsx)(`td`,{children:`Dans le dépôt : Markdown, MDX ou JSON`}),(0,c.jsx)(`td`,{children:`Des PR, par TinaCloud. Un backend auto-hébergé existe.`}),(0,c.jsx)(`td`,{children:(0,c.jsx)(t.p,{children:`GitHub Enterprise passe par TinaCloud Enterprise, qui doit joindre le serveur. L'édition
visuelle demande un site React.`})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`CloudCannon`}),(0,c.jsx)(`td`,{children:`Dans le dépôt`}),(0,c.jsx)(`td`,{children:`Des branches et des PR. GitHub Enterprise Server dans son offre Enterprise.`}),(0,c.jsx)(`td`,{children:(0,c.jsx)(t.p,{children:`Un service hébergé hors de la DSI. Son édition visuelle des composants vise Astro et React.`})})]})]})]}),`
`,(0,c.jsx)(t.h3,{id:`exemples-de-composants-ailleurs`,children:`Exemples de composants ailleurs`}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Source`}),(0,c.jsx)(`th`,{children:`Exemple`}),(0,c.jsx)(`th`,{children:`Modifier l'exemple`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Web Awesome`}),(0,c.jsx)(`td`,{children:`Un aperçu en direct et son code. Bascule clair / sombre et LTR / RTL.`}),(0,c.jsx)(`td`,{children:(0,c.jsx)(t.p,{children:`« Edit » envoie le code à CodePen, par un formulaire POST, avec le CDN public de Web
Awesome. Aucun panneau de propriétés.`})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Storybook du socle`}),(0,c.jsx)(`td`,{children:`Une story par cas. Les contrôles viennent du manifest.`}),(0,c.jsx)(`td`,{children:`Les contrôles changent les propriétés. Le code ne se modifie pas.`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`playground-elements`}),` (Lit)`]}),(0,c.jsx)(`td`,{children:`Un éditeur CodeMirror 6, et un aperçu servi par un service worker.`}),(0,c.jsx)(`td`,{children:(0,c.jsx)(t.p,{children:`Les imports nus se chargent depuis unpkg par défaut. Sans unpkg, il demande une origine
séparée pour son bac à sable et un CDN interne.`})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Spectrum Web Components`}),(0,c.jsx)(`td`,{children:`Un lien « Try it on Stackblitz » et un lien vers son Storybook`}),(0,c.jsx)(`td`,{children:`Non vérifié`})]})]})]}),`
`,(0,c.jsx)(t.h3,{id:`spike-du-22-novembre-2026`,children:`Spike du 22 novembre 2026`}),`
`,(0,c.jsxs)(t.p,{children:[`Decap CMS 3.18, en mode local (`,(0,c.jsx)(t.code,{children:`decap-server`}),`), édite des copies de `,(0,c.jsx)(t.code,{children:`button.dsds.yaml`}),` et `,(0,c.jsx)(t.code,{children:`modal.dsds.yaml`}),`. La configuration déclare les champs d'un designer : nom, description, sections, règles, exemple et traits. Elle ne déclare ni `,(0,c.jsx)(t.code,{children:`checks`}),`, ni `,(0,c.jsx)(t.code,{children:`$extensions`}),`, ni `,(0,c.jsx)(t.code,{children:`refs`}),`, ni `,(0,c.jsx)(t.code,{children:`metadata`}),`. Un script Playwright édite, enregistre, puis le diff mesure le fichier écrit.`]}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Mesure`}),(0,c.jsxs)(`th`,{children:[`Format `,(0,c.jsx)(t.code,{children:`yaml`}),` de Decap`]}),(0,c.jsxs)(`th`,{children:[`Format `,(0,c.jsx)(t.code,{children:`dsds`}),`, enregistré par `,(0,c.jsx)(t.code,{children:`registerCustomFormat`})]})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsxs)(`td`,{children:[`Champs non déclarés, même imbriqués : `,(0,c.jsx)(t.code,{children:`checks`}),`, `,(0,c.jsx)(t.code,{children:`alternatives`}),`, `,(0,c.jsx)(t.code,{children:`$extensions`})]}),(0,c.jsx)(`td`,{children:`Gardés`}),(0,c.jsx)(`td`,{children:`Gardés`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Ordre des clés de premier niveau`}),(0,c.jsx)(`td`,{children:`Changé à chaque enregistrement`}),(0,c.jsxs)(`td`,{children:[`Celui de `,(0,c.jsx)(t.code,{children:`dsds-format`})]})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Lignes longues`}),(0,c.jsx)(`td`,{children:`Repliées à 80 colonnes`}),(0,c.jsx)(`td`,{children:`Gardées`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Commentaire d'en-tête et lignes vides entre les sections`}),(0,c.jsx)(`td`,{children:`Perdus`}),(0,c.jsx)(`td`,{children:`Gardés`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Diff d'un énoncé modifié`}),(0,c.jsx)(`td`,{children:`51 lignes ajoutées, 46 retirées`}),(0,c.jsx)(`td`,{children:`1 ligne`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`dsds-format --check`})}),(0,c.jsxs)(`td`,{children:[`Échoue. Après `,(0,c.jsx)(t.code,{children:`dsds-format`}),`, il passe, et le diff d'une édition suivante est minimal.`]}),(0,c.jsx)(`td`,{children:`Passe`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Lecture puis écriture des 56 documents du socle, sans édition`}),(0,c.jsx)(`td`,{children:`Non mesuré`}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[`54 identiques à l'octet. 2 changent les guillemets d'une chaîne qui contient `,(0,c.jsx)(t.code,{children:`'`}),` et `,(0,c.jsx)(t.code,{children:`"`}),`, à
valeur égale.`]})})]})]})]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Données :`}),` après la première édition, le YAML lu est identique à l'original, à l'énoncé modifié près.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Validation :`}),` `,(0,c.jsx)(t.code,{children:`dsds-validate --strict`}),` donne les mêmes erreurs que pour l'original copié seul : des références vers des fichiers absents de la copie.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Règle ajoutée avec une image :`}),` Decap écrit l'image à côté du document (`,(0,c.jsx)(t.code,{children:`components/button/media/`}),`) et le chemin relatif `,(0,c.jsx)(t.code,{children:`media/do-primary.png`}),`. Il n'écrit aucun `,(0,c.jsx)(t.code,{children:`example`}),` vide dans les autres règles.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Objet facultatif :`}),` Decap valide les champs obligatoires d'un objet facultatif vide. Un champ obligatoire dans `,(0,c.jsx)(t.code,{children:`example`}),` bloque l'enregistrement de toutes les règles sans exemple.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[`Le format `,(0,c.jsx)(t.code,{children:`dsds`}),` :`]}),` 40 lignes de JavaScript sur la bibliothèque `,(0,c.jsx)(t.code,{children:`yaml`}),`. Il range les clés dans l'ordre de `,(0,c.jsx)(t.code,{children:`dsds-format`}),`, ne replie aucune ligne et garde le commentaire d'en-tête.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Non mesurés :`}),` l'editorial workflow en local, qui demande `,(0,c.jsx)(t.code,{children:`decap-server`}),` en mode `,(0,c.jsx)(t.code,{children:`git`}),`. Sveltia, dont le mode local ne s'automatise pas sans sélecteur de dossier.`]}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`essai-du-5-décembre-2026`,children:`Essai du 5 décembre 2026`}),`
`,(0,c.jsxs)(t.p,{children:[`Sveltia CMS tourne à la DSI, sur GitHub Enterprise. Une designer y publie une modification. La connexion passe par le SSO de GitHub Enterprise : Sveltia affiche le compte de la personne connectée. Sveltia 5.5 obtient son jeton par l'OAuth de GitHub, et enregistre plusieurs fichiers en un commit par la mutation GraphQL `,(0,c.jsx)(t.code,{children:`createCommitOnBranch`}),`. L'essai fixe aussi ce que les designers attendent de l'outil d'édition.`]}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Attente`}),(0,c.jsx)(`th`,{children:`Sveltia`}),(0,c.jsx)(`th`,{children:`Les autres CMS git`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Éditer les documents DSDS`}),(0,c.jsx)(`td`,{children:`Oui, par des formulaires générés`}),(0,c.jsx)(`td`,{children:`Oui. Pages CMS retire les clés non déclarées par défaut.`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Composer un document par blocs, comme dans Notion`}),(0,c.jsx)(`td`,{children:(0,c.jsx)(t.p,{children:`Une liste à types pour les sections. Du texte riche (Lexical) avec des composants insérés.`})}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[`Keystatic a un éditeur à blocs et un menu `,(0,c.jsx)(t.code,{children:`/`}),`, sans GitHub Enterprise. Aucun ne connaît les
sections et les règles de DSDS.`]})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Une interface d'édition aux couleurs de la marque`}),(0,c.jsx)(`td`,{children:`Un logo et un titre`}),(0,c.jsx)(`td`,{children:`Un logo et un nom, au mieux`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`L'aperçu d'une entrée avant publication`}),(0,c.jsx)(`td`,{children:`Un composant React, écrit à côté du site`}),(0,c.jsx)(`td`,{children:`L'édition visuelle de TinaCMS et de CloudCannon demande un site React ou Astro.`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`La documentation d'une version publiée`}),(0,c.jsx)(`td`,{children:`Une branche par configuration`}),(0,c.jsx)(`td`,{children:`Un menu de branches dans Keystatic et Pages CMS`})]})]})]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Constat :`}),` GitHub Enterprise écarte Keystatic, Pages CMS, Outstatic et, hors offre Enterprise, TinaCMS et CloudCannon.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Limite commune :`}),` un CMS git édite des champs. Il ne connaît ni les règles de DSDS, ni `,(0,c.jsx)(t.code,{children:`check`}),`, ni les composants de la marque.`]}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`spike-du-5-décembre-2026--léditeur`,children:`Spike du 5 décembre 2026 : l'éditeur`}),`
`,(0,c.jsxs)(t.p,{children:[`Deux éditeurs du document `,(0,c.jsx)(t.code,{children:`button`}),` comparent ProseMirror 1.44 et Lexical 0.54. Chacun est un élément Lit, avec l'éditeur dans son shadow root.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Modèle :`}),` le document entier est une surface d'édition. Un groupe de règles est un bloc, une règle aussi, et `,(0,c.jsx)(t.code,{children:`<dsds:id>`}),` est une pastille.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Interface :`}),` les deux partagent le même CSS, le même menu `,(0,c.jsx)(t.code,{children:`/`}),` et le même sélecteur de niveau. La bibliothèque ne dessine rien.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Mesure :`}),` un script lit les 62 documents DSDS du dépôt (56 composants, 6 familles de tokens) et les réécrit. Un scénario Playwright édite le document dans Chromium, Firefox et WebKit.`]}),`
`]}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Mesure`}),(0,c.jsx)(`th`,{children:`ProseMirror`}),(0,c.jsx)(`th`,{children:`Lexical`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Lecture puis écriture, sans édition`}),(0,c.jsx)(`td`,{children:`62 documents et 317 énoncés identiques`}),(0,c.jsx)(`td`,{children:`62 documents et 317 énoncés identiques`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Saisie, gras par raccourci, annuler, rétablir, dans le shadow DOM`}),(0,c.jsx)(`td`,{children:`3 moteurs`}),(0,c.jsx)(`td`,{children:`3 moteurs`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsxs)(`td`,{children:[`Entrée : une règle du même niveau, sans `,(0,c.jsx)(t.code,{children:`checks`})]}),(0,c.jsxs)(`td`,{children:[`3 moteurs, par `,(0,c.jsx)(t.code,{children:`splitBlockAs`})]}),(0,c.jsxs)(`td`,{children:[`3 moteurs, par une commande `,(0,c.jsx)(t.code,{children:`KEY_ENTER_COMMAND`})]})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsxs)(`td`,{children:[`Menu `,(0,c.jsx)(t.code,{children:`/`}),` : changer le niveau, insérer un groupe`]}),(0,c.jsx)(`td`,{children:`3 moteurs`}),(0,c.jsx)(`td`,{children:`3 moteurs`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Alt+Flèche : déplacer une règle, d'un groupe à l'autre`}),(0,c.jsx)(`td`,{children:`3 moteurs`}),(0,c.jsx)(`td`,{children:`3 moteurs`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Glisser une règle par sa poignée`}),(0,c.jsx)(`td`,{children:(0,c.jsx)(t.p,{children:`3 moteurs, par le glisser natif de ProseMirror. WebKit lève une erreur de sélection, sans
effet sur le résultat.`})}),(0,c.jsxs)(`td`,{children:[`3 moteurs, par un `,(0,c.jsx)(t.code,{children:`DROP_COMMAND`}),` écrit pour le spike`]})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Retour arrière après une pastille`}),(0,c.jsx)(`td`,{children:`La pastille part entière`}),(0,c.jsx)(`td`,{children:`La pastille part entière`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Coller un titre, un paragraphe, une image et une liste`}),(0,c.jsx)(`td`,{children:(0,c.jsx)(t.p,{children:`Le schéma range chaque bloc dans une règle. L'image et les styles disparaissent, le gras
reste.`})}),(0,c.jsx)(`td`,{children:(0,c.jsx)(t.p,{children:`Tout entre dans une seule règle, mots collés : « rougeundeux ». L'image et les styles
disparaissent.`})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`axe, dans les 3 moteurs`}),(0,c.jsx)(`td`,{children:`Aucune violation`}),(0,c.jsx)(`td`,{children:`Aucune violation`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Build, Lit et menu compris`}),(0,c.jsxs)(`td`,{children:[`119 ko gzip, `,(0,c.jsx)(t.code,{children:`markdown-it`}),` compris`]}),(0,c.jsx)(`td`,{children:`110 ko gzip`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Code du spike, modèle et éditeur`}),(0,c.jsx)(`td`,{children:`349 lignes`}),(0,c.jsx)(`td`,{children:`441 lignes`})]})]})]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Structure :`}),` le schéma de ProseMirror déclare le contenu de chaque bloc (`,(0,c.jsx)(t.code,{children:`section_title? rule+`}),`). Un collage ou une commande ne produit pas de document invalide. Lexical n'a pas de schéma : nos commandes gardent seules la structure.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Markdown :`}),` `,(0,c.jsx)(t.code,{children:`prosemirror-markdown`}),` et `,(0,c.jsx)(t.code,{children:`@lexical/markdown`}),` lisent tous deux `,(0,c.jsx)(t.code,{children:`<dsds:id>`}),`, par une règle de `,(0,c.jsx)(t.code,{children:`markdown-it`}),` ou un transformer.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Non mesurés :`}),` le collage dans Firefox, qui ignore les données d'un événement de collage synthétique ; un lecteur d'écran ; la saisie par une méthode d'entrée (IME).`]}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`spike-du-5-décembre-2026--les-pages`,children:`Spike du 5 décembre 2026 : les pages`}),`
`,(0,c.jsxs)(t.p,{children:[`Un troisième éditeur, sur ProseMirror, ouvre toute entrée DSDS comme une page. Deux pages de test l'exercent : « Écrire un message d'erreur » et « Principes de la couleur ». Elles ont trois niveaux de titres, des listes, une citation, du code, une image, un exemple, un groupe de règles et des liens `,(0,c.jsx)(t.code,{children:`dsds:`}),`.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Aller-retour :`}),` les 2 pages et les 56 documents de composant reviennent identiques, sans édition.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Scénario :`}),` 13 tests, dans Chromium, Firefox et WebKit. 38 passent sur 39. Le collage dans Firefox reste non mesuré, pour la raison donnée plus haut.`]}),`
`]}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Test`}),(0,c.jsx)(`th`,{children:`Ce que le document DSDS reçoit`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`## `}),` puis du texte, avec `,(0,c.jsx)(t.code,{children:`**gras**`}),` tapé`]}),(0,c.jsxs)(`td`,{children:[`Un élément `,(0,c.jsx)(t.code,{children:`freeform`}),` dans une section `,(0,c.jsx)(t.code,{children:`kind: section`}),`, son `,(0,c.jsx)(t.code,{children:`body`}),` en Markdown`]})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsxs)(`td`,{children:[`Menu `,(0,c.jsx)(t.code,{children:`/`}),` : liste à puces, titre 2, image, exemple, groupe de règles`]}),(0,c.jsxs)(`td`,{children:[`La liste, le titre, l'image Markdown, l'`,(0,c.jsx)(t.code,{children:`example`}),`, la section `,(0,c.jsx)(t.code,{children:`guidelines`})]})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Image sans texte alternatif, puis avec`}),(0,c.jsx)(`td`,{children:`Un bloc à corriger, puis l'image Markdown avec son texte`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Alt+Flèche sur un titre 3`}),(0,c.jsx)(`td`,{children:`Le titre change de place, seul. Le texte en dessous passe au titre précédent.`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Alt+Flèche d'un paragraphe sous un groupe de règles`}),(0,c.jsx)(`td`,{children:`Un bloc à corriger, surligné et listé`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Poignée d'un titre 2 glissée en haut de page`}),(0,c.jsx)(`td`,{children:`Le titre ouvre la première section. La page signale qu'elle n'a plus d'introduction.`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Retour arrière au début d'un titre 2`}),(0,c.jsx)(`td`,{children:`Le titre devient du texte. Ses titres 3 sont signalés.`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Tab dans une liste`}),(0,c.jsx)(`td`,{children:`Une liste imbriquée, indentée de deux espaces`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Collage d'un titre, d'un paragraphe, d'une liste et d'une image`}),(0,c.jsx)(`td`,{children:`Le titre, le paragraphe et la liste. L'image et les styles disparaissent.`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`axe`}),(0,c.jsx)(`td`,{children:`Aucune violation`})]})]})]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Normalisations :`}),` un titre Markdown écrit dans un `,(0,c.jsx)(t.code,{children:`body`}),` devient un titre de bloc à l'enregistrement. Le caractère d'une liste à puces, `,(0,c.jsx)(t.code,{children:`-`}),` ou `,(0,c.jsx)(t.code,{children:`*`}),`, reste celui du document.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Build :`}),` 125 ko gzip, Lit et `,(0,c.jsx)(t.code,{children:`markdown-it`}),` compris. Le modèle et l'éditeur font 584 lignes.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Non mesurés :`}),` les tableaux GFM (`,(0,c.jsx)(t.code,{children:`prosemirror-tables`}),`), un lecteur d'écran, la saisie par IME.`]}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`critères-de-décision`,children:`Critères de décision`}),`
`,(0,c.jsxs)(t.ol,{children:[`
`,(0,c.jsx)(t.li,{children:`Chaque fait a une seule source, dans git, relue par PR.`}),`
`,(0,c.jsxs)(t.li,{children:[`La commande, le serveur MCP, `,(0,c.jsx)(t.code,{children:`check`}),` et le site lisent la même source.`]}),`
`,(0,c.jsx)(t.li,{children:`Un composant, un token ou une icône apparaît dans le site sans rédaction.`}),`
`,(0,c.jsx)(t.li,{children:`Un designer modifie une règle, un texte ou un visuel sans éditer de YAML. Il ajoute une page et la place dans la navigation.`}),`
`,(0,c.jsx)(t.li,{children:`Le site d'une marque ne nomme pas le socle, ni dans ses textes, ni dans ses visuels.`}),`
`,(0,c.jsx)(t.li,{children:`Une marque étend le site du socle comme elle étend la commande et le serveur MCP.`}),`
`,(0,c.jsx)(t.li,{children:`Le code d'un exemple ne quitte pas la DSI.`}),`
`,(0,c.jsx)(t.li,{children:`Le dépôt est sur GitHub Enterprise, avec SSO.`}),`
`,(0,c.jsx)(t.li,{children:`Un designer compose un document par blocs : il insère, déplace et retire une section ou une règle.`}),`
`,(0,c.jsx)(t.li,{children:`L'outil d'édition montre les composants et le thème de la marque. Son aperçu est la page publiée.`}),`
`,(0,c.jsx)(t.li,{children:`La documentation d'une version publiée de la marque reste en ligne et se corrige.`}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d1--source-du-contenu-éditorial`,children:`D1 — Source du contenu éditorial`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option A — Une plateforme est la source`}),` : zeroheight ou Supernova. Un agent y pousse les documents DSDS par MCP. Ce que les designers y écrivent ne revient pas dans git : deux sources.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option B — Knapsack en mode git.`}),` Le contenu vit dans le dépôt, au format de Knapsack. DSDS et ce format décrivent alors les mêmes règles.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option C — Les documents DSDS dans git`}),`, pour tout le contenu éditorial.`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:(0,c.jsx)(t.strong,{children:`Décision : C.`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Une fondation, un pattern ou une page libre est une `,(0,c.jsx)(t.code,{children:`entry`}),` DSDS. La commande et le serveur MCP la lisent comme un composant.`]}),`
`,(0,c.jsxs)(t.li,{children:[`L'usage d'un token est une entrée `,(0,c.jsx)(t.code,{children:`token`}),`. Elle pointe vers sa source DTCG, et ne recopie pas sa valeur.`]}),`
`,(0,c.jsx)(t.li,{children:`Le document d'un composant reste à côté de sa classe. Le site est une vue, pas une source.`}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d2--un-site-par-design-system`,children:`D2 — Un site par design system`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option A — Le Storybook de chaque marque.`}),` Les stories du socle écrivent `,(0,c.jsx)(t.code,{children:`u-button`}),` en TypeScript : une marque les réécrit sous son préfixe.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option B — Une plateforme par marque`}),`, alimentée par un agent. Le contenu du socle est recopié dans chaque plateforme.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[`Option C — Un package `,(0,c.jsx)(t.code,{children:`@unicorne/site`})]}),`, qui écrit le site d'un design system depuis `,(0,c.jsx)(t.code,{children:`DesignSystemDocs`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:(0,c.jsx)(t.strong,{children:`Décision : C.`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Le site a deux sortes de pages :`,`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`les pages générées : chaque composant, chaque groupe de tokens, les icônes ;`}),`
`,(0,c.jsx)(t.li,{children:`les pages éditoriales, écrites dans l'éditeur (D9).`}),`
`]}),`
`]}),`
`,(0,c.jsx)(t.li,{children:`Une page de composant montre son usage, ses règles, ses exemples, son API (attributs, événements, slots, parts, tokens) et son code d'import.`}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`createSite()`}),` ajoute une page, en remplace une par son nom, ou en retire une avec `,(0,c.jsx)(t.code,{children:`null`}),`, comme `,(0,c.jsx)(t.code,{children:`createCli({ commands })`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`La commande du socle est `,(0,c.jsx)(t.code,{children:`unicorne-site`}),`. ACME publie `,(0,c.jsx)(t.code,{children:`acme-site`}),`.`]}),`
`,(0,c.jsx)(t.li,{children:`Pagefind indexe le HTML construit. Il reconnaît le français et sa racinisation.`}),`
`,(0,c.jsxs)(t.li,{children:[`Storybook reste l'atelier des développeurs du socle. Le site renvoie à ses stories (`,(0,c.jsx)(t.code,{children:`refs`}),`, `,(0,c.jsx)(t.code,{children:`rel: demo`}),`).`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d3--pages-et-navigation`,children:`D3 — Pages et navigation`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option A — La navigation suit les dossiers des pages.`}),` Déplacer une page change son fichier et son URL.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option B — Chaque page nomme sa page parente et son rang.`}),` L'ordre d'une rubrique se lit alors dans plusieurs fichiers.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option C — Un fichier de navigation`}),`, un arbre que l'éditeur modifie.`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:(0,c.jsx)(t.strong,{children:`Décision : C.`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`navigation.yaml`}),`, à côté du document racine, a trois niveaux : les entrées de l'en-tête, leurs pages et leurs sous-pages.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Une entrée nomme une page par son `,(0,c.jsx)(t.code,{children:`id`}),`, une rubrique générée (`,(0,c.jsx)(t.code,{children:`components`}),`, `,(0,c.jsx)(t.code,{children:`tokens`}),`, `,(0,c.jsx)(t.code,{children:`icons`}),`) ou un lien.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Le designer crée une page dans l'éditeur. Chaque page est un document `,(0,c.jsx)(t.code,{children:`entry`}),`.`]}),`
`,(0,c.jsx)(t.li,{children:`Il ajoute ensuite une entrée à la navigation, choisit la page dans une liste et la déplace dans l'arbre.`}),`
`,(0,c.jsx)(t.li,{children:`Une page éditoriale a des sections : du texte riche, des images et des exemples de composants.`}),`
`,(0,c.jsxs)(t.li,{children:[`L'URL d'une page vient de son `,(0,c.jsx)(t.code,{children:`id`}),`. Déplacer une page dans la navigation ne casse aucun lien.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Cette URL partage son premier segment avec les rubriques générées et les fichiers du site : `,(0,c.jsx)(t.code,{children:`composants/`}),`, `,(0,c.jsx)(t.code,{children:`tokens/`}),`, `,(0,c.jsx)(t.code,{children:`icones/`}),`, `,(0,c.jsx)(t.code,{children:`editeur/`}),`, `,(0,c.jsx)(t.code,{children:`media/`}),`, `,(0,c.jsx)(t.code,{children:`assets/`}),`, `,(0,c.jsx)(t.code,{children:`storybook/`}),`, `,(0,c.jsx)(t.code,{children:`docs.json`}),` et `,(0,c.jsx)(t.code,{children:`versions.json`}),`. Ces segments sont réservés.`]}),`
`,(0,c.jsxs)(t.li,{children:[`La construction du site échoue sur une page dont l'`,(0,c.jsx)(t.code,{children:`id`}),` commence par un segment réservé. Sans cette erreur, la page remplace la rubrique générée.`]}),`
`,(0,c.jsxs)(t.li,{children:[`L'éditeur numérote un `,(0,c.jsx)(t.code,{children:`id`}),` réservé : « Tokens » donne `,(0,c.jsx)(t.code,{children:`tokens-2`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`La rubrique des composants les range par le `,(0,c.jsx)(t.code,{children:`metadata.group`}),` de leur document DSDS : « Actions », « Formulaires ».`]}),`
`,(0,c.jsx)(t.li,{children:`La construction du site échoue sur une entrée qui nomme une page absente.`}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d4--exemples--propriétés-et-code`,children:`D4 — Exemples : propriétés et code`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option A — Un panneau de propriétés`}),`, comme les contrôles de Storybook. Le code ne se modifie pas.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option B — Un éditeur de code`}),`, comme CodePen. Rien ne guide un designer.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option C — Les deux, dans un même bloc d'exemple`}),`, sur le site.`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:(0,c.jsx)(t.strong,{children:`Décision : C.`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Chaque exemple montre un aperçu en direct, et deux onglets : « Propriétés » et « Code ». Les deux partagent le même fragment HTML : changer une propriété réécrit le code.`}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Propriétés :`}),` les contrôles viennent du manifest, comme dans Storybook.`,`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Une union de chaînes donne un `,(0,c.jsx)(t.code,{children:`select`}),`, un booléen un `,(0,c.jsx)(t.code,{children:`switch`}),`, une chaîne un `,(0,c.jsx)(t.code,{children:`text-field`}),`, un nombre un `,(0,c.jsx)(t.code,{children:`number-field`}),`.`]}),`
`,(0,c.jsx)(t.li,{children:`Le texte du slot par défaut se modifie aussi. Les événements émis s'affichent dans un journal.`}),`
`,(0,c.jsx)(t.li,{children:`Les contrôles sont les composants de la marque.`}),`
`,(0,c.jsxs)(t.li,{children:[`Le panneau part d'un exemple du document DSDS, ou de la balise du composant seule. Il change les attributs de cet élément : un `,(0,c.jsx)(t.code,{children:`tabs`}),` garde ses `,(0,c.jsx)(t.code,{children:`tab`}),`.`]}),`
`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Code :`}),` le fragment s'édite dans CodeMirror 6, et l'aperçu suit la saisie.`,`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`check`}),` tourne dans le navigateur : il ne dépend que de `,(0,c.jsx)(t.code,{children:`parse5`}),`.`]}),`
`,(0,c.jsx)(t.li,{children:`L'éditeur souligne une erreur et cite la règle d'usage qu'elle enfreint.`}),`
`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Aperçu :`}),` il bascule entre clair et sombre (`,(0,c.jsx)(t.code,{children:`data-theme`}),`), et entre LTR et RTL, comme Web Awesome.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Pas de CodePen :`}),` les packages d'une marque sont privés, et le code d'un exemple ne quitte pas la DSI.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Isolation :`}),` l'aperçu d'un code modifié s'exécute dans une `,(0,c.jsx)(t.code,{children:`iframe`}),` `,(0,c.jsx)(t.code,{children:`sandbox`}),`, sans `,(0,c.jsx)(t.code,{children:`allow-same-origin`}),`.`,`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Le code saisi n'atteint ni la page, ni le jeton GitHub de l'éditeur.`}),`
`,(0,c.jsx)(t.li,{children:`Le site sert les modules de la marque avec un en-tête CORS.`}),`
`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`HTML seul :`}),` un fragment n'a pas de script. Une modale ou un tiroir s'ouvre par `,(0,c.jsx)(t.code,{children:`commandfor`}),` (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0008-commandes-et-modale--docs`,children:`ADR 0008`}),`).`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d5--visuels`,children:`D5 — Visuels`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option A — Des captures, pour tous les exemples.`}),` La capture d'un composant du socle montre ses couleurs : le site d'une marque montre alors le socle.`]}),`
`,(0,c.jsx)(t.li,{children:(0,c.jsx)(t.strong,{children:`Option B — Un fragment HTML pour un exemple de composant, une image pour le reste.`})}),`
`]}),`
`,(0,c.jsx)(t.p,{children:(0,c.jsx)(t.strong,{children:`Décision : B.`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Un exemple de composant est un fragment HTML (`,(0,c.jsx)(t.code,{children:`showcase.kind: html`}),`). Le site le rend avec les composants et le thème de la marque, sous son préfixe. `,(0,c.jsx)(t.code,{children:`check`}),` vérifie son markup.`]}),`
`,(0,c.jsx)(t.li,{children:`Une image illustre ce qui n'est pas un composant : une fondation, un pattern d'écran, un contenu de la marque.`}),`
`,(0,c.jsxs)(t.li,{children:[`L'image vit à côté de son document, dans `,(0,c.jsx)(t.code,{children:`media/`}),`. La CI limite son poids.`]}),`
`,(0,c.jsx)(t.li,{children:`Un designer choisit une image dans l'éditeur. Un fragment HTML s'écrit par un développeur ou un agent.`}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d6--tokens`,children:`D6 — Tokens`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option A — Des pages de tokens écrites à la main.`}),` Elles recopient les valeurs.`]}),`
`,(0,c.jsx)(t.li,{children:(0,c.jsxs)(t.strong,{children:[`Option B — Les sources DTCG pour les valeurs, et des entrées DSDS `,(0,c.jsx)(t.code,{children:`token`}),` pour l'usage.`]})}),`
`]}),`
`,(0,c.jsx)(t.p,{children:(0,c.jsx)(t.strong,{children:`Décision : B.`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Le site lit les tokens dans le modèle de `,(0,c.jsx)(t.code,{children:`@unicorne/catalog`}),`, depuis le manifest de tokens du design system (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0042-tokens-dans-les-outils-de-documentation--docs`,children:`ADR 0042`}),`).`]}),`
`,(0,c.jsx)(t.li,{children:`Pour chaque token, le manifest donne son niveau, son type, ses alias, sa custom property, sa description et sa valeur dans chaque contexte : clair et sombre, mouvement réduit, variante d'un composant.`}),`
`,(0,c.jsxs)(t.li,{children:[`Le site montre chaque groupe :`,`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`une pastille par couleur, dans une zone claire et une zone sombre ;`}),`
`,(0,c.jsx)(t.li,{children:`un texte d'exemple par typographie ;`}),`
`,(0,c.jsx)(t.li,{children:`une barre par dimension ;`}),`
`,(0,c.jsx)(t.li,{children:`une animation par mouvement.`}),`
`]}),`
`]}),`
`,(0,c.jsx)(t.li,{children:`L'aperçu lit la custom property elle-même : il montre la valeur que reçoit l'application.`}),`
`,(0,c.jsxs)(t.li,{children:[`Une entrée `,(0,c.jsx)(t.code,{children:`token`}),` donne l'usage d'un token, ou d'un groupe par `,(0,c.jsx)(t.code,{children:`metadata.group`}),` (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0046-r%C3%A8gles-d-usage-des-tokens--docs`,children:`ADR 0046`}),`).`]}),`
`,(0,c.jsxs)(t.li,{children:[`Les `,(0,c.jsx)(t.code,{children:`combos`}),` d'une entrée disent les paires permises. Le site affiche leur contraste, calculé comme `,(0,c.jsx)(t.code,{children:`contrastFailures()`}),`.`]}),`
`,(0,c.jsx)(t.li,{children:`Les tokens d'un composant figurent aussi sur sa page : le manifest les décrit.`}),`
`,(0,c.jsxs)(t.li,{children:[`La commande et le serveur MCP lisent les tokens (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0042-tokens-dans-les-outils-de-documentation--docs`,children:`ADR 0042`}),`). Les entrées `,(0,c.jsx)(t.code,{children:`token`}),` s'ajoutent à leur réponse.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d7--icônes`,children:`D7 — Icônes`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Le site lit le jeu d'icônes du design system dans le modèle de `,(0,c.jsx)(t.code,{children:`@unicorne/catalog`}),`, depuis son manifest d'icônes (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0044-ic%C3%B4nes-dans-les-outils-de-documentation--docs`,children:`ADR 0044`}),`) : celles du socle, puis celles de la marque. Une icône de la marque gagne par son nom, comme dans `,(0,c.jsx)(t.code,{children:`designSystem({ icons })`}),`.`]}),`
`,(0,c.jsx)(t.li,{children:`Une icône ajoutée au dossier des sources apparaît à la construction suivante. Aucune page ne s'écrit.`}),`
`,(0,c.jsxs)(t.li,{children:[`La page des icônes les montre toutes :`,`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`une recherche par nom, mots-clés et catégories ;`}),`
`,(0,c.jsx)(t.li,{children:`chaque icône à plusieurs tailles, en clair et en sombre ;`}),`
`,(0,c.jsxs)(t.li,{children:[`le code à copier : `,(0,c.jsx)(t.code,{children:`<acme-icon name="star">`}),`.`]}),`
`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`La commande et le serveur MCP listent les icônes, et `,(0,c.jsx)(t.code,{children:`check`}),` refuse un nom hors du jeu (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0044-ic%C3%B4nes-dans-les-outils-de-documentation--docs`,children:`ADR 0044`}),`).`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d8--moteur-du-site`,children:`D8 — Moteur du site`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option A — Astro 7`}),`, sur Vite 8. Une intégration injecte des routes (`,(0,c.jsx)(t.code,{children:`injectRoute`}),`), et un loader lit n'importe quelle source. `,(0,c.jsx)(t.code,{children:`@astrojs/lit`}),` est déprécié depuis Astro 5 : les composants s'enregistrent dans le navigateur, par un `,(0,c.jsx)(t.code,{children:`<script>`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option B — VitePress.`}),` Sa version 2 est en alpha. Il rend du Vue.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option C — Un rendu dans Node, par Lit SSR.`}),` Le site rend ses pages avec les composants et le thème de la marque, comme `,(0,c.jsx)(t.code,{children:`packages/components/src/ssr.test.ts`}),` le vérifie pour le catalogue.`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:(0,c.jsx)(t.strong,{children:`Décision : C.`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Le site est construit avec les composants de la marque : il les montre en usage réel.`}),`
`,(0,c.jsx)(t.li,{children:`Une marque n'adopte aucun framework de plus.`}),`
`,(0,c.jsx)(t.li,{children:`Le package écrit lui-même les routes, la mise en page et le rendu du Markdown.`}),`
`,(0,c.jsxs)(t.li,{children:[`Seuls les blocs d'exemple chargent un script de plus : CodeMirror et `,(0,c.jsx)(t.code,{children:`check`}),`, à la demande.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d9--édition`,children:`D9 — Édition`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option A — Un éditeur dans le site`}),`, écrit par le socle sur les documents DSDS.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option B — L'éditeur web de GitHub.`}),` Le designer édite le YAML.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option C — Un CMS git`}),`, configuré sur les documents DSDS : Decap ou Sveltia.`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:(0,c.jsx)(t.strong,{children:`Décision : A.`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`C édite des champs. Il ne couvre pas les critères 9 et 10 : les blocs de DSDS, les composants de la marque et un aperçu exact (essai du 5 décembre 2026).`}),`
`,(0,c.jsxs)(t.li,{children:[`Le socle a déjà les pièces de A :`,`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`le modèle de `,(0,c.jsx)(t.code,{children:`@unicorne/catalog`}),` ;`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`check`}),` et le schéma DSDS, pour vérifier pendant la saisie ;`]}),`
`,(0,c.jsx)(t.li,{children:`les composants de chaque marque, pour l'interface ;`}),`
`,(0,c.jsx)(t.li,{children:`le rendu du site (D8), pour l'aperçu.`}),`
`]}),`
`]}),`
`,(0,c.jsx)(t.li,{children:`Le coût de A est la maintenance d'un éditeur : clavier, presse-papiers, annulation, accessibilité. Le périmètre ci-dessous le borne.`}),`
`,(0,c.jsx)(t.li,{children:`Sveltia CMS reste l'outil des designers jusqu'au premier jalon de l'éditeur.`}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`blocs`,children:`Blocs`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Le document entier est une seule surface d'édition, comme une page de Notion ou de zeroheight. Les flèches passent d'un bloc à l'autre.`}),`
`,(0,c.jsxs)(t.li,{children:[`L'éditeur ouvre tout document DSDS : une page libre, le document d'un composant, celui d'un groupe de tokens. Une page libre est une entrée `,(0,c.jsx)(t.code,{children:`entry`}),`, créée dans l'éditeur (D3).`]}),`
`,(0,c.jsx)(t.li,{children:`ProseMirror porte l'édition (spike du 5 décembre 2026). Son schéma déclare la structure de DSDS : aucune édition ne produit un document invalide.`}),`
`]}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Bloc`}),(0,c.jsx)(`th`,{children:`Dans le document DSDS`}),(0,c.jsx)(`th`,{children:`Raccourci`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Titre 2, 3, 4`}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[`Le `,(0,c.jsx)(t.code,{children:`title`}),` d'un élément `,(0,c.jsx)(t.code,{children:`freeform`}),`. Un titre 3 est un sous-élément (`,(0,c.jsx)(t.code,{children:`items`}),`) du titre 2 qui
le précède.`]})}),(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`## `}),`, `,(0,c.jsx)(t.code,{children:`### `}),`, `,(0,c.jsx)(t.code,{children:`#### `})]})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Texte, liste à puces, liste numérotée, citation, code, séparateur`}),(0,c.jsxs)(`td`,{children:[`Le Markdown du `,(0,c.jsx)(t.code,{children:`body`}),` de l'élément `,(0,c.jsx)(t.code,{children:`freeform`}),` au-dessus`]}),(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`- `}),`, `,(0,c.jsx)(t.code,{children:`1. `}),`, `,(0,c.jsx)(t.code,{children:`> `}),`, trois accents graves`]})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Gras, italique, code, lien, pastille`}),(0,c.jsxs)(`td`,{children:[`Le Markdown du texte. Une pastille est un lien `,(0,c.jsx)(t.code,{children:`<dsds:id>`}),`.`]}),(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`**gras**`}),`, `,(0,c.jsx)(t.code,{children:`*italique*`}),`, du code entre accents graves`]})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Image`}),(0,c.jsxs)(`td`,{children:[`Une image Markdown du `,(0,c.jsx)(t.code,{children:`body`}),`. Son fichier est dans `,(0,c.jsx)(t.code,{children:`media/`}),`.`]}),(0,c.jsxs)(`td`,{children:[`Menu `,(0,c.jsx)(t.code,{children:`/`})]})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Exemple de composant`}),(0,c.jsxs)(`td`,{children:[`Un `,(0,c.jsx)(t.code,{children:`example`}),` de l'élément `,(0,c.jsx)(t.code,{children:`freeform`}),`, et son `,(0,c.jsx)(t.code,{children:`showcase`}),` en fragment HTML`]}),(0,c.jsxs)(`td`,{children:[`Menu `,(0,c.jsx)(t.code,{children:`/`})]})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Groupe de règles`}),(0,c.jsxs)(`td`,{children:[`Une section `,(0,c.jsx)(t.code,{children:`guidelines`}),`, et son `,(0,c.jsx)(t.code,{children:`title`})]}),(0,c.jsxs)(`td`,{children:[`Menu `,(0,c.jsx)(t.code,{children:`/`})]})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Règle`}),(0,c.jsxs)(`td`,{children:[`Un élément de `,(0,c.jsx)(t.code,{children:`items`}),` : son `,(0,c.jsx)(t.code,{children:`level`}),` et son `,(0,c.jsx)(t.code,{children:`statement`})]}),(0,c.jsxs)(`td`,{children:[`Entrée, dans un groupe. Menu `,(0,c.jsx)(t.code,{children:`/`}),` pour le niveau.`]})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsxs)(`td`,{children:[`Section `,(0,c.jsx)(t.code,{children:`steps`}),` ou `,(0,c.jsx)(t.code,{children:`definitions`})]}),(0,c.jsx)(`td`,{children:`Gardée telle quelle. Elle ne s'édite pas au premier jalon.`}),(0,c.jsx)(`td`,{})]})]})]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Sections :`}),` les titres et le texte qui se suivent forment une section `,(0,c.jsx)(t.code,{children:`kind: section`}),`. Un groupe de règles ferme cette section, et le titre suivant en ouvre une autre. L'ordre de la page est celui des sections.`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Introduction :`}),` le texte placé avant le premier titre est la `,(0,c.jsx)(t.code,{children:`description`}),` de l'entrée.`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Blocs à corriger :`}),` DSDS demande un titre au-dessus de tout texte libre. L'éditeur surligne et liste chaque bloc que DSDS ne peut pas ranger :`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`un texte sous un groupe de règles, sans titre au-dessus ;`}),`
`,(0,c.jsx)(t.li,{children:`un titre 3 sans titre 2 au-dessus ;`}),`
`,(0,c.jsx)(t.li,{children:`une page sans introduction ;`}),`
`,(0,c.jsx)(t.li,{children:`une image sans texte alternatif.`}),`
`]}),`
`,(0,c.jsx)(t.p,{children:`L'enregistrement attend leur correction.`}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Gestes :`}),` la touche `,(0,c.jsx)(t.code,{children:`/`}),` ouvre le menu des blocs. À côté du bloc survolé, `,(0,c.jsx)(t.code,{children:`+`}),` ajoute un bloc après lui, et `,(0,c.jsx)(t.code,{children:`⋮⋮`}),` le glisse ou ouvre ses actions, comme dans Notion. Une barre au-dessus du texte sélectionné le met en forme. Alt+Flèche déplace le bloc au clavier. Tab et Maj+Tab imbriquent un élément de liste. Retour arrière au début d'un titre le rend texte.`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Collage :`}),` le schéma range chaque bloc collé. Une image collée disparaît : une image vient de la médiathèque, dans `,(0,c.jsx)(t.code,{children:`media/`}),`.`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Blocs hors de DSDS :`}),` onglets, colonnes, encadrés de couleur, aperçu Figma. Un tel bloc est un type de section à espace de noms, comme `,(0,c.jsx)(t.code,{children:`dev.unicorne.callout`}),`. Le site l'affiche. La commande, le serveur MCP et les autres outils DSDS l'ignorent. Chacun se décide à part.`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Mise en page :`}),` la page est une colonne de blocs. Aucun bloc ne se place à côté d'un autre.`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Marques :`}),` une marque ajoute, remplace ou retire un type de bloc par son nom, comme une commande de `,(0,c.jsx)(t.code,{children:`createCli()`}),`.`]}),`
`]}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`ce-que-léditeur-montre`,children:`Ce que l'éditeur montre`}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Document`}),(0,c.jsx)(`th`,{children:`Modifiable`}),(0,c.jsx)(`th`,{children:`Gardé tel quel`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Composant`}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`name`}),`, `,(0,c.jsx)(t.code,{children:`description`}),`, `,(0,c.jsx)(t.code,{children:`metadata.group`}),`, les blocs, la description de chaque trait et de
chaque valeur`]})}),(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`checks`}),`, `,(0,c.jsx)(t.code,{children:`checkedBy`}),`, `,(0,c.jsx)(t.code,{children:`$extensions`}),`, `,(0,c.jsx)(t.code,{children:`refs`}),`, `,(0,c.jsx)(t.code,{children:`sourceFiles`}),`, `,(0,c.jsx)(t.code,{children:`specs`}),`, l'`,(0,c.jsx)(t.code,{children:`id`}),` d'un trait et
d'une valeur`]})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Page`}),(0,c.jsx)(`td`,{children:`Tout : titre, blocs, images, exemples`}),(0,c.jsx)(`td`,{children:(0,c.jsx)(t.code,{children:`$extensions`})})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Token`}),(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`description`}),`, `,(0,c.jsx)(t.code,{children:`metadata.group`}),`, les blocs, `,(0,c.jsx)(t.code,{children:`combos`})]}),(0,c.jsxs)(`td`,{children:[(0,c.jsx)(t.code,{children:`id`}),`, `,(0,c.jsx)(t.code,{children:`source`}),`, `,(0,c.jsx)(t.code,{children:`tokenType`}),` : les sources DTCG les donnent`]})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`Navigation`}),(0,c.jsx)(`td`,{children:`L'arbre : ajouter, retirer, déplacer, choisir une page`}),(0,c.jsx)(`td`,{})]})]})]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Une règle que `,(0,c.jsx)(t.code,{children:`check`}),` vérifie porte un badge. Son énoncé se modifie, ses `,(0,c.jsx)(t.code,{children:`checks`}),` non.`]}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`interface-et-aperçu`,children:`Interface et aperçu`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`L'éditeur est construit avec les composants du design system, sous son préfixe et son thème. L'éditeur d'ACME montre des balises `,(0,c.jsx)(t.code,{children:`acme-`}),`.`]}),`
`,(0,c.jsx)(t.li,{children:`L'aperçu est à côté des blocs. Le rendu du site le dessine dans le navigateur : il n'existe aucun second gabarit.`}),`
`,(0,c.jsx)(t.li,{children:`L'aperçu bascule entre clair et sombre, et entre LTR et RTL, comme le bloc d'exemple (D4).`}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`check`}),` souligne une erreur dans un fragment HTML pendant la saisie. Le schéma DSDS valide le document avant l'enregistrement.`]}),`
`,(0,c.jsx)(t.li,{children:`La PR a aussi son aperçu du site, construit par la CI.`}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`enregistrement-dans-git`,children:`Enregistrement dans git`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Le navigateur appelle l'API de GitHub Enterprise avec le jeton du designer. Ses droits sont ceux du dépôt.`}),`
`,(0,c.jsx)(t.li,{children:`Une GitHub App, installée sur GitHub Enterprise, donne ce jeton. Un service de la DSI échange le code OAuth contre le jeton. Il ne stocke aucun contenu.`}),`
`,(0,c.jsxs)(t.li,{children:[`L'éditeur reprend le chemin de Sveltia, qui fonctionne à la DSI : la connexion par le SSO de GitHub Enterprise, le même service d'échange, et `,(0,c.jsx)(t.code,{children:`createCommitOnBranch`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Une modification ouvre une branche `,(0,c.jsx)(t.code,{children:`docs/<id du document>`}),` et une PR. Chaque enregistrement ajoute un commit à cette branche.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Un commit contient tous les fichiers de l'enregistrement : le document et ses `,(0,c.jsx)(t.code,{children:`media/`}),`.`]}),`
`,(0,c.jsx)(t.li,{children:`Les PR ouvertes par l'éditeur forment la liste des brouillons. L'éditeur affiche leur relecture et leur CI.`}),`
`,(0,c.jsxs)(t.li,{children:[`L'éditeur réécrit le YAML par l'API `,(0,c.jsx)(t.code,{children:`Document`}),` de la bibliothèque `,(0,c.jsx)(t.code,{children:`yaml`}),`. Il change les seuls nœuds modifiés : l'ordre, les lignes longues et les commentaires restent.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`dsds-format --check`}),` passe sur chaque fichier écrit.`]}),`
`,(0,c.jsx)(t.li,{children:`L'éditeur garde le SHA de chaque fichier lu. Si la branche de base change ce fichier, il le signale et recharge le document. Il ne fusionne rien seul.`}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`CODEOWNERS`}),` demande la relecture d'un développeur et d'un designer, comme le prévoit l'`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0016-api-partag%C3%A9e-entre-le-code-et-figma--docs`,children:`ADR 0016`}),`.`]}),`
`,(0,c.jsx)(t.li,{children:`Un agent est un second chemin : il écrit le document à la demande du designer, et ouvre la PR.`}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`jalons`,children:`Jalons`}),`
`,(0,c.jsxs)(t.ol,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Premier jalon :`}),` ouvrir une page libre ou le document d'un composant ; insérer, modifier, déplacer et retirer un bloc ; voir l'aperçu ; ouvrir la PR. Sur `,(0,c.jsx)(t.code,{children:`main`}),`, sans image.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Deuxième jalon :`}),` créer une page et la placer dans la navigation ; les images et les exemples ; les tableaux.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Troisième jalon :`}),` les branches de maintenance (D12) et les blocs d'une marque.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d10--marques`,children:`D10 — Marques`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Le site d'ACME montre les règles du socle sous ses balises, en lecture seule. Son éditeur modifie les seuls documents d'ACME.`}),`
`,(0,c.jsx)(t.li,{children:`Changer une règle du socle demande une PR sur le socle.`}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`DocsLayer`}),` retire ou remplace une règle du socle par son `,(0,c.jsx)(t.code,{children:`id`}),` DSDS. Une règle que retire une marque porte un `,(0,c.jsx)(t.code,{children:`id`}),` écrit : un `,(0,c.jsx)(t.code,{children:`id`}),` dérivé de l'énoncé change avec lui.`]}),`
`,(0,c.jsxs)(t.li,{children:[`La navigation d'une marque est la sienne. Elle reprend une page du socle par son `,(0,c.jsx)(t.code,{children:`id`}),`, sous les balises de la marque.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d11--dépôt-et-package`,children:`D11 — Dépôt et package`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option A — Un dépôt pour le site.`}),` `,(0,c.jsx)(t.code,{children:`@unicorne/catalog`}),` se publie alors avec des versions, pour que le site le lise.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[`Option B — `,(0,c.jsx)(t.code,{children:`packages/site`}),`, dans ce dépôt`]}),`, comme `,(0,c.jsx)(t.code,{children:`packages/cli`}),` et `,(0,c.jsx)(t.code,{children:`packages/mcp`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:(0,c.jsx)(t.strong,{children:`Décision : B.`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Le site lit le modèle de `,(0,c.jsx)(t.code,{children:`@unicorne/catalog`}),`, et ce modèle change avec lui. Le socle n'a pas de versions (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0001-architecture-multi-marque--docs`,children:`ADR 0001`}),`).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`npm run example`}),` construit le site d'ACME depuis les archives du socle. Le test de fuite y vérifie qu'aucune page ne nomme le socle.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Le contenu ne change pas de place : les documents DSDS restent dans `,(0,c.jsx)(t.code,{children:`@unicorne/components`}),`, ceux d'une marque dans son dépôt.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d12--versions-de-la-documentation`,children:`D12 — Versions de la documentation`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option A — Le site montre la seule dernière version.`}),` Une application sur une version plus ancienne lit des règles qui ne la concernent pas.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option B — Le CMS ou l'éditeur gère les versions.`}),` Aucun CMS git ne le fait, et les documents se recopieraient par version.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option C — Une version du site par version publiée de la marque`}),`, construite depuis son tag git.`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:(0,c.jsx)(t.strong,{children:`Décision : C.`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Un document DSDS vit à côté de son composant. Le tag d'une version de la marque contient donc sa documentation.`}),`
`,(0,c.jsxs)(t.li,{children:[`Le site se construit pour chaque version publiée, et pour `,(0,c.jsx)(t.code,{children:`main`}),` sous le nom `,(0,c.jsx)(t.code,{children:`next`}),`. Chaque version a son chemin : `,(0,c.jsx)(t.code,{children:`/2.3/`}),`, `,(0,c.jsx)(t.code,{children:`/next/`}),`.`]}),`
`,(0,c.jsx)(t.li,{children:`Un sélecteur de version garde la page ouverte. Une page absente d'une version mène à l'accueil de cette version.`}),`
`,(0,c.jsxs)(t.li,{children:[`L'éditeur modifie `,(0,c.jsx)(t.code,{children:`main`}),` : la prochaine version.`]}),`
`,(0,c.jsx)(t.li,{children:`Une correction d'une version publiée va sur sa branche de maintenance. L'éditeur liste ces branches par un préfixe, et sa PR vise cette branche.`}),`
`,(0,c.jsxs)(t.li,{children:[`Le socle n'a pas de versions (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0001-architecture-multi-marque--docs`,children:`ADR 0001`}),`). Les versions sont celles de chaque marque.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`mise-en-œuvre-du-5-décembre-2026--le-site-en-lecture-seule`,children:`Mise en œuvre du 5 décembre 2026 : le site en lecture seule`}),`
`,(0,c.jsxs)(t.p,{children:[`Le site existe en lecture seule. Le guide `,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-guides-publier-le-site-de-documentation--docs`,children:`Publier le site de documentation`}),` et la `,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-r%C3%A9f%C3%A9rence-site-de-documentation--docs`,children:`référence du site`}),` le décrivent.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Package :`}),` `,(0,c.jsx)(t.code,{children:`@unicorne/site`}),` : `,(0,c.jsx)(t.code,{children:`createSite()`}),`, `,(0,c.jsx)(t.code,{children:`runSite()`}),`, `,(0,c.jsx)(t.code,{children:`unicorne-site`}),` et `,(0,c.jsx)(t.code,{children:`npm run site`}),` (D2, D11). Ses gabarits sont des templates Lit sans API de Node : l'aperçu de l'éditeur peut les rendre dans le navigateur.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Rendu :`}),` Vite charge les composants de la marque dans Node, Lit SSR rend chaque page, et chaque composant s'hydrate dans le navigateur (D8).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Pages :`}),` les composants par groupe, une page par composant, une par famille de tokens sémantiques, les icônes avec leur recherche, et les pages éditoriales (D2, D6, D7).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Navigation :`}),` `,(0,c.jsx)(t.code,{children:`navigation.yaml`}),`, dans le socle et dans ACME (D3).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Exemples :`}),` un fragment HTML par exemple, rendu avec les composants de la marque, avec son code (D5). Un test vérifie chaque exemple du socle par `,(0,c.jsx)(t.code,{children:`check`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Modèle :`}),` `,(0,c.jsx)(t.code,{children:`@unicorne/catalog`}),` porte les pages éditoriales, les exemples, le texte libre et le groupe de chaque composant. `,(0,c.jsx)(t.code,{children:`extendDocs()`}),` les écrit sous les balises de la marque, et une page de la marque remplace celle du socle de même `,(0,c.jsx)(t.code,{children:`id`}),` (D10).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Documents DSDS :`}),` un `,(0,c.jsx)(t.code,{children:`metadata.group`}),` pour chaque composant, des exemples pour `,(0,c.jsx)(t.code,{children:`button`}),`, `,(0,c.jsx)(t.code,{children:`alert`}),`, `,(0,c.jsx)(t.code,{children:`badge`}),` et `,(0,c.jsx)(t.code,{children:`text-field`}),`, deux pages du socle et une page d'ACME.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`ACME :`}),` `,(0,c.jsx)(t.code,{children:`acme-site`}),`, sa navigation et sa page. `,(0,c.jsx)(t.code,{children:`npm run example`}),` construit son site et le teste : hydratation sans erreur, axe, balises d'ACME seulement, aucun nom du socle, liens. Le test passe dans Chromium, Firefox et WebKit.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Correction :`}),` `,(0,c.jsx)(t.code,{children:`side-nav-item`}),` lisait ses enfants dans son premier rendu. Un groupe rendu par le serveur restait un lien après l'hydratation. Le groupe est un état lu après le premier rendu, et `,(0,c.jsx)(t.code,{children:`ssr.test.ts`}),` le vérifie.`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:`Ce que le site ne fait pas encore :`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`le panneau de propriétés, l'éditeur de code et les bascules de thème et de direction d'un exemple (D4) ;`}),`
`,(0,c.jsx)(t.li,{children:`la recherche par Pagefind (D2) ;`}),`
`,(0,c.jsx)(t.li,{children:`les versions et leur sélecteur (D12) ;`}),`
`,(0,c.jsx)(t.li,{children:`les pages éditoriales dans la commande et le serveur MCP (D1) ;`}),`
`,(0,c.jsx)(t.li,{children:`le job de documentation et l'aperçu par PR dans la CI.`}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`mise-en-œuvre-du-5-décembre-2026--le-premier-jalon-de-léditeur`,children:`Mise en œuvre du 5 décembre 2026 : le premier jalon de l'éditeur`}),`
`,(0,c.jsx)(t.p,{children:`L'éditeur existe, au premier jalon de la D9. Le guide et la référence du site le décrivent.`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Page :`}),` `,(0,c.jsx)(t.code,{children:`editeur/`}),`, quand le site a un dépôt : `,(0,c.jsx)(t.code,{children:`--repository`}),` de la commande, ou l'option `,(0,c.jsx)(t.code,{children:`editor`}),` de `,(0,c.jsx)(t.code,{children:`createSite()`}),`. Le site écrit `,(0,c.jsx)(t.code,{children:`editeur/editor.json`}),` : les documents que l'éditeur ouvre, et la documentation de l'aperçu.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Documents :`}),` les pages et les documents de composant que contient le dépôt. Un document d'un package installé, celui du socle pour une marque, n'y est pas (D10).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Surface :`}),` ProseMirror, sur tout le document. Les titres, le texte, les listes, les citations, le code, les groupes de règles et les règles s'insèrent, se modifient, se déplacent et se retirent. Le menu `,(0,c.jsx)(t.code,{children:`/`}),`, la poignée, Alt+Flèche, Tab et le retour arrière sur un titre fonctionnent comme dans le spike.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Gardé tel quel :`}),` les images, les exemples et une section `,(0,c.jsx)(t.code,{children:`steps`}),` ou `,(0,c.jsx)(t.code,{children:`definitions`}),` se déplacent et se retirent, sans s'éditer. Un texte que l'éditeur ne réécrirait pas à l'identique, comme un tableau, reste un bloc gardé tel quel.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Contrôles :`}),` le titre, le groupe, le choix du document, le niveau d'une règle, les boutons et les messages sont les composants de la marque. Une règle vérifiée par `,(0,c.jsx)(t.code,{children:`check`}),` porte un badge.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Aperçu :`}),` les gabarits du site, rendus dans le navigateur depuis l'entrée modifiée. Les fragments des exemples et les images viennent de la branche du document.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Blocs à corriger :`}),` surlignés et listés. L'enregistrement attend leur correction.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`YAML :`}),` l'API `,(0,c.jsx)(t.code,{children:`Document`}),` de `,(0,c.jsx)(t.code,{children:`yaml`}),` ne change que les nœuds modifiés. Un test relit chaque document du socle et d'ACME sans édition : tous reviennent à l'identique. Une phrase modifiée change une ligne, et `,(0,c.jsx)(t.code,{children:`dsds-validate`}),` et `,(0,c.jsx)(t.code,{children:`dsds-format --check`}),` acceptent les documents modifiés.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Connexion :`}),` le service d'échange OAuth de Sveltia (`,(0,c.jsx)(t.code,{children:`--auth`}),`), par le protocole de Decap et de Sveltia, ou un jeton d'accès.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Enregistrement :`}),` la branche `,(0,c.jsx)(t.code,{children:`docs/<id>`}),` s'ouvre au premier enregistrement, avec sa PR. Chaque enregistrement y ajoute un commit par `,(0,c.jsx)(t.code,{children:`createCommitOnBranch`}),`. Si le fichier a changé depuis sa lecture, l'éditeur le dit et recharge le document.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Tests :`}),` un GitHub en mémoire, `,(0,c.jsx)(t.code,{children:`@unicorne/site/testing`}),`, répond aux appels de l'éditeur. Un test dans Chromium couvre la connexion, la saisie, le menu `,(0,c.jsx)(t.code,{children:`/`}),`, Alt+Flèche, le niveau, le groupe, les blocs à corriger, le conflit et axe. Le test du site d'ACME propose une modification de sa page dans les trois moteurs.`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:`Ce que l'éditeur ne fait pas encore :`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`créer une page et la placer dans la navigation, éditer une image ou un exemple, les tableaux (deuxième jalon) ;`}),`
`,(0,c.jsx)(t.li,{children:`la description des traits d'un composant, et les entrées des tokens ;`}),`
`,(0,c.jsxs)(t.li,{children:[`les bascules de thème et de direction de l'aperçu, et `,(0,c.jsx)(t.code,{children:`check`}),` sur un fragment pendant la saisie ;`]}),`
`,(0,c.jsx)(t.li,{children:`la liste des brouillons de toutes les PR, leur relecture et leur CI ;`}),`
`,(0,c.jsx)(t.li,{children:`la validation par le schéma DSDS dans le navigateur : la CI de la PR la fait ;`}),`
`,(0,c.jsx)(t.li,{children:`les blocs d'une marque, et les branches de maintenance (troisième jalon).`}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`mise-en-œuvre-du-5-décembre-2026--le-deuxième-jalon-de-léditeur`,children:`Mise en œuvre du 5 décembre 2026 : le deuxième jalon de l'éditeur`}),`
`,(0,c.jsxs)(t.p,{children:[`L'éditeur a son deuxième jalon de la D9. La `,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-r%C3%A9f%C3%A9rence-site-de-documentation--docs`,children:`référence du site`}),` le décrit.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Nouvelle page :`}),` un titre et une place dans la navigation. Son `,(0,c.jsx)(t.code,{children:`id`}),` vient du titre. Le premier enregistrement écrit la page dans `,(0,c.jsx)(t.code,{children:`pages/`}),`, sa ligne dans les `,(0,c.jsx)(t.code,{children:`refs`}),` du document racine et son entrée dans `,(0,c.jsx)(t.code,{children:`navigation.yaml`}),`, en un commit (D3).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Brouillons de pages :`}),` une page qui n'existe que sur sa branche `,(0,c.jsx)(t.code,{children:`docs/<id>`}),` figure dans la liste des documents.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Navigation :`}),` un document de l'éditeur. Chaque entrée change de type, de page, de libellé ou d'adresse, monte, descend, s'imbrique ou se retire. L'éditeur refuse ce que la construction du site refuse. L'aperçu montre l'en-tête et la navigation latérale.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Tableaux :`}),` un tableau GFM, édité par `,(0,c.jsx)(t.code,{children:`prosemirror-tables`}),` : une ligne d'en-tête, des cellules d'une ligne, Tab et Entrée pour passer d'une cellule à l'autre, des boutons pour les lignes et les colonnes. Un tableau aux colonnes alignées par des espaces reste un bloc gardé tel quel.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Images :`}),` une image de `,(0,c.jsx)(t.code,{children:`media/`}),`, ou une image ajoutée depuis le disque, de 1 Mo au plus. Son texte alternatif s'écrit dans le bloc. Le commit du document contient l'image.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Exemples :`}),` le titre, ce que montre l'exemple, et le code HTML de son fragment. Un nouvel exemple crée son fragment : `,(0,c.jsx)(t.code,{children:`examples/`}),` pour un composant, `,(0,c.jsx)(t.code,{children:`media/`}),` pour une page.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[(0,c.jsx)(t.code,{children:`check`}),` dans le navigateur :`]}),` `,(0,c.jsx)(t.code,{children:`@unicorne/catalog/check`}),` vérifie un fragment pendant la saisie. La lecture des manifests, dans Node, est dans `,(0,c.jsx)(t.code,{children:`manifests.ts`}),`. Un exemple sans code, ou que `,(0,c.jsx)(t.code,{children:`check`}),` refuse, attend sa correction. Le CSS n'est pas vérifié : l'éditeur n'a pas les tokens.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Aperçu :`}),` il bascule entre clair et sombre, et entre LTR et RTL.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Enregistrement :`}),` un commit contient tous les fichiers changés. L'éditeur vérifie le SHA de chacun avant d'écrire.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`YAML :`}),` le commentaire de tête de `,(0,c.jsx)(t.code,{children:`navigation.yaml`}),` reste en tête quand sa première entrée change de place.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Tests :`}),` 14 tests dans Chromium, dont le tableau, l'image, l'exemple, la nouvelle page, le brouillon d'une page, la navigation et l'aperçu. Le test du site d'ACME crée une page.`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:`Ce que l'éditeur ne fait pas encore :`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`la description des traits d'un composant, et les entrées des tokens ;`}),`
`,(0,c.jsxs)(t.li,{children:[`les règles de `,(0,c.jsx)(t.code,{children:`check`}),` d'une marque sur un fragment : celles du socle seulement ;`]}),`
`,(0,c.jsx)(t.li,{children:`la liste des brouillons de toutes les PR, leur relecture et leur CI ;`}),`
`,(0,c.jsx)(t.li,{children:`la validation par le schéma DSDS dans le navigateur : la CI de la PR la fait ;`}),`
`,(0,c.jsx)(t.li,{children:`l'alignement des colonnes d'un tableau : l'éditeur garde celui du document ;`}),`
`,(0,c.jsx)(t.li,{children:`les blocs d'une marque, et les branches de maintenance (troisième jalon).`}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`mise-en-œuvre-du-5-décembre-2026--le-troisième-jalon-de-léditeur`,children:`Mise en œuvre du 5 décembre 2026 : le troisième jalon de l'éditeur`}),`
`,(0,c.jsxs)(t.p,{children:[`L'éditeur a son troisième jalon de la D9. La `,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-r%C3%A9f%C3%A9rence-site-de-documentation--docs`,children:`référence du site`}),` le décrit.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Blocs hors de DSDS :`}),` une section d'un `,(0,c.jsx)(t.code,{children:`kind`}),` à espace de noms, que le site dessine et que l'éditeur édite par ses champs. Ses valeurs sont le premier élément de ses `,(0,c.jsx)(t.code,{children:`items`}),`. Le modèle de `,(0,c.jsx)(t.code,{children:`@unicorne/catalog`}),` la garde telle quelle (`,(0,c.jsx)(t.code,{children:`kind: "block"`}),`) : la commande et le serveur MCP l'ignorent.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Bloc du socle :`}),` l'encadré, `,(0,c.jsx)(t.code,{children:`dev.unicorne.callout`}),`, dessiné par `,(0,c.jsx)(t.code,{children:`notice`}),`. Une `,(0,c.jsx)(t.code,{children:`alert`}),` est une live region : un encadré présent au chargement se lit comme du contenu. La fondation « Principes de la couleur » en a un.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Blocs d'une marque :`}),` un module de l'option `,(0,c.jsx)(t.code,{children:`blocks`}),` de `,(0,c.jsx)(t.code,{children:`createSite()`}),` exporte `,(0,c.jsx)(t.code,{children:`blocks`}),`. Une marque ajoute un bloc, remplace un bloc du socle par son nom, ou le retire avec `,(0,c.jsx)(t.code,{children:`null`}),`. Le site charge ce module dans Node, l'éditeur dans le navigateur. Les blocs de DSDS, titres, règles, tableaux, restent ceux du socle.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Champs :`}),` un bloc déclare ses champs, `,(0,c.jsx)(t.code,{children:`text`}),`, `,(0,c.jsx)(t.code,{children:`markdown`}),` ou `,(0,c.jsx)(t.code,{children:`choice`}),`, comme un composant d'éditeur de Decap CMS. L'éditeur les dessine par `,(0,c.jsx)(t.code,{children:`text-field`}),`, `,(0,c.jsx)(t.code,{children:`textarea`}),` et `,(0,c.jsx)(t.code,{children:`select`}),`. Une marque n'écrit ni vue ProseMirror ni CSS de l'éditeur.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Rendu :`}),` le template d'un bloc reçoit le `,(0,c.jsx)(t.code,{children:`html`}),` statique de Lit, la balise de chaque composant et le rendu du Markdown. Le module d'une marque n'importe que des types.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Pages seulement :`}),` un bloc s'écrit dans une page. La page d'un composant suit son API, et l'éditeur n'offre aucun bloc dans son document.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`ACME :`}),` `,(0,c.jsx)(t.code,{children:`acme.highlight`}),`, une mise en avant dessinée par `,(0,c.jsx)(t.code,{children:`acme-card`}),`, dans sa page « Présenter une offre ».`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Branches de maintenance (D12) :`}),` l'option `,(0,c.jsx)(t.code,{children:`editor.maintenance`}),`, ou `,(0,c.jsx)(t.code,{children:`--maintenance release/`}),`, donne le préfixe des branches. Le champ « Version » liste la prochaine version et ces branches. Une correction part de sa branche, sur `,(0,c.jsx)(t.code,{children:`docs/<id>--<branche>`}),`, et sa PR la vise. Un `,(0,c.jsx)(t.code,{children:`id`}),` DSDS n'a pas de `,(0,c.jsx)(t.code,{children:`--`}),` : les deux brouillons d'un document ne se mêlent pas.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Nouvelle page :`}),` dans la prochaine version seulement. Une branche de maintenance n'en crée pas.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Tests :`}),` 17 tests dans Chromium, dont l'encadré, les blocs d'une marque et la correction d'une version. Le test du site d'ACME vérifie sa carte et le menu `,(0,c.jsx)(t.code,{children:`/`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:`Ce que l'éditeur ne fait pas encore :`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`un bloc de plusieurs éléments, comme des onglets : un bloc a un seul élément ;`}),`
`,(0,c.jsx)(t.li,{children:`l'aperçu d'une branche de maintenance avec les composants de sa version : il prend ceux du site construit ;`}),`
`,(0,c.jsx)(t.li,{children:`la construction du site par version publiée et son sélecteur de version (D12) ;`}),`
`,(0,c.jsxs)(t.li,{children:[`les points restés ouverts au deuxième jalon : les traits et les tokens, les règles de `,(0,c.jsx)(t.code,{children:`check`}),` d'une marque, la liste des brouillons, le schéma DSDS dans le navigateur, l'alignement des colonnes.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`mise-en-œuvre-du-5-décembre-2026--les-versions-du-site`,children:`Mise en œuvre du 5 décembre 2026 : les versions du site`}),`
`,(0,c.jsxs)(t.p,{children:[`Le site a ses versions, comme le décide la D12. La `,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-r%C3%A9f%C3%A9rence-site-de-documentation--docs`,children:`référence du site`}),` les décrit.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Une version, un dossier :`}),` `,(0,c.jsx)(t.code,{children:`--version 2.3`}),` construit le site sous `,(0,c.jsx)(t.code,{children:`<base>2.3/`}),`. La version de la branche principale s'appelle `,(0,c.jsx)(t.code,{children:`next`}),`, et seule elle porte l'éditeur.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`La racine :`}),` la commande `,(0,c.jsx)(t.code,{children:`versions`}),` lit les dossiers construits et écrit `,(0,c.jsx)(t.code,{children:`versions.json`}),`, comme mike pour MkDocs. `,(0,c.jsx)(t.code,{children:`index.html`}),` mène à la dernière version publiée. La liste vient des dossiers : une version ajoutée ne reconstruit pas les autres.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Le choix d'une version :`}),` un `,(0,c.jsx)(t.code,{children:`select`}),` du design system, dans l'en-tête. Le site rendu connaît sa seule version ; le script de la page lit les autres dans `,(0,c.jsx)(t.code,{children:`versions.json`}),`. Un site construit avant une version plus récente la liste donc aussi.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Une page absente :`}),` le choix d'une version demande la page par `,(0,c.jsx)(t.code,{children:`HEAD`}),`, et mène à l'accueil de la version quand elle manque. Un lien direct passe par `,(0,c.jsx)(t.code,{children:`404.html`}),`, que l'hébergeur sert pour un chemin absent.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Bandeaux :`}),` `,(0,c.jsx)(t.code,{children:`next`}),` dit qu'elle décrit la prochaine version. Une version plus ancienne que la dernière le dit aussi, avec un lien vers la dernière, comme Docusaurus. Les deux sont des `,(0,c.jsx)(t.code,{children:`notice`}),` du design system, dans le slot `,(0,c.jsx)(t.code,{children:`banner`}),` de `,(0,c.jsx)(t.code,{children:`page`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Construction depuis un tag :`}),` le guide construit chaque version dans un worktree de son tag, avec son propre code. Le socle n'impose ni CI ni hébergeur : l'hébergement reste une question ouverte.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`ACME :`}),` son site se construit en deux versions, `,(0,c.jsx)(t.code,{children:`next`}),` et `,(0,c.jsx)(t.code,{children:`1.0`}),`. Son test vérifie la racine, le choix d'une version, une page absente et les bandeaux.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`mise-en-œuvre-du-6-décembre-2026--léditeur-sur-le-poste`,children:`Mise en œuvre du 6 décembre 2026 : l'éditeur sur le poste`}),`
`,(0,c.jsxs)(t.p,{children:[`Sur le poste de son auteur, l'éditeur modifie les fichiers du dépôt sans connexion, comme le `,(0,c.jsx)(t.code,{children:`local_backend`}),` de Decap CMS.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[`La commande `,(0,c.jsx)(t.code,{children:`dev`}),` :`]}),` elle construit le site, le sert sur `,(0,c.jsx)(t.code,{children:`localhost`}),`, puis le reconstruit après chaque enregistrement. Son éditeur lit et écrit les fichiers par une API du serveur, `,(0,c.jsx)(t.code,{children:`/__unicorne/files`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[(0,c.jsx)(t.code,{children:`LocalRepository`}),` :`]}),` l'éditeur garde son modèle. Le dépôt local répond comme GitHub, avec une seule branche, l'arbre de travail. Un enregistrement écrit les fichiers, sans branche ni PR : git les commite.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Sécurité :`}),` le serveur écoute `,(0,c.jsx)(t.code,{children:`localhost`}),` seulement. Il refuse un autre hôte (DNS rebinding), une écriture d'une autre origine ou sans corps JSON, et un chemin hors du dépôt, dans `,(0,c.jsx)(t.code,{children:`.git`}),` ou `,(0,c.jsx)(t.code,{children:`node_modules`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`« Modifier cette page » :`}),` chaque page dont l'éditeur ouvre le document porte ce lien, en ligne comme sur le poste. L'éditeur ouvre le document après la connexion.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Sans service OAuth :`}),` le formulaire du jeton est ouvert, et il dit les droits du jeton.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Menu du bloc :`}),` le seul menu `,(0,c.jsx)(t.code,{children:`/`}),` ne se découvre pas. À côté du bloc survolé, `,(0,c.jsx)(t.code,{children:`+`}),` ajoute un bloc et ouvre le menu `,(0,c.jsx)(t.code,{children:`/`}),`. `,(0,c.jsx)(t.code,{children:`⋮⋮`}),` glisse le bloc, ou ouvre ses actions : Monter, Descendre, Dupliquer, Supprimer, et « Transformer en », comme le « Turn into » de Notion. Notion, BlockNote et Gutenberg ont ces deux boutons.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Transformer en :`}),` un groupe du menu, et non un sous-menu : il s'atteint aux flèches, sans autre geste. Ses éléments sont des `,(0,c.jsx)(t.code,{children:`menuitemradio`}),`, le type du bloc coché. Un texte, un titre, une liste, une citation ou du code se transforme ; une règle, un tableau ou une image, non.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Glisser :`}),` par les Pointer Events. Un `,(0,c.jsx)(t.code,{children:`<button>`}),` ne commence pas de glisser HTML, et un doigt glisse aussi. Le bloc change de place parmi ses voisins.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Barre de mise en forme :`}),` au-dessus du texte sélectionné, comme dans Notion et BlockNote : Gras, Italique, Code, Lien. Le Markdown de DSDS n'a ni souligné ni barré. La barre est le `,(0,c.jsx)(t.code,{children:`toolbar`}),` du design system, ses boutons des `,(0,c.jsx)(t.code,{children:`toggle-button`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Clavier :`}),` Alt+F10 atteint la barre, comme dans Gutenberg, TinyMCE et CKEditor. Échap revient au texte. Ctrl+K ouvre l'adresse du lien, sous la barre : un champ de texte n'entre pas dans un `,(0,c.jsx)(t.code,{children:`toolbar`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`acceptation-du-6-décembre-2026`,children:`Acceptation du 6 décembre 2026`}),`
`,(0,c.jsx)(t.p,{children:`L'ADR est accepté : chaque décision, de D1 à D12, est construite et testée.`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Lire :`}),` un site par design system, à ses couleurs, avec ses composants, ses tokens, ses icônes, ses pages et sa navigation (D1 à D8).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Écrire :`}),` l'éditeur à blocs, ses trois jalons, son menu de bloc et sa barre de mise en forme (D9). Une modification devient une PR en ligne, et un fichier du dépôt sur le poste.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Marques et versions :`}),` les pages et les blocs d'une marque (D10), un dossier par version et les branches de maintenance (D12).`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:`Deux questions ouvertes sont tranchées par la mise en œuvre :`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Images :`}),` une limite de poids, 1 Mo par image, sans Git LFS. L'éditeur refuse une image plus lourde (`,(0,c.jsx)(t.code,{children:`MAX_IMAGE_BYTES`}),`).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Icônes :`}),` chaque icône a ses mots-clés, ses catégories et ses alias (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0044-ic%C3%B4nes-dans-les-outils-de-documentation--docs`,children:`ADR 0044`}),`, `,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0049-alias-d-ic%C3%B4nes--docs`,children:`ADR 0049`}),`). La recherche du site les lit.`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:`Les suites de l'éditeur se décident une à une, au premier besoin d'une marque :`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`la description des traits d'un composant, et les entrées des tokens ;`}),`
`,(0,c.jsxs)(t.li,{children:[`les règles de `,(0,c.jsx)(t.code,{children:`check`}),` d'une marque sur un fragment ;`]}),`
`,(0,c.jsx)(t.li,{children:`la liste des brouillons de toutes les PR ;`}),`
`,(0,c.jsx)(t.li,{children:`la validation par le schéma DSDS dans le navigateur ;`}),`
`,(0,c.jsx)(t.li,{children:`l'alignement des colonnes d'un tableau ;`}),`
`,(0,c.jsx)(t.li,{children:`un bloc de plusieurs éléments, comme des onglets ;`}),`
`,(0,c.jsx)(t.li,{children:`l'aperçu d'une branche de maintenance avec les composants de sa version.`}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[`Trois conséquences attendent l'infrastructure de la DSI : la GitHub App et le service d'échange OAuth, le job de documentation et l'aperçu par PR, et le `,(0,c.jsx)(t.code,{children:`CODEOWNERS`}),` des documents.`]}),`
`,(0,c.jsx)(t.p,{children:`L'hébergement est tranché le même jour : GitHub Pages.`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Le site :`}),` un dossier statique et son `,(0,c.jsx)(t.code,{children:`404.html`}),`, que Pages sert. `,(0,c.jsx)(t.code,{children:`--base`}),` donne le chemin du dépôt : `,(0,c.jsx)(t.code,{children:`/<dépôt>/`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Les versions :`}),` un déploiement de Pages remplace tout le site. Les dossiers des versions vivent donc dans une branche publiée, comme `,(0,c.jsx)(t.code,{children:`gh-pages`}),` pour mike. Chaque construction y ajoute ou remplace le sien, puis `,(0,c.jsx)(t.code,{children:`versions`}),` réécrit la racine.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`La lecture :`}),` un site publié en privé ne s'ouvre qu'avec le droit de lire le dépôt, sur GitHub Enterprise Cloud.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Le Storybook :`}),` dans le dossier de chaque version, `,(0,c.jsx)(t.code,{children:`storybook/`}),`, construit depuis le même tag que le site. Le lien `,(0,c.jsx)(t.code,{children:`storybook/`}),` de la navigation part de la racine de la version. Un Storybook pèse environ 14 Mo, et un site de Pages 1 Go au plus.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Le workflow :`}),` `,(0,c.jsx)(t.code,{children:`publish-site.yml`}),`, réutilisable, construit le site et son Storybook, puis les publie dans la branche. Le socle l'appelle sans versions, une marque avec.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Le service d'échange OAuth :`}),` il ne tourne pas sur Pages, un hébergement statique. Le point d'échange de GitHub demande le secret du client et n'a pas de CORS, même avec PKCE.`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:`Les droits d'écriture sont ceux de GitHub : l'éditeur agit avec le jeton de la personne connectée.`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Écrire :`}),` seule une personne qui a le droit d'écrire dans le dépôt enregistre. Une équipe de rédacteurs reçoit ce droit.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Fusionner :`}),` une règle de branche exige la PR et la relecture sur la branche principale, avec le `,(0,c.jsx)(t.code,{children:`CODEOWNERS`}),` des documents.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Portée du jeton :`}),` la GitHub App est installée sur le seul dépôt du design system. Son jeton n'atteint aucun autre dépôt, quels que soient les droits de la personne.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`mise-en-œuvre-du-6-décembre-2026--la-documentation-publiée-pour-les-outils`,children:`Mise en œuvre du 6 décembre 2026 : la documentation publiée pour les outils`}),`
`,(0,c.jsxs)(t.p,{children:[`Le site corrige un document DSDS sans nouvelle version du package. La commande et le serveur MCP de l'`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0039-outils-de-documentation--docs`,children:`ADR 0039`}),` lisent pourtant la documentation de leur package. Sans plus, une équipe devrait mettre à jour le package pour lire une correction.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[(0,c.jsx)(t.code,{children:`docs.json`}),` :`]}),` chaque version du site publie les données de ses documents DSDS : composants, tokens, icônes et pages. Les règles de `,(0,c.jsx)(t.code,{children:`check`}),` et le code d'import restent dans le package : ce sont des fonctions.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Lecture :`}),` la commande et le serveur lisent le fichier du dossier de leur version, et le posent sur la documentation du package (`,(0,c.jsx)(t.code,{children:`loadPublishedDocs()`}),` de `,(0,c.jsx)(t.code,{children:`@unicorne/catalog`}),`). Le fichier reste une heure en cache, puis l'`,(0,c.jsx)(t.code,{children:`ETag`}),` dit s'il a changé. Hors ligne, le cache, puis le package.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[(0,c.jsx)(t.code,{children:`check`}),` :`]}),` il garde les règles du package. Un résultat de CI ne dépend pas d'une publication du site. `,(0,c.jsx)(t.code,{children:`--published`}),` lit celles du site.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Dossiers :`}),` un dossier est une version mineure : le tag `,(0,c.jsx)(t.code,{children:`v2.3.1`}),` publie `,(0,c.jsx)(t.code,{children:`2.3`}),`. Une correction fusionnée sur `,(0,c.jsx)(t.code,{children:`release/2.3`}),` republie aussi `,(0,c.jsx)(t.code,{children:`2.3`}),` (`,(0,c.jsx)(t.code,{children:`publish-site.yml`}),`). Toutes les équipes en 2.3.x la lisent dans l'heure.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`ACME :`}),` `,(0,c.jsx)(t.code,{children:`acme`}),` et `,(0,c.jsx)(t.code,{children:`acme-mcp`}),` lisent le site d'ACME. Son test publie une correction sur un site local, puis la lit par `,(0,c.jsx)(t.code,{children:`acme show`}),` et `,(0,c.jsx)(t.code,{children:`get_component`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Socle :`}),` `,(0,c.jsx)(t.code,{children:`unicorne`}),` et `,(0,c.jsx)(t.code,{children:`unicorne-mcp`}),` lisent leur package. Le socle n'a pas de versions, et l'adresse de son site dépend du dépôt qui le publie.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`mise-en-œuvre-du-6-décembre-2026--un-contrat-de-données`,children:`Mise en œuvre du 6 décembre 2026 : un contrat de données`}),`
`,(0,c.jsxs)(t.p,{children:[`Deux fichiers qui portent la même documentation divergent, et une copie pour l'éditeur porte les chemins de la machine qui construit le site. La proposition d'architecture cible du site (`,(0,c.jsx)(t.code,{children:`docs/revue-architecture/architecture-cible-du-site.md`}),`) fait de `,(0,c.jsx)(t.code,{children:`docs.json`}),` le seul contrat de données.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Source :`}),` chaque document DSDS d'une page ou d'un composant porte sa `,(0,c.jsx)(t.code,{children:`source`}),` : son package et son chemin dans le package. Elle est la même sur chaque machine. Le chemin de la machine (`,(0,c.jsx)(t.code,{children:`file`}),`) ne quitte pas la construction.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[(0,c.jsx)(t.code,{children:`docs.json`}),` :`]}),` au format 2. Il porte aussi le package du design system et le code d'import de chaque composant (`,(0,c.jsx)(t.code,{children:`imports`}),`). Une image d'exemple garde son URL relative au document.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[(0,c.jsx)(t.code,{children:`editor.json`}),` :`]}),` les réglages de l'éditeur seulement : le dépôt, le dossier de chaque package dans le dépôt, et l'emplacement d'une nouvelle page. L'éditeur lit `,(0,c.jsx)(t.code,{children:`docs.json`}),` de sa version, et trouve chaque document par sa source.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Textes :`}),` `,(0,c.jsx)(t.code,{children:`SiteTexts`}),` ne contient que des chaînes. Un nombre s'écrit `,(0,c.jsx)(t.code,{children:`{count} icône|{count} icônes`}),`, au pluriel de la langue des textes (`,(0,c.jsx)(t.code,{children:`lang`}),`).`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`mise-en-œuvre-du-6-décembre-2026--trois-couches`,children:`Mise en œuvre du 6 décembre 2026 : trois couches`}),`
`,(0,c.jsx)(t.p,{children:`Le package garde un seul nom, et ses sources se rangent par environnement.`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Couches :`}),` `,(0,c.jsx)(t.code,{children:`src/shared/`}),` tourne dans Node et dans le navigateur. `,(0,c.jsx)(t.code,{children:`src/browser/`}),` porte le script des pages et l'éditeur. `,(0,c.jsx)(t.code,{children:`src/node/`}),` porte la déclaration du site, le rendu, la construction, `,(0,c.jsx)(t.code,{children:`dev`}),` et la commande.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Frontières :`}),` chaque couche est un projet TypeScript. `,(0,c.jsx)(t.code,{children:`browser`}),` et `,(0,c.jsx)(t.code,{children:`node`}),` référencent `,(0,c.jsx)(t.code,{children:`shared`}),`, qui ne référence rien. `,(0,c.jsx)(t.code,{children:`tsc -b packages/site`}),` refuse un import d'une couche non référencée, et un module de Node hors de `,(0,c.jsx)(t.code,{children:`node`}),`. `,(0,c.jsx)(t.code,{children:`layers.test.ts`}),` nomme l'import fautif.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[(0,c.jsx)(t.code,{children:`shared`}),` sans DOM :`]}),` un test charge chacun de ses modules dans Node, sans le DOM que le rendu installe. Il importe les types du catalogue par `,(0,c.jsx)(t.code,{children:`@unicorne/catalog/entries`}),`, l'entrée sans Node.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Un dialecte :`}),` `,(0,c.jsx)(t.code,{children:`dsdsMarkdown()`}),` définit le Markdown de DSDS une fois. Le site le rend en HTML, l'éditeur le lit en document ProseMirror.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Entrées :`}),` les noms ne changent pas : `,(0,c.jsx)(t.code,{children:`.`}),` pour Node, `,(0,c.jsx)(t.code,{children:`./blocks`}),` et `,(0,c.jsx)(t.code,{children:`./site.css`}),` partagés, `,(0,c.jsx)(t.code,{children:`./client`}),`, `,(0,c.jsx)(t.code,{children:`./editor`}),` et `,(0,c.jsx)(t.code,{children:`./testing`}),` pour le navigateur.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Sortie :`}),` les pages, `,(0,c.jsx)(t.code,{children:`docs.json`}),` et `,(0,c.jsx)(t.code,{children:`editor.json`}),` sont identiques. Seul l'ordre des modules du script des pages change.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`mise-en-œuvre-du-6-décembre-2026--un-seul-rendu-sur-vite`,children:`Mise en œuvre du 6 décembre 2026 : un seul rendu sur Vite`}),`
`,(0,c.jsxs)(t.p,{children:[`La construction lançait deux serveurs Vite et chargeait le rendu hors de Vite. `,(0,c.jsx)(t.code,{children:`dev`}),` reconstruisait tout le site à chaque enregistrement.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Un renderer :`}),` `,(0,c.jsx)(t.code,{children:`createRenderer()`}),` rend une page à la fois, par sa route. La construction rend chaque route, `,(0,c.jsx)(t.code,{children:`dev`}),` celle d'une requête.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Le module runner :`}),` un serveur Vite charge le rendu, le module de `,(0,c.jsx)(t.code,{children:`components`}),` et les blocs par `,(0,c.jsx)(t.code,{children:`runner.import()`}),`, en un graphe de modules (`,(0,c.jsx)(t.code,{children:`render-server.ts`}),`). Le rendu vient en premier : il installe le DOM de Lit SSR.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`La construction :`}),` Vite construit les scripts des pages, puis ce serveur rend chaque page. Il minifie le CSS des composants, que Vite ne minifie pas quand il sert.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[(0,c.jsx)(t.code,{children:`dev`}),` :`]}),` le même serveur sert les scripts des pages. Un document modifié se relit à la requête suivante. Un module modifié se recharge dans un nouveau registre de custom elements : un nom défini deux fois dans un registre lève une erreur. Les pages ouvertes se rechargent, sauf celle de l'éditeur.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Les sources :`}),` le site du socle passe la config de Vite du monorepo. Il lit les sources des packages, sans `,(0,c.jsx)(t.code,{children:`npm run build`}),`. `,(0,c.jsx)(t.code,{children:`@unicorne/components`}),` donne `,(0,c.jsx)(t.code,{children:`.`}),`, `,(0,c.jsx)(t.code,{children:`./styles.css`}),` et `,(0,c.jsx)(t.code,{children:`./reset.css`}),` sous la condition `,(0,c.jsx)(t.code,{children:`@unicorne/source`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Sortie :`}),` les pages, `,(0,c.jsx)(t.code,{children:`docs.json`}),`, `,(0,c.jsx)(t.code,{children:`editor.json`}),` et les images sont identiques. En `,(0,c.jsx)(t.code,{children:`dev`}),`, une page se rend en 0,3 s, et un onglet ouvert montre un document enregistré 0,5 s après.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`mise-en-œuvre-du-6-décembre-2026--la-déclaration-du-site`,children:`Mise en œuvre du 6 décembre 2026 : la déclaration du site`}),`
`,(0,c.jsxs)(t.p,{children:[`Une marque écrivait un script pour son site, `,(0,c.jsx)(t.code,{children:`bin/acme-site.js`}),`, alors qu'elle a déjà un fichier pour ses outils : `,(0,c.jsx)(t.code,{children:`unicorne.config.ts`}),` (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0054-outils-partag%C3%A9s-avec-les-marques--docs`,children:`ADR 0054`}),`).`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Déclaration :`}),` `,(0,c.jsx)(t.code,{children:`site()`}),` de `,(0,c.jsx)(t.code,{children:`@unicorne/site/config`}),` déclare le site dans `,(0,c.jsx)(t.code,{children:`unicorne.config.ts`}),`. Ce module ajoute la clé `,(0,c.jsx)(t.code,{children:`site`}),` aux réglages de `,(0,c.jsx)(t.code,{children:`@unicorne/config`}),`, qui ne connaît pas le site. Il ne charge aucun autre module.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Chemins :`}),` un chemin commence par `,(0,c.jsx)(t.code,{children:`.`}),`, depuis le dossier de `,(0,c.jsx)(t.code,{children:`unicorne.config.ts`}),`. Une autre chaîne est un nom de package. `,(0,c.jsx)(t.code,{children:`navigation`}),` suit la même règle : le socle lit la navigation que publie `,(0,c.jsx)(t.code,{children:`@unicorne/components`}),`, comme ses composants et sa documentation.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Commande :`}),` `,(0,c.jsx)(t.code,{children:`unicorne-site build`}),`, `,(0,c.jsx)(t.code,{children:`dev`}),` et `,(0,c.jsx)(t.code,{children:`versions`}),` lisent la déclaration du dossier courant. Le socle et chaque marque appellent la même commande. ACME n'a pas de commande de site.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Dépendances :`}),` `,(0,c.jsx)(t.code,{children:`@unicorne/config`}),` est une peer dependency du site. ACME installe le site dans ses `,(0,c.jsx)(t.code,{children:`devDependencies`}),` : une application d'ACME ne l'installe pas.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Workflow :`}),` `,(0,c.jsx)(t.code,{children:`publish-site.yml`}),` appelle `,(0,c.jsx)(t.code,{children:`unicorne-site`}),`. Son entrée `,(0,c.jsx)(t.code,{children:`site`}),` n'existe pas.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Socle :`}),` le `,(0,c.jsx)(t.code,{children:`unicorne.config.ts`}),` de la racine déclare le site du socle. `,(0,c.jsx)(t.code,{children:`tsc`}),` le vérifie.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Sortie :`}),` le site du socle est identique, scripts compris. Une simulation de `,(0,c.jsx)(t.code,{children:`publish-site.yml`}),` sur un dépôt local publie `,(0,c.jsx)(t.code,{children:`next`}),` avec son éditeur, puis `,(0,c.jsx)(t.code,{children:`1.0`}),` par un tag, puis rien de plus par `,(0,c.jsx)(t.code,{children:`release/1.0`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`mise-en-œuvre-du-6-décembre-2026--léditeur-en-couches`,children:`Mise en œuvre du 6 décembre 2026 : l'éditeur en couches`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`site-editor`}),` portait tout l'éditeur, en 1 134 lignes : la connexion, les brouillons, les fichiers, la navigation, la création de page, les images, `,(0,c.jsx)(t.code,{children:`check`}),` et chaque panneau. `,(0,c.jsx)(t.code,{children:`LocalRepository`}),` héritait du client HTTP de GitHub.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Couches :`}),` l'éditeur suit l'architecture des composants du socle (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0010-%C3%A9tat-contr%C3%B4leurs-et-mixins--docs`,children:`ADR 0010`}),`) : l'état dans `,(0,c.jsx)(t.code,{children:`state/`}),`, le dépôt dans `,(0,c.jsx)(t.code,{children:`repository/`}),`, les contrôleurs dans `,(0,c.jsx)(t.code,{children:`controllers/`}),`, l'interface dans `,(0,c.jsx)(t.code,{children:`ui/`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[(0,c.jsx)(t.code,{children:`Repository`}),` :`]}),` une interface, que `,(0,c.jsx)(t.code,{children:`GitHub`}),` et `,(0,c.jsx)(t.code,{children:`LocalRepository`}),` implémentent. `,(0,c.jsx)(t.code,{children:`save()`}),` enregistre les fichiers d'un brouillon et dit où les relire. `,(0,c.jsx)(t.code,{children:`proposes`}),` dit si l'enregistrement ouvre une PR. `,(0,c.jsx)(t.code,{children:`draft()`}),` donne la branche d'un brouillon et sa PR. Les mêmes tests passent sur les deux dépôts.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`État :`}),` `,(0,c.jsx)(t.code,{children:`document.ts`}),` donne l'entrée modifiée, ses blocs à corriger et les fichiers d'une nouvelle page, en fonctions pures.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Contrôleurs :`}),` la session, le document, l'aperçu et `,(0,c.jsx)(t.code,{children:`check`}),`. Le document garde le document ProseMirror modifié : la surface lui envoie chaque changement.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Panneaux :`}),` un élément par panneau, `,(0,c.jsx)(t.code,{children:`site-editor-*`}),`, dans le light DOM. Un panneau dit par un événement ce que l'utilisateur fait. `,(0,c.jsx)(t.code,{children:`site-editor`}),` les compose, sans logique.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[(0,c.jsx)(t.code,{children:`editor.css`}),` :`]}),` la mise en page de l'éditeur quitte `,(0,c.jsx)(t.code,{children:`site.css`}),`. Le script de l'éditeur l'importe, et seule sa page la lie. Une page de contenu charge 8 Ko de CSS de moins.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Sortie :`}),` les pages sont identiques, sauf la page de l'éditeur, qui lie `,(0,c.jsx)(t.code,{children:`editor.css`}),`. Les 25 tests de l'éditeur dans le navigateur passent sans changement.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`mise-en-œuvre-du-6-décembre-2026--le-chargement-par-page`,children:`Mise en œuvre du 6 décembre 2026 : le chargement par page`}),`
`,(0,c.jsxs)(t.p,{children:[`Chaque page chargeait un seul script : tout le catalogue, la recherche d'icônes et le choix d'une version. Une marque déclarait des modules qui enregistrent ses composants (`,(0,c.jsx)(t.code,{children:`define`}),`).`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Besoins :`}),` `,(0,c.jsx)(t.code,{children:`createRenderer()`}),` dit ce que charge une page. Ce sont les composants documentés de ses balises, celles du shadow DOM rendu comprises, et les scripts de ses gabarits et de ses blocs.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Entrées :`}),` une entrée par jeu de besoins (`,(0,c.jsx)(t.code,{children:`page-entries.ts`}),`). Elle importe la classe de chaque composant depuis le module de `,(0,c.jsx)(t.code,{children:`components`}),`, puis l'enregistre par le `,(0,c.jsx)(t.code,{children:`define()`}),` du design system. `,(0,c.jsx)(t.code,{children:`define()`}),` ajoute ses dépendances et les remplacements de la marque.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[(0,c.jsx)(t.code,{children:`components`}),` :`]}),` l'option remplace `,(0,c.jsx)(t.code,{children:`define`}),`. Le module exporte le design system du préfixe et ses classes. Le socle exporte `,(0,c.jsx)(t.code,{children:`unicorne`}),`, de préfixe `,(0,c.jsx)(t.code,{children:`u`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Scripts :`}),` la recherche d'icônes et le choix d'une version sont deux entrées, `,(0,c.jsx)(t.code,{children:`@unicorne/site/client/*`}),`. Leur gabarit les déclare, et un bloc déclare les siens (`,(0,c.jsx)(t.code,{children:`scripts`}),`).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Éditeur :`}),` sa page enregistre chaque composant documenté, car son aperçu rend n'importe quelle page.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Mesure :`}),` sur le site du socle, une page de contenu chargeait 228 Ko de JavaScript. Elle en charge de 106 à 131 Ko : 106 Ko pour l'accueil, 131 Ko pour `,(0,c.jsx)(t.code,{children:`composants/button/`}),`. La page de l'éditeur passe de 985 à 1 005 Ko. Sur le site d'ACME, une page de contenu charge de 109 à 135 Ko, et le bouton d'ACME remplace celui du socle.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Sortie :`}),` le HTML des pages est identique, sauf leurs scripts et le nom de leur feuille, `,(0,c.jsx)(t.code,{children:`assets/styles-<empreinte>.css`}),`. Le test du site d'ACME vérifie que chaque balise d'une page est définie, et que seule la page de l'éditeur enregistre tout le catalogue.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`conséquences`,children:`Conséquences`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Package :`}),` `,(0,c.jsx)(t.code,{children:`@unicorne/site`}),` : `,(0,c.jsx)(t.code,{children:`createSite()`}),`, `,(0,c.jsx)(t.code,{children:`unicorne-site`}),`, le bloc d'exemple et l'éditeur. Le rendu d'une page tourne dans Node et dans le navigateur.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Authentification :`}),` une GitHub App sur GitHub Enterprise, et le service d'échange OAuth hébergé à la DSI, comme celui de Sveltia.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[(0,c.jsx)(t.code,{children:`check`}),` dans le navigateur :`]}),` `,(0,c.jsx)(t.code,{children:`check.ts`}),` dépend de `,(0,c.jsx)(t.code,{children:`parse5`}),` et de `,(0,c.jsx)(t.code,{children:`postcss`}),`. `,(0,c.jsx)(t.code,{children:`icons.ts`}),` lit son manifest par `,(0,c.jsx)(t.code,{children:`node:fs`}),` : la lecture des fichiers se sépare de la vérification.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Composants :`}),` une brique de l'éditeur qui manque au catalogue, comme une liste réordonnable ou un champ de texte riche, se décide par son propre ADR.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Catalog :`}),` le modèle porte les pages et les exemples des règles. Les icônes y sont (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0044-ic%C3%B4nes-dans-les-outils-de-documentation--docs`,children:`ADR 0044`}),`), les tokens aussi (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0042-tokens-dans-les-outils-de-documentation--docs`,children:`ADR 0042`}),`). `,(0,c.jsx)(t.code,{children:`DocsLayer`}),` retire ou remplace une règle par son `,(0,c.jsx)(t.code,{children:`id`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Documents DSDS :`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`un `,(0,c.jsx)(t.code,{children:`metadata.group`}),` dans le document de chaque composant ;`]}),`
`,(0,c.jsxs)(t.li,{children:[`les fondations et les patterns du socle en `,(0,c.jsx)(t.code,{children:`entry`}),` ;`]}),`
`,(0,c.jsxs)(t.li,{children:[`des entrées `,(0,c.jsx)(t.code,{children:`token`}),` pour les groupes de tokens sémantiques ;`]}),`
`,(0,c.jsx)(t.li,{children:`un exemple de composant en fragment HTML.`}),`
`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Navigation :`}),` `,(0,c.jsx)(t.code,{children:`navigation.yaml`}),` dans le socle et dans ACME.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`ACME :`}),` `,(0,c.jsx)(t.code,{children:`acme-site`}),`, sa navigation, et une page d'ACME au moins. Ses tokens et ses icônes s'affichent sans document de plus.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`CI :`}),` un job de documentation, filtré sur les documents DSDS, la navigation et les `,(0,c.jsx)(t.code,{children:`media/`}),`. L'aperçu du site par PR. La construction d'une version du site par tag publié.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Dépôt :`}),` `,(0,c.jsx)(t.code,{children:`CODEOWNERS`}),` pour `,(0,c.jsx)(t.code,{children:`*.dsds.yaml`}),`, `,(0,c.jsx)(t.code,{children:`navigation.yaml`}),` et `,(0,c.jsx)(t.code,{children:`media/`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Limites :`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`L'éditeur compose des blocs typés, pas une page libre : la mise en page vient du site.`}),`
`,(0,c.jsx)(t.li,{children:`Deux designers sur un même document ouvrent deux PR. L'éditeur n'a pas d'édition simultanée.`}),`
`,(0,c.jsx)(t.li,{children:`Chaque designer a un compte GitHub Enterprise et le droit d'écrire dans le dépôt.`}),`
`,(0,c.jsx)(t.li,{children:`Une modification attend la relecture de sa PR.`}),`
`,(0,c.jsx)(t.li,{children:`Le socle maintient l'éditeur : clavier, presse-papiers, annulation et accessibilité.`}),`
`,(0,c.jsx)(t.li,{children:`Un exemple qui demande un script reste dans Storybook.`}),`
`]}),`
`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`questions-ouvertes`,children:`Questions ouvertes`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Site privé et outils :`}),` un site de Pages privé demande la session d'un navigateur. La commande et le serveur ne la portent pas : ils lisent leur package. Une piste : lire `,(0,c.jsx)(t.code,{children:`docs.json`}),` dans la branche `,(0,c.jsx)(t.code,{children:`gh-pages`}),` par l'API de GitHub, avec `,(0,c.jsx)(t.code,{children:`GH_TOKEN`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Aperçu par PR :`}),` GitHub Pages n'en a pas. Un dossier par PR dans la branche publiée, comme `,(0,c.jsx)(t.code,{children:`pr-preview-action`}),`, est une piste.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Vue :`}),` un onglet du code en syntaxe Vue (`,(0,c.jsx)(t.code,{children:`:prop`}),`, `,(0,c.jsx)(t.code,{children:`@événement`}),`), pour les applications Vue (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0014-vue-et-rendu-serveur--docs`,children:`ADR 0014`}),`).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Figma :`}),` un lien `,(0,c.jsx)(t.code,{children:`rel: design`}),` rendu en lien ou en aperçu intégré. Il suit l'`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0016-api-partag%C3%A9e-entre-le-code-et-figma--docs`,children:`ADR 0016`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`sources`,children:`Sources`}),`
`,(0,c.jsx)(t.p,{children:`Consultées le 22 novembre 2026, sauf la dernière liste.`}),`
`,(0,c.jsx)(t.p,{children:(0,c.jsx)(t.strong,{children:`Documentation`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://designsystemdocspec.org/interoperability.html`,rel:`nofollow`,children:`Interoperability`}),` (DSDS 0.23.1) : Storybook et Figma en liens, aucun générateur de site. Le schéma est lu dans le package `,(0,c.jsx)(t.code,{children:`design-system-documentation-schema`}),` : `,(0,c.jsx)(t.code,{children:`entries/entry.schema.yaml`}),`, `,(0,c.jsx)(t.code,{children:`sections/guidelines.schema.yaml`}),`, `,(0,c.jsx)(t.code,{children:`common/example.schema.yaml`}),`, `,(0,c.jsx)(t.code,{children:`common/showcase.schema.yaml`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://zeroheight.com/blog/mcp-write-what-changes-when-ai-can-write-to-your-design-system/`,rel:`nofollow`,children:`MCP-Write: what changes when AI can write to your design system`}),` (zeroheight, 15 octobre 2026) : pages créées et modifiées en brouillon, et ce que MCP-Write ne fait pas. La référence de l'API REST de zeroheight ne s'affiche pas sans navigateur.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://supernova.io/documentation`,rel:`nofollow`,children:`Documentation`}),` et `,(0,c.jsx)(t.a,{href:`https://supernova.io/integrations`,rel:`nofollow`,children:`Integrations`}),` (Supernova, pages produit) : synchronisation du Markdown d'un dépôt.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://docs.knapsack.cloud/get-started/storage-options.md`,rel:`nofollow`,children:`Storage options`}),`, `,(0,c.jsx)(t.a,{href:`https://docs.knapsack.cloud/branching.md`,rel:`nofollow`,children:`Branching`}),` et `,(0,c.jsx)(t.a,{href:`https://docs.knapsack.cloud/get-started/deploying-knapsack/supported-git-providers.md`,rel:`nofollow`,children:`Supported Git providers`}),` (Knapsack).`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:(0,c.jsx)(t.strong,{children:`Exemples de composants`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://github.com/shoelace-style/webawesome/blob/next/packages/webawesome/docs/assets/scripts/code-examples.js`,rel:`nofollow`,children:`code-examples.js`}),` et `,(0,c.jsx)(t.a,{href:`https://webawesome.com/docs/components/button`,rel:`nofollow`,children:`Button`}),` (Web Awesome, branche `,(0,c.jsx)(t.code,{children:`next`}),`) : aperçu, code, bascules de thème et de direction, envoi à CodePen.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://github.com/google/playground-elements`,rel:`nofollow`,children:`README`}),` (`,(0,c.jsx)(t.code,{children:`playground-elements`}),`) : service worker, unpkg par défaut, `,(0,c.jsx)(t.code,{children:`sandboxBaseUrl`}),` et `,(0,c.jsx)(t.code,{children:`cdnBaseUrl`}),`, CodeMirror 6.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://opensource.adobe.com/spectrum-web-components/components/button/`,rel:`nofollow`,children:`Button`}),` (Spectrum Web Components) : liens vers Stackblitz et Storybook.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://designsystemdocspec.org/v0.23.1/entries/token.schema.yaml`,rel:`nofollow`,children:`Token`}),` (DSDS 0.23.1) : `,(0,c.jsx)(t.code,{children:`source`}),`, `,(0,c.jsx)(t.code,{children:`tokenType`}),`, `,(0,c.jsx)(t.code,{children:`combos`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:(0,c.jsx)(t.strong,{children:`CMS git`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://decapcms.org/docs/backends-overview/`,rel:`nofollow`,children:`Backends overview`}),`, `,(0,c.jsx)(t.a,{href:`https://decapcms.org/docs/editorial-workflows/`,rel:`nofollow`,children:`Editorial workflows`}),`, `,(0,c.jsx)(t.a,{href:`https://decapcms.org/docs/open-authoring/`,rel:`nofollow`,children:`Open authoring`}),`, `,(0,c.jsx)(t.a,{href:`https://decapcms.org/docs/decap-proxy/`,rel:`nofollow`,children:`Decap proxy`}),`, `,(0,c.jsx)(t.a,{href:`https://decapcms.org/docs/configuration-options/`,rel:`nofollow`,children:`Configuration options`}),`, `,(0,c.jsx)(t.a,{href:`https://decapcms.org/docs/widgets/`,rel:`nofollow`,children:`Widgets`}),` (`,(0,c.jsx)(t.code,{children:`relation`}),`, `,(0,c.jsx)(t.code,{children:`list`}),`), `,(0,c.jsx)(t.a,{href:`https://decapcms.org/docs/variable-type-widgets/`,rel:`nofollow`,children:`Variable type widgets`}),` et `,(0,c.jsx)(t.a,{href:`https://github.com/decaporg/decap-cms/releases`,rel:`nofollow`,children:`Releases`}),` (Decap CMS, version 3.18.0).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://sveltiacms.app/en/docs/backends/github`,rel:`nofollow`,children:`GitHub backend`}),`, `,(0,c.jsx)(t.a,{href:`https://sveltiacms.app/en/docs/workflows/editorial`,rel:`nofollow`,children:`Editorial workflow`}),`, `,(0,c.jsx)(t.a,{href:`https://sveltiacms.app/en/docs/workflows/local`,rel:`nofollow`,children:`Local workflow`}),`, `,(0,c.jsx)(t.a,{href:`https://sveltiacms.app/en/docs/data-output`,rel:`nofollow`,children:`Data output`}),` et `,(0,c.jsx)(t.a,{href:`https://sveltiacms.app/en/docs/intro`,rel:`nofollow`,children:`Introduction`}),` (Sveltia CMS).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://keystatic.com/docs/github-mode`,rel:`nofollow`,children:`GitHub mode`}),` et `,(0,c.jsx)(t.a,{href:`https://keystatic.com/docs/format-options`,rel:`nofollow`,children:`Format options`}),` (Keystatic).`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:(0,c.jsx)(t.strong,{children:`Moteurs et recherche`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://docs.astro.build/en/guides/upgrade-to/v7/`,rel:`nofollow`,children:`Upgrade to Astro v7`}),`, `,(0,c.jsx)(t.a,{href:`https://docs.astro.build/en/guides/integrations-guide/lit/`,rel:`nofollow`,children:`Lit`}),`, `,(0,c.jsx)(t.a,{href:`https://docs.astro.build/en/reference/integrations-reference/`,rel:`nofollow`,children:`Integration API`}),` et `,(0,c.jsx)(t.a,{href:`https://docs.astro.build/en/reference/content-loader-reference/`,rel:`nofollow`,children:`Content Loader API`}),` (Astro).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://vitepress.dev/guide/getting-started`,rel:`nofollow`,children:`Getting started`}),` (VitePress).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://pagefind.app/docs/`,rel:`nofollow`,children:`Pagefind`}),`, `,(0,c.jsx)(t.a,{href:`https://pagefind.app/docs/multilingual/`,rel:`nofollow`,children:`Multilingual`}),` et `,(0,c.jsx)(t.a,{href:`https://github.com/Pagefind/pagefind/releases`,rel:`nofollow`,children:`Releases`}),` (Pagefind, version 1.6.0).`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:(0,c.jsx)(t.strong,{children:`CMS git, consultées le 5 décembre 2026`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://sveltiacms.app/en/docs/backends/github`,rel:`nofollow`,children:`GitHub backend`}),`, `,(0,c.jsx)(t.a,{href:`https://sveltiacms.app/en/docs/backends`,rel:`nofollow`,children:`Backends`}),`, `,(0,c.jsx)(t.a,{href:`https://sveltiacms.app/en/docs/api/preview-templates`,rel:`nofollow`,children:`Preview templates`}),`, `,(0,c.jsx)(t.a,{href:`https://sveltiacms.app/en/docs/api/preview-styles`,rel:`nofollow`,children:`Preview styles`}),`, `,(0,c.jsx)(t.a,{href:`https://sveltiacms.app/en/docs/api/editor-components`,rel:`nofollow`,children:`Editor components`}),`, `,(0,c.jsx)(t.a,{href:`https://sveltiacms.app/en/docs/fields/richtext`,rel:`nofollow`,children:`RichText`}),`, `,(0,c.jsx)(t.a,{href:`https://sveltiacms.app/en/docs/customization`,rel:`nofollow`,children:`Customization`}),` et `,(0,c.jsx)(t.a,{href:`https://sveltiacms.app/en/docs/roadmap`,rel:`nofollow`,children:`Roadmap`}),` (Sveltia CMS).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://keystatic.com/docs/content-components`,rel:`nofollow`,children:`Content components`}),`, `,(0,c.jsx)(t.a,{href:`https://keystatic.com/docs/fields/mdx`,rel:`nofollow`,children:`MDX field`}),`, `,(0,c.jsx)(t.a,{href:`https://keystatic.com/docs/recipes/real-time-previews`,rel:`nofollow`,children:`Real-time previews`}),` et `,(0,c.jsx)(t.a,{href:`https://github.com/Thinkmill/keystatic/blob/main/packages/keystatic/CHANGELOG.md`,rel:`nofollow`,children:`Changelog`}),` (Keystatic).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://pagescms.org/docs/configuration/fields/rich-text/`,rel:`nofollow`,children:`Rich text`}),`, `,(0,c.jsx)(t.a,{href:`https://pagescms.org/docs/configuration/settings/`,rel:`nofollow`,children:`Settings`}),`, `,(0,c.jsx)(t.a,{href:`https://pagescms.org/docs/guides/editing/`,rel:`nofollow`,children:`Editing`}),` et `,(0,c.jsx)(t.a,{href:`https://github.com/hunvreus/pagescms/blob/main/CHANGELOG.md`,rel:`nofollow`,children:`Changelog`}),` (Pages CMS, version 3.0.1).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://tina.io/docs/tinacloud/github-enterprise-integration`,rel:`nofollow`,children:`GitHub Enterprise Integration`}),` et `,(0,c.jsx)(t.a,{href:`https://tina.io/docs/self-hosted/overview`,rel:`nofollow`,children:`Self-hosted`}),` (TinaCMS).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://cloudcannon.com/documentation/developer-articles/connecting-a-github-enterprise-server-repository-as-your-source/`,rel:`nofollow`,children:`GitHub Enterprise Server`}),` et `,(0,c.jsx)(t.a,{href:`https://cloudcannon.com/documentation/articles/configure-component-editable-regions`,rel:`nofollow`,children:`Component Editable Regions`}),` (CloudCannon).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://outstatic.com/`,rel:`nofollow`,children:`Outstatic`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),r(),i()})))()}l();export{s as default};