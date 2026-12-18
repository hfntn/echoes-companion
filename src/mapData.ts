import type { CatalogEntry, LocationRecord } from './catalog';

export const WORLD_WIDTH = 1600;
export const WORLD_HEIGHT = 1085;

export type RegionView = {
  cx: number;
  cy: number;
  zoom: number;
  labelX: number;
  labelY: number;
};

export const REGION_VIEWS: Record<string, RegionView> = {
  Toutes: { cx: 800, cy: 542, zoom: 1, labelX: 800, labelY: 542 },
  Eldin: { cx: 265, cy: 270, zoom: 2.2, labelX: 255, labelY: 220 },
  'Forêt éternelle': { cx: 585, cy: 235, zoom: 2.3, labelX: 575, labelY: 165 },
  Hebra: { cx: 950, cy: 165, zoom: 2.1, labelX: 950, labelY: 110 },
  Jabul: { cx: 1325, cy: 405, zoom: 1.9, labelX: 1345, labelY: 280 },
  'Château d’Hyrule': { cx: 760, cy: 495, zoom: 2.5, labelX: 760, labelY: 565 },
  Hyrule: { cx: 700, cy: 530, zoom: 1.55, labelX: 620, labelY: 585 },
  'Désert Gerudo': { cx: 255, cy: 845, zoom: 1.9, labelX: 245, labelY: 775 },
  Suthorn: { cx: 760, cy: 905, zoom: 2.0, labelX: 728, labelY: 880 },
  Faron: { cx: 1320, cy: 855, zoom: 1.95, labelX: 1315, labelY: 885 },
  'Donjon final': { cx: 560, cy: 315, zoom: 2.5, labelX: 560, labelY: 310 }
};

export type MapLandmark = {
  id: string;
  name: string;
  region: string;
  x: number;
  y: number;
  keywords: RegExp;
};

const p = (px: number, py: number) => ({
  x: Math.round((px / 100) * WORLD_WIDTH),
  y: Math.round((py / 100) * WORLD_HEIGHT)
});

