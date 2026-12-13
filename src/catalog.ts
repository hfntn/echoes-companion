export type CatalogKind = 'echo' | 'recipe' | 'ingredient' | 'accessory' | 'equipment' | 'automaton' | 'enemy' | 'character' | 'collectible' | 'quest' | 'heart' | 'crystal' | 'stamp' | 'cave' | 'dungeon' | 'shop';
export type LocationRecord = {
  id: string;
  region: string;
  description: string;
  x: number | null;
  y: number | null;
  precision: 'région' | 'repère' | 'coordonnées';
  sourceUrl: string;
  verifiedInGame: boolean;
};
export type CatalogEntry = {
  id: string;
  name: string;
  kind: CatalogKind;
  summary: string;
  function?: string;
  triCost?: number;
  image: { kind: 'original-placeholder'; label: string };
  sourceUrl: string;
  nameVerifiedInGame: boolean;
  locations: LocationRecord[];
};

const millenium = 'https://www.millenium.org/guide/418034.html';
const functions: Record<string, string> = {
  'echo-table': 'Marche ou petite plateforme pour franchir un obstacle.',
  'echo-old-bed': 'Sert de plateforme et permet de récupérer des cœurs en se reposant.',
  'echo-soft-bed': 'Permet de récupérer des cœurs en se reposant.',
  'echo-zelda-bed': 'Permet de récupérer des cœurs plus rapidement en se reposant.',
  'echo-decorative-plant': 'Plateforme haute utile pour franchir certains passages.',
  'echo-wooden-box': 'Marche légère qui flotte sur l’eau.',
  'echo-castle-pot': 'Peut servir à se cacher ou à détourner l’attention.',
  'echo-pot': 'Permet de se cacher à l’intérieur.',
  'echo-gerudo-pot': 'Permet de se cacher à l’intérieur.',
  'echo-stone': 'Peut être lancé comme projectile.',
  'echo-baked-fish': 'Son odeur peut attirer certains monstres.',
  'echo-meat': 'Peut attirer certains monstres.',
  'echo-trampoline': 'Fait rebondir Zelda vers une plateforme plus haute.',
  'echo-carrot': 'Attire les chevaux.',
  'echo-water-block': 'Crée un volume d’eau dans lequel Zelda peut nager.',
  'echo-ancient-orb': 'Révèle un passage lié à la forêt ancestrale.',
  'echo-lava-rock': 'Sert d’appui au-dessus de la lave.',
  'echo-ice-block': 'Glisse lorsqu’il est poussé et flotte sur l’eau.',
  'echo-snowball': 'Roule rapidement sur une pente.',
  'echo-cloud': 'Fournit une plateforme temporaire.'
};

const sourceRows: Array<[string, string, string, string]> = [
  ['echo-table', 'Table', 'Château d’Hyrule', 'Sous-sols du château'],
  ['echo-old-bed', 'Vieux lit', 'Château d’Hyrule', 'Sous-sols du château'],
  ['echo-soft-bed', 'Lit moelleux', 'Désert Gerudo', 'Oasis du désert'],
  ['echo-zelda-bed', 'Lit de Zelda', 'Château d’Hyrule', 'Chambre de Zelda, après le donjon du château'],
  ['echo-decorative-plant', 'Plante décorative', 'Château d’Hyrule', 'Sous-sols du château'],
  ['echo-wooden-box', 'Caisse en bois', 'Château d’Hyrule', 'Sous-sols du château'],
  ['echo-castle-pot', 'Pot du Château d’Hyrule', 'Château d’Hyrule', 'Sous-sols du château'],
  ['echo-pot', 'Pot', 'Suthorn', 'Maison de Link au village de Suthorn'],
  ['echo-gerudo-pot', 'Pot gerudo', 'Désert Gerudo', 'Grottes du désert Gerudo'],
  ['echo-boulder', 'Rocher', 'Château d’Hyrule', 'Passage secret royal'],
  ['echo-stone', 'Pierre', 'Suthorn', 'Plage de Suthorn'],
  ['echo-baked-fish', 'Poisson grillé', 'Jabul', 'Village de Kothié'],
  ['echo-meat', 'Viande', 'Suthorn', 'Maison d’un vieillard au village de Suthorn'],
  ['echo-roasted-rock', 'Gigot de caillasse', 'Eldin', 'Carrière de gigot de caillasse'],
  ['echo-plush', 'Peluche', 'Hyrule', 'Sous la grande tombe au nord-est du château'],
  ['echo-carrot', 'Carotte', 'Hyrule', 'Champ de carottes au nord-ouest du château'],
  ['echo-water-block', 'Cube d’eau', 'Jabul', 'Faille des Eaux de Jabule'],
  ['echo-elephant-statue', 'Statue d’éléphant', 'Désert Gerudo', 'Sanctuaire Gerudo'],
  ['echo-hawk-statue', 'Statue de faucon', 'Désert Gerudo', 'Faille du Sanctuaire Gerudo'],
  ['echo-cat-statue', 'Statue de chat', 'Désert Gerudo', 'Sanctuaire Gerudo'],
  ['echo-snake-statue', 'Statue de serpent', 'Désert Gerudo', 'Sanctuaire Gerudo'],
  ['echo-ancient-orb', 'Orbe ancestral', 'Forêt éternelle', 'Forêt ancestrale'],
  ['echo-trampoline', 'Trampoline', 'Suthorn', 'Village de Suthorn'],
  ['echo-wind-blower', 'Souffleur', 'Désert Gerudo', 'Grotte au sud de l’oasis'],
  ['echo-spiked-log', 'Rondin à épines', 'Hyrule', 'Grotte à l’est du village de Cocorico'],
  ['echo-lava-rock', 'Roche de lave', 'Eldin', 'Volcan d’Ordinn'],
  ['echo-ice-block', 'Bloc de glace', 'Hebra', 'Mont Hébra'],
  ['echo-snowball', 'Boule de neige', 'Hebra', 'Mont Hébra'],
  ['echo-cloud', 'Nuage', 'Hebra', 'Faille du Mont Hébra'],
  ['echo-firework', 'Feu d’artifice', 'Hyrule', 'Récompense de la quête « Bazal, l’artificier »'],
  ['echo-sign', 'Pancarte', 'Hyrule', 'Présente dans plusieurs régions'],
  ['echo-flambeau', 'Flambeau', 'Suthorn', 'Est de la forêt de Suthorn'],
  ['echo-flying-tile', 'Dalle volante', 'Désert Gerudo', 'Grotte au nord de la cité Gerudo']
];

