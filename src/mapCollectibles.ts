import { FAIRY_BOTTLES, SIDE_QUESTS } from './guideData';
import { WORLD_HEIGHT, WORLD_WIDTH } from './mapData';

export type CollectibleKind = 'heart' | 'crystal' | 'stamp' | 'bottle' | 'quest';

export type MapCollectible = {
  id: string;
  number: number;
  name: string;
  kind: CollectibleKind;
  region: string;
  amount: number;
  description: string;
  giver?: string;
  prerequisite?: string;
  reward?: string;
  place?: string;
  x: number;
  y: number;
};

const p = (px: number, py: number) => ({
  x: Math.round((px / 100) * WORLD_WIDTH),
  y: Math.round((py / 100) * WORLD_HEIGHT)
});

export const COLLECTIBLE_META: Array<{
  id: CollectibleKind;
  label: string;
  total: number;
  progressId: string;
}> = [
  { id: 'heart', label: 'Fragments de cœur', total: 40, progressId: 'hearts' },
  { id: 'crystal', label: 'Cristaux de puissance', total: 150, progressId: 'crystals' },
  { id: 'stamp', label: 'Tampons', total: 25, progressId: 'stamps' },
  { id: 'bottle', label: 'Flacons à fée', total: 4, progressId: 'bottles' },
  { id: 'quest', label: 'Quêtes secondaires', total: 50, progressId: 'quests' }
];

