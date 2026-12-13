# Echoes Companion

Compagnon personnel en français pour *The Legend of Zelda: Echoes of Wisdom*. Application locale, pensée pour mobile, sans compte ni service externe. Les fichiers de `sources/` sont des références synchronisées et ne sont pas modifiés.

## Lancer

Prérequis : Node.js 20.19+ ou 22.12+, npm. Puis `npm install`, `npm run dev`. Pour produire la version installable : `npm run build`, puis `npm run preview`. L’installation PWA iPhone se fait depuis Safari via Partager → Sur l’écran d’accueil (servir en HTTPS en production).

## Données et limites actuelles

La progression est conservée dans IndexedDB sur cet appareil. Le menu Données permet l’export JSON et l’import avec contrôle de version. Les totaux de progression combinent à parts égales les catégories suivies (moyenne des taux par catégorie) ; chaque catégorie garde son propre compteur. Ce choix est visible et explicable, mais le jeu ne définit pas lui-même un pourcentage global unique.

L’encyclopédie contient actuellement 33 fiches candidates d’échos sur les 127 annoncés par les guides. Leurs noms, fonctions et repères ne sont pas tous vérifiés dans le jeu. Les illustrations sont des pictogrammes originaux provisoires, pas des images représentatives de chaque objet.

La carte actuelle est un index régional et ne contient ni fond cartographique ni coordonnées vérifiées. Les filtres des autres catégories sont des emplacements d’interface : les fiches et les données de recettes ne sont pas encore renseignées. Les 69 recettes annoncées par les guides (59 smoothies et 10 potions) ne sont donc pas encore présentes dans l’application. Les totaux de progression proviennent de références externes et doivent être confirmés avant d’être considérés définitifs.

## Vérifications

`npm run build` lance la vérification TypeScript puis le build Vite/PWA. Aucun script de tests automatisés n’est configuré pour le moment. Le contrôle iPhone réel (installation depuis Safari, fonctionnement hors ligne après installation et tailles d’écran physiques) reste à effectuer sur appareil.

## Références

- [ZeldaCentral – liste de complétion](https://zeldacentral.com/games/echoes-of-wisdom/100-completion-checklist/)
- [ZeldaCollection – recettes](https://zeldacollection.de/en/walkthroughs/echoes-of-wisdom/smoothie-recipes/)
- [Echoes of Wisdom Switch Wiki – objets à collectionner](https://zelda.mtwildwood.net/echoes-of-wisdom/collectibles/)
- Les noms/localisations en français doivent être vérifiés en jeu avant de compléter les fiches détaillées.

## Publication

Le dépôt existant est relié à GitHub. Le workflow GitHub Pages est déclenché manuellement (`workflow_dispatch`) et construit puis déploie le site. Ne le déclenchez qu’après validation explicite d’une publication.