export const MAP_LANDMARKS: MapLandmark[] = [
  // Eldin (Nord-Ouest)
  {
    id: 'eldin-summit',
    name: 'Cratère & Temple d’Ordinn',
    region: 'Eldin',
    ...p(15.5, 15.5),
    keywords: /temple d’ordinn|cratère|lave|magma/i
  },
  {
    id: 'eldin-goron',
    name: 'Village Goron',
    region: 'Eldin',
    ...p(19, 31),
    keywords: /village goron|boutique du village goron/i
  },
  {
    id: 'eldin-trail',
    name: 'Sentier & Carrière d’Ordinn',
    region: 'Eldin',
    ...p(11.5, 33),
    keywords: /.*/
  },

  // Forêt éternelle (Nord-Centre-Ouest)
  {
    id: 'forest-clearing',
    name: 'Clairière secrète',
    region: 'Forêt éternelle',
    ...p(39.5, 18),
    keywords: /clairière|sabots|lynel/i
  },
  {
    id: 'forest-sanctuary',
    name: 'Forêt ancestrale',
    region: 'Forêt éternelle',
    ...p(34, 22),
    keywords: /.*/
  },

  // Hebra (Nord)
  {
    id: 'hebra-temple',
    name: 'Sommet & Temple de Lanelle',
    region: 'Hebra',
    ...p(60, 7.5),
    keywords: /temple de lanelle|néant du mont hébra|cascade/i
  },
  {
    id: 'hebra-lake',
    name: 'Lac gelé & Sources chaudes',
    region: 'Hebra',
    ...p(66, 15),
    keywords: /lac gelé|rivière de glace|sources chaudes|thermales|rives gelées/i
  },
  {
    id: 'hebra-conde',
    name: 'Pentes d’Hébra & Cabane de Condé',
    region: 'Hebra',
    ...p(53, 16),
    keywords: /.*/
  },

  // Jabul (Est / Nord-Est)
  {
    id: 'jabul-river',
    name: 'Domaine Zora fluvial & Rivière',
    region: 'Jabul',
    ...p(79, 18.5),
    keywords: /fluvial|rivière zora|nitropoisson/i
  },
  {
    id: 'jabul-ruins',
    name: 'Ruines de Jabule & Carrefour',
    region: 'Jabul',
    ...p(85, 38.5),
    keywords: /ruines de jabule|néant des eaux|lac en cœur/i
  },
  {
    id: 'jabul-kothie',
    name: 'Village Kothié',
    region: 'Jabul',
    ...p(79, 49),
    keywords: /kothié/i
  },
  {
    id: 'jabul-cove',
    name: 'Baie Zora & Domaine marin',
    region: 'Jabul',
    ...p(88, 58.5),
    keywords: /.*/
  },

  // Château d’Hyrule (Centre entouré de douves)
  {
    id: 'castle-underground',
    name: 'Sous-sols & Passage secret',
    region: 'Château d’Hyrule',
    ...p(44.5, 47),
    keywords: /sous-sols|cellule|passage secret/i
  },
  {
    id: 'castle-town',
    name: 'Citadelle d’Hyrule',
    region: 'Château d’Hyrule',
    ...p(47.5, 49.5),
    keywords: /citadelle/i
  },
  {
    id: 'castle-keep',
    name: 'Château & Donjon royal',
    region: 'Château d’Hyrule',
    ...p(47.5, 44),
    keywords: /.*/
  },

  // Hyrule (Plaines centrales & environs)
  {
    id: 'hyrule-dojo',
    name: 'Dojo du Dodo',
    region: 'Hyrule',
    ...p(12.5, 40),
    keywords: /dojo/i
  },
  {
    id: 'hyrule-kakariko',
    name: 'Village de Cocorico',
    region: 'Hyrule',
    ...p(17.5, 40),
    keywords: /cocorico/i
  },
  {
    id: 'hyrule-carrot',
    name: 'Plaines Nord-Ouest',
    region: 'Hyrule',
    ...p(31, 44),
    keywords: /carottes|nord-ouest|plaines du nord/i
  },
  {
    id: 'hyrule-ranch',
    name: 'Ranch d’Hyrule',
    region: 'Hyrule',
    ...p(29, 57.5),
    keywords: /ranch|drapeaux/i
  },
  {
    id: 'hyrule-graveyard',
    name: 'Cimetière royal',
    region: 'Hyrule',
    ...p(49, 33.5),
    keywords: /cimetière|grande tombe/i
  },
  {
    id: 'hyrule-dampe',
    name: 'Atelier d’Igor',
    region: 'Hyrule',
    ...p(66.5, 33.5),
    keywords: /igor/i
  },
  {
    id: 'hyrule-east',
    name: 'Plaine Est & Ruines de l’Est',
    region: 'Hyrule',
    ...p(65, 44),
    keywords: /temple de l’est|ruines de l’est|est de la plaine/i
  },
  {
    id: 'hyrule-lake',
    name: 'Lac Hylia & Grande Fée',
    region: 'Hyrule',
    ...p(60.5, 63),
    keywords: /lac hylia|grande fée/i
  },
  {
    id: 'hyrule-field',
    name: 'Plaine d’Hyrule Centrale',
    region: 'Hyrule',
    ...p(40, 56),
    keywords: /.*/
  },

  // Désert Gerudo (Sud-Ouest)
  {
    id: 'gerudo-sanctum',
    name: 'Sanctuaire Gerudo & Nord',
    region: 'Désert Gerudo',
    ...p(24, 66),
    keywords: /sanctuaire|nord de la cité/i
  },
  {
    id: 'gerudo-town',
    name: 'Cité & Palais Gerudo',
    region: 'Désert Gerudo',
    ...p(8.5, 85),
    keywords: /cité gerudo|palais/i
  },
  {
    id: 'gerudo-oasis',
    name: 'Oasis Gerudo',
    region: 'Désert Gerudo',
    ...p(20, 85),
    keywords: /oasis|mangues/i
  },
  {
    id: 'gerudo-south',
    name: 'Dunes Sud & Grottes',
    region: 'Désert Gerudo',
    ...p(15, 92),
    keywords: /.*/
  },

  // Suthorn (Sud)
  {
    id: 'suthorn-prairie',
    name: 'Prairie de Suthorn & Loubery',
    region: 'Suthorn',
    ...p(53, 75),
    keywords: /prairie|loubery/i
  },
  {
    id: 'suthorn-beach',
    name: 'Plage de Suthorn',
    region: 'Suthorn',
    ...p(34, 95),
    keywords: /plage/i
  },
  {
    id: 'suthorn-village',
    name: 'Village de Suthorn',
    region: 'Suthorn',
    ...p(45.5, 93),
    keywords: /village de suthorn|maison de link/i
  },
  {
    id: 'suthorn-ruins',
    name: 'Forêt & Ruines de Suthorn',
    region: 'Suthorn',
    ...p(58, 86),
    keywords: /.*/
  },

  // Faron (Sud-Est)
  {
    id: 'faron-temple',
    name: 'Jungle Nord-Est & Temple de Firone',
    region: 'Faron',
    ...p(90.5, 73),
    keywords: /temple de firone|nord-est/i
  },
  {
    id: 'faron-east',
    name: 'Grotte des Sentinelles & Est',
    region: 'Faron',
    ...p(91, 88),
    keywords: /sentinelles|à l’est/i
  },
  {
    id: 'faron-scrubton',
    name: 'Village Mojo & Sud-Est',
    region: 'Faron',
    ...p(84, 77),
    keywords: /village mojo|cocogne|sud-est/i
  },
  {
    id: 'faron-wetlands',
    name: 'Marais de Firone & Lac en cœur',
    region: 'Faron',
    ...p(73.5, 92),
    keywords: /.*/
  },

  // Donjon final
  {
    id: 'final-dungeon',
    name: 'Accès au Donjon final',
    region: 'Donjon final',
    ...p(35, 29),
    keywords: /.*/
  }
];

