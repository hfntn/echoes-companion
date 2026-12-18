export type Recipe = {
  id: string;
  number: number;
  name: string;
  category: 'smoothie' | 'potion';
  ingredientA: string;
  ingredientBOptions: string[];
  ingredientsLabel: string;
  effect: string;
  durationMinutes: number | null;
  salePriceRupees: number;
  craftingMethod: string;
  sourceUrl: string;
  verifiedInGame: false;
};

export type Ingredient = {
  id: string;
  name: string;
  description: string;
  effect: string;
  region: string;
  acquisition: string;
  soldInShop: boolean;
  sourceUrl: string;
  verifiedInGame: false;
};

const recipeSource = 'https://www.millenium.org/guide/417969.html';
const ingredientSource = 'https://www.millenium.org/guide/417972.html';

const SMOOTHIE_CRAFTING =
  'Préparer auprès d’une Peste marchande (bar à smoothies) en combinant ces 2 ingrédients pour 10 rubis. Une fois découverte, la recette peut aussi être rachetée directement contre des rubis.';
const POTION_CRAFTING =
  'Préparer auprès d’une Peste marchande (bar à smoothies) en associant un matériau de monstre (dent ou viscère) à un ingrédient à effet pour 10 rubis. Ne restaure pas de cœurs mais offre un effet long de 5 minutes.';

