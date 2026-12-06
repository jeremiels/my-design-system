import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t}from"./chunk-W22LQPXL-2iraCNOQ.js";import{C as n,S as r,x as i,y as a}from"./iframe-Dk-EjHG6.js";var o;function s(){return(s=e((()=>{o=new URL(`0004-plateformes-natives-et-figma-CAiMO8n9.svg`,import.meta.url).href})))()}function c(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,ul:`ul`,...n(),...e.components};return(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(a,{title:`Documentation/ADR/0004 Plateformes natives et Figma`}),`
`,(0,u.jsx)(t.h1,{id:`adr-0004--plateformes-natives-et-figma`,children:`ADR 0004 — Plateformes natives et Figma`}),`
`,(0,u.jsxs)(t.p,{children:[(0,u.jsx)(t.strong,{children:`Statut :`}),` accepté · `,(0,u.jsx)(t.strong,{children:`Date :`}),` 13 novembre 2026`]}),`
`,(0,u.jsx)(t.h2,{id:`contexte`,children:`Contexte`}),`
`,(0,u.jsxs)(t.p,{children:[`L'`,(0,u.jsx)(t.a,{href:`?path=/docs/documentation-adr-0003-packages-tokens-et-composants--docs`,children:`ADR 0003`}),` fait de `,(0,u.jsx)(t.code,{children:`@unicorne/tokens`}),` la source des thèmes du web, d'iOS et d'Android. Il laisse ouvertes les sorties natives, leur distribution et les unités des sources. L'`,(0,u.jsx)(t.a,{href:`?path=/docs/documentation-adr-0002-tokens-au-format-dtcg--docs`,children:`ADR 0002`}),` laisse ouvert l'export depuis Figma.`]}),`
`,(0,u.jsxs)(t.p,{children:[`Les équipes iOS et Android implémentent les composants en SwiftUI et en Jetpack Compose. Elles n'utilisent ni Node ni npm. Ce dépôt est un dépôt npm. Sa CI tourne sur GitHub Actions, et le socle se publie sur Artifactory (`,(0,u.jsx)(t.a,{href:`?path=/docs/documentation-adr-0001-architecture-multi-marque--docs`,children:`ADR 0001`}),`).`]}),`
`,(0,u.jsx)(t.p,{children:`Faits vérifiés le 13 novembre 2026, avec leurs sources en fin de page :`}),`
`,(0,u.jsxs)(t.ul,{children:[`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Variables Figma :`}),` six types. Aux couleurs, nombres, textes et booléens, Figma Motion ajoute Timing, une durée en `,(0,u.jsx)(t.code,{children:`ms`}),`, et Easing, une courbe de Bézier ou un ressort.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Ombres et typographie dans Figma :`}),` aucune variable ne les porte. Une ombre est un style d'effet, une typographie un style de texte.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Import DTCG natif de Figma :`}),` il accepte les dimensions en `,(0,u.jsx)(t.code,{children:`px`}),` et les durées en `,(0,u.jsx)(t.code,{children:`s`}),`, sans autre unité. Il lit une durée comme un nombre, et n'importe ni `,(0,u.jsx)(t.code,{children:`cubicBezier`}),` ni `,(0,u.jsx)(t.code,{children:`shadow`}),`.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Export natif de Figma :`}),` les modes d'une collection, en JSON.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Tokens Studio :`}),` ce plugin lit et écrit les variables Timing et Easing comme des tokens `,(0,u.jsx)(t.code,{children:`duration`}),` et `,(0,u.jsx)(t.code,{children:`cubicBezier`}),`. Il ignore les ressorts, sans équivalent DTCG.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`API REST des variables Figma :`}),` réservée au plan Enterprise, en lecture comme en écriture.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Collections étendues de Figma :`}),` une marque y décline les variables d'un fichier partagé. Elles sont réservées au plan Enterprise.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Générateurs :`}),` `,(0,u.jsx)(t.code,{children:`@terrazzo/plugin-swift`}),` produit un catalogue d'assets Xcode, et il est expérimental. Aucun plugin Terrazzo pour Compose n'est documenté. Style Dictionary 5 produit du Swift et du Compose, sans support confirmé des modifiers du resolver.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`iOS :`}),` Swift Package Manager lit un package dans un dépôt git, avec son `,(0,u.jsx)(t.code,{children:`Package.swift`}),` à la racine, ou dans un registre (SE-0292). Artifactory est un registre Swift depuis sa version 7.41.4. Le support des registres par Xcode varie selon sa version.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Android :`}),` Gradle construit un artefact Maven. Artifactory héberge les dépôts Maven.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Valeurs transmises aux vues natives :`}),` Compose transmet les valeurs de `,(0,u.jsx)(t.code,{children:`MaterialTheme`}),` par `,(0,u.jsx)(t.code,{children:`CompositionLocal`}),`. SwiftUI transmet des valeurs à ses vues par `,(0,u.jsx)(t.code,{children:`EnvironmentValues`}),`.`]}),`
`]}),`
`,(0,u.jsx)(t.h3,{id:`critères-de-décision`,children:`Critères de décision`}),`
`,(0,u.jsxs)(t.ol,{children:[`
`,(0,u.jsx)(t.li,{children:`Le web, iOS, Android et Figma lisent une seule source.`}),`
`,(0,u.jsx)(t.li,{children:`Un token de composant et sa liaison web changent dans une seule PR (ADR 0003, D5).`}),`
`,(0,u.jsx)(t.li,{children:`Les équipes natives n'installent ni Node ni npm.`}),`
`,(0,u.jsx)(t.li,{children:`Une marque change les valeurs sur iOS et Android sans forker les composants natifs (ADR 0001, critère 1).`}),`
`,(0,u.jsx)(t.li,{children:`Les règles des niveaux et le contraste s'appliquent à chaque valeur, même quand elle vient de Figma.`}),`
`]}),`
`,(0,u.jsx)(t.h2,{id:`vue-densemble`,children:`Vue d'ensemble`}),`
`,(0,u.jsx)(`img`,{src:o,alt:`Figma propose des valeurs par PR et reçoit les tokens après le merge. Les sources DTCG génèrent du CSS, du Kotlin et du Swift. Au tag de version, GitHub Actions publie sur npm, Maven et le registre Swift d'Artifactory. Les composants web, Android et iOS en dépendent, puis les applications.`,style:{width:`100%`,height:`auto`}}),`
`,(0,u.jsxs)(t.ul,{children:[`
`,(0,u.jsxs)(t.li,{children:[`Les sources DTCG de `,(0,u.jsx)(t.code,{children:`packages/tokens/src/`}),` sont la seule source. Figma propose des valeurs par PR et reçoit les tokens après le merge (D1, D2).`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.code,{children:`npm run tokens`}),` génère une sortie par plateforme : CSS, Kotlin et Swift (D4).`]}),`
`,(0,u.jsxs)(t.li,{children:[`Un tag `,(0,u.jsx)(t.code,{children:`@unicorne/tokens@x.y.z`}),` lance une GitHub Action. Elle publie la même version sur npm, Maven et le registre Swift d'Artifactory (D6).`]}),`
`,(0,u.jsx)(t.li,{children:`Les dépôts des composants Android et iOS dépendent de l'artefact de leur plateforme. Ils ne lisent pas ce dépôt (D7).`}),`
`,(0,u.jsx)(t.li,{children:`Une application native injecte les tokens d'une marque dans ses vues (D5). Une application web charge la feuille d'une marque.`}),`
`]}),`
`,(0,u.jsx)(t.h2,{id:`d1--où-vivent-les-sources`,children:`D1 — Où vivent les sources`}),`
`,(0,u.jsxs)(t.ul,{children:[`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Option A — Un dépôt dédié aux sources DTCG, relié à Figma.`}),` Un token de composant demande deux PR, et une publication des tokens entre les deux.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsxs)(t.strong,{children:[`Option B — Ce dépôt, dans `,(0,u.jsx)(t.code,{children:`packages/tokens/src/`})]}),`, comme le décide l'ADR 0003 (D5). Figma et les plateformes natives reçoivent des sorties générées.`]}),`
`]}),`
`,(0,u.jsxs)(t.p,{children:[(0,u.jsx)(t.strong,{children:`Décision : B.`}),` Un fichier `,(0,u.jsx)(t.code,{children:`CODEOWNERS`}),` donne aux designers la relecture de `,(0,u.jsx)(t.code,{children:`packages/tokens/src/`}),`. Séparer le package plus tard garde son historique (`,(0,u.jsx)(t.code,{children:`git subtree split`}),`).`]}),`
`,(0,u.jsx)(t.h2,{id:`d2--rôle-de-figma`,children:`D2 — Rôle de Figma`}),`
`,(0,u.jsxs)(t.ul,{children:[`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Option A — Figma est la source, et git reçoit ses exports.`}),` Figma n'a pas de variable pour `,(0,u.jsx)(t.code,{children:`shadow`}),`. Il ne vérifie ni les niveaux ni le contraste. Il exporte ses modes en JSON, sans resolver.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Option B — Git est la source, et Figma reçoit les tokens.`}),` Un designer propose une valeur depuis Figma. Elle arrive dans git par une PR.`]}),`
`]}),`
`,(0,u.jsx)(t.p,{children:(0,u.jsx)(t.strong,{children:`Décision : B.`})}),`
`,(0,u.jsxs)(t.ul,{children:[`
`,(0,u.jsx)(t.li,{children:`Créer, renommer ou retirer un token se fait dans git. Changer son niveau ou un modifier aussi. Le nom d'un token est l'API de trois plateformes (ADR 0003, D4).`}),`
`,(0,u.jsx)(t.li,{children:`Une valeur peut venir de Figma. Le designer exporte le mode Figma, puis un développeur ou un script reporte la valeur dans la source.`}),`
`,(0,u.jsxs)(t.li,{children:[`La valeur arrive par une PR, que la CI vérifie : niveaux, contraste et `,(0,u.jsx)(t.code,{children:`tokens:check`}),`. Un designer et un développeur la relisent.`]}),`
`,(0,u.jsx)(t.li,{children:`Le build écrit les fichiers qu'importe Figma : un fichier DTCG par mode Figma.`}),`
`,(0,u.jsx)(t.li,{children:`Après le merge, Figma reçoit les tokens. Avec le plan Enterprise, la CI les écrit par l'API REST. Sans lui, une personne lance l'import natif ou un plugin.`}),`
`,(0,u.jsxs)(t.li,{children:[`Les tokens `,(0,u.jsx)(t.code,{children:`duration`}),` et `,(0,u.jsx)(t.code,{children:`cubicBezier`}),` deviennent des variables Timing et Easing. L'import natif ne crée pas ces variables : un plugin, comme Tokens Studio, les crée.`]}),`
`,(0,u.jsx)(t.li,{children:`Une courbe Easing reliée à un token est une courbe de Bézier. Un ressort de Figma n'a pas d'équivalent DTCG.`}),`
`,(0,u.jsxs)(t.li,{children:[`Les tokens `,(0,u.jsx)(t.code,{children:`shadow`}),` restent dans git seulement : Figma n'a pas de variable d'ombre.`]}),`
`,(0,u.jsx)(t.li,{children:`Une marque suit le même flux dans son dépôt. Son fichier Figma décline celui du socle, par une collection étendue ou par une copie.`}),`
`]}),`
`,(0,u.jsx)(t.h2,{id:`d3--unités-des-sources`,children:`D3 — Unités des sources`}),`
`,(0,u.jsxs)(t.ul,{children:[`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsxs)(t.strong,{children:[`Option A — `,(0,u.jsx)(t.code,{children:`rem`}),` (statu quo).`]}),` L'import natif de Figma refuse cette unité. Chaque sortie native convertit `,(0,u.jsx)(t.code,{children:`rem`}),`.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsxs)(t.strong,{children:[`Option B — `,(0,u.jsx)(t.code,{children:`px`}),`, l'unité qu'importe Figma.`]}),` Chaque sortie convertit vers les unités de sa plateforme.`]}),`
`]}),`
`,(0,u.jsx)(t.p,{children:(0,u.jsx)(t.strong,{children:`Décision : B.`})}),`
`,(0,u.jsxs)(t.ul,{children:[`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.code,{children:`tokensCss`}),` écrit en `,(0,u.jsx)(t.code,{children:`rem`}),` les tokens qui sont en `,(0,u.jsx)(t.code,{children:`rem`}),` aujourd'hui : les espacements de `,(0,u.jsx)(t.code,{children:`dimension`}),` et les tailles de `,(0,u.jsx)(t.code,{children:`font-size`}),` (1 rem = 16 px).`]}),`
`,(0,u.jsx)(t.li,{children:`Le CSS généré reste identique.`}),`
`,(0,u.jsxs)(t.li,{children:[`iOS lit `,(0,u.jsx)(t.code,{children:`px`}),` en points, Android en `,(0,u.jsx)(t.code,{children:`dp`}),`.`]}),`
`,(0,u.jsxs)(t.li,{children:[`Les durées restent en `,(0,u.jsx)(t.code,{children:`ms`}),`, l'unité des variables Timing. iOS les lit en secondes (`,(0,u.jsx)(t.code,{children:`TimeInterval`}),`), Android en millisecondes.`]}),`
`,(0,u.jsxs)(t.li,{children:[`Une taille de police suit la taille de texte choisie par l'utilisateur : `,(0,u.jsx)(t.code,{children:`rem`}),` sur le web, `,(0,u.jsx)(t.code,{children:`sp`}),` sur Android, Dynamic Type sur iOS.`]}),`
`]}),`
`,(0,u.jsx)(t.h2,{id:`d4--générateurs-natifs`,children:`D4 — Générateurs natifs`}),`
`,(0,u.jsxs)(t.ul,{children:[`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsxs)(t.strong,{children:[`Option A — `,(0,u.jsx)(t.code,{children:`@terrazzo/plugin-swift`}),` et Style Dictionary.`]}),` Deux outils de plus, chacun avec sa lecture du resolver. Le premier est expérimental, le second ne confirme pas les modifiers.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsxs)(t.strong,{children:[`Option B — Deux plugins Terrazzo du socle, dans `,(0,u.jsx)(t.code,{children:`packages/tokens/plugins/`}),`.`]}),` Ils lisent le resolver comme `,(0,u.jsx)(t.code,{children:`tokensCss`}),`, avec les mêmes contrôles des niveaux.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Option C — Chaque équipe native génère ses sorties depuis le package npm.`}),` Elle installe Node, et trois chaînes divergent. L'ADR 0003 (D6) écarte cette option.`]}),`
`]}),`
`,(0,u.jsxs)(t.p,{children:[(0,u.jsx)(t.strong,{children:`Décision : B.`}),` `,(0,u.jsx)(t.code,{children:`tokensKotlin`}),` écrit du Kotlin pour Compose, et `,(0,u.jsx)(t.code,{children:`tokensSwift`}),` du Swift pour SwiftUI. Leurs sorties sont commitées, comme `,(0,u.jsx)(t.code,{children:`tokens.css`}),`. `,(0,u.jsx)(t.code,{children:`tokens:check`}),` les compare aux sources.`]}),`
`,(0,u.jsx)(t.p,{children:`Chaque plateforme traduit les modifiers du resolver :`}),`
`,(0,u.jsxs)(`table`,{children:[(0,u.jsx)(`thead`,{children:(0,u.jsxs)(`tr`,{children:[(0,u.jsx)(`th`,{children:`Modifier`}),(0,u.jsx)(`th`,{children:`Web`}),(0,u.jsx)(`th`,{children:`iOS`}),(0,u.jsx)(`th`,{children:`Android`})]})}),(0,u.jsxs)(`tbody`,{children:[(0,u.jsxs)(`tr`,{children:[(0,u.jsxs)(`td`,{children:[(0,u.jsx)(t.code,{children:`theme`}),` (`,(0,u.jsx)(t.code,{children:`light`}),`, `,(0,u.jsx)(t.code,{children:`dark`}),`)`]}),(0,u.jsxs)(`td`,{children:[(0,u.jsx)(t.code,{children:`[data-theme]`}),`, `,(0,u.jsx)(t.code,{children:`prefers-color-scheme`})]}),(0,u.jsxs)(`td`,{children:[`Apparence du système, `,(0,u.jsx)(t.code,{children:`colorScheme`})]}),(0,u.jsx)(`td`,{children:(0,u.jsx)(t.code,{children:`isSystemInDarkTheme()`})})]}),(0,u.jsxs)(`tr`,{children:[(0,u.jsxs)(`td`,{children:[(0,u.jsx)(t.code,{children:`motion`}),` (`,(0,u.jsx)(t.code,{children:`full`}),`, `,(0,u.jsx)(t.code,{children:`reduced`}),`)`]}),(0,u.jsx)(`td`,{children:(0,u.jsx)(t.code,{children:`prefers-reduced-motion`})}),(0,u.jsx)(`td`,{children:(0,u.jsx)(t.code,{children:`accessibilityReduceMotion`})}),(0,u.jsx)(`td`,{children:`Réglage « Supprimer les animations »`})]}),(0,u.jsxs)(`tr`,{children:[(0,u.jsxs)(`td`,{children:[(0,u.jsx)(t.code,{children:`button-variant`}),`, `,(0,u.jsx)(t.code,{children:`button-size`}),`, `,(0,u.jsx)(t.code,{children:`alert-variant`})]}),(0,u.jsxs)(`td`,{children:[`Attribut de l'hôte (`,(0,u.jsx)(t.code,{children:`variant`}),`)`]}),(0,u.jsx)(`td`,{children:(0,u.jsx)(t.code,{children:`enum ButtonVariant`})}),(0,u.jsx)(`td`,{children:(0,u.jsx)(t.code,{children:`enum class ButtonVariant`})})]})]})]}),`
`,(0,u.jsx)(t.h2,{id:`d5--tokens-dans-les-composants-natifs`,children:`D5 — Tokens dans les composants natifs`}),`
`,(0,u.jsxs)(t.ul,{children:[`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Option A — Des constantes globales`}),` (`,(0,u.jsx)(t.code,{children:`UnicorneTokens.buttonBackgroundColor`}),`). Une marque recompile alors les composants natifs avec ses valeurs : elle les forke.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Option B — Un objet de tokens, injecté dans l'arbre des vues.`}),` Compose le transmet par `,(0,u.jsx)(t.code,{children:`CompositionLocal`}),`, SwiftUI par `,(0,u.jsx)(t.code,{children:`EnvironmentValues`}),`. `,(0,u.jsx)(t.code,{children:`MaterialTheme`}),` transmet ainsi ses valeurs en Compose.`]}),`
`]}),`
`,(0,u.jsxs)(t.p,{children:[(0,u.jsx)(t.strong,{children:`Décision : B.`}),` C'est l'équivalent natif de la cascade.`]}),`
`,(0,u.jsxs)(t.ul,{children:[`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.code,{children:`tokensKotlin`}),` et `,(0,u.jsx)(t.code,{children:`tokensSwift`}),` écrivent un type, et l'instance qui porte les valeurs du socle.`]}),`
`,(0,u.jsx)(t.li,{children:`Une marque génère sa propre instance de ce type.`}),`
`,(0,u.jsx)(t.li,{children:`L'application injecte l'instance de sa marque à la racine de ses vues.`}),`
`,(0,u.jsx)(t.li,{children:`L'instance porte les valeurs des deux thèmes. Le composant lit celles du thème courant.`}),`
`]}),`
`,(0,u.jsx)(t.h2,{id:`d6--distribution`,children:`D6 — Distribution`}),`
`,(0,u.jsxs)(t.ul,{children:[`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Option A — npm pour toutes les plateformes.`}),` Gradle et Xcode ne lisent pas npm : les équipes natives installent Node.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Option B — Le format de chaque plateforme, publié par la CI de ce dépôt :`}),` npm pour le web, Maven pour Android, un package Swift pour iOS.`]}),`
`]}),`
`,(0,u.jsx)(t.p,{children:(0,u.jsx)(t.strong,{children:`Décision : B.`})}),`
`,(0,u.jsxs)(t.ul,{children:[`
`,(0,u.jsxs)(t.li,{children:[`Un tag `,(0,u.jsx)(t.code,{children:`@unicorne/tokens@x.y.z`}),` lance un workflow GitHub Actions. Il publie la même version sur les trois registres d'Artifactory.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Android :`}),` un module Gradle, `,(0,u.jsx)(t.code,{children:`packages/tokens/android/`}),`, compile le Kotlin généré et publie un artefact Maven. La CI le compile à chaque PR. Le développement du socle n'utilise pas Gradle.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`iOS :`}),` la CI publie le Swift généré dans le registre Swift d'Artifactory, avec `,(0,u.jsx)(t.code,{children:`swift package-registry publish`}),` (SE-0391).`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Repli pour iOS :`}),` si Xcode ne lit pas ce registre, la CI pousse le package dans un dépôt git miroir. Personne n'édite ce miroir.`]}),`
`,(0,u.jsx)(t.li,{children:`Une marque publie ses trois sorties de la même façon, sous son nom.`}),`
`]}),`
`,(0,u.jsx)(t.h2,{id:`d7--dépôts-des-composants-natifs`,children:`D7 — Dépôts des composants natifs`}),`
`,(0,u.jsxs)(t.ul,{children:[`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Option A — Dans ce dépôt.`}),` La CI demande Node, Gradle et Xcode. Les équipes natives travaillent dans un dépôt npm.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Option B — Un dépôt par plateforme.`}),` Chacun dépend de l'artefact de tokens de sa plateforme, sur une plage majeure.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Option C — Un dépôt Compose Multiplatform pour les deux.`}),` Il est stable sur iOS depuis sa version 1.8.0 (mai 2025). Une seule implémentation, mais les composants iOS ne sont pas en SwiftUI.`]}),`
`]}),`
`,(0,u.jsxs)(t.p,{children:[(0,u.jsx)(t.strong,{children:`Décision : B`}),`, sauf si les équipes natives choisissent C. Avec C, iOS lit l'artefact Maven, sans package Swift.`]}),`
`,(0,u.jsxs)(t.p,{children:[`Les dépôts natifs suivent les règles de `,(0,u.jsx)(t.code,{children:`@unicorne/components`}),`. Un composant lit ses tokens de composant, jamais une valeur. Il associe chaque modifier à son API, comme l'attribut `,(0,u.jsx)(t.code,{children:`variant`}),` sur le web.`]}),`
`,(0,u.jsx)(t.h2,{id:`récapitulatif`,children:`Récapitulatif`}),`
`,(0,u.jsxs)(`table`,{children:[(0,u.jsx)(`thead`,{children:(0,u.jsxs)(`tr`,{children:[(0,u.jsx)(`th`,{children:`Décision`}),(0,u.jsx)(`th`,{children:`Choix`}),(0,u.jsx)(`th`,{children:`Pourquoi`})]})}),(0,u.jsxs)(`tbody`,{children:[(0,u.jsxs)(`tr`,{children:[(0,u.jsx)(`td`,{children:`D1 — Sources`}),(0,u.jsxs)(`td`,{children:[`Dans `,(0,u.jsx)(t.code,{children:`packages/tokens/src/`}),`, avec `,(0,u.jsx)(t.code,{children:`CODEOWNERS`})]}),(0,u.jsx)(`td`,{children:`Un token de composant et sa liaison web dans une PR`})]}),(0,u.jsxs)(`tr`,{children:[(0,u.jsx)(`td`,{children:`D2 — Figma`}),(0,u.jsx)(`td`,{children:`Propose des valeurs par PR ; reçoit les tokens après le merge`}),(0,u.jsx)(`td`,{children:`Les règles des niveaux et le contraste vérifient chaque valeur`})]}),(0,u.jsxs)(`tr`,{children:[(0,u.jsx)(`td`,{children:`D3 — Unités`}),(0,u.jsxs)(`td`,{children:[(0,u.jsx)(t.code,{children:`px`}),` dans les sources ; `,(0,u.jsx)(t.code,{children:`rem`}),` dans le CSS`]}),(0,u.jsx)(`td`,{children:`L'unité qu'importe Figma, sans conversion`})]}),(0,u.jsxs)(`tr`,{children:[(0,u.jsx)(`td`,{children:`D4 — Générateurs`}),(0,u.jsxs)(`td`,{children:[(0,u.jsx)(t.code,{children:`tokensKotlin`}),` et `,(0,u.jsx)(t.code,{children:`tokensSwift`}),`, plugins Terrazzo du socle`]}),(0,u.jsx)(`td`,{children:`Une lecture du resolver, les mêmes contrôles`})]}),(0,u.jsxs)(`tr`,{children:[(0,u.jsx)(`td`,{children:`D5 — Tokens natifs`}),(0,u.jsx)(`td`,{children:`Un objet de tokens injecté dans les vues`}),(0,u.jsx)(`td`,{children:`Une marque change les valeurs sans forker`})]}),(0,u.jsxs)(`tr`,{children:[(0,u.jsx)(`td`,{children:`D6 — Distribution`}),(0,u.jsx)(`td`,{children:`npm, Maven et registre Swift d'Artifactory, à chaque tag`}),(0,u.jsx)(`td`,{children:`Chaque plateforme lit son format, sans Node`})]}),(0,u.jsxs)(`tr`,{children:[(0,u.jsx)(`td`,{children:`D7 — Composants natifs`}),(0,u.jsx)(`td`,{children:`Un dépôt par plateforme`}),(0,u.jsx)(`td`,{children:`Chaque équipe garde ses outils`})]})]})]}),`
`,(0,u.jsx)(t.h2,{id:`conséquences`,children:`Conséquences`}),`
`,(0,u.jsx)(t.p,{children:`Cet ADR ne change aucun fichier de code. Les pages de référence décrivent le système tel qu'il est : elles changent avec le code.`}),`
`,(0,u.jsxs)(t.ul,{children:[`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Sources :`}),` dimensions en `,(0,u.jsx)(t.code,{children:`px`}),`. `,(0,u.jsx)(t.code,{children:`tokensCss`}),` convertit, et `,(0,u.jsx)(t.code,{children:`tokens:check`}),` prouve que le CSS ne change pas.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Plugins :`}),` `,(0,u.jsx)(t.code,{children:`tokensKotlin`}),` et `,(0,u.jsx)(t.code,{children:`tokensSwift`}),`, dans `,(0,u.jsx)(t.code,{children:`packages/tokens/plugins/`}),`, exportés pour les marques. Une sortie pour l'import de Figma.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Android :`}),` le module Gradle `,(0,u.jsx)(t.code,{children:`packages/tokens/android/`}),`.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`CI :`}),` un workflow de publication, lancé par le tag `,(0,u.jsx)(t.code,{children:`@unicorne/tokens@x.y.z`}),`.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Dépôt :`}),` un fichier `,(0,u.jsx)(t.code,{children:`CODEOWNERS`}),` pour `,(0,u.jsx)(t.code,{children:`packages/tokens/src/`}),`.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Figma :`}),` un fichier Figma du socle, qui reçoit ses variables depuis git.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Documentation :`}),` amendements de l'ADR 0001, de l'ADR 0002 (export Figma) et de l'ADR 0003 (questions ouvertes), et `,(0,u.jsx)(t.code,{children:`AGENTS.md`}),`.`]}),`
`]}),`
`,(0,u.jsx)(t.h2,{id:`questions-ouvertes`,children:`Questions ouvertes`}),`
`,(0,u.jsxs)(t.ul,{children:[`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Plan et outil Figma :`}),` le plan Enterprise décide de l'écriture par la CI et des collections étendues pour les marques. L'outil, import natif ou Tokens Studio, décide des variables Timing et Easing.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Forme des sorties natives :`}),` catalogue d'assets ou code, `,(0,u.jsx)(t.code,{children:`ColorScheme`}),` de Material 3 ou type du socle. Le choix se fait avec les équipes iOS et Android.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Registre Swift :`}),` à tester avec la version d'Xcode de l'équipe iOS, avant le repli sur un dépôt miroir.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`SwiftUI ou Compose Multiplatform`}),` pour iOS (D7).`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Identifiants :`}),` le `,(0,u.jsx)(t.code,{children:`groupId`}),` Maven et le scope du registre Swift.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Polices :`}),` une famille DTCG est une liste (`,(0,u.jsx)(t.code,{children:`Helvetica Neue`}),`, `,(0,u.jsx)(t.code,{children:`sans-serif`}),`). Figma n'importe qu'un nom, et `,(0,u.jsx)(t.code,{children:`sans-serif`}),` n'existe que sur le web.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Anneau de focus :`}),` `,(0,u.jsx)(t.code,{children:`focus-ring`}),` est propre au web. iOS et Android dessinent leur propre focus.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Contraste :`}),` `,(0,u.jsx)(t.code,{children:`contrastFailures()`}),` mesure le CSS dans un navigateur. Un contrôle des valeurs résolues couvrirait toutes les plateformes.`]}),`
`]}),`
`,(0,u.jsx)(t.h2,{id:`sources`,children:`Sources`}),`
`,(0,u.jsx)(t.p,{children:`Consultées le 13 novembre 2026.`}),`
`,(0,u.jsx)(t.p,{children:(0,u.jsx)(t.strong,{children:`Figma`})}),`
`,(0,u.jsxs)(t.ul,{children:[`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.a,{href:`https://help.figma.com/hc/en-us/articles/14506821864087-Overview-of-variables-collections-and-modes`,rel:`nofollow`,children:`Overview of variables, collections, and modes`}),` (aide de Figma) : six types de variables, dont Timing et Easing ; aucune variable d'ombre ni de typographie.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.a,{href:`https://help.figma.com/hc/en-us/articles/15343816063383-Modes-for-variables`,rel:`nofollow`,children:`Modes for variables`}),` (aide de Figma) : import DTCG, types acceptés, unités `,(0,u.jsx)(t.code,{children:`px`}),` et `,(0,u.jsx)(t.code,{children:`s`}),`, export des modes en JSON.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.a,{href:`https://developers.figma.com/docs/rest-api/variables-endpoints`,rel:`nofollow`,children:`Variables endpoints`}),` (documentation développeur de Figma) : API REST des variables, plan Enterprise.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.a,{href:`https://help.figma.com/hc/en-us/articles/35794667554839`,rel:`nofollow`,children:`Extended collections`}),` (aide de Figma) : collections étendues, plan Enterprise.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.a,{href:`https://forum.figma.com/ask-the-community-7/native-variable-export-feature-47831`,rel:`nofollow`,children:`Native variable export feature`}),` (forum de Figma) : déploiement de l'export des modes, de novembre à décembre 2025.`]}),`
`]}),`
`,(0,u.jsx)(t.p,{children:(0,u.jsx)(t.strong,{children:`Générateurs`})}),`
`,(0,u.jsxs)(t.ul,{children:[`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.a,{href:`https://github.com/tokens-studio/figma-plugin/pull/4003`,rel:`nofollow`,children:`Import TIMING and EASING variables as duration and cubicBezier`}),` (Tokens Studio, octobre 2026) : correspondance des types, ressorts ignorés.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.a,{href:`https://terrazzo.app/docs/guides/import-from-figma/`,rel:`nofollow`,children:`Import from Figma`}),` (Terrazzo) : `,(0,u.jsx)(t.code,{children:`tz import`}),`, variables lues avec le plan Enterprise.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.a,{href:`https://terrazzo.app/docs/integrations/swift/`,rel:`nofollow`,children:`Swift`}),` (Terrazzo) : `,(0,u.jsx)(t.code,{children:`@terrazzo/plugin-swift`}),`, expérimental.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.a,{href:`https://lists.w3.org/Archives/Public/public-design-tokens-log/2025Nov/0006.html`,rel:`nofollow`,children:`Support de DTCG 2025.10 par Style Dictionary`}),` (W3C, novembre 2025).`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.a,{href:`https://help.zeroheight.com/hc/en-us/articles/48049028236187`,rel:`nofollow`,children:`Sorties de Style Dictionary 5`}),` (zeroheight) : Swift et Compose.`]}),`
`]}),`
`,(0,u.jsx)(t.p,{children:(0,u.jsx)(t.strong,{children:`iOS`})}),`
`,(0,u.jsxs)(t.ul,{children:[`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.a,{href:`https://forums.swift.org/t/allow-package-swift-to-not-be-at-the-root-of-the-repository/60431`,rel:`nofollow`,children:`Allow Package.swift to not be at the root of the repository`}),` (Swift Forums) : un package versionné a son `,(0,u.jsx)(t.code,{children:`Package.swift`}),` à la racine du dépôt.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.a,{href:`https://forums.swift.org/t/accepted-with-modifications-se-0292-package-registry-service/49849`,rel:`nofollow`,children:`SE-0292 : Package Registry Service`}),` (Swift Forums).`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.a,{href:`https://github.com/swiftlang/swift-evolution/blob/main/proposals/0391-package-registry-publish.md`,rel:`nofollow`,children:`SE-0391 : Package Registry Publish`}),` (Swift Evolution) : `,(0,u.jsx)(t.code,{children:`swift package-registry publish`}),`, depuis Swift 5.9.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.a,{href:`https://jfrog.com/help/r/jfrog-artifactory-documentation/swift-repositories`,rel:`nofollow`,children:`Swift Repositories`}),` (JFrog) : registre Swift d'Artifactory, depuis la version 7.41.4.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.a,{href:`https://forums.swift.org/t/package-registry-support-in-xcode/73626`,rel:`nofollow`,children:`Package registry support in Xcode`}),` (Swift Forums) : support variable selon la version d'Xcode.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.a,{href:`https://developer.apple.com/documentation/swiftui/environmentvalues`,rel:`nofollow`,children:`EnvironmentValues`}),` (Apple) : valeurs transmises aux vues SwiftUI.`]}),`
`]}),`
`,(0,u.jsx)(t.p,{children:(0,u.jsx)(t.strong,{children:`Android`})}),`
`,(0,u.jsxs)(t.ul,{children:[`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.a,{href:`https://developer.android.com/develop/ui/compose/designsystems/custom`,rel:`nofollow`,children:`Custom design systems in Compose`}),` (Android) : design system propre, sur le modèle de Material.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.a,{href:`https://developer.android.com/develop/ui/compose/compositionlocal`,rel:`nofollow`,children:`Locally scoped data with CompositionLocal`}),` (Android) : transmission du thème.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.a,{href:`https://blog.jetbrains.com/kotlin/2025/05/compose-multiplatform-1-8-0-released-compose-multiplatform-for-ios-is-stable-and-production-ready/`,rel:`nofollow`,children:`Compose Multiplatform 1.8.0`}),` (JetBrains) : iOS stable, mai 2025.`]}),`
`]})]})}function l(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,u.jsx)(t,{...e,children:(0,u.jsx)(c,{...e})}):c(e)}var u;function d(){return(d=e((()=>{u=t(),r(),i(),s()})))()}d();export{l as default};