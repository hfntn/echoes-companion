# Echoes Companion

Compagnon personnel en français pour *The Legend of Zelda: Echoes of Wisdom*. Application locale, pensée pour mobile, sans compte ni service externe. Les fichiers de `sources/` sont des références synchronisées et ne sont pas modifiés.

## Lancer

Prérequis : Node.js 20.19+ ou 22.12+, npm. Puis `npm install`, `npm run dev`. Pour produire la version installable : `npm run build`, puis `npm run preview`. L’installation PWA iPhone se fait depuis Safari via Partager → Sur l’écran d’accueil (servir en HTTPS en production).

## Données et limites actuelles

La progression est conservée dans IndexedDB sur cet appareil. Le menu Données permet l’export JSON et l’import avec contrôle de version. Les totaux de progression combinent à parts égales les catégories suivies (moyenne des taux par catégorie) ; chaque catégorie garde son propre compteur. Ce choix est visible et explicable, mais le jeu ne définit pas lui-même un pourcentage global unique.

La carte est volontairement un index régional, pas une carte géographique complète : aucun emplacement détaillé n’est publié tant que ses coordonnées et noms français n’ont pas été contrôlés. Les fiches d’encyclopédie sont un carnet personnel à compléter, et les exemples de recettes ne constituent pas encore la liste complète. Ces limites évitent de présenter des données inventées comme vérifiées.

Les 69 recettes correspondent aux recettes listées (59 smoothies + 10 potions) ; le mélange raté « Smoothie malheureux » est exclu. Les totaux de base (127 échos, 40 fragments, 150 cristaux, 25 tampons, 50 quêtes, 6 automates, 4 flacons, 8 donjons) sont repris de guides de complétion.

## Références

- [ZeldaCentral – liste de complétion](https://zeldacentral.com/games/echoes-of-wisdom/100-completion-checklist/)
- [ZeldaCollection – recettes](https://zeldacollection.de/en/walkthroughs/echoes-of-wisdom/smoothie-recipes/)
- [Echoes of Wisdom Switch Wiki – objets à collectionner](https://zelda.mtwildwood.net/echoes-of-wisdom/collectibles/)
- Les noms/localisations en français doivent être vérifiés en jeu avant de compléter les fiches détaillées.

## Publication

Le dépôt Git local peut être publié avec une action GitHub Pages à configurer après validation. Aucun dépôt distant n’est créé et rien n’est déployé sans authentification valide et confirmation explicite.
