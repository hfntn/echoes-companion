# Echoes Companion

Compagnon personnel en français pour *The Legend of Zelda: Echoes of Wisdom*. **Echoes Companion** est un site de fans non officiel, gratuit et sans but commercial, non affilié à Nintendo. Les fichiers de `sources/` sont des références synchronisées et ne sont pas modifiés.

## Lancer

Prérequis : Node.js 20.19+ ou 22.12+, npm. Puis `npm install`, `npm run dev`. Pour produire la version installable : `npm run build`, puis `npm run preview`. Pour tester sur un iPhone connecté au même Wi-Fi : `npx vite preview --host 0.0.0.0 --port 4173`. L’installation PWA iPhone et le cache hors-ligne avancé (`Service Worker` / `CacheStorage`) se font depuis Safari en HTTPS en production (Partager → Sur l’écran d’accueil).

Pour ajouter ou optimiser des images locales déposées dans `public/images/{echoes,recipes,ingredients,accessories,equipment}/` : `npm run images:sync`.

## Données et limites actuelles

La progression est conservée dans IndexedDB sur cet appareil. Le menu Données permet l’export JSON et l’import avec contrôle de version. Les totaux de progression combinent à parts égales les catégories suivies (moyenne des taux par catégorie) ; chaque catégorie garde son propre compteur. Ce choix est visible et explicable, mais le jeu ne définit pas lui-même un pourcentage global unique.

L’encyclopédie contient les 127 fiches d’échos saisies (34 objets et 93 monstres, avec coûts en énergie Tri, capacités et repères régionaux), les 69 recettes (avec méthode de fabrication et liens vers les ingrédients), les 16 ingrédients géolocalisés par région, les 28 accessoires, les 15 équipements (dont 11 tenues) et les 6 automates d’Igor. Les visuels incluent 261 icônes du jeu (© Nintendo, issues de Zelda Wiki) optimisées dans `public/images/`, avec pictogrammes vectoriels originaux en repli.

La **recherche globale transversale** (bouton loupe en haut à droite ou raccourci `⌘K` / `Ctrl+K`) indexe les 551 éléments du jeu (catalogue, quêtes, chapitres, balises, donjons et collectibles) avec recherche multi-mots insensible aux accents et aux ligatures (`œ` → `oe`), validation directe et saut vers la fiche ou la carte.

La carte interactive propose le fond parchemin coloré d’Hyrule (navigation libre au doigt/souris, zoom/pincement, plein écran, légende à 2 colonnes, préréglages rapides en 1 clic *Collectibles 100 %*, *Exploration*, *Quêtes*, *Échos & Objets* et filtre *À trouver*, avec marqueurs adaptatifs selon le zoom) réunissant 41 balises de téléportation, 25 stands de tampons, 40 fragments de cœur, 88 sources totalisant 150 cristaux de puissance, 4 flacons à fée, 50 quêtes secondaires, 8 donjons et les 192 fiches géolocalisées (échos, ingrédients, accessoires, équipements et automates), synchronisés en temps réel avec les 13 compteurs de **Progression**, le **bilan à 100 % par région** (10 régions d’Hyrule, 448 objectifs cochables avec saut direct vers la carte) et l’onglet **Guide**.

L’onglet **Progression** inclut également un bouton **Mode hors-ligne (PWA)** permettant de précharger en une fois les **271 visuels actifs** (~7,5 Mo : carte colorée d’Hyrule, icônes du catalogue et du flacon) dans le cache Workbox `catalog-images`. Toutes ces données restent à confirmer intégralement dans le jeu français.

## Vérifications

`npm run build` lance la vérification TypeScript puis le build Vite/PWA. Aucun script de tests automatisés n’est configuré pour le moment. Le contrôle iPhone réel (installation depuis Safari, fonctionnement hors ligne après installation et tailles d’écran physiques) reste à effectuer sur appareil.

## Références

- [ZeldaCentral – liste de complétion](https://zeldacentral.com/games/echoes-of-wisdom/100-completion-checklist/)
- [ZeldaCollection – recettes](https://zeldacollection.de/en/walkthroughs/echoes-of-wisdom/smoothie-recipes/)
- [Echoes of Wisdom Switch Wiki – objets à collectionner](https://zelda.mtwildwood.net/echoes-of-wisdom/collectibles/)
- Les noms/localisations en français doivent être vérifiés en jeu avant de compléter les fiches détaillées.

## Publication

Le dépôt existant est relié à GitHub. Le workflow GitHub Pages est déclenché manuellement (`workflow_dispatch`) et construit puis déploie le site. Ne le déclenchez qu’après validation explicite d’une publication.
