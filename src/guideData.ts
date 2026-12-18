export type AutomatonRecord = {
  id: string;
  number: number;
  name: string;
  questId: string;
  questTitle: string;
  requiredEchoIds: string[];
  requiredSpecialItem: string;
  effect: string;
  summary: string;
  region: string;
  locationDetail: string;
  sourceUrl: string;
};

export type FairyBottleRecord = {
  id: string;
  number: number;
  name: string;
  region: string;
  place: string;
  condition: string;
  description: string;
  relatedQuestId?: string;
  px: number;
  py: number;
};

export type SideQuestRecord = {
  id: string;
  number: number;
  name: string;
  region: string;
  place: string;
  giver: string;
  prerequisite: string;
  steps: string;
  reward: string;
  px: number;
  py: number;
};

export type StoryChapterRecord = {
  id: string;
  step: number;
  name: string;
  title: string;
  summary: string;
  keySteps: string[];
  dungeonId?: string;
  dungeonName?: string;
  bossName: string;
  recommendedEchoIds: string[];
};

const AUTOMATON_SOURCE = 'https://zeldawiki.wiki/wiki/Automaton';

export const AUTOMATONS: AutomatonRecord[] = [
  {
    id: 'automaton-techtite',
    number: 1,
    name: 'Araknofusée',
    questId: 'quest-30',
    questTitle: 'Igor, ingénieur en automates',
    requiredEchoIds: ['echo-tektite', 'echo-mothula'],
    requiredSpecialItem: 'Aucun objet spécial (retrouver simplement la clé volée d’Igor)',
    effect:
      'Une fois remonté, bondit à grande hauteur par propulsion puis retombe lourdement en générant une onde de choc circulaire dévastatrice.',
    summary: 'Premier automate mécanique d’Igor inspiré d’un Araknon équipé de fusées.',
    region: 'Hyrule',
    locationDetail: 'Atelier d’Igor, au nord de la Plaine d’Hyrule Est (quête « Igor, ingénieur en automates »).',
    sourceUrl: AUTOMATON_SOURCE
  },
  {
    id: 'automaton-tocktorok',
    number: 2,
    name: 'Octobot',
    questId: 'quest-31',
    questTitle: 'Festival d’explosions !',
    requiredEchoIds: ['echo-octorok', 'echo-firework'],
    requiredSpecialItem: 'Écho Feu d’artifice (obtenu via la quête « Bazal l’artificier » au Village Goron)',
    effect:
      'Tire en rafale continue des feux d’artifice explosifs qui bombardent les ennemis à distance.',
    summary: 'Automate d’artillerie inspiré d’un Octorok tirant des fusées pyrotechniques.',
    region: 'Hyrule',
    locationDetail: 'Atelier d’Igor, au nord de la Plaine d’Hyrule Est (quête « Festival d’explosions ! »).',
    sourceUrl: AUTOMATON_SOURCE
  },
  {
    id: 'automaton-gizmol',
    number: 3,
    name: 'Synthétizol',
    questId: 'quest-32',
    questTitle: 'Chanteur dansant !',
    requiredEchoIds: ['echo-zol'],
    requiredSpecialItem: 'Boîte à musique irisée (Course aux drapeaux — parcours moyen au Ranch d’Hyrule en moins de 25 s)',
    effect:
      'Joue une mélodie rythmée dont les ondes sonores attirent, étourdissent et paralysent les ennemis environnants.',
    summary: 'Automate musical en forme de Zol indispensable pour la quête « Un Zol hors du commun ».',
    region: 'Hyrule',
    locationDetail: 'Atelier d’Igor, au nord de la Plaine d’Hyrule Est (quête « Chanteur dansant ! »).',
    sourceUrl: AUTOMATON_SOURCE
  },
  {
    id: 'automaton-baba',
    number: 4,
    name: 'Babaroïde',
    questId: 'quest-33',
    questTitle: 'Estomac sans fin !',
    requiredEchoIds: ['echo-deku-baba-2'],
    requiredSpecialItem: 'Piège à mâchoire (récompense du défi de ramassage de glands à l’ouest de la Plaine d’Hyrule)',
    effect:
      'Claque ses mâchoires d’acier pour avaler instantanément les petits et moyens ennemis ou arracher leur bouclier.',
    summary: 'Automate vorace basé sur un Baba Mojo niv. 2 capable d’engloutir des monstres entiers.',
    region: 'Hyrule',
    locationDetail: 'Atelier d’Igor, au nord de la Plaine d’Hyrule Est (quête « Estomac sans fin ! »).',
    sourceUrl: AUTOMATON_SOURCE
  },
  {
    id: 'automaton-roboblin',
    number: 5,
    name: 'Shogublin',
    questId: 'quest-34',
    questTitle: 'Trancheur acéré !',
    requiredEchoIds: ['echo-sword-moblin'],
    requiredSpecialItem: 'Sabre ancestral (récompense du Dojo du Dodo à Cocorico après 6 défis validés)',
    effect:
      'Charge son ressort puis exécute une entaille éclair au katana infligeant de très lourds dégâts en arc de cercle.',
    summary: 'Samouraï mécanique modelé d’après un Moblin à épée, redoutable au corps à corps.',
    region: 'Hyrule',
    locationDetail: 'Atelier d’Igor, au nord de la Plaine d’Hyrule Est (quête « Trancheur acéré ! »).',
    sourceUrl: AUTOMATON_SOURCE
  },
  {
    id: 'automaton-goldfinch',
    number: 6,
    name: 'Orbos',
    questId: 'quest-35',
    questTitle: 'Plus riche, plus vite !',
    requiredEchoIds: ['echo-crow'],
    requiredSpecialItem: 'Éventail d’or (récompense de la Cueillette des mangues — graines ultimes à l’Oasis Gerudo)',
    effect:
      'Fonce sur les ennemis en plein vol et fait jaillir une pluie de rubis à chaque impact.',
    summary: 'Corbeau doré d’horlogerie conçu pour récolter rapidement des rubis en combat.',
    region: 'Hyrule',
    locationDetail: 'Atelier d’Igor, au nord de la Plaine d’Hyrule Est (quête « Plus riche, plus vite ! »).',
    sourceUrl: AUTOMATON_SOURCE
  }
];