export type PoiKind =
  | 'waypoint'
  | 'lueburry'
  | 'dampe'
  | 'fairy'
  | 'smoothie'
  | 'shop'
  | 'cave'
  | 'dungeon'
  | 'minigame';

export type MapPoi = {
  id: string;
  name: string;
  poiKind: PoiKind;
  region: string;
  description: string;
  x: number;
  y: number;
};

export const POI_META: Array<{ id: PoiKind; label: string }> = [
  { id: 'waypoint', label: 'Balises' },
  { id: 'lueburry', label: 'Maison de Loubery' },
  { id: 'dampe', label: 'Atelier d’Igor' },
  { id: 'fairy', label: 'Grande Fée' },
  { id: 'smoothie', label: 'Bars à smoothies' },
  { id: 'shop', label: 'Boutiques' },
  { id: 'cave', label: 'Grottes notables' },
  { id: 'dungeon', label: 'Donjons & Sanctuaires' },
  { id: 'minigame', label: 'Dojo & Mini-jeux' }
];

export const MAP_POIS: MapPoi[] = [
  // Services majeurs
  {
    id: 'poi-lueburry',
    name: 'Maison de Loubery',
    poiKind: 'lueburry',
    region: 'Suthorn',
    description: 'Améliore l’Épée, l’Arc et les Bombes de puissance contre des cristaux de puissance.',
    ...p(52.0, 76.5)
  },
  {
    id: 'poi-dampe',
    name: 'Atelier d’Igor',
    poiKind: 'dampe',
    region: 'Hyrule',
    description: 'Fabrique les 6 automates mécaniques contre des matériaux et des échos.',
    ...p(66.5, 28.5)
  },
  {
    id: 'poi-great-fairy',
    name: 'Fontaine de la Grande Fée',
    poiKind: 'fairy',
    region: 'Hyrule',
    description: 'Débloque jusqu’à 5 emplacements d’accessoires et offre la Cloche de puissance.',
    ...p(60.5, 68.2)
  },

  // Bars à smoothies
  {
    id: 'poi-smoothie-suthorn',
    name: 'Bar à smoothies (Prairie d’Ussude)',
    poiKind: 'smoothie',
    region: 'Suthorn',
    description: 'Prépare des smoothies et potions pour 10 rubis.',
    ...p(50, 82)
  },
  {
    id: 'poi-smoothie-gerudo',
    name: 'Bar à smoothies (Oasis Gerudo)',
    poiKind: 'smoothie',
    region: 'Désert Gerudo',
    description: 'Stand de Peste marchande à l’entrée de l’oasis du désert.',
    ...p(21.5, 83.5)
  },
  {
    id: 'poi-smoothie-kakariko',
    name: 'Bar à smoothies (Cocorico)',
    poiKind: 'smoothie',
    region: 'Hyrule',
    description: 'Stand de Peste marchande près du village de Cocorico.',
    ...p(20, 42)
  },
  {
    id: 'poi-smoothie-jabul',
    name: 'Bar à smoothies (Eaux de Jabule)',
    poiKind: 'smoothie',
    region: 'Jabul',
    description: 'Stand de Peste marchande près du village Kothié.',
    ...p(76.5, 48.5)
  },
  {
    id: 'poi-smoothie-eldin',
    name: 'Bar à smoothies (Ordinn)',
    poiKind: 'smoothie',
    region: 'Eldin',
    description: 'Stand de Peste marchande sur le sentier du volcan d’Ordinn.',
    ...p(15, 29.5)
  },
  {
    id: 'poi-smoothie-faron',
    name: 'Bar à smoothies (Firone)',
    poiKind: 'smoothie',
    region: 'Faron',
    description: 'Stand de Peste marchande au cœur de la tourbière de Firone.',
    ...p(79.5, 82)
  },

  // Boutiques
  {
    id: 'poi-shop-suthorn',
    name: 'Boutique de Suthorn',
    poiKind: 'shop',
    region: 'Suthorn',
    description: 'Vend notamment du Nectar de fleur et des consommables de base.',
    ...p(45.5, 91.5)
  },
  {
    id: 'poi-shop-castle',
    name: 'Boutique de la Citadelle',
    poiKind: 'shop',
    region: 'Château d’Hyrule',
    description: 'Vend la Chevillère de pierre (400 rubis), Pomme volt et Beurre phosphos.',
    ...p(49, 50)
  },
  {
    id: 'poi-shop-kakariko',
    name: 'Boutique de Cocorico',
    poiKind: 'shop',
    region: 'Hyrule',
    description: 'Vend le Poignet d’escalade (500 rubis) et le Raisin potentio.',
    ...p(17, 42)
  },
  {
    id: 'poi-shop-gerudo',
    name: 'Boutique de la Cité Gerudo',
    poiKind: 'shop',
    region: 'Désert Gerudo',
    description: 'Vend les Sandales gerudos (400 rubis), Épices piment et Cactus glagla.',
    ...p(9.5, 86.5)
  },
  {
    id: 'poi-shop-zora-river',
    name: 'Boutique Zora fluviale',
    poiKind: 'shop',
    region: 'Jabul',
    description: 'Vend les Palmes zoras (350 rubis) et le Cheval de rivière.',
    ...p(78, 20.5)
  },
  {
    id: 'poi-shop-zora-sea',
    name: 'Boutique Zora marine',
    poiKind: 'shop',
    region: 'Jabul',
    description: 'Vend l’Algue aéro dans la baie Zora.',
    ...p(87.5, 59.5)
  },
  {
    id: 'poi-shop-goron',
    name: 'Boutique du Village Goron',
    poiKind: 'shop',
    region: 'Eldin',
    description: 'Vend la Pomme de pierre et le Cristal de sel.',
    ...p(20, 32.5)
  },

  // Donjons & Sanctuaires
  {
    id: 'poi-dungeon-suthorn',
    name: 'Ruines de Suthorn',
    poiKind: 'dungeon',
    region: 'Suthorn',
    description: 'Premier donjon principal (Épée de puissance, Darknut, Épingle cœur).',
    ...p(58.5, 85)
  },
  {
    id: 'poi-dungeon-gerudo',
    name: 'Sanctuaire Gerudo',
    poiKind: 'dungeon',
    region: 'Désert Gerudo',
    description: 'Donjon du désert (Statues de serpent, chat, éléphant et faucon).',
    ...p(24.5, 65.5)
  },
  {
    id: 'poi-dungeon-jabul',
    name: 'Ruines de Jabule',
    poiKind: 'dungeon',
    region: 'Jabul',
    description: 'Donjon aquatique de Jabule (Cube d’eau, Arc de puissance).',
    ...p(85.5, 38)
  },
  {
    id: 'poi-dungeon-castle',
    name: 'Donjon du Château d’Hyrule',
    poiKind: 'dungeon',
    region: 'Château d’Hyrule',
    description: 'Donjon central (Anneau grenouille, Soldat à fléau, Lit de Zelda).',
    ...p(47.5, 43.5)
  },
  {
    id: 'poi-dungeon-eldin',
    name: 'Temple d’Ordinn',
    poiKind: 'dungeon',
    region: 'Eldin',
    description: 'Donjon volcanique (Bombes de puissance, Minirok, Feu visqueux).',
    ...p(15.5, 14)
  },
  {
    id: 'poi-dungeon-lanayru',
    name: 'Temple de Lanelle',
    poiKind: 'dungeon',
    region: 'Hebra',
    description: 'Donjon glacé du Mont Hébra (Freezard, Malhomme de neige).',
    ...p(60, 6.5)
  },
  {
    id: 'poi-dungeon-faron',
    name: 'Temple de Firone',
    poiKind: 'dungeon',
    region: 'Faron',
    description: 'Donjon de la jungle de Firone (Bébé Gohma, Sorcier de foudre).',
    ...p(90.5, 72)
  },
  {
    id: 'poi-dungeon-final',
    name: 'Ruines ancestrales & Corps de Nihil',
    poiKind: 'dungeon',
    region: 'Donjon final',
    description: 'Ultime donjon de l’aventure au cœur de la Forêt éternelle (alliance avec Link contre Nihil).',
    ...p(35.8, 27.5)
  },
  {
    id: 'poi-dungeon-east',
    name: 'Temple de l’Est',
    poiKind: 'dungeon',
    region: 'Hyrule',
    description: 'Temple optionnel de l’est d’Hyrule (Amulette ancienne).',
    ...p(65.5, 43)
  },

  // Grottes notables
  {
    id: 'poi-cave-beach',
    name: 'Grotte côtière de Suthorn',
    poiKind: 'cave',
    region: 'Suthorn',
    description: 'Relie la plage d’Ussude à la forêt (Chauve-souris, Oursin).',
    ...p(36.5, 93)
  },
  {
    id: 'poi-cave-grave',
    name: 'Caveau sous la grande tombe',
    poiKind: 'cave',
    region: 'Hyrule',
    description: 'Abri de la Peluche et des Ghinis au nord-est du château.',
    ...p(50.5, 34)
  },
  {
    id: 'poi-cave-bombfish',
    name: 'Grotte des Nitropoissons',
    poiKind: 'cave',
    region: 'Jabul',
    description: 'Grotte submergée abritant l’écho Nitropoisson.',
    ...p(84, 30)
  },
  {
    id: 'poi-cave-sentinels',
    name: 'Grotte des Sentinelles',
    poiKind: 'cave',
    region: 'Faron',
    description: 'Grotte piégée à l’est de Firone renfermant l’Épaulière tournoyante.',
    ...p(91.5, 89)
  },
  {
    id: 'poi-cave-ice',
    name: 'Grotte secrète d’Hébra',
    poiKind: 'cave',
    region: 'Hebra',
    description: 'Accessible au nuage au sud-ouest de la rivière gelée (Crampons de glace).',
    ...p(63, 18.5)
  },

  // Les 41 Balises de téléportation d'Hyrule
  {
    id: 'poi-wp-suthorn',
    name: 'Balise du Village d’Ussude',
    poiKind: 'waypoint',
    region: 'Suthorn',
    description: 'Point de téléportation du village de départ.',
    ...p(49.3, 90.6)
  },
  {
    id: 'poi-wp-suthorn-prairie',
    name: 'Balise de la Prairie d’Ussude',
    poiKind: 'waypoint',
    region: 'Suthorn',
    description: 'Point de téléportation de la prairie centrale de Suthorn.',
    ...p(50.1, 82.1)
  },
  {
    id: 'poi-wp-lueburry',
    name: 'Balise de la Maison de Loubery',
    poiKind: 'waypoint',
    region: 'Suthorn',
    description: 'Point de téléportation devant l’atelier d’améliorations de Loubery.',
    ...p(50.1, 76.2)
  },
  {
    id: 'poi-wp-suthorn-forest',
    name: 'Balise de la Forêt d’Ussude',
    poiKind: 'waypoint',
    region: 'Suthorn',
    description: 'Point de téléportation à l’entrée de la forêt et des Ruines d’Ussude.',
    ...p(63.4, 82.6)
  },
  {
    id: 'poi-wp-gerudo',
    name: 'Balise de la Cité Gerudo',
    poiKind: 'waypoint',
    region: 'Désert Gerudo',
    description: 'Point de téléportation à l’entrée sud de la cité.',
    ...p(8.2, 87.5)
  },
  {
    id: 'poi-wp-gerudo-north',
    name: 'Balise des Dunes Nord-Ouest',
    poiKind: 'waypoint',
    region: 'Désert Gerudo',
    description: 'Point de téléportation du secteur nord-ouest du désert.',
    ...p(12.7, 73.2)
  },
  {
    id: 'poi-wp-gerudo-oasis',
    name: 'Balise de l’Oasis Gerudo',
    poiKind: 'waypoint',
    region: 'Désert Gerudo',
    description: 'Point de téléportation à côté du bassin et du bar à smoothies de l’oasis.',
    ...p(21.7, 83.6)
  },
  {
    id: 'poi-wp-gerudo-south',
    name: 'Balise des Ruines Sud Gerudo',
    poiKind: 'waypoint',
    region: 'Désert Gerudo',
    description: 'Point de téléportation au sud du désert près des ruines antiques.',
    ...p(18.9, 90.1)
  },
  {
    id: 'poi-wp-gerudo-east',
    name: 'Balise du Plateau Est Gerudo',
    poiKind: 'waypoint',
    region: 'Désert Gerudo',
    description: 'Point de téléportation à la bordure orientale entre le désert et Ussude.',
    ...p(35.3, 83.5)
  },
  {
    id: 'poi-wp-west-plateau',
    name: 'Balise du Plateau Ouest',
    poiKind: 'waypoint',
    region: 'Hyrule',
    description: 'Point de téléportation sur les hauteurs à l’ouest de la Plaine d’Hyrule.',
    ...p(8.1, 55.0)
  },
  {
    id: 'poi-wp-kakariko',
    name: 'Balise du Village de Cocorico',
    poiKind: 'waypoint',
    region: 'Hyrule',
    description: 'Point de téléportation du village aux moulins.',
    ...p(18.5, 43.4)
  },
  {
    id: 'poi-wp-eldin-foot',
    name: 'Balise du Pied du Volcan d’Ordinn',
    poiKind: 'waypoint',
    region: 'Hyrule',
    description: 'Point de téléportation à la base du sentier menant au volcan.',
    ...p(3.3, 39.2)
  },
  {
    id: 'poi-wp-hyrule-west',
    name: 'Balise Ouest de la Plaine d’Hyrule',
    poiKind: 'waypoint',
    region: 'Hyrule',
    description: 'Point de téléportation sur la route entre Cocorico et le Ranch.',
    ...p(25.6, 54.4)
  },
  {
    id: 'poi-wp-hyrule-nw',
    name: 'Balise Nord-Ouest de la Plaine',
    poiKind: 'waypoint',
    region: 'Hyrule',
    description: 'Point de téléportation près des vergers et carrières au nord-ouest de la plaine.',
    ...p(31.1, 47.5)
  },
  {
    id: 'poi-wp-ranch',
    name: 'Balise du Ranch d’Hyrule',
    poiKind: 'waypoint',
    region: 'Hyrule',
    description: 'Point de téléportation au sud des pistes du Ranch d’Hyrule.',
    ...p(29.7, 65.2)
  },
  {
    id: 'poi-wp-hyrule-south',
    name: 'Balise Sud de la Plaine d’Hyrule',
    poiKind: 'waypoint',
    region: 'Hyrule',
    description: 'Point de téléportation au carrefour méridional entre Hyrule et Suthorn.',
    ...p(41.3, 71.5)
  },
  {
    id: 'poi-wp-castle',
    name: 'Balise Sud de la Citadelle d’Hyrule',
    poiKind: 'waypoint',
    region: 'Château d’Hyrule',
    description: 'Point de téléportation devant l’entrée sud de la Citadelle d’Hyrule.',
    ...p(48.4, 56.3)
  },
  {
    id: 'poi-wp-sanctuary',
    name: 'Balise du Sanctuaire du Nord',
    poiKind: 'waypoint',
    region: 'Hyrule',
    description: 'Point de téléportation à l’est du Sanctuaire du Nord et du Cimetière.',
    ...p(51.3, 35.0)
  },
  {
    id: 'poi-wp-hyrule-east',
    name: 'Balise de la Plaine Est (Temple de l’Est)',
    poiKind: 'waypoint',
    region: 'Hyrule',
    description: 'Point de téléportation au sud-ouest des approches du Temple de l’Est.',
    ...p(61.9, 51.8)
  },
  {
    id: 'poi-wp-dampe',
    name: 'Balise de l’Atelier d’Igor',
    poiKind: 'waypoint',
    region: 'Hyrule',
    description: 'Point de téléportation près du laboratoire d’automates d’Igor.',
    ...p(68.0, 31.3)
  },
  {
    id: 'poi-wp-lake-hylia',
    name: 'Balise du Lac Hylia (Grande Fée)',
    poiKind: 'waypoint',
    region: 'Hyrule',
    description: 'Point de téléportation sur l’îlot central du Lac Hylia.',
    ...p(61.0, 70.5)
  },
  {
    id: 'poi-wp-goron',
    name: 'Balise du Village Goron',
    poiKind: 'waypoint',
    region: 'Eldin',
    description: 'Point de téléportation sur les flancs du volcan d’Ordinn.',
    ...p(16.5, 31.7)
  },
  {
    id: 'poi-wp-eldin-lava',
    name: 'Balise du Flanc d’Ordinn',
    poiKind: 'waypoint',
    region: 'Eldin',
    description: 'Point de téléportation à mi-pente au-dessus des coulées de lave.',
    ...p(13.1, 28.2)
  },
  {
    id: 'poi-wp-eldin-quarry',
    name: 'Balise de la Carrière de gigot de caillou',
    poiKind: 'waypoint',
    region: 'Eldin',
    description: 'Point de téléportation à l’ouest près de la carrière de gigot de caillou.',
    ...p(7.4, 25.5)
  },
  {
    id: 'poi-wp-eldin-temple',
    name: 'Balise du Sommet d’Ordinn',
    poiKind: 'waypoint',
    region: 'Eldin',
    description: 'Point de téléportation au bord du cratère et du Temple d’Ordinn.',
    ...p(9.2, 21.2)
  },
  {
    id: 'poi-wp-forest-entry',
    name: 'Balise d’Entrée de la Forêt éternelle',
    poiKind: 'waypoint',
    region: 'Forêt éternelle',
    description: 'Point de téléportation à l’orée sud-est de la Forêt éternelle.',
    ...p(40.5, 29.7)
  },
  {
    id: 'poi-wp-forest-inner',
    name: 'Balise du Bosquet de la Forêt éternelle',
    poiKind: 'waypoint',
    region: 'Forêt éternelle',
    description: 'Point de téléportation au cœur des anciens bois.',
    ...p(34.1, 20.9)
  },
  {
    id: 'poi-wp-hebra-west',
    name: 'Balise du Pied Ouest d’Hébra',
    poiKind: 'waypoint',
    region: 'Hebra',
    description: 'Point de téléportation au nord-est de la forêt au pied du Mont Hébra.',
    ...p(44.3, 13.7)
  },
  {
    id: 'poi-wp-hebra',
    name: 'Balise de la Cabane de Condé',
    poiKind: 'waypoint',
    region: 'Hebra',
    description: 'Point de téléportation près de l’igloo de Condé sur les pentes enneigées.',
    ...p(62.7, 24.7)
  },
  {
    id: 'poi-wp-hebra-cave',
    name: 'Balise de la Crête d’Hébra',
    poiKind: 'waypoint',
    region: 'Hebra',
    description: 'Point de téléportation sur la crête enneigée au-dessus de la rivière.',
    ...p(58.1, 12.7)
  },
  {
    id: 'poi-wp-hebra-lake',
    name: 'Balise du Lac gelé d’Hébra',
    poiKind: 'waypoint',
    region: 'Hebra',
    description: 'Point de téléportation près des rives gelées et des sources thermales.',
    ...p(64.6, 12.8)
  },
  {
    id: 'poi-wp-lanayru-temple',
    name: 'Balise du Temple de Lanelle',
    poiKind: 'waypoint',
    region: 'Hebra',
    description: 'Point de téléportation au sommet du Mont Hébra devant le temple.',
    ...p(61.0, 5.1)
  },
  {
    id: 'poi-wp-zora-river',
    name: 'Balise du Village Zora fluvial',
    poiKind: 'waypoint',
    region: 'Jabul',
    description: 'Point de téléportation devant le village du Domaine Zora des rivières.',
    ...p(79.0, 22.5)
  },
  {
    id: 'poi-wp-jabu-den',
    name: 'Balise du Repaire de Jabu-Jabu',
    poiKind: 'waypoint',
    region: 'Jabul',
    description: 'Point de téléportation sur les rives près de l’antre de Jabu-Jabu.',
    ...p(87.8, 33.6)
  },
  {
    id: 'poi-wp-crossflows',
    name: 'Balise de la Place du Carrefour',
    poiKind: 'waypoint',
    region: 'Jabul',
    description: 'Point de téléportation entre les bras d’eau de la Place du Carrefour.',
    ...p(86.8, 42.8)
  },
  {
    id: 'poi-wp-seesyde',
    name: 'Balise du Village Kothié',
    poiKind: 'waypoint',
    region: 'Jabul',
    description: 'Point de téléportation côtier des eaux de Jabule.',
    ...p(75.8, 44.7)
  },
  {
    id: 'poi-wp-zora-cove',
    name: 'Balise du Domaine Zora marin',
    poiKind: 'waypoint',
    region: 'Jabul',
    description: 'Point de téléportation sur la côte orientale de la Baie Zora.',
    ...p(87.3, 54.8)
  },
  {
    id: 'poi-wp-faron-entry',
    name: 'Balise d’Entrée de la Tourbière de Firone',
    poiKind: 'waypoint',
    region: 'Faron',
    description: 'Point de téléportation au nord-ouest à l’orée de la jungle de Firone.',
    ...p(71.1, 67.7)
  },
  {
    id: 'poi-wp-faron',
    name: 'Balise du Village Mojo',
    poiKind: 'waypoint',
    region: 'Faron',
    description: 'Point de téléportation au cœur du village des Peste Mojo.',
    ...p(89.6, 73.0)
  },
  {
    id: 'poi-wp-heart-lake',
    name: 'Balise du Lac en cœur',
    poiKind: 'waypoint',
    region: 'Faron',
    description: 'Point de téléportation sur les berges du Lac en cœur au sud-ouest.',
    ...p(76.4, 93.7)
  },
  {
    id: 'poi-wp-faron-se',
    name: 'Balise Sud-Est de Firone',
    poiKind: 'waypoint',
    region: 'Faron',
    description: 'Point de téléportation tout au sud-est près de la maison de Cocogne.',
    ...p(92.7, 94.7)
  },

  // Dojo & Mini-jeux
  {
    id: 'poi-mini-dojo',
    name: 'Dojo du Dodo',
    poiKind: 'minigame',
    region: 'Hyrule',
    description: '14 défis de combat récompensés par les Arcanes et la Tunique verte.',
    ...p(12.5, 41)
  },
  {
    id: 'poi-mini-ranch',
    name: 'Course aux drapeaux (Ranch)',
    poiKind: 'minigame',
    region: 'Hyrule',
    description: 'Épreuve équestre récompensée par la Corne de charge (< 40 s).',
    ...p(29, 59)
  },
  {
    id: 'poi-mini-mango',
    name: 'Cueillette des mangues',
    poiKind: 'minigame',
    region: 'Désert Gerudo',
    description: 'Mini-jeu de l’oasis offrant des Mangues armo et la Tenue de danseuse.',
    ...p(19.5, 86.5)
  }
];

