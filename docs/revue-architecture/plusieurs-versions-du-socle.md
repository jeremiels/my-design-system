# Plusieurs versions du socle sur une page

**Spike du 29 novembre 2026.** Une page affiche deux design systems de deux équipes, chacun sur sa version du socle. Ce document dit ce qui tient et ce qui casse.

## Montage

- ACME est sur le socle 0.0.0. Nova est sur le socle 2.0.0.
- Nova est une marque minimale, en JavaScript : une palette verte, `button`, `alert` et `modal` (`examples/nova-design-system/`).
- `scripts/later-base.mjs` dérive la version 2.0.0 des archives du socle. Elle fait deux changements qu'une version suivante peut faire :
  - elle renomme `--u-color-action-background` en `--u-color-action-fill` ;
  - elle passe `--u-radius-md` de 0,25rem à 0,5rem.
- npm installe deux copies de `@unicorne/components` : celle d'ACME sous la page, celle de Nova sous `@nova/design-system`. Lit n'a qu'une copie, partagée.
- La page `examples/multi-brand-page/` est celle d'ACME. Elle contient une zone Nova, qui contient elle-même une zone ACME.
- Les deux fichiers de test chargent les feuilles de deux façons :
  - `guest-zone.test.ts` : la feuille d'ACME, et le seul `theme.css` de Nova ([ADR 0013](../adr/0013-portees-de-marque-et-de-theme.mdx), D4) ;
  - `both-sheets.test.ts` : la feuille complète de chaque marque.
- `npm run example` construit Nova et installe les deux marques, puis lance les tests. Un test qui documente une casse s'écrit `it.fails`. Quand la casse est corrigée, il échoue : on le remplace alors par `it`.

## Résultats

| Vérification                                                     | Zone invitée (`theme.css`)                         | Deux feuilles complètes                           |
| ---------------------------------------------------------------- | -------------------------------------------------- | ------------------------------------------------- |
| Chaque balise est enregistrée par la copie du socle de sa marque | Tient                                              | Tient                                             |
| Une modale rend le bouton de sa marque                           | Tient                                              | Non testé                                         |
| Lit n'est chargé qu'une fois                                     | Tient                                              | Non testé                                         |
| Le bouton d'ACME a sa couleur, dans la zone Nova aussi           | Tient                                              | Tient                                             |
| Le bouton de Nova a sa couleur                                   | **Casse** : fond transparent                       | Tient                                             |
| Les composants de Nova ont les valeurs du socle 2.0.0            | **Casse** : rayon de 0,25rem, celui du socle 0.0.0 | Tient                                             |
| Les composants d'ACME gardent les valeurs du socle 0.0.0         | Tient                                              | **Casse** : rayon de 0,5rem, celui du socle 2.0.0 |

## Ce que montre le spike

- **Le registre tient.** Chaque préfixe a ses classes, et `tagFor()` rend les composants internes de la bonne marque. Aucun conflit ne survient ([ADR 0012](../adr/0012-coexistence-des-enregistrements.mdx)).
- **Les tokens cassent.** `--u-*` est un espace de noms unique pour toute la page :
  - les tokens primitifs et sémantiques sont déclarés une fois pour la page, sur `:root, [data-brand]` ;
  - les tokens de composant sont déclarés sur `:host`, et suivent la version du composant ;
  - un composant lit donc ses tokens de composant dans sa version, mais ses tokens sémantiques dans la version de la page.
- **Avec une zone invitée,** Nova lit les tokens du socle 0.0.0. Il lui manque chaque token renommé ou ajouté.
- **Avec deux feuilles complètes,** la dernière feuille chargée gagne pour les deux marques. C'est l'ordre des imports qui décide.
- **Le coût en octets :** le `dist/` de chaque copie de `@unicorne/components` fait 1,6 Mo sur disque. Le bundle de l'application dépend des composants qu'elle importe. Il n'est pas mesuré ici.

## Pistes à essayer sur cette page

1. **Les tokens sur `:host`.** Une marque adopte une feuille de tokens sur chacun de ses éléments, dans sa version et avec ses valeurs. Un élément ne lit plus rien de la page.
   - L'application ne règle plus un token par `--u-*` sur `:root`. Elle passe par les noms publics de la marque, `--acme-*`.
   - Un thème de zone (`[data-theme]` sur un conteneur) n'atteint plus `:host` : `:host-context()` manque dans Firefox et Safari. `light-dark()` et `color-scheme` passent, mais ils sont hors de la [matrice](../reference/support-navigateurs.mdx) (Safari 17.5).
2. **Un préfixe de tokens par version majeure** : `--u2-*` pour le socle 2.x. Deux versions majeures coexistent. Deux versions mineures partagent leurs tokens : un token ajouté par une version mineure reste à vérifier.
3. **Une seule version du socle par page** (ADR 0013, D4 ; ADR 0012, D2), le statu quo. Les équipes des marques s'alignent pour chaque page qu'elles partagent.

Chaque piste se juge sur cette page : les tests `it.fails` de la piste retenue passent.