/**
 * Références de guides français utilisées comme pistes de saisie.
 * Les libellés et les lieux doivent encore être comparés au jeu. Les coordonnées restent nulles.
 */
export const catalog: CatalogEntry[] = sourceRows.map(([id, name, region, description]) => ({
  id,
  name,
  kind: 'echo',
  summary: 'Nom et repère régional issus d’une référence de guide ; à confirmer dans le jeu.',
  function: functions[id],
  image: { kind: 'original-placeholder', label: 'Visuel original de remplacement — pas une image du jeu' },
  sourceUrl: millenium,
  nameVerifiedInGame: false,
  locations: [{
    id: `${id}-location-1`, region, description, x: null, y: null,
    precision: 'région', sourceUrl: millenium, verifiedInGame: false
  }]
}));

export const mapFilterOptions: Array<{ id: CatalogKind; label: string }> = [
  { id: 'echo', label: 'Échos' }, { id: 'recipe', label: 'Recettes' }, { id: 'ingredient', label: 'Ingrédients' },
  { id: 'accessory', label: 'Accessoires' }, { id: 'equipment', label: 'Équipements' }, { id: 'collectible', label: 'Collectibles' },
  { id: 'heart', label: 'Fragments de cœur' }, { id: 'crystal', label: 'Cristaux de puissance' },
  { id: 'stamp', label: 'Tampons' }, { id: 'cave', label: 'Grottes' }, { id: 'quest', label: 'Quêtes secondaires' },
  { id: 'dungeon', label: 'Donjons' }, { id: 'automaton', label: 'Automates' }, { id: 'shop', label: 'Boutiques' },
  { id: 'enemy', label: 'Ennemis' }, { id: 'character', label: 'Personnages' }
];

export const catalogCoverage = {
  expectedEchoes: 127,
  registeredEntries: catalog.length,
  entriesWithOriginalVisual: catalog.filter(entry => entry.image.kind === 'original-placeholder').length,
  entriesWithGameArtwork: 0,
  entriesWithLocations: catalog.filter(entry => entry.locations.length > 0).length,
  entriesWithVerifiedCoordinates: catalog.filter(entry => entry.locations.some(location => location.x !== null && location.y !== null && location.verifiedInGame)).length,
  entriesWithUnverifiedLocations: catalog.filter(entry => entry.locations.some(location => !location.verifiedInGame)).length
};

export const catalogSources = [
  { label: 'Millenium — liste française des 127 échos', url: millenium },
  { label: 'ZeldaCentral — liste de référence des échos', url: 'https://fr.zeldacentral.com/games/echoes-of-wisdom/echoes/' },
  { label: 'ZeldaCollection — limites et fonctionnement des marqueurs de carte', url: 'https://zeldacollection.de/en/walkthroughs/echoes-of-wisdom/echoes-of-wisdom-interactive-map/' }
];