export const MAIN_DUNGEON_IDS = [
  'poi-dungeon-suthorn',
  'poi-dungeon-gerudo',
  'poi-dungeon-jabul',
  'poi-dungeon-castle',
  'poi-dungeon-eldin',
  'poi-dungeon-lanayru',
  'poi-dungeon-faron',
  'poi-dungeon-final'
] as const;

export type ResolvedMarker = {
  markerId: string;
  entry: CatalogEntry;
  location: LocationRecord;
  region: string;
  landmark: MapLandmark;
  pinX: number;
  pinY: number;
};

function findLandmarkForLocation(location: LocationRecord): MapLandmark {
  const regional = MAP_LANDMARKS.filter(landmark => landmark.region === location.region);
  const match = regional.find(landmark => landmark.keywords.test(location.description));
  return match || regional[regional.length - 1] || MAP_LANDMARKS.find(l => l.id === 'hyrule-field')!;
}

export function buildResolvedMarkers(entries: CatalogEntry[]): ResolvedMarker[] {
  const raw = entries.flatMap(entry =>
    entry.locations.map(location => {
      const landmark = findLandmarkForLocation(location);
      return {
        markerId: location.id,
        entry,
        location,
        region: location.region,
        landmark
      };
    })
  );

  const byLandmark = new Map<string, typeof raw>();
  for (const item of raw) {
    const bucket = byLandmark.get(item.landmark.id);
    if (bucket) bucket.push(item);
    else byLandmark.set(item.landmark.id, [item]);
  }

  const goldenAngle = 2.399963229728653;
  const resolved: ResolvedMarker[] = [];

  for (const items of byLandmark.values()) {
    const total = items.length;
    items.forEach((item, index) => {
      if (total === 1) {
        resolved.push({ ...item, pinX: item.landmark.x, pinY: item.landmark.y });
        return;
      }

      const radius = 15 * Math.sqrt(index + 0.65);
      const angle = index * goldenAngle;
      const pinX = Math.max(42, Math.min(WORLD_WIDTH - 42, Math.round(item.landmark.x + Math.cos(angle) * radius)));
      const pinY = Math.max(42, Math.min(WORLD_HEIGHT - 42, Math.round(item.landmark.y + Math.sin(angle) * radius)));
      resolved.push({ ...item, pinX, pinY });
    });
  }

  return resolved;
}
