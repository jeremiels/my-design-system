import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t}from"./chunk-W22LQPXL-2iraCNOQ.js";import{C as n,S as r,x as i,y as a}from"./iframe-Dk-EjHG6.js";function o(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,ul:`ul`,...n(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(a,{title:`Documentation/ADR/0001 Architecture multi-marque`}),`
`,(0,c.jsx)(t.h1,{id:`adr-0001--architecture-multi-marque-socle-marque-blanche`,children:`ADR 0001 — Architecture multi-marque (socle marque blanche)`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Statut :`}),` accepté · `,(0,c.jsx)(t.strong,{children:`Date :`}),` 11 novembre 2026`]}),`
`,(0,c.jsx)(t.h2,{id:`contexte`,children:`Contexte`}),`
`,(0,c.jsxs)(t.p,{children:[`Cette librairie doit devenir un `,(0,c.jsx)(t.strong,{children:`socle marque blanche`}),` : un catalogue de composants et de mixins génériques, publié en package npm. Chaque marque a son propre projet de design system qui :`]}),`
`,(0,c.jsxs)(t.ol,{children:[`
`,(0,c.jsx)(t.li,{children:`dépend de ce package ;`}),`
`,(0,c.jsx)(t.li,{children:`étend ses composants et en ajoute de spécifiques, avec ses propres règles ;`}),`
`,(0,c.jsx)(t.li,{children:`republie le tout sous son propre package, consommé par les applications de la marque.`}),`
`]}),`
`,(0,c.jsx)(t.p,{children:`Les design tokens de chaque marque viennent de Figma. La façon de les produire (format, outillage) n'est pas encore décidée : elle fera l'objet d'un ADR dédié (voir D4).`}),`
`,(0,c.jsx)(t.p,{children:`Le code actuel a été écrit pour un seul design system. Plusieurs choix y sont implicites et bloquent ou fragilisent ce modèle :`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Enregistrement à l'import :`}),` chaque classe s'enregistre elle-même (`,(0,c.jsx)(t.code,{children:`@customElement("my-button")`}),`). Importer un composant définit donc `,(0,c.jsx)(t.code,{children:`my-button`}),` dans toute la page, sous un préfixe imposé.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Balises internes en dur :`}),` `,(0,c.jsx)(t.code,{children:`modal.ts`}),` rend `,(0,c.jsx)(t.code,{children:`<my-button>`}),` directement. Une marque qui étend le bouton ne le verra jamais dans la modale.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Tokens :`}),` les primitives et sémantiques n'ont pas de préfixe (`,(0,c.jsx)(t.code,{children:`--color-primary`}),`), ce qui expose à des collisions avec l'application ou d'autres librairies. Les tokens de composant sont préfixés par le nom de balise (`,(0,c.jsx)(t.code,{children:`--my-button-*`}),`).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Thème :`}),` la feuille globale est un point d'entrée séparé (`,(0,c.jsx)(t.code,{children:`my-design-system/styles.css`}),`). `,(0,c.jsx)(t.code,{children:`css-architecture.mdx`}),` affirme que `,(0,c.jsx)(t.code,{children:`src/index.ts`}),` l'importe, ce qui est faux.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`API publique non vérifiée :`}),` la JSDoc de `,(0,c.jsx)(t.code,{children:`my-button`}),` et `,(0,c.jsx)(t.code,{children:`my-alert`}),` annonce des `,(0,c.jsx)(t.code,{children:`@csspart`}),`, mais aucun template n'expose d'attribut `,(0,c.jsx)(t.code,{children:`part`}),`. `,(0,c.jsx)(t.code,{children:`my-button::part(button)`}),` ne fonctionne donc pas.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Package :`}),` `,(0,c.jsx)(t.code,{children:`"private": true`}),`, version `,(0,c.jsx)(t.code,{children:`0.0.0`}),`, Lit en `,(0,c.jsx)(t.code,{children:`dependencies`}),` (alors qu'il est externalisé au build), pas de champ `,(0,c.jsx)(t.code,{children:`sideEffects`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:`Rien n'est encore publié : c'est le bon moment pour des changements cassants.`}),`
`,(0,c.jsx)(t.h3,{id:`critères-de-décision`,children:`Critères de décision`}),`
`,(0,c.jsxs)(t.ol,{children:[`
`,(0,c.jsx)(t.li,{children:`Une marque change l'apparence sans forker.`}),`
`,(0,c.jsxs)(t.li,{children:[`Une marque étend le comportement, et son extension est utilisée `,(0,c.jsx)(t.strong,{children:`partout`}),`, y compris à l'intérieur des autres composants.`]}),`
`,(0,c.jsx)(t.li,{children:`Un design system de marque consomme le socle comme une dépendance npm, et republie sans recopier son code ni sa chaîne de build.`}),`
`,(0,c.jsx)(t.li,{children:`Deux marques différentes peuvent coexister sur une même page.`}),`
`,(0,c.jsxs)(t.li,{children:[`Tout fonctionne dans la `,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-r%C3%A9f%C3%A9rence-support-navigateurs--docs`,children:`matrice navigateurs`}),` sans polyfill lourd.`]}),`
`,(0,c.jsx)(t.li,{children:`La surface publique est minimale et explicite : tout ce qui est exposé devient une API à maintenir.`}),`
`,(0,c.jsx)(t.li,{children:`C'est simple pour les équipes de marque comme pour les agents (skills).`}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d1--enregistrement-des-custom-elements`,children:`D1 — Enregistrement des custom elements`}),`
`,(0,c.jsxs)(t.p,{children:[`Chaque design system de marque republie les composants sous son propre nom : on en déduit qu'il utilise `,(0,c.jsx)(t.strong,{children:`son propre préfixe de balises`}),` (`,(0,c.jsx)(t.code,{children:`acme-button`}),`).`]}),`
`,(0,c.jsx)(t.h3,{id:`option-a--statu-quo--enregistrement-à-limport`,children:`Option A — Statu quo : enregistrement à l'import`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Pour :`}),` rien à faire côté consommateur.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Contre :`}),` préfixe `,(0,c.jsx)(t.code,{children:`my-`}),` imposé ; l'import a un effet de bord global ; une marque qui étend un composant doit lui donner un autre nom, mais `,(0,c.jsx)(t.code,{children:`my-*`}),` reste défini. Deux versions de la librairie sur une même page échouent (`,(0,c.jsx)(t.code,{children:`NotSupportedError`}),`, nom déjà défini).`]}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`option-b--classes-sans-enregistrement-et-modules-de-définition-séparés`,children:`Option B — Classes sans enregistrement, et modules de définition séparés`}),`
`,(0,c.jsxs)(t.p,{children:[`C'est le modèle de Spectrum Web Components : `,(0,c.jsx)(t.code,{children:`import { Button }`}),` donne la classe, et un module dédié (`,(0,c.jsx)(t.code,{children:`my-button.js`}),`) l'enregistre. Une marque écrit `,(0,c.jsx)(t.code,{children:`class AcmeButton extends Button {}`}),` puis `,(0,c.jsx)(t.code,{children:`customElements.define("acme-button", AcmeButton)`}),`.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Pour :`}),` aucun effet de bord à l'import d'une classe ; tree-shaking ; préfixe libre.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Contre :`}),` chaque marque doit définir chaque élément. Un même constructeur ne peut être enregistré qu'une fois par registre : il faut une sous-classe pour chaque nouveau nom.`]}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`option-c--b-plus-un-helper-qui-enregistre-tout-le-catalogue`,children:`Option C — B, plus un helper qui enregistre tout le catalogue`}),`
`,(0,c.jsxs)(t.p,{children:[`Par exemple `,(0,c.jsx)(t.code,{children:`defineComponents({ prefix: "acme", overrides: { button: AcmeButton } })`}),`. Le helper enregistre chaque composant sous le préfixe, en créant une sous-classe vide pour ceux que la marque ne surcharge pas. Le design system de marque publie ce module de définition dans son propre package.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Pour :`}),` la marque n'écrit que ce qu'elle personnalise ; les noms de balises restent cohérents ; c'est le point d'appui naturel de D2.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Contre :`}),` une API de plus à maintenir.`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Décision : C`}),`, construite sur B. Les modules `,(0,c.jsx)(t.code,{children:`my-*.js`}),` peuvent rester pour Storybook, la démo et un usage sans marque.`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Amendement du 13 novembre 2026 :`}),` l'`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0006-design-system-de-marque--docs`,children:`ADR 0006`}),` ajoute `,(0,c.jsx)(t.code,{children:`designSystem()`}),`. Une marque y déclare son catalogue, ses surcharges et ses icônes. Une application enregistre une partie du catalogue avec `,(0,c.jsx)(t.code,{children:`define()`}),`, qui appelle `,(0,c.jsx)(t.code,{children:`defineComponents()`}),`.`]}),`
`,(0,c.jsx)(t.h2,{id:`d2--dépendances-entre-composants-balises-internes`,children:`D2 — Dépendances entre composants (balises internes)`}),`
`,(0,c.jsxs)(t.p,{children:[`Avec un préfixe propre à chaque marque (D1), un composant qui en rend un autre ne peut plus écrire le nom de balise en dur : la modale d'Acme doit rendre `,(0,c.jsx)(t.code,{children:`acme-button`}),`, ou le bouton surchargé par la marque.`]}),`
`,(0,c.jsx)(t.h3,{id:`option-a--balises-en-dur-statu-quo`,children:`Option A — Balises en dur (statu quo)`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Contre :`}),` incompatible avec D1-B et D1-C.`]}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`option-b--scoped-custom-element-registries`,children:`Option B — Scoped custom element registries`}),`
`,(0,c.jsxs)(t.p,{children:[`Chaque composant déclare ses dépendances dans le registre de son shadow root (par exemple via `,(0,c.jsx)(t.code,{children:`@lit-labs/scoped-registry-mixin`}),`, ou `,(0,c.jsx)(t.code,{children:`@open-wc/scoped-elements`}),` comme le fait Lion). Une marque remplace la table des dépendances dans sa sous-classe.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Pour :`}),` standard du web ; isolation complète, donc des versions ou marques multiples coexistent sans préfixe.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Contre :`}),` natif seulement depuis Chrome 146, Safari 26 et Firefox 159 (Baseline en octobre 2026), donc hors de notre matrice. Il faudrait le polyfill `,(0,c.jsx)(t.code,{children:`@webcomponents/scoped-custom-element-registry`}),`, qui modifie les API DOM globales ; Lion a d'ailleurs cessé de le charger automatiquement.`]}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`option-c--nom-de-balise-résolu-au-rendu`,children:`Option C — Nom de balise résolu au rendu`}),`
`,(0,c.jsxs)(t.p,{children:[`Le composant demande au registre de la librairie (rempli par `,(0,c.jsx)(t.code,{children:`defineComponents`}),`) le nom de balise de chaque dépendance, et le rend avec les templates statiques de Lit (`,(0,c.jsx)(t.code,{children:`lit/static-html.js`}),`, `,(0,c.jsx)(t.code,{children:`unsafeStatic`}),`).`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Pour :`}),` fonctionne dans toute la matrice sans polyfill ; suit le préfixe et les surcharges de D1 ; deux marques coexistent puisqu'elles ont des préfixes différents ; les dépendances sont déclarées explicitement, ce qui prépare une migration vers B.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Contre :`}),` un mécanisme interne à maintenir ; deux versions du design system d'une `,(0,c.jsx)(t.strong,{children:`même`}),` marque sur une même page restent en conflit (cas jugé rare).`]}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`option-d--composition-par-slots`,children:`Option D — Composition par slots`}),`
`,(0,c.jsxs)(t.p,{children:[`Le composant ne crée pas lui-même ses sous-composants interactifs : l'intégrateur les fournit (par exemple, le déclencheur de la modale passé dans un slot `,(0,c.jsx)(t.code,{children:`trigger`}),`).`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Pour :`}),` aucun couplage entre composants ; le choix revient à l'application.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Contre :`}),` ne s'applique pas partout (un sélecteur de date a besoin de ses boutons internes) ; déplace du travail vers l'intégrateur.`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Décision : C`}),` quand un composant a besoin d'un autre pour fonctionner, `,(0,c.jsx)(t.strong,{children:`D`}),` quand le sous-élément relève d'un choix d'intégration (comme le déclencheur de la modale). On réévaluera `,(0,c.jsx)(t.strong,{children:`B`}),` quand la matrice inclura les scoped registries natifs.`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Amendement du 14 novembre 2026 :`}),` l'`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0008-commandes-et-modale--docs`,children:`ADR 0008`}),` retire le slot `,(0,c.jsx)(t.code,{children:`trigger`}),`. Le déclencheur de la modale reste un choix d'intégration, hors de la modale : un bouton avec `,(0,c.jsx)(t.code,{children:`commandfor`}),` et `,(0,c.jsx)(t.code,{children:`command`}),`.`]}),`
`,(0,c.jsx)(t.h3,{id:`deux-versions-dune-même-marque-sur-une-page--non-couvert`,children:`Deux versions d'une même marque sur une page : non couvert`}),`
`,(0,c.jsx)(t.p,{children:`Ce cas est jugé peu probable et n'est pas traité ; depuis l'amendement du 11 novembre 2026, il ne fait toutefois plus échouer la page (voir les questions tranchées). Pour qu'un passage ultérieur à B reste un changement localisé, deux règles s'appliquent dès maintenant :`}),`
`,(0,c.jsxs)(t.ol,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Toute dépendance entre composants est déclarée`}),` (table de dépendances de C) : jamais de nom de balise en dur dans un template, jamais de `,(0,c.jsx)(t.code,{children:`document.createElement`}),` d'un composant du socle. Cette table deviendrait le registre scopé de chaque composant.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Le branchement au registre se fait en un seul endroit`}),` : la classe de base (`,(0,c.jsx)(t.code,{children:`DSBaseElement`}),`), et non chaque composant.`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[`Avec ces règles, la migration toucherait la classe de base, `,(0,c.jsx)(t.code,{children:`defineComponents`}),` et l'ajout du polyfill ou la hausse de la matrice. Les composants et les sous-classes des marques ne bougeraient pas. Sans elles, il faudrait reprendre chaque composant et chaque marque.`]}),`
`,(0,c.jsx)(t.h2,{id:`d3--surface-dextension-publique`,children:`D3 — Surface d'extension publique`}),`
`,(0,c.jsx)(t.p,{children:`Trois niveaux cumulatifs ; chaque niveau donne plus de liberté aux marques et plus d'API à maintenir :`}),`
`,(0,c.jsxs)(t.ol,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Tokens CSS de composant`}),` seulement.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[`Plus `,(0,c.jsx)(t.code,{children:`::part()`})]}),` sur les éléments internes clés, et des `,(0,c.jsx)(t.strong,{children:`slots`}),` documentés.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Plus l'extension par sous-classe`}),`, avec des méthodes `,(0,c.jsx)(t.code,{children:`protected`}),` documentées (par exemple, un rendu découpé en `,(0,c.jsx)(t.code,{children:`renderPrefix()`}),`, `,(0,c.jsx)(t.code,{children:`renderContent()`}),`…).`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:`Lion, référence du modèle marque blanche, va jusqu'au niveau 3. Spectrum s'en tient surtout aux niveaux 1 et 2. Comme les marques ajoutent leurs propres règles et composants en étendant ceux du socle, le niveau 3 est nécessaire.`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Décision : niveau 3, avec une frontière explicite.`}),` Est public uniquement ce qui est documenté (`,(0,c.jsx)(t.code,{children:`@cssprop`}),`, `,(0,c.jsx)(t.code,{children:`@csspart`}),`, `,(0,c.jsx)(t.code,{children:`@slot`}),`, `,(0,c.jsx)(t.code,{children:`@fires`}),`, membres `,(0,c.jsx)(t.code,{children:`protected`}),` documentés). Le reste est interne (champs `,(0,c.jsx)(t.code,{children:`#privés`}),`, `,(0,c.jsx)(t.code,{children:`@internal`}),`). Aucune rupture sur un élément public hors version majeure.`]}),`
`,(0,c.jsx)(t.h2,{id:`d4--tokens-et-thèmes-de-marque`,children:`D4 — Tokens et thèmes de marque`}),`
`,(0,c.jsx)(t.h3,{id:`production-des-tokens--reportée`,children:`Production des tokens : reportée`}),`
`,(0,c.jsxs)(t.p,{children:[`La production des tokens n'est `,(0,c.jsx)(t.strong,{children:`pas tranchée`}),` et fera l'objet d'un ADR dédié : source Figma, format (DTCG ou autre), outillage, validation, nommage détaillé.`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Amendement du 12 novembre 2026 :`}),` l'`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0002-tokens-au-format-dtcg--docs`,children:`ADR 0002`}),` tranche le format (DTCG 2025.10), l'outil (Terrazzo) et le nommage. L'export depuis Figma reste ouvert.`]}),`
`,(0,c.jsx)(t.p,{children:`Cet ADR suppose seulement ce que les composants exigent déjà, quelle que soit la future chaîne de production :`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`les composants consomment des `,(0,c.jsx)(t.strong,{children:`custom properties CSS`}),`, à travers leurs tokens de composant, qui pointent vers des tokens sémantiques (architecture à trois niveaux actuelle) ;`]}),`
`,(0,c.jsx)(t.li,{children:`un thème de marque est une feuille CSS qui redéfinit ces valeurs, chargée après celle du socle : les composants n'ont pas à être recompilés par marque.`}),`
`]}),`
`,(0,c.jsx)(t.p,{children:(0,c.jsx)(t.strong,{children:`Éléments déjà vérifiés, à reprendre dans l'ADR tokens :`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`L'API REST des variables Figma est réservée au plan Enterprise ; sans elle, l'export passe par des plugins (Tokens Studio, Tokens Bruecke…). Un export natif au format DTCG est annoncé par certaines sources, sans confirmation officielle.`}),`
`,(0,c.jsx)(t.li,{children:`Le format DTCG est stable depuis sa version 2025.10, et son module « Resolver » couvre thèmes et modes. Style Dictionary (v5) et Terrazzo le prennent en charge.`}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Amendement du 13 novembre 2026 :`}),` l'aide de Figma documente un import DTCG natif et un export des modes en JSON. L'`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0004-plateformes-natives-et-figma--docs`,children:`ADR 0004`}),` fixe le rôle de Figma.`]}),`
`,(0,c.jsx)(t.h3,{id:`préfixe-des-tokens`,children:`Préfixe des tokens`}),`
`,(0,c.jsxs)(t.p,{children:[`C'est la seule question de tokens qui ne peut pas attendre : les noms des tokens sont `,(0,c.jsx)(t.strong,{children:`compilés dans le CSS des composants du socle`}),`. Les changer plus tard est une rupture pour chaque thème de marque, à coordonner avec une version majeure.`]}),`
`,(0,c.jsxs)(t.p,{children:[`Aujourd'hui, primitives et sémantiques n'ont pas de préfixe (`,(0,c.jsx)(t.code,{children:`--color-primary`}),`, `,(0,c.jsx)(t.code,{children:`--radius-md`}),`) : une application ou une autre librairie qui définit les mêmes noms sur `,(0,c.jsx)(t.code,{children:`:root`}),` change silencieusement l'apparence des composants. Tailwind CSS v4, par exemple, expose son thème en variables `,(0,c.jsx)(t.code,{children:`--color-*`}),` et `,(0,c.jsx)(t.code,{children:`--radius-*`}),`.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option A — Pas de préfixe (statu quo).`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Contre :`}),` risque de collision décrit ci-dessus, dans des applications qu'on ne maîtrise pas.`]}),`
`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option B — Préfixe neutre et fixe, défini par le socle`}),`, identique pour toutes les marques (par exemple `,(0,c.jsx)(t.code,{children:`--u-color-action-bg`}),`, `,(0,c.jsx)(t.code,{children:`--u-button-background-color`}),`), indépendant du préfixe des balises. Les marques changent les valeurs, jamais les noms. Les tokens propres aux composants d'une marque prennent le préfixe de la marque.`,`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Pour :`}),` pas de collision ; composants compilés une seule fois ; les noms de variables Figma restent sans préfixe, car c'est l'outil de génération qui l'ajoute (Style Dictionary et Terrazzo ont une option de préfixe).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Contre :`}),` le préfixe des tokens diffère de celui des balises (`,(0,c.jsx)(t.code,{children:`acme-button`}),` lit `,(0,c.jsx)(t.code,{children:`--u-button-*`}),`), comme chez Spectrum (`,(0,c.jsx)(t.code,{children:`sp-button`}),`, `,(0,c.jsx)(t.code,{children:`--spectrum-*`}),`). Deux marques sur une même page partagent les mêmes noms : chaque thème doit alors s'appliquer à un conteneur (`,(0,c.jsx)(t.code,{children:`[data-brand="acme"]`}),`, `,(0,c.jsx)(t.code,{children:`data-theme`}),` servant déjà au mode sombre) plutôt qu'à `,(0,c.jsx)(t.code,{children:`:root`}),`.`]}),`
`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option C — Préfixe propre à chaque marque`}),` pour tous les tokens (`,(0,c.jsx)(t.code,{children:`--acme-button-*`}),`).`,`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Contre :`}),` le CSS des composants du socle est compilé dans son JS ; chaque marque devrait le recompiler depuis les sources avec une transformation des noms, ce qui contredit le critère 3. Le seul gain est l'homogénéité des noms.`]}),`
`]}),`
`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsxs)(t.strong,{children:[`Décision : B, avec le préfixe `,(0,c.jsx)(t.code,{children:`--u-`})]}),` pour tous les tokens du socle : primitives, sémantiques et tokens de composant (par exemple `,(0,c.jsx)(t.code,{children:`--u-color-action-bg`}),`, `,(0,c.jsx)(t.code,{children:`--u-button-background-color`}),`). Les thèmes s'appliquent à `,(0,c.jsx)(t.code,{children:`:root`}),` par défaut, et à un conteneur quand plusieurs marques partagent une page.`]}),`
`,(0,c.jsx)(t.h2,{id:`d5--documentation-de-lapi-publique`,children:`D5 — Documentation de l'API publique`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option A — JSDoc écrite à la main (statu quo).`}),` Rien ne la vérifie : c'est ainsi que des `,(0,c.jsx)(t.code,{children:`@csspart`}),` sans `,(0,c.jsx)(t.code,{children:`part`}),` réel sont passés.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option B — Custom Elements Manifest généré`}),` par `,(0,c.jsx)(t.code,{children:`@custom-elements-manifest/analyzer`}),` (avec son plugin Lit) depuis la JSDoc et TypeScript, puis publié avec le package. Storybook l'utilise pour générer contrôles et documentation (`,(0,c.jsx)(t.code,{children:`setCustomElementsManifest`}),`), les IDE pour l'autocomplétion, et la CI peut signaler tout changement de l'API publique. Un design system de marque génère son propre manifest en incluant celui du socle (option `,(0,c.jsx)(t.code,{children:`--dependencies`}),` de l'analyseur, et le plugin `,(0,c.jsx)(t.code,{children:`@wc-toolkit/cem-inheritance`}),` pour les membres hérités) : ses composants republiés restent documentés.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option C — Documentation MDX écrite à la main.`}),` Elle diverge du code avec le temps, dans le socle comme chez chaque marque.`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Décision : B.`}),` Le manifest devient la définition concrète de la surface publique de D3.`]}),`
`,(0,c.jsx)(t.h2,{id:`d6--distribution-du-package`,children:`D6 — Distribution du package`}),`
`,(0,c.jsx)(t.h3,{id:`lit--dépendance-ou-peer-dependency`,children:`Lit : dépendance ou peer dependency`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[`Option A — `,(0,c.jsx)(t.code,{children:`dependencies`}),` (statu quo).`]}),` Si les plages de versions du socle, du design system de marque et de l'application divergent, npm installe plusieurs copies de Lit : runtime dupliqué, avertissement de Lit en mode dev, et classes de base différentes selon le niveau d'extension.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[`Option B — `,(0,c.jsx)(t.code,{children:`peerDependencies`})]}),` (et `,(0,c.jsx)(t.code,{children:`devDependencies`}),` pour le développement du socle). Une seule copie de Lit, fournie par le design system de marque ou l'application.`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:(0,c.jsx)(t.strong,{children:`Décision : B.`})}),`
`,(0,c.jsx)(t.h3,{id:`outillage-des-css-module-scripts-côté-marque`,children:`Outillage des CSS module scripts côté marque`}),`
`,(0,c.jsxs)(t.p,{children:[`Les composants de marque qui étendent ceux du socle écriront leurs styles de la même façon (`,(0,c.jsx)(t.code,{children:`with { type: "css" }`}),`), et auront donc besoin du même plugin Vite et des mêmes types.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option A — Rien de fourni :`}),` chaque marque recopie le plugin ou choisit une autre méthode. Les conventions divergent.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option B — Export depuis le socle :`}),` `,(0,c.jsx)(t.code,{children:`my-design-system/vite-plugin`}),` et les types des imports CSS, avec `,(0,c.jsx)(t.code,{children:`vite`}),` en peer dependency optionnelle.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Option C — Package séparé`}),` pour le plugin.`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Décision : B`}),`, et extraction en C seulement si d'autres projets en ont besoin.`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Amendement du 13 novembre 2026 :`}),` l'`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0003-packages-tokens-et-composants--docs`,children:`ADR 0003`}),` scinde le socle en deux packages, `,(0,c.jsx)(t.code,{children:`@unicorne/tokens`}),` et `,(0,c.jsx)(t.code,{children:`@unicorne/components`}),`. Chaque plugin suit son package : `,(0,c.jsx)(t.code,{children:`terrazzo-plugin`}),` dans `,(0,c.jsx)(t.code,{children:`@unicorne/tokens`}),`, `,(0,c.jsx)(t.code,{children:`vite-plugin`}),` et `,(0,c.jsx)(t.code,{children:`cem-plugin`}),` dans `,(0,c.jsx)(t.code,{children:`@unicorne/components`}),`.`]}),`
`,(0,c.jsx)(t.h3,{id:`publication`,children:`Publication`}),`
`,(0,c.jsxs)(t.p,{children:[`Le package sera publié sur un `,(0,c.jsx)(t.strong,{children:`registre privé interne (Artifactory)`}),`, configuré ailleurs que sur ce poste : nom de package scopé et `,(0,c.jsx)(t.code,{children:`publishConfig`}),`, à définir à ce moment-là. Pour la démo actuelle, rien n'est publié : le design system de marque d'exemple consomme le socle via `,(0,c.jsx)(t.code,{children:`npm pack`}),`, c'est-à-dire exactement l'archive qui serait publiée (fichiers, carte `,(0,c.jsx)(t.code,{children:`exports`}),`, `,(0,c.jsx)(t.code,{children:`sideEffects`}),`).`]}),`
`,(0,c.jsx)(t.h3,{id:`points-sans-alternative-réelle`,children:`Points sans alternative réelle`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Déclarer `,(0,c.jsx)(t.code,{children:`"sideEffects"`}),` (CSS et modules de définition seulement), pour que le tree-shaking de D1 fonctionne chez les marques.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Compléter la carte `,(0,c.jsx)(t.code,{children:`exports`}),` : classes, modules de définition, `,(0,c.jsx)(t.code,{children:`defineComponents`}),`, `,(0,c.jsx)(t.code,{children:`styles.css`}),`, `,(0,c.jsx)(t.code,{children:`custom-elements.json`}),`, plugin et types.`]}),`
`,(0,c.jsx)(t.li,{children:`Versionner en semver dès la première publication, avec un changelog tenu à chaque changement (par exemple avec Changesets) ; la surface publique de D3 dit ce qui est cassant.`}),`
`,(0,c.jsxs)(t.li,{children:[`Maintenir dans le dépôt un `,(0,c.jsx)(t.strong,{children:`design system de marque d'exemple`}),` qui étend, surcharge et republie, et le tester en CI : c'est la seule preuve continue que le parcours d'une marque fonctionne.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`récapitulatif`,children:`Récapitulatif`}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Décision`}),(0,c.jsx)(`th`,{children:`Décision`}),(0,c.jsx)(`th`,{children:`Pourquoi`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`D1 — Enregistrement`}),(0,c.jsxs)(`td`,{children:[`Classes sans enregistrement + `,(0,c.jsx)(t.code,{children:`defineComponents({ prefix, overrides })`})]}),(0,c.jsx)(`td`,{children:`Chaque marque republie sous son préfixe, sans effet de bord, en n'écrivant que ce qu'elle personnalise`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`D2 — Balises internes`}),(0,c.jsx)(`td`,{children:`Nom résolu au rendu ; slots pour les choix d'intégration`}),(0,c.jsx)(`td`,{children:`Fonctionne dans toute la matrice ; scoped registries hors matrice pour l'instant`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`D3 — Surface d'extension`}),(0,c.jsx)(`td`,{children:`Tokens, parts, slots et sous-classes, avec une frontière documentée`}),(0,c.jsx)(`td`,{children:`Les marques étendent les composants ; tout le reste est interne`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`D4 — Tokens et thèmes`}),(0,c.jsxs)(`td`,{children:[`Production tranchée par l'ADR 0002 ; préfixe `,(0,c.jsx)(t.code,{children:`--u-`}),` pour tous les tokens`]}),(0,c.jsx)(`td`,{children:`Les noms sont compilés dans les composants : à fixer avant la première marque`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`D5 — Documentation de l'API`}),(0,c.jsx)(`td`,{children:`Custom Elements Manifest généré et publié`}),(0,c.jsx)(`td`,{children:`API vérifiable ; les marques héritent de la documentation du socle`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:`D6 — Distribution`}),(0,c.jsx)(`td`,{children:`Lit en peer dependency, plugin et types exportés, design system d'exemple testé en CI`}),(0,c.jsx)(`td`,{children:`Une seule copie de Lit ; les marques réutilisent l'outillage au lieu de le recopier`})]})]})]}),`
`,(0,c.jsx)(t.h2,{id:`conséquences`,children:`Conséquences`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Code :`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`retirer `,(0,c.jsx)(t.code,{children:`@customElement`}),` des classes et ajouter les modules de définition et `,(0,c.jsx)(t.code,{children:`defineComponents`}),` ;`]}),`
`,(0,c.jsx)(t.li,{children:`faire résoudre par la modale la balise de son bouton (ou passer le déclencheur en slot) ;`}),`
`,(0,c.jsxs)(t.li,{children:[`ajouter les attributs `,(0,c.jsx)(t.code,{children:`part`}),` documentés ;`]}),`
`,(0,c.jsx)(t.li,{children:`générer le manifest, le publier et le brancher sur Storybook ;`}),`
`,(0,c.jsxs)(t.li,{children:[`renommer tous les tokens avec le préfixe `,(0,c.jsx)(t.code,{children:`--u-`}),` ;`]}),`
`,(0,c.jsxs)(t.li,{children:[`adapter les stories et `,(0,c.jsx)(t.code,{children:`tests/legacy`}),` au nouvel enregistrement.`]}),`
`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Package :`}),` Lit en peer dependency, `,(0,c.jsx)(t.code,{children:`sideEffects`}),`, carte `,(0,c.jsx)(t.code,{children:`exports`}),` complète, export du plugin et des types, mise en place du versionnement et du changelog, design system d'exemple.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Documentation :`}),` corriger `,(0,c.jsx)(t.code,{children:`css-architecture.mdx`}),` (chargement réel de `,(0,c.jsx)(t.code,{children:`styles.css`}),`), mettre à jour `,(0,c.jsx)(t.code,{children:`AGENTS.md`}),`, et écrire un guide « Créer un design system de marque ».`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Skills :`}),` `,(0,c.jsx)(t.code,{children:`lit-component`}),`, `,(0,c.jsx)(t.code,{children:`component-styling`}),`, `,(0,c.jsx)(t.code,{children:`create-component`}),`, `,(0,c.jsx)(t.code,{children:`lit-mixin`}),` et `,(0,c.jsx)(t.code,{children:`component-api-docs`}),` encoderont ces décisions, dont les deux règles de D2 qui préservent une migration vers les scoped registries ; `,(0,c.jsx)(t.code,{children:`design-tokens`}),` attendra l'ADR tokens.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`questions-ouvertes`,children:`Questions ouvertes`}),`
`,(0,c.jsx)(t.p,{children:`Aucune.`}),`
`,(0,c.jsx)(t.h2,{id:`questions-tranchées`,children:`Questions tranchées`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Préfixe des tokens :`}),` `,(0,c.jsx)(t.code,{children:`--u-`}),`, neutre et identique pour toutes les marques (D4).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Préfixe des balises du socle :`}),` `,(0,c.jsx)(t.code,{children:`u-`}),` (`,(0,c.jsx)(t.code,{children:`u-button`}),`, `,(0,c.jsx)(t.code,{children:`u-modal`}),`…), aligné sur les tokens ; il ne sert qu'à l'enregistrement par défaut (Storybook, démo, usage sans marque). Les événements propres au socle suivent (`,(0,c.jsx)(t.code,{children:`u-close`}),`) ; le bouton, lui, émet le `,(0,c.jsx)(t.code,{children:`click`}),` natif de son contrôle, sans événement dupliqué (amendement du 11 novembre 2026).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Deux versions d'une même marque sur une page :`}),` non couvert, jugé peu probable ; les règles de D2 gardent la migration localisée. Amendement du 11 novembre 2026 : un second enregistrement du même préfixe (autre copie du design system chargée par un autre micro-frontend, rechargement à chaud) ne fait plus échouer la page. Les définitions existantes sont conservées, avec un avertissement si elles diffèrent : les deux applications utilisent alors la version chargée en premier. C'est un repli, pas une prise en charge.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Publication :`}),` registre privé interne (Artifactory), configuré hors de ce poste ; démo d'abord, via `,(0,c.jsx)(t.code,{children:`npm pack`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Packages :`}),` `,(0,c.jsx)(t.code,{children:`@unicorne/tokens`}),` et `,(0,c.jsx)(t.code,{children:`@unicorne/components`}),`, dans un dépôt à workspaces npm (`,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-adr-0003-packages-tokens-et-composants--docs`,children:`ADR 0003`}),`, 13 novembre 2026).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Production des tokens :`}),` sources DTCG générées en CSS par Terrazzo, sur les trois niveaux (ADR 0002, 12 novembre 2026).`]}),`
`]})]})}function s(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),r(),i()})))()}l();export{s as default};