export const FAIRY_BOTTLES: FairyBottleRecord[] = [
  {
    id: 'col-bottle-01',
    number: 1,
    name: 'Flacon de la Forêt d’Ussude',
    region: 'Suthorn',
    place: 'Grotte à l’est de la Forêt d’Ussude',
    condition: 'Exploration (dès le chapitre 1)',
    description:
      'Dans la grotte au nord-est du chemin de la Forêt d’Ussude : apprenez le Lumizol, brûlez les hautes herbes puis allumez le brasero de droite pour ouvrir la grille menant au coffre.',
    px: 58.8,
    py: 86.2
  },
  {
    id: 'col-bottle-02',
    number: 2,
    name: 'Flacon des Cocottes de Cocorico',
    region: 'Hyrule',
    place: 'Enclos ouest du Village de Cocorico',
    condition: 'Quête secondaire « Attrapez les cocottes »',
    description:
      'Parlez à l’éleveuse à l’ouest de Cocorico et ramenez les 5 cocottes éparpillées dans le village (dont celle perchée tout en haut du moulin au nord-est).',
    relatedQuestId: 'quest-23',
    px: 16.2,
    py: 43.5
  },
  {
    id: 'col-bottle-03',
    number: 3,
    name: 'Flacon du Rallye Tampon (15 tampons)',
    region: 'Hyrule',
    place: 'N’importe quel stand auprès de Tampon-man',
    condition: 'Compléter 3 cartes du Rallye Tampon (15 stands sur 25)',
    description:
      'Tampon-man vous remet ce flacon en récompense dès que vous atteignez 15 tampons validés sur l’ensemble des stands d’Hyrule.',
    px: 50.5,
    py: 58.0
  },
  {
    id: 'col-bottle-04',
    number: 4,
    name: 'Flacon de l’Épave de la Baie Zora',
    region: 'Jabul',
    place: 'Épave à l’ouest de la Baie Zora / Village Kothié',
    condition: 'Quête secondaire « Le navire qui fait "bziiit" »',
    description:
      'Après le donjon du Château d’Hyrule, acceptez la quête au Village Kothié, explorez l’épave électrique au sud-ouest et battez la grande méduse Biri au fond de la cale.',
    relatedQuestId: 'quest-14',
    px: 72.5,
    py: 59.5
  }
];