// Transcription des 69 entrées numérotées du guide français. Les variantes « au choix »
// sont conservées comme options; elles ne sont pas développées en combinaisons supplémentaires.
const recipeRows = `
1|Smoothie sucré|80|Nectar de fleur|Nectar de fleur|Restaure 2 cœurs
2|Smoothie lacté sucré|180|Nectar de fleur|Lait frais|Restaure 15 cœurs et toute l’énergie
3|Smoothie potentio|100|Raisin potentio|Raisin potentio|Restaure 5 cœurs
4|Multi-smoothie potentio|100|Raisin potentio|Cheval de rivière;Pomme volt;Cactus glagla;Cristal de sel;Mangue armo|Restaure 7 cœurs
5|Smoothie sucré potentio|120|Raisin potentio|Nectar de fleur|Restaure 10 cœurs
6|Smoothie lacté potentio|120|Raisin potentio|Lait frais|Restaure 13 cœurs
7|Smoothie lacté|100|Lait frais|Lait frais|Restaure 7 cœurs
8|Multi-smoothie lacté|120|Pomme volt|Lait frais|Restaure 13 cœurs
9|Smoothie salé lacté|120|Lait frais|Cristal de sel|Restaure 10 cœurs et toute l’énergie
10|Smoothie armo|100|Mangue armo|Mangue armo|Restaure 7 cœurs et réduit les dégâts reçus pendant 1 minute
11|Multi-smoothie armo|200|Mangue armo|Algue aéro;Pomme volt;Cactus glagla;Beurre phosphos|Restaure 15 cœurs et réduit les dégâts reçus pendant 1 minute
12|Smoothie sucré armo|200|Nectar de fleur|Mangue armo|Restaure 15 cœurs et réduit les dégâts reçus pendant 3 minutes
13|Smoothie lacté armo|200|Lait frais|Mangue armo|Restaure 18 cœurs et réduit les dégâts reçus pendant 1 minute
14|Smoothie salé armo|200|Cristal de sel|Mangue armo|Restaure toute l’énergie et réduit les dégâts reçus pendant 1 minute
15|Smoothie cactus|100|Cactus glagla|Cheval de rivière;Nectar de fleur;Cactus glagla;Citrouille spirale|Restaure 2 cœurs et protège du feu pendant 1 minute
16|Smoothie salé cactus|100|Cactus glagla|Cristal de sel|Restaure 2/3 de l’énergie et protège du feu pendant 3 minutes
17|Smoothie piment|100|Épices piment|Épices piment|Restaure 2/3 de l’énergie et protège du froid pendant 1 minute
18|Multi-smoothie piment|120|Épices piment|Cactus glagla;Citrouille spirale|Restaure toute l’énergie et protège du froid pendant 1 minute
19|Smoothie pimenté pomme de pierre|150|Épices piment|Pomme de pierre|Restaure toute l’énergie et protège du froid pendant 3 minutes
20|Multi-spécial piment|150|Épices piment|Raisin potentio;Pomme volt;Lait frais;Mangue armo|Restaure toute l’énergie et protège du froid pendant 1 minute
21|Smoothie pomme|100|Pomme volt|Pomme volt|Restaure 2 cœurs et protège de la foudre pendant 1 minute
22|Multi-smoothie pomme|100|Pomme volt|Nectar de fleur|Restaure 5 cœurs et protège de la foudre pendant 3 minutes
23|Smoothie salé pomme|100|Pomme volt|Cristal de sel|Restaure toute l’énergie et protège de la foudre pendant 1 minute
24|Smoothie aéro|100|Algue aéro|Algue aéro|Restaure 2 cœurs et prolonge la plongée de 1 minute
25|Multi-smoothie aéro|120|Algue aéro|Raisin potentio;Pomme volt;Pomme de pierre|Restaure 5 cœurs et prolonge la plongée de 1 minute
26|Smoothie aéro citrouille|180|Algue aéro|Citrouille spirale|Restaure 10 cœurs et prolonge la plongée de 1 minute
27|Smoothie lacté aéro|180|Algue aéro|Lait frais|Restaure 10 cœurs et prolonge la plongée de 1 minute
28|Smoothie salé aéro|100|Algue aéro|Cristal de sel|Restaure toute l’énergie et prolonge la plongée de 1 minute
29|Smoothie aquario|120|Cheval de rivière|Cheval de rivière;Algue aéro;Épices piment;Nectar de fleur;Pomme de pierre;Cristal de sel;Mangue armo|Restaure 5 cœurs et augmente la vitesse de nage pendant 1 minute
30|Multi-smoothie aquario|180|Cheval de rivière|Lait frais|Restaure 10 cœurs et augmente la vitesse de nage pendant 1 minute
31|Smoothie ascensio|100|Pomme de pierre|Pomme de pierre|Restaure 2 cœurs et augmente la vitesse d’escalade pendant 1 minute
32|Multi-smoothie ascensio|120|Pomme de pierre|Raisin potentio;Cactus glagla;Beurre phosphos|Restaure 5 cœurs et augmente la vitesse d’escalade pendant 1 minute
33|Smoothie sucré ascensio|150|Nectar de fleur|Pomme de pierre|Restaure 5 cœurs et augmente la vitesse d’escalade pendant 3 minutes
34|Smoothie lacté ascensio|180|Lait frais|Pomme de pierre|Restaure 10 cœurs et augmente la vitesse d’escalade pendant 1 minute
35|Smoothie mangue ascensio|200|Pomme de pierre|Mangue armo|Restaure 15 cœurs et augmente la vitesse d’escalade pendant 3 minutes
36|Smoothie salé ascensio|100|Pomme de pierre|Cristal de sel|Restaure toute l’énergie et augmente la vitesse d’escalade pendant 1 minute
37|Smoothie phosphos|100|Beurre phosphos|Beurre phosphos;Algue aéro|Restaure 2 cœurs et fait briller dans le noir pendant 1 minute
38|Smoothie phosphos pomme|120|Pomme volt|Beurre phosphos|Restaure 5 cœurs et fait briller dans le noir pendant 1 minute
39|Multi-smoothie phosphos|120|Cactus glagla|Beurre phosphos|Restaure 5 cœurs et fait briller dans le noir pendant 1 minute
40|Smoothie sucré phosphos|150|Nectar de fleur|Beurre phosphos|Restaure 5 cœurs et fait briller dans le noir pendant 3 minutes
41|Smoothie phosphos citrouille|180|Beurre phosphos|Citrouille spirale|Restaure 10 cœurs et fait briller dans le noir pendant 1 minute
42|Smoothie lacté phosphos|180|Lait frais|Beurre phosphos|Restaure 10 cœurs et fait briller dans le noir pendant 1 minute
43|Smoothie salé phosphos|120|Cristal de sel|Beurre phosphos|Restaure toute l’énergie et fait briller dans le noir pendant 1 minute
44|Smoothie spirale|120|Citrouille spirale|Citrouille spirale|Restaure 5 cœurs et accélère le remontage des automates pendant 1 minute
45|Multi-smoothie spirale|180|Citrouille spirale|Cheval de rivière;Raisin potentio;Pomme volt;Pomme de pierre|Restaure 10 cœurs et accélère le remontage des automates pendant 1 minute
46|Smoothie sucré spirale|180|Nectar de fleur|Citrouille spirale|Restaure 10 cœurs et accélère le remontage des automates pendant 3 minutes
47|Smoothie lacté spirale|180|Lait frais|Citrouille spirale|Restaure 13 cœurs et accélère le remontage des automates pendant 1 minute
48|Smoothie spirale mangue|200|Citrouille spirale|Mangue armo|Restaure 15 cœurs et accélère le remontage des automates pendant 3 minutes
49|Smoothie salé spirale|150|Citrouille spirale|Cristal de sel|Restaure toute l’énergie et accélère le remontage des automates pendant 1 minute
50|Smoothie d’or|300|Œuf d’or|Œuf d’or;Raisin potentio;Nectar de fleur;Lait frais;Cristal de sel|Restaure 20 cœurs
51|Smoothie d’or armo|300|Œuf d’or|Mangue armo|Restaure 20 cœurs et réduit les dégâts reçus pendant 5 minutes
52|Smoothie d’or glagla|300|Œuf d’or|Cactus glagla;Citrouille spirale|Restaure 20 cœurs et protège du feu pendant 5 minutes
53|Smoothie d’or caloris|300|Œuf d’or|Épices piment|Restaure 20 cœurs et protège du froid pendant 5 minutes
54|Smoothie d’or volt|300|Œuf d’or|Pomme volt|Restaure 20 cœurs et protège de la foudre pendant 5 minutes
55|Smoothie d’or aéro|300|Œuf d’or|Algue aéro|Restaure 20 cœurs et permet de plonger pendant 5 minutes
56|Smoothie d’or aquario|300|Œuf d’or|Cheval de rivière|Restaure 20 cœurs et augmente la vitesse de nage pendant 5 minutes
57|Smoothie d’or ascensio|300|Œuf d’or|Pomme de pierre|Restaure 20 cœurs et augmente la vitesse d’escalade pendant 5 minutes
58|Smoothie d’or phosphos|300|Œuf d’or|Beurre phosphos|Restaure 20 cœurs et fait briller pendant 5 minutes
59|Smoothie d’or spirale|300|Œuf d’or|Citrouille spirale|Restaure 20 cœurs et accélère le remontage des automates pendant 5 minutes
60|Potion armo|150|Viscère de monstre|Mangue armo|Réduit les dégâts reçus pendant 5 minutes
61|Potion glagla|150|Viscère de monstre|Cactus glagla|Protège du feu pendant 5 minutes
62|Potion piment|150|Dent de monstre|Épices piment|Protège du froid pendant 5 minutes
63|Potion caloris|150|Viscère de monstre|Épices piment|Protège du gel pendant 5 minutes
64|Potion volt|150|Viscère de monstre|Pomme volt|Protège de la foudre pendant 5 minutes
65|Potion aéro|150|Dent de monstre|Algue aéro|Permet de plonger pendant 5 minutes
66|Potion aquario|150|Dent de monstre|Cheval de rivière|Augmente la vitesse de nage pendant 5 minutes
67|Potion ascensio|150|Dent de monstre|Pomme de pierre|Augmente la vitesse d’escalade pendant 5 minutes
68|Potion phosphos|150|Dent de monstre|Beurre phosphos|Fait briller pendant 5 minutes
69|Potion spirale|150|Dent de monstre|Citrouille spirale|Augmente la vitesse de remontage des automates pendant 5 minutes
`.trim();

