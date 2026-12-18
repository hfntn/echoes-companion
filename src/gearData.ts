export type AccessoryCategory = 'exploration' | 'combat' | 'butin';

export type AccessoryRecord = {
  number: number;
  id: string;
  name: string;
  group: AccessoryCategory;
  effect: string;
  condition: string;
  region: string;
  locationDetail: string;
  summary: string;
  sourceUrl: string;
};

export type EquipmentSubtype = 'tenue' | 'amiibo' | 'arme';

export type EquipmentRecord = {
  number: number;
  id: string;
  name: string;
  equipmentType: EquipmentSubtype;
  countsAsOutfit: boolean;
  effect: string;
  condition: string;
  region: string;
  locationDetail: string;
  summary: string;
  sourceUrl: string;
};

const GEAR_SOURCE = 'https://www.palaiszelda.com/z21/eow_astuces.php';
const PZ_SOURCE = 'https://www.puissance-zelda.com';

export const greatFairySlotsNote =
  'Au départ, Zelda ne peut équiper qu’un seul accessoire. Rencontrez la Grande Fée dans la grotte au centre du Lac Hylia pour débloquer jusqu’à 5 emplacements (100, 300, 500 puis 1 000 rubis).';

const accessoryRows: Array<[number, string, string, AccessoryCategory, string, string, string, string, string]> = [
  [
    1,
    'acc-heart-pin',
    'Épingle cœur',
    'butin',
    'Fait apparaître des petits cœurs un peu plus souvent.',
    'Ouvrir le coffre caché au 1er étage du donjon.',
    'Suthorn',
    'Ruines de Suthorn (1er étage, dans le passage menant au rez-de-chaussée).',
    'Épingle discrète favorisant la récupération de cœurs en coupant l’herbe ou en vainquant des ennemis.'
  ],
  [
    2,
    'acc-heart-barrette',
    'Barrette cœur',
    'butin',
    'Fait apparaître des petits cœurs nettement plus souvent (niv. 2).',
    'Terminer la quête secondaire en détruisant les nids de grouilleurs pour Racelle.',
    'Hyrule',
    'Plaine d’Hyrule / sud-est d’Hyrule (offerte par Racelle après l’élimination des nids de grouilleurs).',
    'Version améliorée de l’épingle cœur augmentant sensiblement le taux d’apparition des cœurs.'
  ],
  [
    3,
    'acc-silver-brooch',
    'Broche d’argent',
    'butin',
    'Les herbes coupées, objets cassés et monstres vaincus laissent des rubis un peu plus souvent.',
    'Explorer la grotte à l’ouest de la boutique fluviale et ouvrir le coffre.',
    'Jabul',
    'Domaine Zora fluvial (trésor d’une grotte située à l’ouest de la boutique).',
    'Bijou en argent attirant légèrement la fortune lors de l’exploration.'
  ],
  [
    4,
    'acc-gold-brooch',
    'Broche d’or',
    'butin',
    'Augmente fortement la fréquence d’apparition des rubis (niv. 2).',
    'Terminer la quête secondaire « Le secret des chefs » donnée par Rogma.',
    'Jabul',
    'Baie Zora (îlot juste à l’est du Domaine Zora marin, auprès de Rogma).',
    'Parure dorée précieuse maximisant les gains de rubis sur les ennemis et dans le décor.'
  ],
  [
    5,
    'acc-energy-glove',
    'Gant énergie',
    'combat',
    'Les monstres vaincus laissent des fragments d’énergie un peu plus souvent.',
    'Nettoyer le camp de Porblins pour déverrouiller le coffre.',
    'Désert Gerudo',
    'Camp de Porblins au nord de la Cité Gerudo.',
    'Gant gravé facilitant la recharge de la jauge du mode épéiste au combat.'
  ],
  [
    6,
    'acc-energy-belt',
    'Ceinture énergie',
    'combat',
    'Augmente fortement l’apparition de cristaux d’énergie sur les ennemis (niv. 2).',
    'Vaincre le Moblin à épée niv. 3 gardant le coffre de la grotte.',
    'Hebra',
    'Mont Hébra (grotte au nord-est de la cabane de Condé).',
    'Ceinturon runique permettant d’alimenter très régulièrement le mode épéiste.'
  ],
  [
    7,
    'acc-fairy-flower',
    'Fleur féerique',
    'butin',
    'Augmente la probabilité de faire apparaître des fées en coupant de l’herbe.',
    'Faire exploser la paroi fissurée avec un Nitropoisson pour atteindre le coffre.',
    'Eldin',
    'Volcan d’Ordinn (petite grotte à l’ouest du sentier d’ascension).',
    'Fleur enchantée dont le parfum attire les petites fées cachées dans les fourrés.'
  ],
  [
    8,
    'acc-fairy-fragrance',
    'Parfum féerique',
    'butin',
    'Augmente encore davantage la fréquence d’apparition des fées.',
    'Terminer la quête secondaire « Trouvez Cocogne ! ».',
    'Faron',
    'Tourbière de Firone (village Mojo, en récompense de la quête « Trouvez Cocogne ! »).',
    'Flacon aromatique très apprécié des fées, idéal pour remplir rapidement ses flacons vides.'
  ],
  [
    9,
    'acc-survey-scope',
    'Lunette d’observation',
    'butin',
    'Les ennemis vaincus et objets brisés laissent plus souvent des ingrédients.',
    'Préparer 10 recettes différentes de smoothies auprès d’une Peste marchande.',
    'Hyrule',
    'N’importe quel bar à smoothies tenu par une Peste marchande.',
    'Monoculaire d’explorateur aidant à récolter davantage d’ingrédients de cuisine.'
  ],
  [
    10,
    'acc-survey-binoculars',
    'Jumelles d’observation',
    'butin',
    'Augmente fortement le taux de butin d’ingrédients et matériaux (niv. 2).',
    'Préparer 30 recettes différentes de smoothies auprès d’une Peste marchande.',
    'Hyrule',
    'N’importe quel bar à smoothies tenu par une Peste marchande.',
    'Jumelles de précision doublant presque la récolte d’ingrédients sur les monstres et buissons.'
  ],
  [
    11,
    'acc-zora-flippers',
    'Palmes zoras',
    'exploration',
    'Augmente sensiblement la vitesse de nage de Zelda.',
    'Acheter en boutique pour 350 rubis.',
    'Jabul',
    'Boutique du Domaine Zora fluvial (ou boutique du village Kothié).',
    'Palmes souples façonnées par les Zoras pour fendre les courants sans effort.'
  ],
  [
    12,
    'acc-zora-scale',
    'Écaille zora',
    'exploration',
    'Allonge durablement la jauge d’apnée sous l’eau.',
    'Terminer la quête secondaire « Le destin du petit Zora ».',
    'Jabul',
    'Domaine Zora fluvial (offerte par la mère de Médac).',
    'Écaille irisée permettant d’explorer longuement les grottes englouties.'
  ],
  [
    13,
    'acc-gerudo-sandals',
    'Sandales gerudos',
    'exploration',
    'Permet de marcher normalement sur les sables mouvants sans s’enfoncer.',
    'Acheter en boutique pour 400 rubis.',
    'Désert Gerudo',
    'Boutique de la Cité Gerudo.',
    'Sandales légères à semelles larges indispensables pour traverser le désert Gerudo.'
  ],
  [
    14,
    'acc-gold-sash',
    'Paréo doré',
    'exploration',
    'Empêche Zelda d’être repoussée par les vents violents et tempêtes de sable.',
    'Vaincre un Lanmola et terminer la quête « Redoutable tempête de sable ».',
    'Désert Gerudo',
    'Palais de la Cité Gerudo (remis par Fasseth).',
    'Étoffe lestée d’or offrant une stabilité parfaite face aux bourrasques et souffleurs.'
  ],
  [
    15,
    'acc-climbing-band',
    'Poignet d’escalade',
    'exploration',
    'Augmente la vitesse d’escalade sur les parois et échelles.',
    'Acheter en boutique pour 500 rubis.',
    'Hyrule',
    'Boutique du Village de Cocorico.',
    'Bandeau renforcé améliorant la prise et la rapidité de grimpe de Zelda.'
  ],
  [
    16,
    'acc-goron-bracelet',
    'Bracelet goron',
    'exploration',
    'Permet de se déplacer plus vite en portant des objets lourds ou échos.',
    'Terminer la quête secondaire « Bruits dans la montagne ».',
    'Eldin',
    'Village Goron / Volcan d’Ordinn.',
    'Bracelet forgé par les Gorons décuplant l’aisance de transport d’objets.'
  ],
  [
    17,
    'acc-frog-ring',
    'Anneau grenouille',
    'exploration',
    'Augmente notablement la hauteur de saut de Zelda.',
    'Ouvrir le coffre situé juste à côté du coffre de la grande clé du donjon.',
    'Château d’Hyrule',
    'Donjon du Château d’Hyrule (salle du coffre de la grande clé).',
    'L’un des meilleurs accessoires de mobilité : permet de franchir maints obstacles d’un simple bond.'
  ],
  [
    18,
    'acc-ice-spikes',
    'Crampons de glace',
    'exploration',
    'Empêche totalement de déraper sur les sols verglacés.',
    'Empiler des nuages au sud-ouest de la rivière gelée pour atteindre la grotte cachée et vaincre les ennemis.',
    'Hebra',
    'Mont Hébra (grotte secrète au sud-ouest de la rivière de glace).',
    'Pointes métalliques assurant des appuis francs sur toutes les surfaces gelées.'
  ],
  [
    19,
    'acc-charging-horn',
    'Corne de charge',
    'exploration',
    'Augmente la puissance et les dégâts de la charge à cheval.',
    'Réussir le parcours long de la course aux drapeaux en moins de 40 secondes.',
    'Hyrule',
    'Ranch d’Hyrule (épreuve équestre de la course aux drapeaux).',
    'Ornement équestre rendant les ruées à dos de cheval dévastatrices contre les monstres.'
  ],
  [
    20,
    'acc-spin-brace',
    'Épaulière tournoyante',
    'combat',
    'Confère aux pirouettes de Zelda un effet repoussant contre les ennemis et projectiles.',
    'Traverser la Grotte des Sentinelles jusqu’au coffre final.',
    'Faron',
    'Tourbière de Firone (Grotte des Sentinelles, à l’est de la région).',
    'Protection d’épaule transformant la pirouette d’esquive en manœuvre défensive.'
  ],
  [
    21,
    'acc-stone-anklet',
    'Chevillère de pierre',
    'combat',
    'Réduit la durée d’étourdissement et le recul subi lorsque Zelda est touchée.',
    'Acheter en boutique pour 400 rubis.',
    'Hyrule',
    'Boutique de la Citadelle d’Hyrule.',
    'Anneau de cheville minéral stabilisant Zelda face aux chocs ennemis.'
  ],
  [
    22,
    'acc-clockwork-bangle',
    'Bracelet automate',
    'combat',
    'Accélère nettement la vitesse de remontage de la clé des automates.',
    'Fabriquer les 6 automates et achever la suite de quêtes « Igor, ingénieur en automates ».',
    'Hyrule',
    'Atelier d’Igor (au nord de la plaine d’Hyrule / est du ranch).',
    'Bracelet à engrenages conçu par Igor pour déployer ses automates en un clin d’œil.'
  ],
  [
    23,
    'acc-might-bell',
    'Cloche de puissance',
    'exploration',
    'Émet un tintement sonore lorsqu’un cristal de puissance se trouve à proximité.',
    'Terminer la quête « Les désirs de la grande fée » après lui avoir offert 500 rubis.',
    'Hyrule',
    'Fontaine de la Grande Fée au centre du Lac Hylia.',
    'Clochette enchantée indispensable pour dénicher les 150 cristaux de puissance d’Hyrule.'
  ],
  [
    24,
    'acc-ancient-charm',
    'Amulette ancienne',
    'combat',
    'Réduit légèrement les dégâts subis par Zelda.',
    'Vaincre le boss du Temple de l’Est lors de la quête « Viens jouer avec moi ! ».',
    'Hyrule',
    'Ruines de l’Est (à l’est de la plaine d’Hyrule).',
    'Talisman protecteur antique atténuant la violence des coups reçus (évolue ensuite en Amulette étrange).'
  ],
  [
    25,
    'acc-curious-charm',
    'Amulette étrange',
    'combat',
    'Réduit fortement les dégâts subis par Zelda (remplace et améliore l’Amulette ancienne).',
    'Posséder l’Amulette ancienne puis terminer la quête « Coton-tige ! » en vainquant de nouveau le boss.',
    'Faron',
    'Tourbière de Firone (auprès de Cycas après les Ruines de l’Est).',
    'Version éveillée de l’amulette antique offrant la meilleure réduction passive de dégâts du jeu.'
  ],
  [
    26,
    'acc-first-mastery',
    'Premier arcane',
    'combat',
    'Ralentit un peu la consommation d’énergie du mode épéiste.',
    'Réussir 2 entraînements au Dojo du Dodo.',
    'Hyrule',
    'Dojo du Dodo (à l’ouest du Village de Cocorico).',
    'Parchemin martial permettant de maintenir la forme d’épéiste plus longtemps.'
  ],
  [
    27,
    'acc-second-mastery',
    'Deuxième arcane',
    'combat',
    'Ralentit davantage la consommation d’énergie du mode épéiste (niv. 2).',
    'Réussir 4 entraînements au Dojo du Dodo.',
    'Hyrule',
    'Dojo du Dodo (à l’ouest du Village de Cocorico).',
    'Enseignement avancé du Dojo prolongeant sensiblement la durée du mode épéiste.'
  ],
  [
    28,
    'acc-final-mastery',
    'Arcane ultime',
    'combat',
    'Réduit fortement la consommation d’énergie du mode épéiste (niv. 3).',
    'Réussir 11 entraînements au Dojo du Dodo.',
    'Hyrule',
    'Dojo du Dodo (à l’ouest du Village de Cocorico).',
    'Secret suprême du Dojo offrant une autonomie maximale sous la forme d’épéiste.'
  ]
];