export const SIDE_QUESTS: SideQuestRecord[] = [
  // Suthorn (4)
  {
    id: 'quest-01',
    number: 1,
    name: 'La plante volante',
    region: 'Suthorn',
    place: 'Village d’Ussude (côté ouest)',
    giver: 'Habitant inquiet',
    prerequisite: 'Avoir terminé les Ruines de Suthorn',
    steps: 'Obtenez l’écho du Peahat dans la grotte à l’est de la forêt, puis invoquez-le devant l’habitant.',
    reward: '1 Cristal de puissance',
    px: 44.2,
    py: 91.5
  },
  {
    id: 'quest-02',
    number: 2,
    name: 'C’est comment, la neige ?',
    region: 'Suthorn',
    place: 'Village d’Ussude (centre)',
    giver: 'Villageoise curieuse',
    prerequisite: 'Avoir visité le Mont Hébra pour mémoriser une Boule de neige',
    steps: 'Rapportez et invoquez une Boule de neige du Mont Hébra à côté de la villageoise.',
    reward: '8 Nectars de fleur',
    px: 47.2,
    py: 91.2
  },
  {
    id: 'quest-03',
    number: 3,
    name: 'L’homme menacé',
    region: 'Suthorn',
    place: 'Prairie d’Ussude',
    giver: 'Voyageur encerclé',
    prerequisite: 'Avoir terminé les Ruines de Suthorn',
    steps: 'Éliminez les Moblins à lance qui encerclent le voyageur sur la route nord de la prairie.',
    reward: '20 rubis (Rubis rouge)',
    px: 50.5,
    py: 79.5
  },
  {
    id: 'quest-04',
    number: 4,
    name: 'La route bloquée',
    region: 'Suthorn',
    place: 'Prairie d’Ussude Ouest',
    giver: 'Voyageur arrêté devant un éboulement',
    prerequisite: 'Pouvoir de synchronisation de Tri',
    steps: 'Utilisez la synchronisation de Tri sur le gros rocher bloquant le chemin pour dégager le passage.',
    reward: '20 rubis (Rubis rouge)',
    px: 42.5,
    py: 86.0
  },

  // Désert Gerudo (7)
  {
    id: 'quest-05',
    number: 5,
    name: 'Les dalles volantes',
    region: 'Désert Gerudo',
    place: 'Oasis Gerudo',
    giver: 'Gerudo sous l’auvent',
    prerequisite: 'Avoir atteint l’Oasis Gerudo',
    steps: 'Mémorisez l’écho d’une Dalle volante dans la grotte au nord-ouest de la cité puis invoquez-le devant elle.',
    reward: '50 rubis (Rubis violet)',
    px: 21.2,
    py: 81.5
  },
  {
    id: 'quest-06',
    number: 6,
    name: 'Les boules d’herbe sèche',
    region: 'Désert Gerudo',
    place: 'Entrée est de la Cité Gerudo',
    giver: 'Habitante Gerudo',
    prerequisite: 'Avoir accès à la Cité Gerudo',
    steps: 'Synchronisez une herbe roulante dans le désert à proximité et amenez-la intacte devant elle.',
    reward: '1 Cristal de puissance',
    px: 12.2,
    py: 84.5
  },
  {
    id: 'quest-07',
    number: 7,
    name: 'Les Grouilleurs grouillants',
    region: 'Désert Gerudo',
    place: 'Allée ouest de la Cité Gerudo',
    giver: 'Habitante importunée',
    prerequisite: 'Avoir terminé le Sanctuaire Gerudo',
    steps: 'Suivez les traces de sable et détruisez les tas/nids de grouilleurs autour de la muraille ouest.',
    reward: 'Barrette cœur (Accessoire)',
    px: 7.5,
    py: 83.2
  },
  {
    id: 'quest-08',
    number: 8,
    name: 'L’entraînement de la soldate',
    region: 'Désert Gerudo',
    place: 'Caserne de la Cité Gerudo',
    giver: 'Instructrice Gerudo',
    prerequisite: 'Avoir terminé le Sanctuaire Gerudo',
    steps: 'Traversez la cour d’entraînement jusqu’au fond sans vous faire toucher ni capturer par les gardes.',
    reward: '6 Cactus glagla',
    px: 6.2,
    py: 81.5
  },
  {
    id: 'quest-09',
    number: 9,
    name: 'Le fantôme tornade',
    region: 'Désert Gerudo',
    place: 'Place de la Cité Gerudo',
    giver: 'Gerudo intriguée par le vent',
    prerequisite: 'Avoir terminé le Sanctuaire Gerudo',
    steps: 'Affrontez puis invoquez l’écho d’un Tourbin des dunes devant elle pour résoudre le mystère.',
    reward: '10 Laits frais',
    px: 9.2,
    py: 84.8
  },
  {
    id: 'quest-10',
    number: 10,
    name: 'Redoutable tempête de sable',
    region: 'Désert Gerudo',
    place: 'Salle du trône du Palais Gerudo',
    giver: 'Capitaine de la garde',
    prerequisite: 'Avoir terminé le Sanctuaire Gerudo',
    steps: 'Trouvez la source des tempêtes dans le désert et terrassez les Lanmolas en tirant leur queue avec Tri.',
    reward: 'Ceinture d’or (Accessoire)',
    px: 8.5,
    py: 78.8
  },
  {
    id: 'quest-11',
    number: 11,
    name: 'Le défi de Tohna',
    region: 'Désert Gerudo',
    place: 'Palais Gerudo',
    giver: 'Tohna',
    prerequisite: 'Avoir terminé « L’entraînement de la soldate » et « Redoutable tempête de sable »',
    steps: 'Infiltrez-vous dans l’aile gardée du palais et ouvrez le coffre sans vous faire repérer par les patrouilles.',
    reward: 'Pyjama de soie (Tenue)',
    px: 7.2,
    py: 79.2
  },

  // Jabul (8)
  {
    id: 'quest-12',
    number: 12,
    name: 'Livraison de poisson grillé !',
    region: 'Jabul',
    place: 'Pontons du Village Kothié',
    giver: 'Habitant affamé',
    prerequisite: 'Avoir accès au Village Kothié',
    steps: 'Saisissez un Poisson grillé et livrez-le à travers les eaux jusqu’au destinataire indiqué sans le laisser tomber.',
    reward: '10 Algues aéro',
    px: 78.2,
    py: 48.2
  },
  {
    id: 'quest-13',
    number: 13,
    name: 'Une boisson pour maîtresse',
    region: 'Jabul',
    place: 'Quais du Village Kothié',
    giver: 'Chat sur le quai',
    prerequisite: 'Posséder et équiper la Tenue de chat',
    steps: 'Parlez au chat avec la Tenue de chat puis apportez le smoothie correspondant à sa maîtresse.',
    reward: '1 Cristal de puissance',
    px: 80.5,
    py: 48.5
  },
  {
    id: 'quest-14',
    number: 14,
    name: 'Le navire qui fait « bziiit »',
    region: 'Jabul',
    place: 'Village Kothié',
    giver: 'Marin sur le ponton',
    prerequisite: 'Avoir terminé le donjon du Château d’Hyrule',
    steps: 'Explorez l’épave échouée dans la Baie Zora et terrassez la grande méduse électrique Biri à l’intérieur.',
    reward: 'Flacon à fée (#4)',
    px: 79.5,
    py: 50.2
  },
  {
    id: 'quest-15',
    number: 15,
    name: 'Le destin du petit Zora',
    region: 'Jabul',
    place: 'Village Zora fluvial',
    giver: 'Parent Zora fluvial',
    prerequisite: 'Avoir terminé les Ruines de Jabule',
    steps: 'Suivez les indices musicaux du petit Zora et montrez-lui les échos aquatiques demandés.',
    reward: 'Écaille zora (Accessoire)',
    px: 78.5,
    py: 20.8
  },
  {
    id: 'quest-16',
    number: 16,
    name: 'Les précieux trésors',
    region: 'Jabul',
    place: 'Domaine Zora marin (Baie Zora)',
    giver: 'Zora marin près de l’île',
    prerequisite: 'Avoir terminé les Ruines de Jabule',
    steps: 'Plongez dans la Baie Zora et utilisez Tri pour hisser les coffres submergés à la surface.',
    reward: '3 Pierres de monstre',
    px: 87.8,
    py: 56.2
  },
  {
    id: 'quest-17',
    number: 17,
    name: 'À court d’algues aéro !',
    region: 'Jabul',
    place: 'Boutique Zora marine',
    giver: 'Commerçante Zora',
    prerequisite: 'Avoir terminé les Ruines de Jabule',
    steps: 'Récoltez des Algues aéro au fond de la baie et rapportez-les à la boutique marine.',
    reward: '20 rubis (Rubis rouge)',
    px: 86.2,
    py: 55.2
  },
  {
    id: 'quest-18',
    number: 18,
    name: 'Un grand Zora',
    region: 'Jabul',
    place: 'Place du Carrefour',
    giver: 'Jeune Zora admireur',
    prerequisite: 'Avoir terminé les Ruines de Jabule',
    steps: 'Accompagnez le jeune Zora et aidez-le à franchir les obstacles aquatiques jusqu’au point convenu.',
    reward: '10 Chevaux de rivière',
    px: 85.2,
    py: 40.5
  },
  {
    id: 'quest-19',
    number: 19,
    name: 'Le secret des chefs',
    region: 'Jabul',
    place: 'Place du Carrefour',
    giver: 'Chefs Kusha & Dradd',
    prerequisite: 'Avoir terminé les Ruines de Jabule',
    steps: 'Rendez-vous tour à tour auprès des deux chefs Zora et aidez-les à préparer leur concert commun.',
    reward: 'Broche d’or (Accessoire)',
    px: 83.8,
    py: 38.8
  },

  // Hyrule, Ranch, Cocorico, Citadelle & Igor (16)
  {
    id: 'quest-20',
    number: 20,
    name: 'Le cheval perdu',
    region: 'Hyrule',
    place: 'Ranch d’Hyrule',
    giver: 'Gérant du ranch',
    prerequisite: 'Arriver au Ranch d’Hyrule',
    steps: 'Rejoignez l’îlot au milieu de l’étang à l’ouest de la Plaine d’Hyrule (utilisez des lits ou cubes d’eau) et ramenez la jument blanche au ranch.',
    reward: 'Prêt gratuit des chevaux & Course aux drapeaux',
    px: 28.5,
    py: 58.5
  },
  {
    id: 'quest-21',
    number: 21,
    name: 'Jouons à un jeu',
    region: 'Hyrule',
    place: 'Devant le Temple de l’Est',
    giver: 'Voyageur excentrique',
    prerequisite: 'Accès à la Plaine d’Hyrule Est',
    steps: 'Entrez dans le Temple de l’Est, traversez les salles piégées et terrassez le boss électrique Smog.',
    reward: 'Amulette ancienne (Accessoire)',
    px: 64.2,
    py: 44.5
  },
  {
    id: 'quest-22',
    number: 22,
    name: 'La requête de la Grande Fée',
    region: 'Hyrule',
    place: 'Fontaine de la Grande Fée (Lac Hylia)',
    giver: 'Grande Fée',
    prerequisite: 'Avoir déjà amélioré vos emplacements d’accessoires',
    steps: 'Visitez les artisans des Cités Gerudo et Goron pour concevoir le pendentif artisanal réclamé par la Grande Fée.',
    reward: 'Cloche de puissance (Accessoire)',
    px: 60.5,
    py: 68.5
  },
  {
    id: 'quest-23',
    number: 23,
    name: 'Attrapez les cocottes',
    region: 'Hyrule',
    place: 'Enclos ouest de Cocorico',
    giver: 'Éleveuse paniquée',
    prerequisite: 'Arriver au Village de Cocorico',
    steps: 'Retrouvez et lancez les 5 cocottes du village dans l’enclos (pensez à grimper tout en haut du moulin au nord-est pour la dernière).',
    reward: 'Flacon à fée (#2)',
    px: 16.2,
    py: 43.5
  },
  {
    id: 'quest-24',
    number: 24,
    name: 'Questions de chats',
    region: 'Hyrule',
    place: 'Village de Cocorico (près de la boutique)',
    giver: 'Vieil homme',
    prerequisite: 'Arriver au Village de Cocorico',
    steps: 'Attirez le chat blanc du moulin avec un Poisson grillé pour obtenir la Tenue de chat, puis parlez aux chats du village pour localiser le chat perdu.',
    reward: 'Tenue de chat & 10 Raisins potentio',
    px: 19.2,
    py: 42.8
  },
  {
    id: 'quest-25',
    number: 25,
    name: 'L’enfant curieux',
    region: 'Château d’Hyrule',
    place: 'Place de la Citadelle d’Hyrule',
    giver: 'Jeune garçon passionné de Zols',
    prerequisite: 'Avoir libéré le Château d’Hyrule',
    steps: 'Invoquez successivement un Zol vert, un Lumizol et un Hydrozol devant le garçon.',
    reward: '1 Cristal de puissance',
    px: 46.8,
    py: 48.2
  },
  {
    id: 'quest-26',
    number: 26,
    name: 'Un Zol hors du commun',
    region: 'Château d’Hyrule',
    place: 'Place de la Citadelle d’Hyrule',
    giver: 'Même jeune garçon',
    prerequisite: 'Avoir fini « L’enfant curieux » et fabriqué le Synthétizol (« Chanteur dansant ! »)',
    steps: 'Activez l’automate Synthétizol devant le jeune garçon émerveillé.',
    reward: '1 Fragment de cœur',
    px: 45.8,
    py: 49.2
  },
  {
    id: 'quest-27',
    number: 27,
    name: 'Le cadeau d’Impa',
    region: 'Château d’Hyrule',
    place: 'Salle du trône du Château d’Hyrule',
    giver: 'Impa',
    prerequisite: 'Avoir libéré le Château d’Hyrule',
    steps: 'Rejoignez le champ de carottes au nord-ouest du Ranch d’Hyrule, refermez la petite faille et récupérez la monture de la princesse.',
    reward: 'Cheval royal de Zelda & écho Carotte',
    px: 47.5,
    py: 43.0
  },
  {
    id: 'quest-28',
    number: 28,
    name: 'Le soldat en trop',
    region: 'Château d’Hyrule',
    place: 'Porte sud de la Citadelle d’Hyrule',
    giver: 'Capitaine de la garde à la porte',
    prerequisite: 'Avoir libéré le Château d’Hyrule',
    steps: 'Parlez aux gardes en poste dans la Citadelle et démasquez l’imposteur près du puits ouest.',
    reward: '1 Œuf d’or',
    px: 48.8,
    py: 51.2
  },
  {
    id: 'quest-29',
    number: 29,
    name: 'Les sentiments dissimulés',
    region: 'Château d’Hyrule',
    place: 'Citadelle d’Hyrule (côté est)',
    giver: 'Fillette admiratrice de Zelda',
    prerequisite: 'Avoir libéré le Château d’Hyrule',
    steps: 'Écoutez la fillette et aidez-la à remettre sa robe cérémoniale dans le quartier est de la Citadelle.',
    reward: 'Tenue habituelle (Tenue)',
    px: 49.5,
    py: 47.5
  },
  {
    id: 'quest-30',
    number: 30,
    name: 'Igor, ingénieur en automates',
    region: 'Hyrule',
    place: 'Chemin au sud de l’Atelier d’Igor',
    giver: 'Igor l’inventeur',
    prerequisite: 'Avoir libéré le Château d’Hyrule',
    steps: 'Reprenez sa clé à remonter volée par un Corbos, puis retrouvez-le à son atelier et montrez-lui un Araknon et une Mite.',
    reward: 'Automate Araknofusée (#1)',
    px: 64.8,
    py: 31.0
  },
  {
    id: 'quest-31',
    number: 31,
    name: 'Festival d’explosions !',
    region: 'Hyrule',
    place: 'Atelier d’Igor',
    giver: 'Igor l’inventeur',
    prerequisite: 'Avoir fini « Igor, ingénieur en automates » et « Bazal l’artificier »',
    steps: 'Dans l’atelier, invoquez un Octorok et un Feu d’artifice pour inspirer Igor.',
    reward: 'Automate Octobot (#2)',
    px: 66.2,
    py: 28.2
  },
  {
    id: 'quest-32',
    number: 32,
    name: 'Chanteur dansant !',
    region: 'Hyrule',
    place: 'Atelier d’Igor',
    giver: 'Igor l’inventeur',
    prerequisite: 'Avoir fini « Igor, ingénieur en automates »',
    steps: 'Montrez un Zol à Igor et confiez-lui la Boîte à musique irisée (Course aux drapeaux — parcours moyen).',
    reward: 'Automate Synthétizol (#3)',
    px: 66.8,
    py: 28.2
  },
  {
    id: 'quest-33',
    number: 33,
    name: 'Estomac sans fin !',
    region: 'Hyrule',
    place: 'Atelier d’Igor',
    giver: 'Igor l’inventeur',
    prerequisite: 'Avoir fabriqué 3 automates',
    steps: 'Invoquez un Baba Mojo niv. 2 et remettez à Igor le Piège à mâchoire (défi des glands ouest).',
    reward: 'Automate Babaroïde (#4)',
    px: 66.2,
    py: 29.0
  },
  {
    id: 'quest-34',
    number: 34,
    name: 'Trancheur acéré !',
    region: 'Hyrule',
    place: 'Atelier d’Igor',
    giver: 'Igor l’inventeur',
    prerequisite: 'Avoir fabriqué 3 automates',
    steps: 'Invoquez un Moblin à épée et confiez-lui le Sabre ancestral obtenu après 6 défis au Dojo du Dodo.',
    reward: 'Automate Shogublin (#5)',
    px: 66.8,
    py: 29.0
  },
  {
    id: 'quest-35',
    number: 35,
    name: 'Plus riche, plus vite !',
    region: 'Hyrule',
    place: 'Atelier d’Igor',
    giver: 'Igor l’inventeur',
    prerequisite: 'Avoir fabriqué 3 automates',
    steps: 'Montrez un Corbos et remettez à Igor l’Éventail d’or gagné aux graines ultimes de la Cueillette des mangues.',
    reward: 'Automate Orbos (#6) + Clé à remonter',
    px: 66.5,
    py: 29.8
  },

  // Eldin (6)
  {
    id: 'quest-36',
    number: 36,
    name: 'Bazal l’artificier',
    region: 'Eldin',
    place: 'Village Goron',
    giver: 'Bazal',
    prerequisite: 'Avoir terminé le Temple d’Ordinn',
    steps: 'Escaladez jusqu’au cratère pour récupérer de la terre explosive et rapportez-la à Bazal au village.',
    reward: 'Écho Feu d’artifice',
    px: 17.2,
    py: 30.8
  },
  {
    id: 'quest-37',
    number: 37,
    name: 'La course goron',
    region: 'Eldin',
    place: 'Sentier à l’est du Village Goron',
    giver: 'Coureur Goron',
    prerequisite: 'Avoir terminé le Temple d’Ordinn',
    steps: 'Faites la course jusqu’à l’arrivée en coupant par les hauteurs et en profitant des courants ascendants.',
    reward: '50 rubis (Rubis violet)',
    px: 21.2,
    py: 31.8
  },
  {
    id: 'quest-38',
    number: 38,
    name: 'Leçon de parcours plané',
    region: 'Eldin',
    place: 'Corniche ouest du Sentier d’Ordinn',
    giver: 'Frère Goron planeur',
    prerequisite: 'Accès aux pentes d’Ordinn',
    steps: 'Utilisez un écho volant (Corbos ou Dalle) en exploitant les jets d’air chaud pour atteindre le drapeau.',
    reward: '10 Cristaux de sel',
    px: 5.2,
    py: 37.8
  },
  {
    id: 'quest-39',
    number: 39,
    name: 'Démonstration de parcours plané',
    region: 'Eldin',
    place: 'Corniche ouest du Sentier d’Ordinn',
    giver: 'Frère Goron planeur',
    prerequisite: 'Avoir réussi « Leçon de parcours plané »',
    steps: 'Relevez le parcours aérien avancé enchaînant plusieurs courants ascendants sans poser pied à terre.',
    reward: '2 Cristaux de puissance',
    px: 4.0,
    py: 38.5
  },
  {
    id: 'quest-40',
    number: 40,
    name: 'Avant que meure la flamme',
    region: 'Eldin',
    place: 'Village Goron',
    giver: 'Goron devant le brasero',
    prerequisite: 'Avoir terminé le Temple d’Ordinn',
    steps: 'Synchronisez un Roc de braise ardent jusqu’au brasero demandé sans qu’il ne se refroidisse.',
    reward: '2 Cristaux de puissance',
    px: 18.5,
    py: 30.5
  },
  {
    id: 'quest-41',
    number: 41,
    name: 'Bruits dans la montagne',
    region: 'Eldin',
    place: 'Nord du Village Goron',
    giver: 'Goron intrigué',
    prerequisite: 'Avoir terminé le Temple d’Ordinn',
    steps: 'Explorez la caverne du sommet d’Ordinn indiquée par les grondements et terrassez le Géorock géant.',
    reward: 'Bracelet goron (Accessoire)',
    px: 15.0,
    py: 29.8
  },

  // Hebra (3)
  {
    id: 'quest-42',
    number: 42,
    name: 'Où est la citrouille spirale ?',
    region: 'Hebra',
    place: 'Cabane au pied sud du Mont Hébra',
    giver: 'Cultivateur de citrouilles',
    prerequisite: 'Accès aux pentes du Mont Hébra',
    steps: 'Retrouvez sa récolte volée et repoussez les monstres qui rôdent autour de son champ de citrouilles.',
    reward: '10 Épices piment',
    px: 53.2,
    py: 26.5
  },
  {
    id: 'quest-43',
    number: 43,
    name: 'La station engloutie',
    region: 'Hebra',
    place: 'Sommet est du Mont Hébra',
    giver: 'Tampon-man',
    prerequisite: 'Ascension du Mont Hébra',
    steps: 'Plongez dans la petite faille qui a englouti le stand #8 et sauvez les amis de Tri à l’intérieur.',
    reward: 'Stand de tampon #8 débloqué & 2 Cristaux de puissance',
    px: 64.6,
    py: 9.5
  },
  {
    id: 'quest-44',
    number: 44,
    name: 'Le rituel de la boule de neige',
    region: 'Hebra',
    place: 'Cabane de Condé',
    giver: 'Condé',
    prerequisite: 'Avoir terminé le Temple de Lanelle',
    steps: 'Façonnez ou apportez une grande boule de neige sur le socle décrit par Condé sur les pentes voisines.',
    reward: '1 Fragment de cœur',
    px: 63.5,
    py: 23.8
  },

  // Faron (6)
  {
    id: 'quest-45',
    number: 45,
    name: 'Le légendaire Mojominus',
    region: 'Faron',
    place: 'Village Mojo',
    giver: 'Peste Mojo curieuse',
    prerequisite: 'Avoir terminé le Temple de Firone',
    steps: 'Explorez la grotte cachée de la tourbière décrite par les Mojo puis montrez-lui l’écho découvert.',
    reward: '2 Pierres de monstre',
    px: 83.2,
    py: 76.2
  },
  {
    id: 'quest-46',
    number: 46,
    name: 'Invasion de Mites',
    region: 'Faron',
    place: 'Village Mojo (côté est)',
    giver: 'Peste Mojo affolée',
    prerequisite: 'Avoir terminé le Temple de Firone',
    steps: 'Rejoignez le repaire infesté au nord-est du village et éliminez toutes les Mites niv. 2.',
    reward: '2 Cristaux de puissance',
    px: 85.0,
    py: 76.8
  },
  {
    id: 'quest-47',
    number: 47,
    name: 'Le cri qui fait pleuvoir',
    region: 'Faron',
    place: 'Ouest du Village Mojo',
    giver: 'Peste Mojo assoiffée de pluie',
    prerequisite: 'Accès à la Tourbière de Firone',
    steps: 'Invoquez une Pluvio-grenouille devant la Peste Mojo pour déclencher une averse sur le secteur.',
    reward: '8 Pommes volt',
    px: 78.5,
    py: 76.5
  },
  {
    id: 'quest-48',
    number: 48,
    name: 'Trouvez Cocogne !',
    region: 'Faron',
    place: 'Village Mojo',
    giver: 'Amie de Cocogne',
    prerequisite: 'Avoir libéré la Tourbière de Firone',
    steps: 'Partez vers le sud-est de la tourbière pour retrouver Cocogne près de la grotte et de la petite faille.',
    reward: 'Parfum de fée (Accessoire)',
    px: 84.2,
    py: 78.2
  },
  {
    id: 'quest-49',
    number: 49,
    name: 'La grosse barbe à papa',
    region: 'Faron',
    place: 'Village Mojo (nord)',
    giver: 'Peste Mojo gourmande',
    prerequisite: 'Avoir terminé le Temple de Firone',
    steps: 'Invoquez un écho de Nuage devant elle, puis triomphez de la mini-épreuve des ruines envahies de toiles.',
    reward: 'Amulette curieuse (Accessoire)',
    px: 82.5,
    py: 74.8
  },
  {
    id: 'quest-50',
    number: 50,
    name: 'On veut plus de recettes !',
    region: 'Faron',
    place: 'Bar à smoothies de Firone',
    giver: 'Barman Peste marchande',
    prerequisite: 'Découvrir au moins 10 puis 30 recettes de smoothies',
    steps: 'Venez lui parler après avoir consigné 10 recettes de smoothies (palier 1) puis 30 recettes (palier 2).',
    reward: 'Lunette d’observation (10) & Jumelles d’observation (30)',
    px: 79.5,
    py: 82.0
  }
];