export const recipes: Recipe[] = recipeRows.split('\n').map(row => {
  const [number, name, price, ingredientA, options, effect] = row.split('|');
  const index = Number(number);
  const category = index >= 60 ? 'potion' : 'smoothie';
  const ingredientBOptions = options.split(';');
  return {
    id: `recipe-${String(index).padStart(2, '0')}`,
    number: index,
    name,
    category,
    ingredientA,
    ingredientBOptions,
    ingredientsLabel: `${ingredientA} + ${ingredientBOptions.length > 1 ? `au choix : ${ingredientBOptions.join(', ')}` : ingredientBOptions[0]}`,
    effect,
    durationMinutes: Number(effect.match(/pendant (\d+) minutes?/)?.[1]) || null,
    salePriceRupees: Number(price),
    craftingMethod: category === 'potion' ? POTION_CRAFTING : SMOOTHIE_CRAFTING,
    sourceUrl: recipeSource,
    verifiedInGame: false
  };
});

const ingredientRows: Array<[string, string, string, boolean, string, string, string]> = [
  [
    'algue-aero',
    'Algue aéro',
    'Jabul',
    true,
    'Plante marine renfermant des bulles d’air frais.',
    'Prolonge le temps de plongée.',
    'Boutique du Domaine Zora marin ; également récoltable sous l’eau en baie Zora et autour du lac Hylia.'
  ],
  [
    'cheval-de-riviere',
    'Cheval de rivière',
    'Jabul',
    true,
    'Petit hippocampe vif vivant dans les courants doux.',
    'Augmente la vitesse de nage.',
    'Boutique du Domaine Zora fluvial ; aussi présent dans la rivière Zora, la baie Zora et au village Kothié.'
  ],
  [
    'raisin-potentio',
    'Raisin potentio',
    'Hyrule',
    true,
    'Grappe sucrée et juteuse très répandue à travers Hyrule.',
    'Restaure des cœurs.',
    'Boutique du village de Cocorico ; fréquent en coupant des buissons ou en brisant pots et caisses.'
  ],
  [
    'pomme-volt',
    'Pomme volt',
    'Faron',
    true,
    'Fruit acidulé parcouru d’une légère charge statique.',
    'Apporte une protection contre la foudre.',
    'Boutique de la citadelle d’Hyrule ; abondant dans les arbres et buissons de la tourbière de Firone.'
  ],
  [
    'epices-piment',
    'Épices piment',
    'Désert Gerudo',
    true,
    'Condiment brûlant qui réchauffe durablement l’organisme.',
    'Apporte une protection contre le froid.',
    'Boutique de la cité Gerudo ; également trouvé dans des coffres du désert et du Mont Hébra.'
  ],
  [
    'nectar-de-fleur',
    'Nectar de fleur',
    'Suthorn',
    true,
    'Sirop floral parfumé servant de liant sucré dans les mélanges.',
    'Renforce l’effet ou la durée d’une préparation.',
    'Boutique du village de Suthorn ; souvent caché dans les herbes hautes et les caisses en bois.'
  ],
  [
    'lait-frais',
    'Lait frais',
    'Hyrule',
    true,
    'Lait onctueux du ranch, idéal pour adoucir et enrichir un smoothie.',
    'Augmente fortement la quantité de cœurs restaurés.',
    'Vendu au Ranch d’Hyrule et offert lors de certaines haltes et quêtes.'
  ],
  [
    'cactus-glagla',
    'Cactus glagla',
    'Désert Gerudo',
    true,
    'Chair de cactus gorgée d’une sève étonnamment glacée.',
    'Utilisé pour les recettes de protection contre le feu.',
    'Boutique de la cité Gerudo ; récoltable sur les cactus et dans les coffres du désert Gerudo.'
  ],
  [
    'pomme-de-pierre',
    'Pomme de pierre',
    'Eldin',
    true,
    'Tubercule robuste poussant sur les sols rocailleux et volcaniques.',
    'Augmente la vitesse d’escalade.',
    'Boutique du village Goron ; aussi sur les reliefs du volcan d’Ordinn, du désert Gerudo et de la plaine d’Hyrule.'
  ],
  [
    'cristal-de-sel',
    'Cristal de sel',
    'Eldin',
    true,
    'Sel gemme pur extrait des parois minérales d’Hyrule.',
    'Restaure l’énergie du mode épéiste dans les smoothies salés.',
    'Boutique du village Goron ; aussi trouvé sur les rochers d’Ordinn et dans des coffres (prairie de Suthorn).'
  ],
  [
    'beurre-phosphos',
    'Beurre phosphos',
    'Hyrule',
    true,
    'Beurre luminescent émettant une douce lueur dorée dans le noir.',
    'Confère un effet lumineux dans l’obscurité.',
    'Boutique de la citadelle d’Hyrule ; aussi dans des coffres des ruines de Suthorn et grottes sombres.'
  ],
  [
    'citrouille-spirale',
    'Citrouille spirale',
    'Château d’Hyrule',
    false,
    'Courge rare aux motifs hélicoïdaux prisée des amateurs de mécanique.',
    'Accélère le remontage des automates d’Igor.',
    'Non vendue ; trouvée dans des coffres du Néant du Château d’Hyrule, de temples et en récompense au Dojo.'
  ],
  [
    'viscere-de-monstre',
    'Viscère de monstre',
    'Hyrule',
    false,
    'Composant alchimique puissant laissé par les monstres aguerris.',
    'Base des potions de protection élémentaire et d’armure (5 min).',
    'Non vendu ; butin laissé par les monstres coriaces (Moblins à épée, Porblins niv. 2, Darknuts, Lézalfos).'
  ],
  [
    'dent-de-monstre',
    'Dent de monstre',
    'Suthorn',
    false,
    'Croc acéré servant de catalyseur pour les potions de mobilité.',
    'Base des potions d’exploration et de résistance au froid (5 min).',
    'Non vendue ; butin fréquent laissé par les Moblins à lance, Wolfos, Chauves-souris et autres monstres.'
  ],
  [
    'mangue-armo',
    'Mangue armo',
    'Désert Gerudo',
    false,
    'Fruit du désert à la peau épaisse qui endurcit celui qui le consomme.',
    'Renforce la résistance aux dégâts reçus.',
    'Non vendue ; récompense du mini-jeu de cueillette des mangues à l’oasis du désert Gerudo.'
  ],
  [
    'oeuf-dor',
    'Œuf d’or',
    'Hyrule',
    false,
    'Œuf rarissime à la coquille étincelante, trésor des gastronomes.',
    'Restaure 20 cœurs et porte la durée des smoothies d’or à 5 minutes.',
    'Non vendu ; récompense rare de quêtes secondaires, failles et coffres secrets.'
  ]
];

export const ingredients: Ingredient[] = ingredientRows.map(
  ([id, name, region, soldInShop, description, effect, acquisition]) => ({
    id: `ingredient-${id}`,
    name,
    description,
    effect,
    region,
    acquisition,
    soldInShop,
    sourceUrl: ingredientSource,
    verifiedInGame: false
  })
);

export function findIngredientByName(name: string): Ingredient | undefined {
  return ingredients.find(item => item.name === name);
}

export function getRecipesUsingIngredient(ingredientName: string): Recipe[] {
  return recipes.filter(
    recipe => recipe.ingredientA === ingredientName || recipe.ingredientBOptions.includes(ingredientName)
  );
}

export const recipeSources = [
  { label: 'Millenium — recettes françaises, ingrédients, effets et prix', url: recipeSource },
  { label: 'Millenium — liste des ingrédients et points de vente', url: ingredientSource },
  {
    label: 'ZeldaCollection — recoupement des 69 recettes et durées',
    url: 'https://zeldacollection.de/en/walkthroughs/echoes-of-wisdom/smoothie-recipes/'
  }
];
