export type EchoSubtype = 'objet' | 'monstre';

export type EchoRecord = {
  number: number;
  id: string;
  name: string;
  echoType: EchoSubtype;
  triCost: number;
  region: string;
  locationDetail: string;
  summary: string;
  ability: string;
  sourceUrl: string;
};

const OBJECT_ECHO_SOURCE = 'https://www.palaiszelda.com/z21/eow_astuces.php';
const MONSTER_ECHO_SOURCE = 'https://www.palaiszelda.com/z21/eow_astuces_echos_ennemis.php';

const echoRows = `
1|echo-table|Table|objet|1|Château d’Hyrule|Sous-sols du château d’Hyrule (cellule d’évasion au tout début de l’aventure).|Petite table en bois légère et facile à empiler.|Sert de marchepied rapide ou de petite barricade pour franchir un muret dès les premières minutes.
2|echo-wooden-box|Caisse en bois|objet|1|Château d’Hyrule|Sous-sols du château d’Hyrule et réserves un peu partout dans Hyrule.|Caisse légère en bois qui flotte à la surface de l’eau mais brûle au contact du feu.|Fait office de marchepied terrestre ou de radeau flottant pour traverser un cours d’eau.
3|echo-castle-pot|Pot du Château d’Hyrule|objet|1|Château d’Hyrule|Sous-sols et couloirs du château d’Hyrule.|Grand vase royal orné des armoiries d’Hyrule.|Permet à Zelda de se cacher à l’intérieur ou d’être lancé pour créer une diversion sonore devant les gardes.
4|echo-decorative-plant|Plante décorative|objet|1|Château d’Hyrule|Jardins intérieurs et sous-sols du château d’Hyrule.|Arbuste taillé en pot, plus haut qu’une table standard.|Fournit un support étroit mais surélevé pour grimper sur des corniches moyennes à faible coût.
5|echo-old-bed|Vieux lit|objet|1|Château d’Hyrule|Sous-sols du château d’Hyrule lors de l’évasion.|Lit usé mais large, indispensable pour l’exploration précoce.|Sert de pont horizontal très pratique en s’empilant en escalier, et restaure lentement des cœurs quand Zelda s’y allonge.
6|echo-boulder|Rocher|objet|2|Château d’Hyrule|Passage secret royal sous le château d’Hyrule et versants rocheux.|Bloc de pierre massif et très lourd qui coule au fond de l’eau.|Bloque les courants, écrase les ennemis en contrebas, maintient les interrupteurs lourds même sous l’eau et résiste au feu.
7|echo-stone|Pierre|objet|1|Suthorn|Plage de Suthorn et chemins rocailleux d’Hyrule.|Petite pierre ronde facile à soulever et à lancer.|Projectile gratuit d’appoint pour étourdir de petits ennemis, briser des caisses ou activer un mécanisme à distance.
8|echo-pot|Pot|objet|1|Suthorn|Maison de Link au village de Suthorn et habitations d’Hyrule.|Jarre commune en terre cuite.|Permet de se dissimuler des regards ennemis ou d’être jeté comme projectile léger qui attire l’attention en se brisant.
9|echo-meat|Viande|objet|1|Suthorn|Maison d’un habitant au village de Suthorn et camps de monstres.|Morceau de viande crue au fumet puissant.|Attire immédiatement les monstres carnivores alentour pour les détourner de Zelda ou les regrouper avant une attaque.
10|echo-trampoline|Trampoline|objet|1|Suthorn|Village de Suthorn (près des habitations).|Petit tremplin élastique rebondissant.|Propulse Zelda plus haut qu’un saut normal ; peut être posé sur des lits ou des caisses pour gagner beaucoup d’altitude.
11|echo-sign|Pancarte|objet|1|Hyrule|Croisements de routes dans plusieurs régions d’Hyrule.|Panneau indicateur en bois sur piquet.|Peut servir de petit obstacle inflammable ou d’appui léger de fortune.
12|echo-flambeau|Flambeau|objet|1|Suthorn|Grotte à l’est de la forêt de Suthorn et cavernes sombres.|Brasero sur pied produisant une flamme continue.|Allume les torches éteintes, brûle les toiles, caisses et herbes sèches, éclaire l’obscurité et réchauffe légèrement à proximité.
13|echo-soft-bed|Lit moelleux|objet|2|Désert Gerudo|Oasis du désert Gerudo (tente de repos / laboratoire des mangues).|Lit confortable doté d’un matelas épais.|Restaure les cœurs de Zelda deux fois plus vite qu’un vieux lit lorsqu’elle s’y repose, tout en servant de pont.
14|echo-zelda-bed|Lit de Zelda|objet|3|Château d’Hyrule|Chambre de Zelda au château d’Hyrule après le donjon du château.|Lit royal somptueux aux draps brodés.|Restaure très rapidement les cœurs de Zelda au repos (jusqu’à deux cœurs par tic), idéal entre deux salles difficiles.
15|echo-gerudo-pot|Pot gerudo|objet|1|Désert Gerudo|Grottes du désert Gerudo et cité Gerudo.|Grande jarre en terre cuite aux motifs du désert.|Permet à Zelda de se cacher à l’intérieur pour échapper aux patrouilles ou d’être projeté à distance.
16|echo-wind-blower|Souffleur|objet|2|Désert Gerudo|Grotte au sud de l’oasis du désert Gerudo.|Canon à vent antique générant une bourrasque horizontale continue.|Chasse les tas de sable, repousse les petits ennemis et fait glisser des blocs ou radeaux dans la direction du souffle.
17|echo-flying-tile|Dalle volante|objet|2|Désert Gerudo|Grotte au nord de la cité Gerudo.|Carreau enchanté qui file droit devant lui avant de se briser contre un mur.|En montant dessus ou en utilisant la synchronisation, transporte Zelda horizontalement au-dessus de grands gouffres ou étendues de sable mouvant.
18|echo-snake-statue|Statue de serpent|objet|2|Désert Gerudo|Sanctuaire Gerudo.|Statue de pierre représentant un serpent sacré du désert.|Sert de pilier lourd insensible au vent et résout certaines énigmes rituelles Gerudo.
19|echo-cat-statue|Statue de chat|objet|2|Désert Gerudo|Sanctuaire Gerudo et abords de la cité Gerudo.|Statue de pierre à l’effigie d’un félin.|Fournit un bloc stable pour activer des dalles de pression ou résoudre une quête liée aux chats à Gerudo.
20|echo-elephant-statue|Statue d’éléphant|objet|3|Désert Gerudo|Sanctuaire Gerudo.|Grande statue massive en pierre taillée.|Bloc haut et très lourd utile pour bloquer des pièges, couper des trajectoires ennemies ou atteindre une corniche élevée.
21|echo-hawk-statue|Statue de faucon|objet|2|Désert Gerudo|Néant du Sanctuaire Gerudo.|Statue de pierre figurant un rapace aux ailes repliées.|Sert de contrepoids solide et intervient dans les énigmes de statues du désert Gerudo.
22|echo-baked-fish|Poisson grillé|objet|1|Jabul|Village de Kothié dans les eaux de Jabul.|Poisson cuit à la broche dégageant une forte odeur.|Appâte certains monstres gourmands et animaux marins afin de détourner leur attention.
23|echo-water-block|Cube d’eau|objet|2|Jabul|Néant des Eaux de Jabule.|Volume d’eau flottant en suspension qui s’empile verticalement ou horizontalement.|L’un des meilleurs échos d’exploration : permet de nager vers les hauteurs comme un ascenseur, de traverser un vide ou de noyer certains ennemis.
24|echo-carrot|Carotte|objet|1|Hyrule|Champ de carottes au nord-ouest du château d’Hyrule (après la faille du ranch).|Carotte fraîche très appréciée des montures.|Appelle immédiatement le cheval de Zelda à proximité lorsqu’elle est invoquée en extérieur.
25|echo-plush|Peluche|objet|2|Hyrule|Grotte sous la grande tombe du cimetière au nord-est du château d’Hyrule.|Ours en peluche ancien empreint d’une aura étrange.|Attire et fascine les fantômes (comme les Ghinis et Esprits) qui cessent d’attaquer Zelda pour s’approcher du jouet.
26|echo-spiked-log|Rondin à épines|objet|2|Hyrule|Grotte à l’est du village de Cocorico.|Cylindre de bois hérissé de pointes qui roule sur les pentes.|Dévale les pentes en infligeant des dégâts continus sur toute sa largeur et bloque efficacement un couloir étroit.
27|echo-roasted-rock|Gigot de caillasse|objet|1|Eldin|Carrière de gigot de caillasse sur les flancs du volcan d’Ordinn.|Mets minéral favori des Gorons, lourd et incombustible.|Résiste à la lave, coule dans l’eau pour presser des interrupteurs et peut être transporté pour certaines tâches Gorons.
28|echo-lava-rock|Roche de lave|objet|2|Eldin|Volcan d’Ordinn (bassins de lave).|Dalle volcanique refroidie capable de flotter sur le magma.|Crée une plateforme sûre au-dessus de la lave en fusion et des jets de vapeur ascendants du volcan d’Ordinn.
29|echo-ice-block|Bloc de glace|objet|2|Hebra|Grottes glacées et pentes du Mont Hébra.|Cube de glace lisse qui glisse loin quand on le pousse et flotte sur l’eau.|Glisse sur le sol pour franchir des pièges, flotte sur l’eau, gèle au contact dans certaines situations mais fond près du feu.
30|echo-snowball|Boule de neige|objet|1|Hebra|Versants enneigés du Mont Hébra.|Boule de neige compacte qui grossit en roulant sur la poudreuse.|Roule sur les pentes enneigées pour écraser des obstacles ou servir de petit marchepied résistant au froid.
31|echo-cloud|Nuage|objet|2|Hebra|Néant du Mont Hébra.|Amas nuageux dense qui flotte librement dans les airs avant de se dissiper après quelques secondes.|Permet de créer un escalier aérien au-dessus du vide sans aucun support au sol, à condition d’avancer avant sa disparition.
32|echo-beetle-mound|Nid de grouilleurs|objet|2|Faron|Grottes infestées du désert Gerudo et abords de la tourbière de Firone.|Monticule terreux d’où surgissent continuellement des insectes grouilleurs.|Invoque un flux régulier de petits grouilleurs qui harcèlent et distraient les ennemis proches.
33|echo-firework|Feu d’artifice|objet|1|Hyrule|Village Goron / récompense de la quête secondaire « Bazal, l’artificier ».|Mortier pyrotechnique artisanal prêt à être mis à feu.|Une fois allumé par une source de flamme ou à retardement, tire une fusée explosive qui blesse et étourdit les ennemis.
34|echo-ancient-orb|Orbe ancestral|objet|2|Forêt éternelle|Forêt ancestrale (lié à la quête principale de la forêt éternelle).|Sphère antique gravée résonnant avec les piédestaux de la forêt.|Active les socles anciens de la Forêt éternelle pour révéler le chemin sacré et sert de sphère lourde conductrice.
35|echo-zol|Zol|monstre|1|Suthorn|Plage de Suthorn (tout premier monstre rencontré à la sortie du château).|Petit monstre gélatineux vert très commun.|Bondit lentement sur les ennemis proches ; peu coûteux, il sert surtout d’appât ou de distraction à 1 triangle.
36|echo-ignizol|Ignizol|monstre|1|Suthorn|Forêt de Suthorn et flancs du volcan d’Ordinn.|Gelée ardente enveloppée d’une flamme permanente.|Enflamme les herbes, caisses, torches et ennemis au contact, et explose en une petite gerbe de feu lorsqu’il est vaincu.
37|echo-hydrozol|Hydrozol|monstre|2|Jabul|Grotte près de la baie Zora et zones humides de Firone.|Gelée gorgée d’eau capable d’absorber les liquides.|Éteint les flammes, arrose les ennemis de feu ou de boue et grossit au contact de l’eau pour mieux encaisser les coups.
38|echo-buzz-blob|Buzz-blob|monstre|2|Faron|Tourbière de Firone.|Gelée verte chargée d’électricité statique.|Électrocute et paralyse quiconque le frappe au corps à corps, et conduit le courant vers les mécanismes électriques ou dans l’eau.
39|echo-spear-moblin|Moblin à lance|monstre|2|Suthorn|Forêt de Suthorn (sur le chemin de la première grande faille).|Fantassin porcin armé d’un javelot en bois.|Lance des javelots à moyenne portée, capable d’atteindre des ennemis perchés sur des rebords ou en vol bas.
40|echo-spear-moblin-2|Moblin à lance niv. 2|monstre|4|Hyrule|Est de la plaine d’Hyrule (à l’ouest du temple de l’Est).|Moblin aguerri équipé d’une lance renforcée et d’un casque.|Projette des lances bien plus puissantes et rapides à bonne distance tout en résistant mieux aux ripostes.
41|echo-sword-moblin|Moblin à épée|monstre|2|Hyrule|Plaine d’Hyrule et ruines de Suthorn.|Combattant Moblin muni d’une épée courte et d’un petit bouclier.|Engage les ennemis au corps à corps en parant les attaques frontales légères avec son bouclier.
42|echo-sword-moblin-2|Moblin à épée niv. 2|monstre|4|Hyrule|Camp de monstres à l’est de la plaine d’Hyrule, près du lac Hylia.|Moblin vétéran doté d’une lame lourde et d’un bouclier solide.|Inflige de bons dégâts tranchants en mêlée et bloque efficacement les projectiles frontaux.
43|echo-sword-moblin-3|Moblin à épée niv. 3|monstre|5|Hebra|Grotte au nord-est de la cabane de Condé au Mont Hébra.|Élite des Moblins à l’épée portant une armure complète.|Redoutable duelliste très endurant qui enchaîne de puissants coups d’épée contre les boss et gros monstres.
44|echo-club-boarblin|Porblin à massue|monstre|2|Désert Gerudo|Camps du désert Gerudo et plaine d’Hyrule occidentale.|Monstre du désert trapu brandissant un gourdin.|Fonce rapidement au contact pour asséner des coups de massue rapides et peu coûteux en énergie Tri.
45|echo-club-boarblin-2|Porblin à massue niv. 2|monstre|3|Désert Gerudo|Camps fortifiés du désert Gerudo.|Porblin coriace armé d’une massue cloutée.|Frappe plus fort et encaisse davantage de dégâts tout en conservant une bonne vitesse d’engagement.
46|echo-boomerang-boarblin|Porblin à boomerang|monstre|2|Désert Gerudo|Dunes et avant-postes du désert Gerudo.|Porblin agile spécialisé dans le combat à distance.|Lance un boomerang qui traverse les lignes ennemies à l’aller comme au retour, touchant plusieurs cibles pour seulement 2 triangles.
47|echo-boomerang-boarblin-2|Porblin à boomerang niv. 2|monstre|3|Désert Gerudo|Nord du désert Gerudo et abords du sanctuaire.|Tireur d’élite Porblin équipé d’un boomerang tranchant.|Envoie des boomerangs rapides à longue portée capables d’étourdir ou de faucher des groupes d’ennemis.
48|echo-lynel|Lynel|monstre|6|Forêt éternelle|Clairière secrète de la Forêt éternelle (en suivant les traces de sabots).|Créature centaure légendaire à crinière flamboyante, l’écho le plus puissant du jeu.|Déchaîne des charges dévastatrices et de larges entailles à l’épée qui balaient presque n’importe quel ennemi ou boss.
49|echo-lizalfos|Lézalfos|monstre|3|Jabul|Rivière Zora et zones marécageuses de Firone.|Guerrier reptilien vif capable de nager et de bondir.|Bondit par-dessus les obstacles pour frapper rapidement avec sa lance ou sa queue, sur terre comme dans l’eau peu profonde.
50|echo-lizalfos-2|Lézalfos niv. 2|monstre|4|Faron|Tourbière de Firone.|Lézalfos aguerri aux écailles sombres et aux réflexes éclairs.|Esquive les coups lents et contre-attaque avec des assauts perforants très rapides.
51|echo-lizalfos-3|Lézalfos niv. 3|monstre|5|Eldin|Grottes volcaniques du volcan d’Ordinn et fin de jeu.|Champion Lézalfos lourdement armé, aussi agile que brutal.|Enchaîne bonds acrobatiques et coups dévastateurs capables de rivaliser avec les meilleurs combattants de mêlée.
52|echo-darknut|Darknut|monstre|3|Suthorn|Ruines de Suthorn (premier étage du donjon).|Chevalier en armure lourde maniant une grande hache.|Lent mais très résistant, il fait tournoyer sa hache pour frapper tous les ennemis autour de lui.
53|echo-darknut-2|Darknut niv. 2|monstre|4|Château d’Hyrule|Donjon du Château d’Hyrule.|Chevalier cuirassé de rang supérieur armé d’une lourde lame.|Encaisse d’énormes dégâts grâce à son blindage et fauche les groupes d’adversaires d’un large moulinet.
54|echo-darknut-3|Darknut niv. 3|monstre|5|Faron|Grotte à l’est des ruines dans la tourbière de Firone.|Colosse en armure noire, sommet de la lignée des Darknuts.|Quasi inébranlable en mêlée, ses attaques tournoyantes infligent parmi les plus lourds dégâts physiques du jeu.
55|echo-armos|Armos|monstre|2|Faron|Grottes et ruines anciennes de la tourbière de Firone et d’Hyrule.|Statue gardienne animée qui s’éveille lorsqu’on l’approche.|Bondit lourdement vers l’avant en écrasant ses cibles ; insensible à de nombreuses attaques frontales mais vulnérable dans le dos.
56|echo-ball-chain-trooper|Soldat à fléau|monstre|4|Château d’Hyrule|Sous-sols avancés et donjon du Château d’Hyrule.|Garde massif en armure complète faisant tournoyer un boulet hérissé au bout d’une chaîne.|Balaye une large zone à moyenne portée et brise instantanément les caisses, pots, boucliers et blocs fragiles.
57|echo-gibdo|Gibdo|monstre|3|Désert Gerudo|Cryptes souterraines et Sanctuaire Gerudo.|Momie du désert enveloppée de bandelettes résistantes.|Avance implacablement en encaissant les coups physiques ; vulnérable au feu qui consume ses bandelettes.
58|echo-gibdo-2|Gibdo niv. 2|monstre|4|Désert Gerudo|Profondeurs du Sanctuaire Gerudo.|Momie ancienne imprégnée d’une malédiction plus puissante.|Pousse un cri paralysant à courte portée avant de frapper durement les ennemis figés sur place.
59|echo-redead|Effroi|monstre|3|Désert Gerudo|Ruines et grottes au sud de l’oasis du désert Gerudo.|Créature spectrale décharnée au regard pétrifiant.|Hurle pour paralyser tous les ennemis proches pendant plusieurs secondes, leur ôtant toute défense avant de les frapper.
60|echo-fire-wizzrobe|Sorcier de feu|monstre|5|Eldin|Près du petit cratère au nord-est du volcan d’Ordinn.|Mage lévitant qui se téléporte et maîtrise la pyromancie.|Flotte hors d’atteinte des attaques au sol et lance de puissantes boules de feu à tête chercheuse qui embrasent la cible.
61|echo-ice-wizzrobe|Sorcier de glace|monstre|5|Hebra|Abords du lac gelé au nord-est du Mont Hébra.|Mage élémentaire du froid capable de se téléporter.|Tire des projectiles glacés qui gèlent instantanément la plupart des ennemis, permettant de les briser d’un seul coup.
62|echo-electric-wizzrobe|Sorcier de foudre|monstre|5|Faron|Sud-est de la tourbière de Firone.|Mage élémentaire maîtrisant les éclairs à distance.|Envoie des sphères électriques autoguidées qui paralysent les cibles et font des ravages dans les zones humides ou pluvieuses.
63|echo-caromadillo|Rebondatou|monstre|2|Suthorn|Ruines de Suthorn et est de la plaine d’Hyrule.|Tatou cuirassé qui se roule en boule pour foncer droit devant lui.|Roule à toute vitesse en rebondissant contre les murs, excellent dans les couloirs étroits pour percuter plusieurs fois un ennemi.
64|echo-caromadillo-2|Rebondatou niv. 2|monstre|3|Eldin|Pentes rocheuses du volcan d’Ordinn et Sanctuaire Gerudo.|Rebondatou à carapace renforcée bien plus véloce.|Charge avec une force d’impact supérieure et ricoche longtemps dans les salles fermées.
65|echo-rope|Rope|monstre|1|Suthorn|Forêt de Suthorn et plaine d’Hyrule.|Serpent vif qui bondit en ligne droite dès qu’il repère une proie.|Attaque éclair très économique (1 triangle) capable de rattraper rapidement de petites cibles mobiles.
66|echo-tornando|Rafalou|monstre|3|Désert Gerudo|Dunes venteuses du désert Gerudo et plaine d’Hyrule.|Esprit aérien tourbillonnant entouré d’une mini-tornade.|Génère des bourrasques qui repoussent les assaillants, dispersent le sable et déstabilisent les ennemis volants.
67|echo-ribbitune|Batraffut|monstre|2|Hyrule|Mares et prairies humides de la plaine d’Hyrule.|Grenouille chanteuse au coassement retentissant.|Entonne un chant qui attire ou perturbe les créatures voisines avant de bondir hors de danger.
68|echo-drippitune|Batraverse|monstre|3|Faron|Tourbière de Firone et Néant de Firone.|Amphibien mystique dont le chant invoque une averse locale.|Fait tomber une pluie localisée autour de lui : éteint les flammes, trempe les ennemis (idéal avec la foudre) et remplit certains bassins.
69|echo-torch-slug|Feu visqueux|monstre|3|Eldin|Cavernes volcaniques et Temple d’Ordinn.|Limace de magma laissant une traînée ardente derrière elle.|Rampe sur le sol et les parois en enflammant tout sur son passage et blesse grièvement les ennemis au contact.
70|echo-freeze-slug|Glace visqueuse|monstre|3|Hebra|Néant du Mont Hébra et Temple de Lanelle.|Limace polaire dégageant un froid intense.|Gèle instantanément les ennemis qui la touchent ainsi que la surface de l’eau à proximité.
71|echo-holmill|Trouilleur|monstre|3|Désert Gerudo|Sanctuaire Gerudo et grotte du Repos des ancêtres.|Insecte fouisseur muni de griffes rotatives.|Creuse un trou dans la terre meuble ou le sable : permet parfois d’ouvrir un passage souterrain ou de tendre une embuscade.
72|echo-wolfos|Wolfos|monstre|3|Hyrule|Plaines du nord d’Hyrule et orées forestières.|Loup sauvage rapide qui chasse en bondissant.|Harcelle ses proies avec des morsures rapides et esquive agilement les ripostes lentes.
73|echo-white-wolfos|Wolfos blanc|monstre|5|Hebra|Plateaux enneigés du Mont Hébra.|Chef de meute polaire capable d’appeler du renfort.|En plus de ses assauts féroces, hurle pour invoquer des Wolfos alliés supplémentaires sur le terrain sans coût Tri additionnel.
74|echo-keese|Chauve-souris|monstre|1|Suthorn|Grotte côtière de la plage de Suthorn et cavernes d’Hyrule.|Chauve-souris cavernicole agile et économique.|Harcelle les ennemis aériens et permet à Zelda de planer en douceur lorsqu’elle la saisit au-dessus d’un gouffre.
75|echo-fire-keese|Chauve-souris de feu|monstre|2|Eldin|Grottes du volcan d’Ordinn.|Chauve-souris auréolée de flammes vives.|Fonce dans les airs pour enflammer à distance les ennemis volants, les toiles ou les braseros en hauteur.
76|echo-ice-keese|Chauve-souris de glace|monstre|2|Hebra|Cavernes glacées du Mont Hébra.|Chauve-souris enveloppée d’une brume givrante.|Vole droit sur sa cible pour la geler sur place, neutralisant facilement les ennemis aériens ou aquatiques.
77|echo-electric-keese|Chauve-souris électrique|monstre|2|Faron|Grottes humides et ruines de la tourbière de Firone.|Chauve-souris crépitante d’arcs électriques.|Paralyse au contact les cibles volantes ou terrestres et leur fait lâcher leurs armes métalliques.
78|echo-mothula|Mite|monstre|4|Désert Gerudo|Néant et salles profondes du Sanctuaire Gerudo.|Grand papillon nocturne agressif au vol rapide.|Charge en piqué à grande vitesse et tire des projectiles aériens difficiles à esquiver.
79|echo-mothula-2|Mite niv. 2|monstre|5|Faron|Zones reculées de la tourbière de Firone.|Mite géante aux ailes chatoyantes et à la puissance accrue.|Domine les combats aériens en enchaînant rafales de projectiles et charges percantes très rapides.
80|echo-needlefly|Piquellule|monstre|2|Jabul|Rivière Zora, ruines de Jabule et marais de Firone.|Libellule géante au vol stationnaire nerveux.|Plane au-dessus de l’eau et fond brusquement en ligne droite pour piquer les ennemis éloignés.
81|echo-albatrawl|Batros|monstre|2|Jabul|Falaises et rivages de la baie Zora.|Grand oiseau marin aux larges ailes.|Excellent planeur : saisi par Zelda, il offre une portée de vol plané supérieure pour franchir de larges précipices.
82|echo-crow|Corbos|monstre|2|Hyrule|Arbres et chemins de la plaine d’Hyrule.|Oiseau chapardeur attiré par tout ce qui brille.|Plonge sur les ennemis et fait tomber des rubis supplémentaires lorsqu’il touche ses cibles avec succès.
83|echo-beakon|Rameutos|monstre|3|Faron|Tourbière de Firone et Néant de Firone.|Rapace tropical au bec puissant.|Effectue des piqués puissants contre les ennemis au sol et transporte aisément Zelda en vol plané.
84|echo-guay|Toukor|monstre|1|Désert Gerudo|Ciel ouvert du désert Gerudo et falaises arides.|Petit charognard volant très agile.|Attaque en piqué pour seulement 1 triangle, pratique pour gêner des archers ou planer à moindre coût.
85|echo-octorok|Octorok|monstre|1|Hyrule|Îlots du lac Hylia et prairie de Suthorn.|Petit poulpe cracheur de pierres.|Tire régulièrement des cailloux à bonne distance pour 1 seul triangle, idéal en tourelle d’appoint.
86|echo-fire-octo|Octofeu|monstre|2|Eldin|Bassins de lave et pentes du volcan d’Ordinn.|Octorok volcanique adapté au magma.|Crache des boules de feu à cadence rapide qui brûlent les cibles et allument les torches éloignées.
87|echo-ice-octo|Octoglace|monstre|2|Hebra|Rives gelées et mares froides du Mont Hébra.|Octorok polaire niché dans les eaux glacées.|Projette des éclats de glace à distance capables de figer les ennemis avant qu’ils n’arrivent au contact.
88|echo-sea-urchin|Oursin|monstre|1|Suthorn|Plage de Suthorn et rivages de la baie Zora.|Échinoderme immobile couvert de piquants acérés.|Barrière défensive redoutable à 1 triangle : blesse lourdement tout ennemi terrestre ou marin qui s’y frotte.
89|echo-sand-crab|Pierce|monstre|1|Jabul|Plages sablonneuses de la baie Zora.|Crabe rapide qui se déplace latéralement à vive allure.|Fauche les jambes des ennemis sur une ligne latérale avec ses pinces tranchantes.
90|echo-biri|Biri|monstre|2|Jabul|Eaux de Jabule et amont de la rivière Zora.|Méduse aquatique générant une décharge électrique périodique.|Électrocute tout un volume d’eau autour d’elle, paralysant instantanément les bancs d’ennemis sous-marins.
91|echo-tangler|Baudry|monstre|1|Jabul|Grottes sous-marines de la rivière Zora et ruines de Jabule.|Poisson abyssal doté d’un leurre bioluminescent.|Éclaire les fonds marins plongés dans le noir tout en mordant les ennemis aquatiques proches.
92|echo-tangler-2|Baudry niv. 2|monstre|3|Jabul|Profondeurs sombres des eaux de Jabule et Néant aquatique.|Baudry vorace de grande taille à la lanterne éclatante.|Illumine largement les cavernes inondées et inflige de puissantes morsures sous l’eau.
93|echo-bombfish|Nitropoisson|monstre|4|Jabul|Grotte des Nitropoissons près de la rivière Zora.|Poisson rond instable qui explose violemment après quelques instants.|Fait office de bombe sur terre comme sous l’eau : indispensable pour faire sauter les murs fissurés et les rochers immergés.
94|echo-chompfin|Morquin|monstre|4|Jabul|Baie Zora et abords des ruines de Jabule.|Requin féroce qui patrouille à grande vitesse sous la surface.|Prédateur suprême en milieu aquatique, il traque et déchiquette rapidement tous les monstres nageurs.
95|echo-piranha|Piranha|monstre|1|Jabul|Cours d’eau de la rivière Zora et mares de Firone.|Petit poisson carnassier vif et agressif.|Nage droit sur les cibles immergées pour les mordre à répétition pour seulement 1 triangle.
96|echo-sand-piranha|Piranha des sables|monstre|2|Désert Gerudo|Étendues de sable fin du désert Gerudo.|Poisson adapté aux dunes qui nage sous le sable comme dans l’eau.|Jaillit brusquement des sables pour mordre les ennemis du désert sans être ralenti par le terrain.
97|echo-deku-baba|Baba Mojo|monstre|2|Suthorn|Grotte et sous-bois de la forêt de Suthorn.|Plante carnivore enracinée au sol.|Mord férocement tout ennemi passant à portée et peut avaler certains objets ou projectiles.
98|echo-bio-deku-baba|Baba Mojo aquatique|monstre|3|Jabul|Grottes inondées et Néant du lac en cœur / eaux de Jabule.|Variante amphibie de Baba Mojo prospérant sous l’eau.|Monte la garde au fond de l’eau ou à la surface en happant les créatures nageuses qui s’approchent.
99|echo-deku-baba-2|Baba Mojo niv. 2|monstre|4|Faron|Jungles denses de la tourbière de Firone.|Grande plante carnivore à la mâchoire surpuissante.|Allonge sa tige plus loin et assène de violents coups de mâchoire capables de briser la garde ennemie.
100|echo-peahat|Peahat|monstre|3|Suthorn|Grotte au sud des ruines dans la forêt de Suthorn.|Plante volante géante munie d’hélices tranchantes.|S’élève dans les airs et tournoie vers l’ennemi en lacérant tout un groupe sur une large zone.
101|echo-giant-goponga|Anémone géante|monstre|4|Faron|Marécages profonds de la tourbière de Firone.|Énorme fleur carnivore stationnaire aux pétales épais.|Avale ou broie les ennemis de taille petite à moyenne qui passent devant elle et crache des projectiles toxiques.
102|echo-zirro|Goompi|monstre|3|Eldin|Escarpements du volcan d’Ordinn et plaine orientale.|Créature volante fongique qui transporte des bombes.|Survole le champ de bataille hors de portée de mêlée et largue un tapis de bombes explosives sur les ennemis au sol.
103|echo-ghirro|Woompi|monstre|3|Hebra|Cols venteux et falaises entourant le Mont Hébra.|Cousin aérien du Goompi générant de violentes rafales.|Souffle des bourrasques en piqué qui poussent les ennemis dans le vide ou dans les pièges environnants.
104|echo-mini-moldorm|Tehl|monstre|2|Désert Gerudo|Cavernes sablonneuses du désert Gerudo et plaine d’Hyrule.|Petit ver segmenté au déplacement erratique et rapide.|Zigzague à toute vitesse en bousculant et déséquilibrant les ennemis au sol de manière imprévisible.
105|echo-strandtula|Soitula|monstre|2|Suthorn|Ruines de Suthorn et plafonds du Temple de Firone.|Araignée suspendue au bout d’un long fil de soie vertical.|Tisse instantanément un fil grimpable jusqu’au plafond : permet à Zelda d’escalader des parois abruptes en intérieur.
106|echo-crawltula|Murtula|monstre|3|Suthorn|Prairie de Suthorn et falaises verticales d’Hyrule.|Araignée grimpeuse capable d’escalader n’importe quelle paroi.|En se synchronisant avec elle, Zelda est hissée directement le long des falaises les plus hautes sans effort.
107|echo-baby-gohma|Bébé Gohma|monstre|2|Faron|Nord-est de la tourbière de Firone et Temple de Firone.|Jeune arachnide cyclope issue de la couvée de Gohma.|Crache des boules de toile collante qui immobilisent les ennemis au sol (et prennent feu instantanément si embrasées).
108|echo-beetle|Grouilleur|monstre|1|Désert Gerudo|Grottes du désert Gerudo et souterrains de Firone.|Petit coléoptère fouisseur très véloce.|Surgit rapidement pour pincer les ennemis à bas coût (1 triangle) et détourner leurs attaques.
109|echo-aruroda|Aruroda|monstre|2|Désert Gerudo|Dunes et grottes du désert Gerudo.|Scorpion des sables agile au dard recourbé.|Bondit de côté pour esquiver et pique prestement ses adversaires au corps à corps.
110|echo-tektite|Araknon|monstre|2|Hyrule|Berges rocheuses de la plaine d’Hyrule et ruines de Jabule.|Monstre quadrupède bondissant capable de se tenir sur l’eau.|Effectue de grands sauts par-dessus les obstacles et les plans d’eau pour fondre sur des cibles éloignées.
111|echo-tektite-2|Araknon niv. 2|monstre|3|Hebra|Versants rocheux du Mont Hébra et du volcan d’Ordinn.|Araknon robuste aux pattes puissantes.|Saute beaucoup plus haut et plus loin en infligeant de lourds dégâts à l’atterrissage.
112|echo-hoarder|Heiji|monstre|3|Faron|Sous-bois et buissons de la tourbière de Firone.|Créature chapardeuse cachée sous un feuillage.|Déterre et lance des projectiles vers ses cibles tout en restant partiellement abritée.
113|echo-poe|Esprit|monstre|4|Désert Gerudo|Sanctuaire Gerudo et failles du Néant.|Fantôme porteur d’une lanterne spectrale capable de traverser les murs.|Traverse librement les grilles et obstacles solides pour attaquer les ennemis retranchés avec sa flamme ectoplasmique.
114|echo-moa|Moa|monstre|3|Hyrule|Grottes obscures et ruines du Néant.|Œil spectral ailé flottant dans les airs.|Vole en ignorant les reliefs du terrain et fonce à travers la salle en infligeant des dégâts continus.
115|echo-goo-specter|Spectre gluant|monstre|3|Faron|Zones marécageuses et ruines de la tourbière de Firone.|Amas ectoplasmique visqueux qui jaillit du sol.|Enserre et ralentit les ennemis proches tout en résistant très bien aux coups physiques ordinaires.
116|echo-ghini|Ghini|monstre|1|Hyrule|Cimetière au nord-est du château d’Hyrule.|Petit fantôme farceur flottant au-dessus des tombes.|Traverse les murs et donne des coups de langue à faible coût (1 triangle) sans craindre les obstacles du décor.
117|echo-ghini-2|Ghini niv. 2|monstre|3|Hyrule|Caveau profond sous la grande tombe du cimetière d’Hyrule.|Grand Ghini spectral beaucoup plus coriace.|Flotte à travers les parois pour asséner de larges attaques spectrales difficiles à interrompre.
118|echo-leever|Leever|monstre|2|Désert Gerudo|Plaines sablonneuses du désert Gerudo.|Créature fouisseuse couverte d’épines rotatives.|S’enfouit sous le sable pour ressortir directement sous les pieds des ennemis en tournoyant.
119|echo-pathblade|Gyrolame|monstre|1|Suthorn|Ruines de Suthorn et salles piégées des donjons.|Piège mécanique à lames tournoyantes se déplaçant en ligne droite.|File le long d’un axe en tranchant les ennemis ; insensible aux armes classiques et utilisable comme mobile synchronisé.
120|echo-gustmaster|Orbe du souffle|monstre|3|Hebra|Cols du Mont Hébra et donjon du Château d’Hyrule.|Dispositif aérien pulsant des rafales rythmées.|Expulse périodiquement de violentes bourrasques omnidirectionnelles ou orientées qui projettent les ennemis au loin.
121|echo-tweelus|Minirok|monstre|2|Eldin|Volcan d’Ordinn et Temple d’Ordinn.|Petit golem de pierre qui s’anime lorsqu’on l’approche.|Frappe avec ses poings rocheux, résiste à la chaleur volcanique et peut être soulevé quand il est étourdi.
122|echo-temperock|Colèrok|monstre|3|Hebra|Sources chaudes et grottes thermales du Mont Hébra.|Golem minéral incandescent qui entre en furie au combat.|Dégage une forte chaleur qui fait fondre la glace environnante et enchaîne de puissants coups brûlants.
123|echo-freezard|Freezard|monstre|3|Hebra|Grotte au sommet de la cascade du Mont Hébra et Temple de Lanelle.|Sculpture de glace vivante soufflant un blizzard continu.|Projette un jet de givre permanent qui congèle tous les ennemis dans son cône et crée des appuis sur l’eau.
124|echo-snowman|Malhomme de neige|monstre|3|Hebra|Pentes du Mont Hébra et Temple de Lanelle.|Bonhomme de neige animé qui fabrique ses propres projectiles.|Lance sans relâche de grosses boules de neige à longue portée pour assommer et repousser les ennemis.
125|echo-spark|Spark|monstre|2|Jabul|Salles humides des donjons (Ruines de Jabule, Temple de Firone).|Sphère d’énergie pure qui longe les murs et les blocs sans s’arrêter.|Suit le contour des parois en électrisant les ennemis sur son chemin ; invulnérable aux armes conventionnelles.
126|echo-platboom|Mégablam|monstre|3|Désert Gerudo|Grottes du désert Gerudo et ruines orientales.|Dalle de pierre vivante qui s’élève haut avant de s’écraser violemment.|Ascenseur vertical exceptionnel : Zelda peut grimper sur son dos pour monter très haut lorsque le Mégablam remonte à sa position.
127|echo-beamos|Sentinelle|monstre|3|Hyrule|Ruines de l’Est et temples antiques d’Hyrule.|Tourelle mécanique cyclopéenne pivotant à 360 degrés.|Verrouille automatiquement les ennemis à longue distance avec un rayon laser puissant ; pétrifiée si touchée dans l’œil, elle devient un bloc déplaçable.
`.trim();

export const echoes: EchoRecord[] = echoRows.split('\n').map(row => {
  const [numberRaw, id, name, echoTypeRaw, triCostRaw, region, locationDetail, summary, ability] = row
    .split('|')
    .map(part => part.trim());
  const number = Number(numberRaw);
  const echoType = echoTypeRaw as EchoSubtype;
  return {
    number,
    id,
    name,
    echoType,
    triCost: Number(triCostRaw),
    region,
    locationDetail,
    summary,
    ability,
    sourceUrl: echoType === 'objet' ? OBJECT_ECHO_SOURCE : MONSTER_ECHO_SOURCE
  };
});

export const echoSources = [
  { label: 'Le Palais de Zelda — échos d’objets', url: OBJECT_ECHO_SOURCE },
  { label: 'Le Palais de Zelda — échos d’ennemis', url: MONSTER_ECHO_SOURCE },
  { label: 'Zelda Wiki — noms français et coûts Tri', url: 'https://zeldawiki.wiki/wiki/Echo' }
];