export const MAP_COLLECTIBLES: MapCollectible[] = [
  // =========================================================
  // A. LES 25 STANDS DE TAMPONS (col-stamp-01 à col-stamp-25)
  // =========================================================
  {
    id: 'col-stamp-01',
    number: 1,
    name: 'Stand du Sommet d’Ordinn',
    kind: 'stamp',
    region: 'Eldin',
    amount: 1,
    description: 'Sur le rebord ouest du cratère, à l’est de l’entrée du Temple d’Ordinn.',
    ...p(11.3, 21.6)
  },
  {
    id: 'col-stamp-02',
    number: 2,
    name: 'Stand de la Carrière de gigot de caillou',
    kind: 'stamp',
    region: 'Eldin',
    amount: 1,
    description: 'Sur un îlot rocheux au milieu du lac de lave à l’ouest d’Ordinn.',
    ...p(7.4, 28.0)
  },
  {
    id: 'col-stamp-03',
    number: 3,
    name: 'Stand du Village Goron',
    kind: 'stamp',
    region: 'Eldin',
    amount: 1,
    description: 'Directement devant l’entrée principale du Village Goron.',
    ...p(19.4, 31.2)
  },
  {
    id: 'col-stamp-04',
    number: 4,
    name: 'Stand de la Falaise Est d’Ordinn',
    kind: 'stamp',
    region: 'Eldin',
    amount: 1,
    description: 'Perché sur la crête orientale surplombant la Forêt éternelle (accessible en courant ascendant ou dalle volante).',
    ...p(25.3, 26.8)
  },
  {
    id: 'col-stamp-05',
    number: 5,
    name: 'Stand des Pentes Ouest d’Hébra',
    kind: 'stamp',
    region: 'Hebra',
    amount: 1,
    description: 'Au sud de l’entrée de la grotte basse sur le versant ouest du Mont Hébra.',
    ...p(46.5, 22.0)
  },
  {
    id: 'col-stamp-06',
    number: 6,
    name: 'Stand de l’Ouest de Cocorico',
    kind: 'stamp',
    region: 'Hyrule',
    amount: 1,
    description: 'Tout à l’ouest de la plaine, au pied du sentier menant au Volcan d’Ordinn.',
    ...p(3.1, 44.5)
  },
  {
    id: 'col-stamp-07',
    number: 7,
    name: 'Stand du Village de Cocorico',
    kind: 'stamp',
    region: 'Hyrule',
    amount: 1,
    description: 'Près de l’entrée sud-est du village.',
    ...p(20.6, 44.8)
  },
  {
    id: 'col-stamp-08',
    number: 8,
    name: 'Stand du Sommet d’Hébra',
    kind: 'stamp',
    region: 'Hebra',
    amount: 1,
    description: 'Près du sommet enneigé (englouti au départ dans une petite faille : quête « Le stand englouti ! »).',
    ...p(65.1, 9.2)
  },
  {
    id: 'col-stamp-09',
    number: 9,
    name: 'Stand de la Cabane de Condé',
    kind: 'stamp',
    region: 'Hebra',
    amount: 1,
    description: 'Sur la falaise au nord-est de l’igloo de Condé.',
    ...p(66.6, 20.5)
  },
  {
    id: 'col-stamp-10',
    number: 10,
    name: 'Stand de l’Îlot de la Rivière Nord',
    kind: 'stamp',
    region: 'Hyrule',
    amount: 1,
    description: 'Sur un petit îlot au milieu de la rivière au nord-est du Cimetière.',
    ...p(58.9, 23.8)
  },
  {
    id: 'col-stamp-11',
    number: 11,
    name: 'Stand de la Falaise Zora fluviale',
    kind: 'stamp',
    region: 'Jabul',
    amount: 1,
    description: 'En hauteur à l’ouest du Village Zora fluvial (accessible par-dessus les arbres).',
    ...p(74.7, 19.0)
  },
  {
    id: 'col-stamp-12',
    number: 12,
    name: 'Stand du Repaire de Jabu-Jabu',
    kind: 'stamp',
    region: 'Jabul',
    amount: 1,
    description: 'Sur la rive juste à l’ouest du repaire de Jabu-Jabu.',
    ...p(79.4, 34.4)
  },
  {
    id: 'col-stamp-13',
    number: 13,
    name: 'Stand du Temple de l’Est',
    kind: 'stamp',
    region: 'Hyrule',
    amount: 1,
    description: 'Juste au sud de l’enceinte du Temple de l’Est.',
    ...p(62.8, 47.4)
  },
  {
    id: 'col-stamp-14',
    number: 14,
    name: 'Stand du Village Kothié',
    kind: 'stamp',
    region: 'Jabul',
    amount: 1,
    description: 'À l’entrée nord du village côtier.',
    ...p(79.0, 45.6)
  },
  {
    id: 'col-stamp-15',
    number: 15,
    name: 'Stand du Plateau Nord Gerudo',
    kind: 'stamp',
    region: 'Désert Gerudo',
    amount: 1,
    description: 'Sur les hauteurs au nord du campement de Porblins dans le cul-de-sac nord-ouest.',
    ...p(6.8, 59.5)
  },
  {
    id: 'col-stamp-16',
    number: 16,
    name: 'Stand à l’Ouest de la Cité Gerudo',
    kind: 'stamp',
    region: 'Désert Gerudo',
    amount: 1,
    description: 'Sur la haute corniche rocheuse à l’extrême ouest de la cité.',
    ...p(2.8, 83.6)
  },
  {
    id: 'col-stamp-17',
    number: 17,
    name: 'Stand Nord-Ouest de l’Oasis',
    kind: 'stamp',
    region: 'Désert Gerudo',
    amount: 1,
    description: 'Dans les dunes au nord-ouest de l’Oasis Gerudo.',
    ...p(16.7, 78.5)
  },
  {
    id: 'col-stamp-18',
    number: 18,
    name: 'Stand de la Falaise Sud-Est Gerudo',
    kind: 'stamp',
    region: 'Désert Gerudo',
    amount: 1,
    description: 'Sur la falaise séparant le désert de la plage d’Ussude.',
    ...p(25.6, 90.8)
  },
  {
    id: 'col-stamp-19',
    number: 19,
    name: 'Stand du Ranch d’Hyrule',
    kind: 'stamp',
    region: 'Hyrule',
    amount: 1,
    description: 'Devant l’entrée principale du Ranch d’Hyrule.',
    ...p(29.6, 63.8)
  },
  {
    id: 'col-stamp-20',
    number: 20,
    name: 'Stand de l’Îlot Est de la Baie Zora',
    kind: 'stamp',
    region: 'Jabul',
    amount: 1,
    description: 'Sur l’île orientale au large du Domaine Zora marin.',
    ...p(95.3, 56.5)
  },
  {
    id: 'col-stamp-21',
    number: 21,
    name: 'Stand Sud-Est du Lac Hylia',
    kind: 'stamp',
    region: 'Hyrule',
    amount: 1,
    description: 'Sur la rive sud-est surplombant le Lac Hylia.',
    ...p(67.4, 75.0)
  },
  {
    id: 'col-stamp-22',
    number: 22,
    name: 'Stand Nord-Est de Firone',
    kind: 'stamp',
    region: 'Faron',
    amount: 1,
    description: 'Sur une plateforme surélevée entourée d’eau à l’extrême nord-est de la jungle.',
    ...p(96.3, 66.8)
  },
  {
    id: 'col-stamp-23',
    number: 23,
    name: 'Stand du Village Mojo',
    kind: 'stamp',
    region: 'Faron',
    amount: 1,
    description: 'Juste au sud du Village Mojo et de la prison.',
    ...p(83.8, 79.8)
  },
  {
    id: 'col-stamp-24',
    number: 24,
    name: 'Stand de la Cascade Est de Firone',
    kind: 'stamp',
    region: 'Faron',
    amount: 1,
    description: 'En hauteur près de la cascade au sud-est de la tourbière.',
    ...p(89.0, 86.2)
  },
  {
    id: 'col-stamp-25',
    number: 25,
    name: 'Stand du Lac en cœur',
    kind: 'stamp',
    region: 'Faron',
    amount: 1,
    description: 'Sur un promontoire juste au nord du Lac en cœur.',
    ...p(75.6, 88.4)
  },

  // =========================================================
  // B. LES 40 FRAGMENTS DE CŒUR (col-heart-01 à col-heart-40)
  // =========================================================
  {
    id: 'col-heart-01',
    number: 1,
    name: 'Grotte du Sommet d’Ordinn',
    kind: 'heart',
    region: 'Eldin',
    amount: 1,
    description: 'Au fond de la caverne volcanique près du cratère supérieur.',
    ...p(14.1, 21.3)
  },
  {
    id: 'col-heart-02',
    number: 2,
    name: 'Bassin de lave d’Ordinn',
    kind: 'heart',
    region: 'Eldin',
    amount: 1,
    description: 'Sur un piton entouré de lave (utiliser des rocs de lave ou cubes d’eau/nuages).',
    ...p(16.7, 24.4)
  },
  {
    id: 'col-heart-03',
    number: 3,
    name: 'Corniche du Flanc d’Ordinn',
    kind: 'heart',
    region: 'Eldin',
    amount: 1,
    description: 'Sur un rebord rocheux le long du sentier volcanique.',
    ...p(12.4, 29.0)
  },
  {
    id: 'col-heart-04',
    number: 4,
    name: 'Falaise Ouest du Sentier d’Ordinn',
    kind: 'heart',
    region: 'Eldin',
    amount: 1,
    description: 'Tout à l’ouest des pentes basses (ou récompense de la quête « Un mystère montagneux »).',
    ...p(1.9, 34.8)
  },
  {
    id: 'col-heart-05',
    number: 5,
    name: 'Grotte glacée Nord-Ouest d’Hébra',
    kind: 'heart',
    region: 'Hebra',
    amount: 1,
    description: 'Au cœur du réseau souterrain gelé (faire fondre la glace avec un écho de feu).',
    ...p(52.5, 8.2)
  },
  {
    id: 'col-heart-06',
    number: 6,
    name: 'Lac gelé du Mont Hébra',
    kind: 'heart',
    region: 'Hebra',
    amount: 1,
    description: 'Sur une corniche glacée au bord du lac supérieur.',
    ...p(66.3, 12.8)
  },
  {
    id: 'col-heart-07',
    number: 7,
    name: 'Pentes enneigées d’Hébra',
    kind: 'heart',
    region: 'Hebra',
    amount: 1,
    description: 'Sur un pic rocheux au milieu de la tempête de neige.',
    ...p(61.8, 18.2)
  },
  {
    id: 'col-heart-08',
    number: 8,
    name: 'Environs de la Cabane de Condé',
    kind: 'heart',
    region: 'Hebra',
    amount: 1,
    description: 'Caché dans une cavité de glace au nord de la balise de Condé.',
    ...p(64.6, 22.8)
  },
  {
    id: 'col-heart-09',
    number: 9,
    name: 'Source de la Rivière Zora',
    kind: 'heart',
    region: 'Jabul',
    amount: 1,
    description: 'Derrière les cascades tout au nord du domaine fluvial.',
    ...p(81.2, 12.8)
  },
  {
    id: 'col-heart-10',
    number: 10,
    name: 'Chutes du Repaire de Jabu-Jabu',
    kind: 'heart',
    region: 'Jabul',
    amount: 1,
    description: 'Sur les hauteurs aquatiques au nord de la Place du Carrefour.',
    ...p(86.8, 31.8)
  },
  {
    id: 'col-heart-11',
    number: 11,
    name: 'Grotte des Hydrozols',
    kind: 'heart',
    region: 'Jabul',
    amount: 1,
    description: 'À l’ouest de la Baie Zora (éteindre les torches pour faire baisser l’eau ou grimper).',
    ...p(73.1, 52.2)
  },
  {
    id: 'col-heart-12',
    number: 12,
    name: 'Épave de la Baie Zora',
    kind: 'heart',
    region: 'Jabul',
    amount: 1,
    description: 'Dans la cale du navire échoué au sud-ouest du Village Kothié.',
    ...p(72.3, 59.5)
  },
  {
    id: 'col-heart-13',
    number: 13,
    name: 'Îlot Est de la Baie Zora',
    kind: 'heart',
    region: 'Jabul',
    amount: 1,
    description: 'Sur l’île orientale à côté du stand de tampon.',
    ...p(94.6, 57.8)
  },
  {
    id: 'col-heart-14',
    number: 14,
    name: 'Ruines du Village Mojo',
    kind: 'heart',
    region: 'Faron',
    amount: 1,
    description: 'Sur un pilier brisé à l’ouest du Village Mojo.',
    ...p(83.0, 75.5)
  },
  {
    id: 'col-heart-15',
    number: 15,
    name: 'Grotte obscure de Firone',
    kind: 'heart',
    region: 'Faron',
    amount: 1,
    description: 'Au bout d’une caverne sombre au centre-sud de la tourbière.',
    ...p(75.6, 84.4)
  },
  {
    id: 'col-heart-16',
    number: 16,
    name: 'Canopée Est de Firone',
    kind: 'heart',
    region: 'Faron',
    amount: 1,
    description: 'Au sommet des ruines envahies par la végétation à l’est.',
    ...p(90.5, 87.8)
  },
  {
    id: 'col-heart-17',
    number: 17,
    name: 'Grotte du Lézalfos (Sud de Firone)',
    kind: 'heart',
    region: 'Faron',
    amount: 1,
    description: 'Gardé par un Lézalfos niv. 3 dans une grotte au sud-est (accessible à la Soitula).',
    ...p(84.9, 90.4)
  },
  {
    id: 'col-heart-18',
    number: 18,
    name: 'Îlot de la Plage d’Ussude',
    kind: 'heart',
    region: 'Suthorn',
    amount: 1,
    description: 'Sur un rocher en mer (traverser avec des vieux lits ou caisses).',
    ...p(34.8, 97.2)
  },
  {
    id: 'col-heart-19',
    number: 19,
    name: 'Grotte côtière d’Ussude',
    kind: 'heart',
    region: 'Suthorn',
    amount: 1,
    description: 'Caché derrière des caisses destructibles dans la grotte de la plage.',
    ...p(36.8, 92.2)
  },
  {
    id: 'col-heart-20',
    number: 20,
    name: 'Boutique du Village d’Ussude',
    kind: 'heart',
    region: 'Suthorn',
    amount: 1,
    description: 'En vente pour 80 rubis à l’épicerie du village.',
    ...p(45.9, 89.8)
  },
  {
    id: 'col-heart-21',
    number: 21,
    name: 'Pilier de la Prairie d’Ussude',
    kind: 'heart',
    region: 'Suthorn',
    amount: 1,
    description: 'Posé au sommet d’une colonne rocheuse au nord-ouest de chez Loubery.',
    ...p(48.4, 72.8)
  },
  {
    id: 'col-heart-22',
    number: 22,
    name: 'Grotte Est de la Forêt d’Ussude',
    kind: 'heart',
    region: 'Suthorn',
    amount: 1,
    description: 'En hauteur dans la grotte peuplée de Carodillos.',
    ...p(60.1, 86.8)
  },
  {
    id: 'col-heart-23',
    number: 23,
    name: 'Dunes Sud-Ouest Gerudo',
    kind: 'heart',
    region: 'Désert Gerudo',
    amount: 1,
    description: 'Au sommet d’un pilier sablonneux dans l’angle sud-ouest du désert.',
    ...p(4.6, 94.8)
  },
  {
    id: 'col-heart-24',
    number: 24,
    name: 'Cité Gerudo (Chasse au Lanmola)',
    kind: 'heart',
    region: 'Désert Gerudo',
    amount: 1,
    description: 'Récompense après avoir vaincu le Lanmola lors de la quête secondaire.',
    ...p(9.4, 76.2)
  },
  {
    id: 'col-heart-25',
    number: 25,
    name: 'Îlot des sables mouvants',
    kind: 'heart',
    region: 'Désert Gerudo',
    amount: 1,
    description: 'Au centre du bassin de sables mouvants au nord de l’Oasis.',
    ...p(20.8, 69.8)
  },
  {
    id: 'col-heart-26',
    number: 26,
    name: 'Oasis Gerudo (Cueillette des mangues)',
    kind: 'heart',
    region: 'Désert Gerudo',
    amount: 1,
    description: 'Récompense du mini-jeu de récolte de mangues (graines ultimes).',
    ...p(20.2, 81.2)
  },
  {
    id: 'col-heart-27',
    number: 27,
    name: 'Falaise Est du Désert Gerudo',
    kind: 'heart',
    region: 'Désert Gerudo',
    amount: 1,
    description: 'Sur les plateaux rocheux à l’est du Sanctuaire Gerudo.',
    ...p(33.5, 77.6)
  },
  {
    id: 'col-heart-28',
    number: 28,
    name: 'Grotte sous rocher (Ouest de Cocorico)',
    kind: 'heart',
    region: 'Hyrule',
    amount: 1,
    description: 'Pousser le gros rocher à l’ouest de Cocorico pour révéler l’échelle.',
    ...p(4.2, 42.8)
  },
  {
    id: 'col-heart-29',
    number: 29,
    name: 'Tunnel de Taupe-foreuse (Ouest de Cocorico)',
    kind: 'heart',
    region: 'Hyrule',
    amount: 1,
    description: 'Creuser avec l’écho Taupe-foreuse sur la terrasse voisine pour tomber dans la salle secrète.',
    ...p(6.8, 43.2)
  },
  {
    id: 'col-heart-30',
    number: 30,
    name: 'Dojo du Dodo (Palier 1)',
    kind: 'heart',
    region: 'Hyrule',
    amount: 1,
    description: 'Offert après avoir remporté vos premiers défis au Dojo de Cocorico.',
    ...p(15.3, 42.6)
  },
  {
    id: 'col-heart-31',
    number: 31,
    name: 'Dojo du Dodo (Palier 2 — 11 défis)',
    kind: 'heart',
    region: 'Hyrule',
    amount: 1,
    description: 'Offert après avoir validé 11 entraînements au Dojo du Dodo.',
    ...p(16.3, 42.2)
  },
  {
    id: 'col-heart-32',
    number: 32,
    name: 'Ramassage de glands (Nord-Est de Cocorico)',
    kind: 'heart',
    region: 'Hyrule',
    amount: 1,
    description: 'Réussir le défi de collecte de glands sous le chronomètre.',
    ...p(28.3, 37.3)
  },
  {
    id: 'col-heart-33',
    number: 33,
    name: 'Pilier Nord de la Plaine d’Hyrule',
    kind: 'heart',
    region: 'Hyrule',
    amount: 1,
    description: 'Sur une colonne de pierre au nord-ouest des douves.',
    ...p(36.1, 40.0)
  },
  {
    id: 'col-heart-34',
    number: 34,
    name: 'Douves Nord du Château d’Hyrule',
    kind: 'heart',
    region: 'Château d’Hyrule',
    amount: 1,
    description: 'Posé sur un pilier dans l’eau derrière les remparts nord.',
    ...p(49.9, 37.5)
  },
  {
    id: 'col-heart-35',
    number: 35,
    name: 'Citadelle d’Hyrule (« Un Zol hors du commun »)',
    kind: 'heart',
    region: 'Château d’Hyrule',
    amount: 1,
    description: 'Récompense du jeune garçon en lui montrant les Zols demandés.',
    ...p(45.3, 49.5)
  },
  {
    id: 'col-heart-36',
    number: 36,
    name: 'Atelier d’Igor',
    kind: 'heart',
    region: 'Hyrule',
    amount: 1,
    description: 'Récompense offerte en progressant dans les quêtes de fabrication d’automates d’Igor.',
    ...p(66.5, 29.5)
  },
  {
    id: 'col-heart-37',
    number: 37,
    name: 'Étang du Plateau Ouest',
    kind: 'heart',
    region: 'Hyrule',
    amount: 1,
    description: 'Au milieu du petit lac à l’ouest de la Plaine d’Hyrule (et défi des glands ouest).',
    ...p(11.4, 54.8)
  },
  {
    id: 'col-heart-38',
    number: 38,
    name: 'Ranch d’Hyrule (Course moyenne)',
    kind: 'heart',
    region: 'Hyrule',
    amount: 1,
    description: 'Terminer le parcours intermédiaire de la course aux drapeaux dans le temps imparti.',
    ...p(27.5, 61.5)
  },
  {
    id: 'col-heart-39',
    number: 39,
    name: 'Bosquet Sud de la Plaine d’Hyrule',
    kind: 'heart',
    region: 'Hyrule',
    amount: 1,
    description: 'Caché dans une grotte au cœur du bois circulaire au sud-est du Ranch.',
    ...p(37.4, 63.0)
  },
  {
    id: 'col-heart-40',
    number: 40,
    name: 'Temple de l’Est (Boss Smog)',
    kind: 'heart',
    region: 'Hyrule',
    amount: 1,
    description: 'Obtenu en terrassant le boss électrique Smog au fond du Temple de l’Est.',
    ...p(65.2, 42.4)
  },

  // =========================================================
  // C. LES 88 SOURCES DE CRISTAUX DE PUISSANCE (Total = 150)
  // =========================================================
  // Suthorn (11)
  {
    id: 'col-crystal-01',
    number: 1,
    name: 'Grande Faille des Ruines d’Ussude',
    kind: 'crystal',
    region: 'Suthorn',
    amount: 5,
    description: 'Récompense de Tri après avoir vaincu le boss des Ruines d’Ussude (+5 cristaux).',
    ...p(64.2, 75.5)
  },
  {
    id: 'col-crystal-02',
    number: 2,
    name: 'Petite Faille de la Forêt d’Ussude Basse',
    kind: 'crystal',
    region: 'Suthorn',
    amount: 2,
    description: 'Récompense après avoir refermé la petite faille au sud de la Forêt d’Ussude (+2 cristaux).',
    ...p(58.5, 92.6)
  },
  {
    id: 'col-crystal-03',
    number: 3,
    name: 'Quête « La plante volante » (Village d’Ussude)',
    kind: 'crystal',
    region: 'Suthorn',
    amount: 1,
    description: 'Montrer l’écho d’un Peahat à l’habitant inquiet à l’ouest du village.',
    ...p(45.2, 91.2)
  },
  {
    id: 'col-crystal-04',
    number: 4,
    name: 'Étang d’algues (Nord-Ouest Prairie d’Ussude)',
    kind: 'crystal',
    region: 'Suthorn',
    amount: 1,
    description: 'Plonger dans l’étang et effectuer une attaque tournoyante sur l’algue au centre.',
    ...p(45.0, 74.8)
  },
  {
    id: 'col-crystal-05',
    number: 5,
    name: 'Rocher Ouest de la Prairie d’Ussude',
    kind: 'crystal',
    region: 'Suthorn',
    amount: 1,
    description: 'Caché sous un rocher dans la partie occidentale de la prairie.',
    ...p(42.2, 83.2)
  },
  {
    id: 'col-crystal-06',
    number: 6,
    name: 'Falaise Sud-Est de la Forêt d’Ussude',
    kind: 'crystal',
    region: 'Suthorn',
    amount: 1,
    description: 'En haut de la falaise sud-est sous un gros rocher gris à déplacer avec Tri.',
    ...p(66.8, 92.5)
  },

  // Forêt éternelle (1)
  {
    id: 'col-crystal-07',
    number: 7,
    name: 'Bosquet Nord de la Forêt éternelle',
    kind: 'crystal',
    region: 'Forêt éternelle',
    amount: 1,
    description: 'Enfoui près des ruines moussues dans la partie nord de la forêt.',
    ...p(36.3, 17.0)
  },

  // Hebra (14)
  {
    id: 'col-crystal-08',
    number: 8,
    name: 'Grande Faille du Temple de Lanelle',
    kind: 'crystal',
    region: 'Hebra',
    amount: 5,
    description: 'Récompense de Tri après avoir vaincu Skorchill au Temple de Lanelle (+5 cristaux).',
    ...p(61.8, 4.2)
  },
  {
    id: 'col-crystal-09',
    number: 9,
    name: 'Faille du Stand de tampon englouti (Sommet d’Hébra)',
    kind: 'crystal',
    region: 'Hebra',
    amount: 2,
    description: 'Refermer la faille lors de la quête « Le stand englouti ! » (+2 cristaux).',
    ...p(64.2, 9.8)
  },
  {
    id: 'col-crystal-10',
    number: 10,
    name: 'Faille de la Grotte du Mont Hébra (près de Condé)',
    kind: 'crystal',
    region: 'Hebra',
    amount: 2,
    description: 'Refermer la petite faille dans le passage vers le Mont Lanelle (+2 cristaux).',
    ...p(64.8, 21.0)
  },
  {
    id: 'col-crystal-11',
    number: 11,
    name: 'Bloc de glace de la Grotte Ouest d’Hébra',
    kind: 'crystal',
    region: 'Hebra',
    amount: 1,
    description: 'Faire fondre le gros bloc de glace avec un écho de feu au-dessus de la grotte.',
    ...p(54.1, 13.0)
  },
  {
    id: 'col-crystal-12',
    number: 12,
    name: 'Sentier du Blizzard (Pente Sud-Ouest d’Hébra)',
    kind: 'crystal',
    region: 'Hebra',
    amount: 1,
    description: 'Pris dans la glace le long du chemin enneigé du versant sud-ouest.',
    ...p(55.4, 17.8)
  },
  {
    id: 'col-crystal-13',
    number: 13,
    name: 'Stalactite sur la crête centrale d’Hébra',
    kind: 'crystal',
    region: 'Hebra',
    amount: 1,
    description: 'Dégager la glace sur le replat central menant vers le sommet.',
    ...p(60.5, 11.5)
  },
  {
    id: 'col-crystal-14',
    number: 14,
    name: 'Rive Est des Sources thermales',
    kind: 'crystal',
    region: 'Hebra',
    amount: 1,
    description: 'Sur les rochers à l’est des bassins chauds du Lac gelé.',
    ...p(68.2, 14.5)
  },
  {
    id: 'col-crystal-15',
    number: 15,
    name: 'Passage Sud-Ouest au pied du Mont Hébra',
    kind: 'crystal',
    region: 'Hebra',
    amount: 1,
    description: 'Caché près de l’accès inférieur de la montagne enneigée.',
    ...p(49.9, 25.0)
  },

  // Faron (14)
  {
    id: 'col-crystal-16',
    number: 16,
    name: 'Grande Faille du Temple de Firone',
    kind: 'crystal',
    region: 'Faron',
    amount: 5,
    description: 'Récompense de Tri après avoir vaincu Gohma au Temple de Firone (+5 cristaux).',
    ...p(88.8, 68.0)
  },
  {
    id: 'col-crystal-17',
    number: 17,
    name: 'Faille du Lac en cœur (Sud-Ouest de Firone)',
    kind: 'crystal',
    region: 'Faron',
    amount: 2,
    description: 'Refermer la faille près du Lac en cœur (+2 cristaux).',
    ...p(75.2, 93.6)
  },
  {
    id: 'col-crystal-18',
    number: 18,
    name: 'Faille de la Maison de Cocogne (Sud-Est de Firone)',
    kind: 'crystal',
    region: 'Faron',
    amount: 2,
    description: 'Refermer la faille dans le secteur sud-est de la tourbière (+2 cristaux).',
    ...p(95.5, 94.6)
  },
  {
    id: 'col-crystal-19',
    number: 19,
    name: 'Prison Mojo (passage inondé à contre-courant)',
    kind: 'crystal',
    region: 'Faron',
    amount: 1,
    description: 'Remonter le courant à droite du labyrinthe aquatique de la prison.',
    ...p(84.3, 75.5)
  },
  {
    id: 'col-crystal-20',
    number: 20,
    name: 'Quête secondaire au Village Mojo',
    kind: 'crystal',
    region: 'Faron',
    amount: 1,
    description: 'Récompense d’une requête des Peste Mojo du village.',
    ...p(84.3, 77.2)
  },
  {
    id: 'col-crystal-21',
    number: 21,
    name: 'Bassin Nord-Est de la Tourbière de Firone',
    kind: 'crystal',
    region: 'Faron',
    amount: 1,
    description: 'Sous des feuillages dans les marécages au nord-est.',
    ...p(94.8, 68.2)
  },
  {
    id: 'col-crystal-22',
    number: 22,
    name: 'Cercle de buissons Ouest de Firone',
    kind: 'crystal',
    region: 'Faron',
    amount: 1,
    description: 'Couper le buisson au centre du cercle au nord-ouest du Lac en cœur.',
    ...p(72.6, 85.2)
  },
  {
    id: 'col-crystal-23',
    number: 23,
    name: 'Grotte à toile d’araignée (Sud de Firone)',
    kind: 'crystal',
    region: 'Faron',
    amount: 1,
    description: 'Brûler la toile bloquant l’entrée inférieure de la paroi rocheuse.',
    ...p(87.6, 90.4)
  },

  // Eldin (20)
  {
    id: 'col-crystal-24',
    number: 24,
    name: 'Grande Faille du Temple d’Ordinn',
    kind: 'crystal',
    region: 'Eldin',
    amount: 5,
    description: 'Récompense de Tri après avoir vaincu Volvagia au Temple d’Ordinn (+5 cristaux).',
    ...p(9.4, 20.6)
  },
  {
    id: 'col-crystal-25',
    number: 25,
    name: 'Défi de vol plané au pied d’Ordinn',
    kind: 'crystal',
    region: 'Eldin',
    amount: 3,
    description: 'Récompense de l’épreuve de vol en courants ascendants (+3 cristaux).',
    ...p(3.4, 38.8)
  },
  {
    id: 'col-crystal-26',
    number: 26,
    name: 'Faille du Village Goron',
    kind: 'crystal',
    region: 'Eldin',
    amount: 2,
    description: 'Refermer la faille touchant le Village Goron (+2 cristaux).',
    ...p(18.4, 29.8)
  },
  {
    id: 'col-crystal-27',
    number: 27,
    name: 'Faille de la Mine Est d’Ordinn',
    kind: 'crystal',
    region: 'Eldin',
    amount: 2,
    description: 'Refermer la petite faille à l’est du volcan (+2 cristaux).',
    ...p(23.5, 29.8)
  },
  {
    id: 'col-crystal-28',
    number: 28,
    name: 'Quête Goron (« Prêt ? Partez, Goron ! »)',
    kind: 'crystal',
    region: 'Eldin',
    amount: 2,
    description: 'Remporter la course de descente du volcan (+2 cristaux).',
    ...p(22.3, 32.3)
  },
  {
    id: 'col-crystal-29',
    number: 29,
    name: 'Faille de la Carrière de gigot de caillou',
    kind: 'crystal',
    region: 'Eldin',
    amount: 2,
    description: 'Refermer la petite faille dans la carrière de lave (+2 cristaux).',
    ...p(8.3, 33.4)
  },
  {
    id: 'col-crystal-30',
    number: 30,
    name: 'Rocher volcanique Nord-Ouest du cratère',
    kind: 'crystal',
    region: 'Eldin',
    amount: 1,
    description: 'Sous un rocher volcanique dans l’angle nord-ouest du sommet.',
    ...p(5.0, 20.8)
  },
  {
    id: 'col-crystal-31',
    number: 31,
    name: 'Îlot rocheux sur la coulée de lave centrale',
    kind: 'crystal',
    region: 'Eldin',
    amount: 1,
    description: 'Sur un promontoire entouré de magma au sud du cratère.',
    ...p(12.2, 24.5)
  },
  {
    id: 'col-crystal-32',
    number: 32,
    name: 'Corniche au sud-ouest du Village Goron',
    kind: 'crystal',
    region: 'Eldin',
    amount: 1,
    description: 'Dans un coffre ou renfoncement sur la terrasse sud-ouest.',
    ...p(15.2, 33.2)
  },
  {
    id: 'col-crystal-33',
    number: 33,
    name: 'Paroi Est d’Ordinn (accessible à la Soitula)',
    kind: 'crystal',
    region: 'Eldin',
    amount: 1,
    description: 'Sur une plateforme haute de la falaise est du volcan.',
    ...p(25.0, 22.8)
  },

  // Jabul (20)
  {
    id: 'col-crystal-34',
    number: 34,
    name: 'Grande Faille des Ruines de Jabule',
    kind: 'crystal',
    region: 'Jabul',
    amount: 5,
    description: 'Récompense de Tri après avoir réparé les Ruines de Jabule (+5 cristaux).',
    ...p(85.0, 33.4)
  },
  {
    id: 'col-crystal-35',
    number: 35,
    name: 'Quête de la Rivière Zora & coffre immergé',
    kind: 'crystal',
    region: 'Jabul',
    amount: 3,
    description: 'Récompense en explorant les profondeurs et quêtes du cours d’eau (+3 cristaux).',
    ...p(84.0, 27.6)
  },
  {
    id: 'col-crystal-36',
    number: 36,
    name: 'Faille Amont de la Rivière Zora',
    kind: 'crystal',
    region: 'Jabul',
    amount: 2,
    description: 'Refermer la faille sur les rives supérieures Zora (+2 cristaux).',
    ...p(85.5, 17.5)
  },
  {
    id: 'col-crystal-37',
    number: 37,
    name: 'Falaise & Grotte Nord-Est des Eaux de Jabule',
    kind: 'crystal',
    region: 'Jabul',
    amount: 2,
    description: 'Dégager la paroi avec des Nitropoissons dans la grotte nord-est (+2 cristaux).',
    ...p(90.2, 18.6)
  },
  {
    id: 'col-crystal-38',
    number: 38,
    name: 'Quête du poisson grillé (Ouest Rivière Zora)',
    kind: 'crystal',
    region: 'Jabul',
    amount: 2,
    description: 'Livrer le poisson grillé avant qu’il ne refroidisse (+2 cristaux).',
    ...p(75.2, 27.2)
  },
  {
    id: 'col-crystal-39',
    number: 39,
    name: 'Sable à creuser (Ouest du Village Kothié)',
    kind: 'crystal',
    region: 'Jabul',
    amount: 1,
    description: 'Utiliser l’écho Taupe-foreuse sur la parcelle de sable meuble.',
    ...p(76.1, 47.6)
  },
  {
    id: 'col-crystal-40',
    number: 40,
    name: 'Sous le ponton du Village Kothié',
    kind: 'crystal',
    region: 'Jabul',
    amount: 1,
    description: 'Plonger ou sonder près des quais en bois au sud du village.',
    ...p(78.4, 51.0)
  },
  {
    id: 'col-crystal-41',
    number: 41,
    name: 'Récif Nord de la Baie Zora',
    kind: 'crystal',
    region: 'Jabul',
    amount: 1,
    description: 'Sur les rochers côtiers au nord-est de la Baie Zora.',
    ...p(90.8, 50.2)
  },
  {
    id: 'col-crystal-42',
    number: 42,
    name: 'Fonds marins au centre de la Baie Zora',
    kind: 'crystal',
    region: 'Jabul',
    amount: 1,
    description: 'Au fond de l’eau sous les anneaux marins de la baie.',
    ...p(77.6, 56.2)
  },
  {
    id: 'col-crystal-43',
    number: 43,
    name: 'Coffre du Domaine Zora marin',
    kind: 'crystal',
    region: 'Jabul',
    amount: 1,
    description: 'Près du sanctuaire marin du Domaine Zora des mers.',
    ...p(88.2, 56.8)
  },
  {
    id: 'col-crystal-44',
    number: 44,
    name: 'Bassin supérieur du Village Zora fluvial',
    kind: 'crystal',
    region: 'Jabul',
    amount: 1,
    description: 'Sous un rocher immergé au nord-est du village fluvial.',
    ...p(80.5, 15.8)
  },

  // Désert Gerudo (22)
  {
    id: 'col-crystal-45',
    number: 45,
    name: 'Grande Faille du Sanctuaire Gerudo',
    kind: 'crystal',
    region: 'Désert Gerudo',
    amount: 5,
    description: 'Récompense de Tri après avoir vaincu Mogryph (+5 cristaux).',
    ...p(16.0, 91.5)
  },
  {
    id: 'col-crystal-46',
    number: 46,
    name: 'Épreuves de la Cueillette des mangues',
    kind: 'crystal',
    region: 'Désert Gerudo',
    amount: 3,
    description: 'Récompense des différents parcours de récolte à l’Oasis (+3 cristaux).',
    ...p(20.0, 81.8)
  },
  {
    id: 'col-crystal-47',
    number: 47,
    name: 'Entraînement des soldates (Cité Gerudo)',
    kind: 'crystal',
    region: 'Désert Gerudo',
    amount: 2,
    description: 'Réussir la quête secondaire du tournoi d’entraînement à la cité (+2 cristaux).',
    ...p(5.0, 82.8)
  },
  {
    id: 'col-crystal-48',
    number: 48,
    name: 'Faille de l’Ancêtre (Approche du Sanctuaire)',
    kind: 'crystal',
    region: 'Désert Gerudo',
    amount: 2,
    description: 'Refermer la faille au nord-est du désert (+2 cristaux).',
    ...p(27.3, 73.6)
  },
  {
    id: 'col-crystal-49',
    number: 49,
    name: 'Faille des Ruines Sud de l’Oasis',
    kind: 'crystal',
    region: 'Désert Gerudo',
    amount: 2,
    description: 'Refermer la petite faille dans les ruines au sud-ouest de l’Oasis (+2 cristaux).',
    ...p(21.4, 92.2)
  },
  {
    id: 'col-crystal-50',
    number: 50,
    name: 'Tas de sable au nord de la Cité Gerudo',
    kind: 'crystal',
    region: 'Désert Gerudo',
    amount: 1,
    description: 'Dissiper le monticule de sable à l’aide d’un écho Ventilateur.',
    ...p(6.1, 70.4)
  },
  {
    id: 'col-crystal-51',
    number: 51,
    name: 'Caverne Nord du Désert Gerudo',
    kind: 'crystal',
    region: 'Désert Gerudo',
    amount: 1,
    description: 'Dans le coffre au fond de la grotte du secteur nord.',
    ...p(16.3, 70.2)
  },
  {
    id: 'col-crystal-52',
    number: 52,
    name: 'Sable enfoui à l’est de l’Oasis',
    kind: 'crystal',
    region: 'Désert Gerudo',
    amount: 1,
    description: 'Creuser avec la Taupe-foreuse près des dunes à l’est de l’Oasis.',
    ...p(23.6, 82.2)
  },
  {
    id: 'col-crystal-53',
    number: 53,
    name: 'Falaise Sud entre le désert et la plage',
    kind: 'crystal',
    region: 'Désert Gerudo',
    amount: 1,
    description: 'Sur l’éperon rocheux tout au sud en direction d’Ussude.',
    ...p(25.7, 96.2)
  },
  {
    id: 'col-crystal-54',
    number: 54,
    name: 'Crête Est du Désert Gerudo',
    kind: 'crystal',
    region: 'Désert Gerudo',
    amount: 1,
    description: 'Sur les hauteurs à l’est des sables mouvants.',
    ...p(36.3, 80.5)
  },
  {
    id: 'col-crystal-55',
    number: 55,
    name: 'Toits du Palais de la Cité Gerudo',
    kind: 'crystal',
    region: 'Désert Gerudo',
    amount: 1,
    description: 'Caché sur la terrasse supérieure au nord du palais.',
    ...p(9.8, 80.2)
  },
  {
    id: 'col-crystal-56',
    number: 56,
    name: 'Quête de l’herbe roulante dans les dunes',
    kind: 'crystal',
    region: 'Désert Gerudo',
    amount: 1,
    description: 'Apporter une herbe roulante à la Gerudo en périphérie de la cité.',
    ...p(13.2, 85.0)
  },
  {
    id: 'col-crystal-57',
    number: 57,
    name: 'Paroi du canyon Nord-Est Gerudo',
    kind: 'crystal',
    region: 'Désert Gerudo',
    amount: 1,
    description: 'Grimper le long de la paroi du canyon grâce à une Soitula.',
    ...p(30.5, 69.5)
  },

  // Château d’Hyrule (12)
  {
    id: 'col-crystal-58',
    number: 58,
    name: 'Grande Faille du Château d’Hyrule',
    kind: 'crystal',
    region: 'Château d’Hyrule',
    amount: 5,
    description: 'Récompense de Tri après avoir vaincu Ganon dans les ruines du château (+5 cristaux).',
    ...p(47.5, 44.0)
  },
  {
    id: 'col-crystal-59',
    number: 59,
    name: 'Quête « L’enfant curieux » (Citadelle)',
    kind: 'crystal',
    region: 'Château d’Hyrule',
    amount: 2,
    description: 'Répondre aux demandes d’échos de l’enfant dans la Citadelle (+2 cristaux).',
    ...p(46.8, 46.2)
  },
  {
    id: 'col-crystal-60',
    number: 60,
    name: 'Quête des soldats / Remparts de la Citadelle',
    kind: 'crystal',
    region: 'Château d’Hyrule',
    amount: 2,
    description: 'Récompense d’une mission d’inspection des gardes d’Hyrule (+2 cristaux).',
    ...p(49.2, 48.2)
  },
  {
    id: 'col-crystal-61',
    number: 61,
    name: 'Toit du Château d’Hyrule',
    kind: 'crystal',
    region: 'Château d’Hyrule',
    amount: 1,
    description: 'Dans un coffre sur la terrasse haute du château.',
    ...p(47.2, 41.8)
  },
  {
    id: 'col-crystal-62',
    number: 62,
    name: 'Coffre des remparts Ouest de la Citadelle',
    kind: 'crystal',
    region: 'Château d’Hyrule',
    amount: 1,
    description: 'Au bout du chemin de ronde occidental de la ville.',
    ...p(44.2, 45.5)
  },
  {
    id: 'col-crystal-63',
    number: 63,
    name: 'Îlot Sud-Est des douves de la Citadelle',
    kind: 'crystal',
    region: 'Château d’Hyrule',
    amount: 1,
    description: 'Sous un rocher sur la petite île au sud-est des douves.',
    ...p(54.5, 57.5)
  },

  // Hyrule — Lac Hylia (4)
  {
    id: 'col-crystal-64',
    number: 64,
    name: 'Petite Faille Ouest du Lac Hylia',
    kind: 'crystal',
    region: 'Hyrule',
    amount: 2,
    description: 'Refermer la faille sur la berge occidentale du Lac Hylia (+2 cristaux).',
    ...p(56.8, 71.5)
  },
  {
    id: 'col-crystal-65',
    number: 65,
    name: 'Coffre immergé au Sud du Lac Hylia',
    kind: 'crystal',
    region: 'Hyrule',
    amount: 1,
    description: 'Au fond de l’eau au sud de l’îlot central.',
    ...p(58.6, 74.2)
  },
  {
    id: 'col-crystal-66',
    number: 66,
    name: 'Îlot de la Grande Fée (Lac Hylia)',
    kind: 'crystal',
    region: 'Hyrule',
    amount: 1,
    description: 'Sur le pourtour de l’île abritant le sanctuaire de la Grande Fée.',
    ...p(60.5, 69.0)
  },

  // Hyrule — Plaine Est & Atelier d’Igor (9)
  {
    id: 'col-crystal-67',
    number: 67,
    name: 'Quêtes d’automates à l’Atelier d’Igor',
    kind: 'crystal',
    region: 'Hyrule',
    amount: 3,
    description: 'Récompenses d’Igor lors de la création de ses automates (+3 cristaux).',
    ...p(68.5, 28.2)
  },
  {
    id: 'col-crystal-68',
    number: 68,
    name: 'Quête « Jouons à un jeu » (Temple de l’Est)',
    kind: 'crystal',
    region: 'Hyrule',
    amount: 2,
    description: 'Réussir l’épreuve du Temple de l’Est confiée devant l’entrée (+2 cristaux).',
    ...p(64.5, 42.2)
  },
  {
    id: 'col-crystal-69',
    number: 69,
    name: 'Falaise à l’ouest de l’Atelier d’Igor',
    kind: 'crystal',
    region: 'Hyrule',
    amount: 1,
    description: 'Sur les hauteurs rocheuses bordant la rivière à l’ouest de l’atelier.',
    ...p(65.4, 27.5)
  },
  {
    id: 'col-crystal-70',
    number: 70,
    name: 'Terre meuble au sud de l’Atelier d’Igor',
    kind: 'crystal',
    region: 'Hyrule',
    amount: 1,
    description: 'Creuser avec l’écho Taupe-foreuse sous le cabanon d’Igor.',
    ...p(68.2, 31.8)
  },
  {
    id: 'col-crystal-71',
    number: 71,
    name: 'Piliers au sud-est du Temple de l’Est',
    kind: 'crystal',
    region: 'Hyrule',
    amount: 1,
    description: 'Grimper entre les ruines et colonnes au sud-est du temple.',
    ...p(66.5, 46.2)
  },
  {
    id: 'col-crystal-72',
    number: 72,
    name: 'Colline entre la Plaine Est et Jabule',
    kind: 'crystal',
    region: 'Hyrule',
    amount: 1,
    description: 'À la frontière orientale entre les plaines et la région de Jabule.',
    ...p(74.3, 39.0)
  },

  // Hyrule — Plaine d’Hyrule & Cocorico (23)
  {
    id: 'col-crystal-73',
    number: 73,
    name: 'Course aux drapeaux du Ranch (parcours court & long)',
    kind: 'crystal',
    region: 'Hyrule',
    amount: 3,
    description: 'Remporter les courses de chevaux au Ranch d’Hyrule (+3 cristaux).',
    ...p(29.2, 57.5)
  },
  {
    id: 'col-crystal-74',
    number: 74,
    name: 'Campement de monstres à l’Ouest du Ranch',
    kind: 'crystal',
    region: 'Hyrule',
    amount: 3,
    description: 'Vaincre les vagues de monstres et piller les coffres du camp (+3 cristaux).',
    ...p(16.0, 56.8)
  },
  {
    id: 'col-crystal-75',
    number: 75,
    name: 'Grotte du Plateau Ouest de la Plaine',
    kind: 'crystal',
    region: 'Hyrule',
    amount: 1,
    description: 'Caché dans la caverne sous la colline occidentale.',
    ...p(4.8, 59.0)
  },
  {
    id: 'col-crystal-76',
    number: 76,
    name: 'Faille de la Grotte Nord (Forêt éternelle)',
    kind: 'crystal',
    region: 'Hyrule',
    amount: 2,
    description: 'Refermer la faille à la lisière sud de la Forêt éternelle (+2 cristaux).',
    ...p(38.9, 32.5)
  },
  {
    id: 'col-crystal-77',
    number: 77,
    name: 'Faille du Sanctuaire du Nord / Cimetière',
    kind: 'crystal',
    region: 'Hyrule',
    amount: 2,
    description: 'Refermer la faille près du Sanctuaire du Nord (+2 cristaux).',
    ...p(46.5, 30.8)
  },
  {
    id: 'col-crystal-78',
    number: 78,
    name: 'Petite Faille du Sud de la Plaine d’Hyrule',
    kind: 'crystal',
    region: 'Hyrule',
    amount: 2,
    description: 'Refermer la faille au sud du bosquet central (+2 cristaux).',
    ...p(37.5, 70.6)
  },
  {
    id: 'col-crystal-79',
    number: 79,
    name: 'Falaise au nord du Village de Cocorico',
    kind: 'crystal',
    region: 'Hyrule',
    amount: 1,
    description: 'Sur un promontoire juste au-dessus des toits de Cocorico.',
    ...p(16.4, 37.5)
  },
  {
    id: 'col-crystal-80',
    number: 80,
    name: 'Extrême Ouest de Cocorico (sous un buisson)',
    kind: 'crystal',
    region: 'Hyrule',
    amount: 1,
    description: 'Trancher les buissons à l’extrême ouest du chemin de Cocorico.',
    ...p(2.0, 46.8)
  },
  {
    id: 'col-crystal-81',
    number: 81,
    name: 'Quête du chat perdu à Cocorico',
    kind: 'crystal',
    region: 'Hyrule',
    amount: 1,
    description: 'Retrouver le chat du village en utilisant la Tenue de chat.',
    ...p(15.0, 48.2)
  },
  {
    id: 'col-crystal-82',
    number: 82,
    name: 'Terre meuble au nord du Ranch',
    kind: 'crystal',
    region: 'Hyrule',
    amount: 1,
    description: 'Creuser avec l’écho Taupe-foreuse au nord des enclos du ranch.',
    ...p(26.2, 51.2)
  },
  {
    id: 'col-crystal-83',
    number: 83,
    name: 'Colline au sud-est de l’étang Ouest',
    kind: 'crystal',
    region: 'Hyrule',
    amount: 1,
    description: 'Sous un rocher isolé au sud-est de l’étang occidental.',
    ...p(12.2, 58.6)
  },
  {
    id: 'col-crystal-84',
    number: 84,
    name: 'Arbre isolé au sud-ouest du Ranch d’Hyrule',
    kind: 'crystal',
    region: 'Hyrule',
    amount: 1,
    description: 'Au pied de l’arbre au sud-ouest de la piste équestre.',
    ...p(24.8, 66.2)
  },
  {
    id: 'col-crystal-85',
    number: 85,
    name: 'Ruines au nord du bosquet central',
    kind: 'crystal',
    region: 'Hyrule',
    amount: 1,
    description: 'Dans les vestiges en pierre au nord du bois central d’Hyrule.',
    ...p(36.3, 52.8)
  },
  {
    id: 'col-crystal-86',
    number: 86,
    name: 'Lisière nord du bosquet central',
    kind: 'crystal',
    region: 'Hyrule',
    amount: 1,
    description: 'À l’entrée nord des bois situés à l’est du Ranch.',
    ...p(36.3, 61.2)
  },
  {
    id: 'col-crystal-87',
    number: 87,
    name: 'Pont Sud-Ouest des douves de la Citadelle',
    kind: 'crystal',
    region: 'Hyrule',
    amount: 1,
    description: 'Sur la berge ouest près de l’arche sud-ouest des douves.',
    ...p(42.5, 58.5)
  },
  {
    id: 'col-crystal-88',
    number: 88,
    name: 'Rive Est du pont oriental d’Hyrule',
    kind: 'crystal',
    region: 'Hyrule',
    amount: 1,
    description: 'À l’est du pont traversant le canal entre le Château et le Temple de l’Est.',
    ...p(63.2, 52.8)
  },

  // =========================================================
  // D. LES 4 FLACONS À FÉE (col-bottle-01 à col-bottle-04)
  // =========================================================
  ...FAIRY_BOTTLES.map(bottle => ({
    id: bottle.id,
    number: bottle.number,
    name: bottle.name,
    kind: 'bottle' as const,
    region: bottle.region,
    amount: 1,
    place: bottle.place,
    prerequisite: bottle.condition,
    description: bottle.description,
    ...p(bottle.px, bottle.py)
  })),

  // =========================================================
  // E. LES 50 QUÊTES SECONDAIRES (quest-01 à quest-50)
  // =========================================================
  ...SIDE_QUESTS.map(quest => ({
    id: quest.id,
    number: quest.number,
    name: quest.name,
    kind: 'quest' as const,
    region: quest.region,
    amount: 1,
    place: quest.place,
    giver: quest.giver,
    prerequisite: quest.prerequisite,
    reward: quest.reward,
    description: quest.steps,
    ...p(quest.px, quest.py)
  }))
];