export const accessories: AccessoryRecord[] = accessoryRows.map(
  ([number, id, name, group, effect, condition, region, locationDetail, summary]) => ({
    number,
    id,
    name,
    group,
    effect,
    condition,
    region,
    locationDetail,
    summary,
    sourceUrl: GEAR_SOURCE
  })
);

const equipmentRows: Array<[number, string, string, EquipmentSubtype, boolean, string, string, string, string, string]> =
  [
    [
      1,
      'equip-disguise',
      'Tenue incognito',
      'tenue',
      true,
      'Aucun bonus passif ; permet à Zelda de voyager incognito sous la capuche de Link.',
      'Remise automatiquement par Impa au début de l’aventure.',
      'Château d’Hyrule',
      'Sous-sols du Château d’Hyrule (lors de l’évasion initiale).',
      'Tenue de voyage à capuche héritée de Link, portée durant toute la première moitié de l’aventure.'
    ],
    [
      2,
      'equip-royal-travel',
      'Tenue de voyage princière',
      'tenue',
      true,
      'Aucun bonus passif ; tenue officielle d’exploration de la princesse.',
      'Remise automatiquement après avoir refermé la grande faille du Château d’Hyrule.',
      'Château d’Hyrule',
      'Château d’Hyrule (salle du trône, après le 4e donjon).',
      'Habits royaux taillés pour l’aventure, permettant de changer enfin de vêtements.'
    ],
    [
      3,
      'equip-customary-attire',
      'Robe habituelle',
      'tenue',
      true,
      'Aucun bonus passif ; confère l’allure solennelle classique de la princesse Zelda.',
      'Terminer la quête secondaire « Le cadeau de Romie » après le donjon du château.',
      'Château d’Hyrule',
      'Château d’Hyrule / Citadelle d’Hyrule (offerte par le roi et Romie).',
      'Robe de cérémonie traditionnelle portée par Zelda avant l’apparition des failles.'
    ],
    [
      4,
      'equip-silk-pajamas',
      'Pyjama en soie',
      'tenue',
      true,
      'Accélère grandement la récupération des cœurs lorsque Zelda s’allonge dans un lit.',
      'Terminer la quête secondaire « Le secret de Tohna ».',
      'Désert Gerudo',
      'Cité Gerudo (remis par Tohna après avoir testé sa surveillance).',
      'Tenue de nuit soyeuse très pratique en combinaison avec un écho de lit pour se soigner en quelques secondes.'
    ],
    [
      5,
      'equip-dancing-outfit',
      'Tenue de danseuse',
      'tenue',
      true,
      'Augmente considérablement le rayon d’action des pirouettes.',
      'Réussir le niveau « graines ultimes » du mini-jeu de la cueillette des mangues.',
      'Désert Gerudo',
      'Oasis du désert Gerudo (pavillon de la cueillette des mangues armo).',
      'Costume virevoltant élargissant la portée de ramassage d’herbes et d’esquive tournoyante.'
    ],
    [
      6,
      'equip-cat-clothes',
      'Tenue de chat',
      'tenue',
      true,
      'Permet à Zelda de comprendre les chats et de discuter avec eux pour obtenir des indices.',
      'Terminer la quête secondaire « Questions de chats » (disponible après avoir reçu la tenue de voyage).',
      'Hyrule',
      'Village de Cocorico.',
      'Costume félin indispensable pour débloquer plusieurs dialogues secrets et indices de quêtes auprès des chats.'
    ],
    [
      7,
      'equip-green-tunic',
      'Tunique verte',
      'tenue',
      true,
      'Aucun bonus passif ; rend hommage à la tunique légendaire du héros.',
      'Terminer l’ensemble des 14 défis d’entraînement du Dojo.',
      'Hyrule',
      'Dojo du Dodo (à l’ouest du Village de Cocorico).',
      'Tunique verte emblématique récompensant la maîtrise totale de tous les combats du Dojo.'
    ],
    [
      8,
      'equip-stamp-suit',
      'Tenue tampon',
      'tenue',
      true,
      'Aucun bonus passif ; consacre Zelda comme véritable « Tampon-woman ».',
      'Compléter les 5 cartes en trouvant les 25 stands de tampons d’Hyrule.',
      'Hyrule',
      'Remise par Tampon-man lors du 25e et dernier tampon validé.',
      'Costume excentrique à l’effigie de Tampon-man offert pour l’exploration complète des stands.'
    ],
    [
      9,
      'equip-red-tunic',
      'Tunique rouge',
      'amiibo',
      true,
      'Aucun bonus passif ; variante rouge de la tunique du héros.',
      'Scanner un amiibo Link compatible (après le donjon du Château d’Hyrule).',
      'Château d’Hyrule',
      'Menu amiibo (disponible une fois le changement de tenue débloqué).',
      'Variante écarlate débloquée via un amiibo à l’effigie de Link.'
    ],
    [
      10,
      'equip-blue-attire',
      'Robe bleue',
      'amiibo',
      true,
      'Aucun bonus passif ; variante bleue inspirée de la robe royale.',
      'Scanner un amiibo Zelda compatible (après le donjon du Château d’Hyrule).',
      'Château d’Hyrule',
      'Menu amiibo (disponible une fois le changement de tenue débloqué).',
      'Élégante variante azur de la robe princière obtenue par amiibo Zelda.'
    ],
    [
      11,
      'equip-black-cat-clothes',
      'Tenue de chat noir',
      'amiibo',
      true,
      'Permet à Zelda de parler aux chats (même effet que la Tenue de chat).',
      'Scanner un amiibo Ganondorf, Gardien ou monstre Zelda (après le donjon du Château d’Hyrule).',
      'Château d’Hyrule',
      'Menu amiibo (disponible une fois le changement de tenue débloqué).',
      'Variante sombre du costume félin permettant elle aussi de converser avec tous les chats.'
    ],
    [
      12,
      'equip-tri-rod',
      'Sceptre de Tri',
      'arme',
      false,
      'Permet de mémoriser et d’invoquer des échos, ainsi que d’utiliser la synchronisation.',
      'Confié par Tri dès le début du jeu ; gagne des triangles et réduit certains coûts en refermant les failles.',
      'Château d’Hyrule',
      'Cellule des sous-sols du Château d’Hyrule.',
      'Artefact principal de Zelda lié à Tri, passant progressivement de 3 à 6 triangles d’invocation.'
    ],
    [
      13,
      'equip-sword-of-might',
      'Épée de puissance',
      'arme',
      false,
      'Active le mode épéiste pour frapper directement et trancher les barrières du Néant.',
      'Récupérée dans les Ruines de Suthorn ; améliorable jusqu’au niv. 3 chez Loubery contre des cristaux de puissance.',
      'Suthorn',
      'Ruines de Suthorn (puis maison de Loubery dans la prairie de Suthorn).',
      'Lame mystique permettant à Zelda d’emprunter temporairement la force d’un épéiste.'
    ],
    [
      14,
      'equip-bow-of-might',
      'Arc de puissance',
      'arme',
      false,
      'Permet de tirer des flèches d’énergie à distance sous la forme d’épéiste.',
      'Obtenu au cours de l’exploration de Jabule ; améliorable jusqu’au niv. 3 chez Loubery.',
      'Jabul',
      'Néant des Ruines de Jabule.',
      'Arc énergétique complétant le mode épéiste pour toucher les cibles aériennes ou éloignées.'
    ],
    [
      15,
      'equip-bombs-of-might',
      'Bombes de puissance',
      'arme',
      false,
      'Permet de lancer des bombes explosives sous la forme d’épéiste.',
      'Obtenues au volcan d’Ordinn ; améliorables jusqu’au niv. 3 chez Loubery.',
      'Eldin',
      'Néant du Temple d’Ordinn.',
      'Explosifs d’énergie du mode épéiste capables de pulvériser les rochers fissurés et groupes d’ennemis.'
    ]
  ];

export const equipments: EquipmentRecord[] = equipmentRows.map(
  ([number, id, name, equipmentType, countsAsOutfit, effect, condition, region, locationDetail, summary]) => ({
    number,
    id,
    name,
    equipmentType,
    countsAsOutfit,
    effect,
    condition,
    region,
    locationDetail,
    summary,
    sourceUrl: GEAR_SOURCE
  })
);

export const gearSources = [
  { label: 'Le Palais de Zelda — accessoires et tenues', url: GEAR_SOURCE },
  { label: 'Puissance-Zelda — solutions, accessoires et quêtes', url: PZ_SOURCE },
  { label: 'Zelda Wiki — équipements et tenues en français', url: 'https://zeldawiki.wiki/wiki/Outfit' }
];