export const STORY_CHAPTERS: StoryChapterRecord[] = [
  {
    id: 'chapter-1',
    step: 1,
    name: 'Suthorn',
    title: 'Les failles mystérieuses & les Ruines d’Ussude',
    summary:
      'Évasion des cachots du château avec le Sceptre de Tri, premiers pas à Ussude et fermeture de la faille inaugurale.',
    keySteps: [
      'S’évader des sous-sols du Château d’Hyrule à l’aide des échos de Table, Vieux lit et Rocher.',
      'Rejoindre la Plage et le Village d’Ussude, puis rencontrer Loubery dans la prairie pour obtenir l’Épée de puissance.',
      'Entrer dans le Néant de la Forêt d’Ussude, affronter l’Ombre de Link et récupérer 5 cristaux aux Ruines de Suthorn.'
    ],
    dungeonId: 'poi-dungeon-suthorn',
    dungeonName: 'Ruines de Suthorn',
    bossName: 'Ombre de Link (Épée) & Géorock sismique',
    recommendedEchoIds: ['echo-table', 'echo-old-bed', 'echo-ignizol', 'echo-peahat']
  },
  {
    id: 'chapter-2',
    step: 2,
    name: 'Désert Gerudo',
    title: 'La faille du Désert Gerudo & le Sanctuaire',
    summary:
      'Enquête aux côtés des guerrières Gerudo à travers l’Oasis, les petites failles des dunes et les statues du Sanctuaire.',
    keySteps: [
      'Rejoindre l’Oasis puis la Cité Gerudo et gagner la confiance de la cheffe Séhati au Palais.',
      'Refermer les 3 petites failles du désert (grottes de la dalle volante et ruines sud de l’oasis).',
      'Résoudre les énigmes de statues (serpent, chat, éléphant, faucon) et terrasser Mogryph dans le sable.'
    ],
    dungeonId: 'poi-dungeon-gerudo',
    dungeonName: 'Sanctuaire Gerudo',
    bossName: 'Taupe-garou (Mogryph)',
    recommendedEchoIds: ['echo-flying-tile', 'echo-wind-blower', 'echo-holmill', 'echo-platboom']
  },
  {
    id: 'chapter-3',
    step: 3,
    name: 'Jabul',
    title: 'La faille des Eaux de Jabule & la discorde Zora',
    summary:
      'Médiation entre Zoras fluviaux et Zoras marins face au déchaînement de Jabu-Jabu et exploration des profondeurs.',
    keySteps: [
      'Enquêter au Village Kothié puis rencontrer Kusha (Domaine marin) et Dradd (Village fluvial).',
      'Libérer les deux villages et ouvrir le sceau de la Place du Carrefour avec le chant des chefs.',
      'Utiliser les Cubes d’eau et Nitropoissons dans les Ruines de Jabule pour obtenir l’Arc de puissance et vaincre Vocavor.'
    ],
    dungeonId: 'poi-dungeon-jabul',
    dungeonName: 'Ruines de Jabule',
    bossName: 'Imposteur Jabu-Jabu & Vocavor',
    recommendedEchoIds: ['echo-water-block', 'echo-bombfish', 'echo-tangler', 'echo-chompfin']
  },
  {
    id: 'chapter-4',
    step: 4,
    name: 'Château d’Hyrule',
    title: 'Toujours portés disparus & la faille de la Citadelle',
    summary:
      'Retour à la Citadelle engloutie pour sauver le Roi d’Hyrule, déjouer l’imposteur et ouvrir la deuxième moitié du monde.',
    keySteps: [
      'Infiltrer le Néant du Château d’Hyrule en franchissant remparts et douves de la Citadelle.',
      'Récupérer le Lit de Zelda dans les appartements royaux et repousser l’écho de Ganon.',
      'Recevoir la bénédiction pour explorer les Terres des Déesses (Eldin, Hebra, Firone) et débloquer les quêtes d’Igor.'
    ],
    dungeonId: 'poi-dungeon-castle',
    dungeonName: 'Donjon du Château d’Hyrule',
    bossName: 'Écho de Ganon',
    recommendedEchoIds: ['echo-zelda-bed', 'echo-crawltula', 'echo-darknut-2', 'echo-wind-blower']
  },
  {
    id: 'chapter-5',
    step: 5,
    name: 'Eldin',
    title: 'La faille du Volcan d’Ordinn & les Gorons',
    summary:
      'Ascension des pentes brûlantes du volcan avec le jeune chef Darston jusqu’aux rivières de magma du Temple d’Ordinn.',
    keySteps: [
      'Rejoindre le Village Goron par Cocorico et aider Darston à regagner la Carrière de gigot de caillou.',
      'Traverser la Tanière des Lézalfos grâce aux Roches de lave et ouvrir l’accès au cratère.',
      'Obtenir les Bombes de puissance face à l’Ombre de Link et chevaucher les courants chauds contre Volvagia.'
    ],
    dungeonId: 'poi-dungeon-eldin',
    dungeonName: 'Temple d’Ordinn',
    bossName: 'Ombre de Link (Bombes) & Volvagia',
    recommendedEchoIds: ['echo-lava-rock', 'echo-fire-wizzrobe', 'echo-lizalfos-2', 'echo-tweelus']
  },
  {
    id: 'chapter-6',
    step: 6,
    name: 'Hebra',
    title: 'La faille du Mont sacré Lanelle',
    summary:
      'Escalade sous le blizzard du Mont Hébra aux côtés de Condé et maîtrise du chaud et du froid au Temple de Lanelle.',
    keySteps: [
      'Préparer des smoothies anti-froid ou garder un Ignizol à proximité pour traverser le blizzard jusqu’à Condé.',
      'Fermer la faille des grottes de Condé puis escalader le Lac gelé grâce aux échos de Nuage.',
      'Alterner sphères ardentes et blocs de glace dans le Temple de Lanelle avant de briser la carapace de Skorchill.'
    ],
    dungeonId: 'poi-dungeon-lanayru',
    dungeonName: 'Temple de Lanelle',
    bossName: 'Œil de glace & Skorchill',
    recommendedEchoIds: ['echo-cloud', 'echo-fire-keese', 'echo-ice-block', 'echo-freezard']
  },
  {
    id: 'chapter-7',
    step: 7,
    name: 'Faron',
    title: 'La faille de la Tourbière de Firone',
    summary:
      'Évasion de la Prison Mojo, énigmes électriques de la jungle et combat contre la reine arachnide Gohma.',
    keySteps: [
      'Atteindre Mojoville et s’échapper furtivement de la Prison Mojo après la capture par les Peste Mojo.',
      'Refermer les failles du Lac en cœur et de la maison de Cocogne pour débloquer les deux ailes du temple.',
      'Alimenter les circuits électriques au Temple de Firone et neutraliser les œufs de Gohma à distance.'
    ],
    dungeonId: 'poi-dungeon-faron',
    dungeonName: 'Temple de Firone',
    bossName: 'Manhandla & Gohma',
    recommendedEchoIds: ['echo-electric-keese', 'echo-crawltula', 'echo-caromadillo-2', 'echo-darknut-3']
  },
  {
    id: 'chapter-8',
    step: 8,
    name: 'Forêt éternelle',
    title: 'Les Sanctions des Déesses & les Ruines ancestrales',
    summary:
      'Réunion des trois Sanctions sacrées et épreuve des Orbes ancestraux au cœur de la Forêt éternelle.',
    keySteps: [
      'S’assurer d’avoir obtenu les 3 Sanctions des Déesses (Ordinn, Lanelle, Firone).',
      'Repérer les tablettes anciennes de la Forêt éternelle et placer les Orbes ancestraux face aux statues sentinelles.',
      'Rétablir l’équipement complet du héros avec Link et ouvrir l’entrée du Néant des Ruines ancestrales.'
    ],
    bossName: 'Épreuve des Sentinelles & Lynx de forêt (Lynel optionnel)',
    recommendedEchoIds: ['echo-ancient-orb', 'echo-cloud', 'echo-lynel', 'echo-sword-moblin-3']
  },
  {
    id: 'chapter-9',
    step: 9,
    name: 'Donjon final',
    title: 'L’Énergie primordiale & le Corps de Nihil',
    summary:
      'Descente finale en duo avec Link au cœur du Néant des Ruines ancestrales pour sceller définitivement Nihil.',
    keySteps: [
      'Progresser en coopération avec Link (Zelda invoque échos et automates pendant qu’il tranche à l’épée).',
      'Vaincre les anciens boss invoqués par les tentacules et affronter Tekom dans les salles profondes.',
      'Détruire les bras du Corps de Nihil à la synchronisation pendant que Link porte les coups décisifs à l’Énergie primordiale.'
    ],
    dungeonId: 'poi-dungeon-final',
    dungeonName: 'Ruines ancestrales & Corps de Nihil',
    bossName: 'Tekom & Nihil',
    recommendedEchoIds: ['echo-lynel', 'echo-water-block', 'echo-zelda-bed', 'echo-bombfish']
  }
];
