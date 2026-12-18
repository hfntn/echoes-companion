import { echoes, echoSources, type EchoSubtype } from './echoData';
import {
  accessories,
  equipments,
  gearSources,
  type AccessoryCategory,
  type EquipmentSubtype
} from './gearData';
import { AUTOMATONS } from './guideData';
import { catalogAssetMap } from './imageManifest';
import { ingredients, recipes } from './recipeData';

export type CatalogKind =
  | 'echo'
  | 'recipe'
  | 'ingredient'
  | 'accessory'
  | 'equipment'
  | 'automaton'
  | 'enemy'
  | 'character'
  | 'collectible'
  | 'quest'
  | 'heart'
  | 'crystal'
  | 'stamp'
  | 'cave'
  | 'dungeon'
  | 'shop';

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

export type CatalogImage =
  | { kind: 'original-placeholder'; label: string }
  | { kind: 'asset'; src: string; alt: string };

export type CatalogEntry = {
  id: string;
  number?: number;
  name: string;
  kind: CatalogKind;
  echoType?: EchoSubtype;
  accessoryGroup?: AccessoryCategory;
  equipmentType?: EquipmentSubtype;
  countsAsOutfit?: boolean;
  summary: string;
  function?: string;
  effectText?: string;
  condition?: string;
  durationMinutes?: number | null;
  salePriceRupees?: number;
  recipeCategory?: 'smoothie' | 'potion';
  ingredientA?: string;
  ingredientBOptions?: string[];
  soldInShop?: boolean;
  triCost?: number;
  requiredEchoIds?: string[];
  requiredSpecialItem?: string;
  image: CatalogImage;
  sourceUrl: string;
  nameVerifiedInGame: boolean;
  locations: LocationRecord[];
};

const millenium = 'https://www.millenium.org/guide/418034.html';

function resolveEntryImage(id: string, name: string): CatalogImage {
  const src = catalogAssetMap[id];
  if (src) return { kind: 'asset', src, alt: name };
  return { kind: 'original-placeholder', label: `${name} — pictogramme original du compagnon` };
}

const echoCatalog: CatalogEntry[] = echoes.map(echo => ({
  id: echo.id,
  number: echo.number,
  name: echo.name,
  kind: 'echo',
  echoType: echo.echoType,
  summary: echo.summary,
  function: echo.ability,
  triCost: echo.triCost,
  image: resolveEntryImage(echo.id, echo.name),
  sourceUrl: echo.sourceUrl,
  nameVerifiedInGame: false,
  locations: [
    {
      id: `${echo.id}-location-1`,
      region: echo.region,
      description: echo.locationDetail,
      x: null,
      y: null,
      precision: 'région',
      sourceUrl: echo.sourceUrl,
      verifiedInGame: false
    }
  ]
}));

const recipeCatalog: CatalogEntry[] = recipes.map(recipe => ({
  id: recipe.id,
  number: recipe.number,
  name: recipe.name,
  kind: 'recipe',
  summary: `${recipe.effect}. Prix de vente indiqué : ${recipe.salePriceRupees} rubis.`,
  function: `Ingrédients : ${recipe.ingredientsLabel}.${recipe.durationMinutes ? ` Durée de l’effet : ${recipe.durationMinutes} min.` : ''}`,
  effectText: recipe.effect,
  condition: recipe.craftingMethod,
  durationMinutes: recipe.durationMinutes,
  salePriceRupees: recipe.salePriceRupees,
  recipeCategory: recipe.category,
  ingredientA: recipe.ingredientA,
  ingredientBOptions: recipe.ingredientBOptions,
  image: resolveEntryImage(recipe.id, recipe.name),
  sourceUrl: recipe.sourceUrl,
  nameVerifiedInGame: false,
  locations: []
}));

const ingredientCatalog: CatalogEntry[] = ingredients.map(ingredient => ({
  id: ingredient.id,
  name: ingredient.name,
  kind: 'ingredient',
  summary: ingredient.description,
  function: `Obtention indiquée par le guide : ${ingredient.acquisition}`,
  effectText: ingredient.effect,
  condition: ingredient.acquisition,
  soldInShop: ingredient.soldInShop,
  image: resolveEntryImage(ingredient.id, ingredient.name),
  sourceUrl: ingredient.sourceUrl,
  nameVerifiedInGame: false,
  locations: [
    {
      id: `${ingredient.id}-location-1`,
      region: ingredient.region,
      description: ingredient.acquisition,
      x: null,
      y: null,
      precision: 'région',
      sourceUrl: ingredient.sourceUrl,
      verifiedInGame: false
    }
  ]
}));

const accessoryCatalog: CatalogEntry[] = accessories.map(accessory => ({
  id: accessory.id,
  number: accessory.number,
  name: accessory.name,
  kind: 'accessory',
  accessoryGroup: accessory.group,
  summary: accessory.summary,
  function: accessory.effect,
  effectText: accessory.effect,
  condition: accessory.condition,
  image: resolveEntryImage(accessory.id, accessory.name),
  sourceUrl: accessory.sourceUrl,
  nameVerifiedInGame: false,
  locations: [
    {
      id: `${accessory.id}-location-1`,
      region: accessory.region,
      description: accessory.locationDetail,
      x: null,
      y: null,
      precision: 'région',
      sourceUrl: accessory.sourceUrl,
      verifiedInGame: false
    }
  ]
}));

const equipmentCatalog: CatalogEntry[] = equipments.map(equipment => ({
  id: equipment.id,
  number: equipment.number,
  name: equipment.name,
  kind: 'equipment',
  equipmentType: equipment.equipmentType,
  countsAsOutfit: equipment.countsAsOutfit,
  summary: equipment.summary,
  function: equipment.effect,
  effectText: equipment.effect,
  condition: equipment.condition,
  image: resolveEntryImage(equipment.id, equipment.name),
  sourceUrl: equipment.sourceUrl,
  nameVerifiedInGame: false,
  locations: [
    {
      id: `${equipment.id}-location-1`,
      region: equipment.region,
      description: equipment.locationDetail,
      x: null,
      y: null,
      precision: 'région',
      sourceUrl: equipment.sourceUrl,
      verifiedInGame: false
    }
  ]
}));

const automatonCatalog: CatalogEntry[] = AUTOMATONS.map(automaton => ({
  id: automaton.id,
  number: automaton.number,
  name: automaton.name,
  kind: 'automaton',
  summary: automaton.summary,
  function: automaton.effect,
  effectText: automaton.effect,
  condition: `Quête « ${automaton.questTitle} » · Objet requis : ${automaton.requiredSpecialItem}`,
  requiredEchoIds: automaton.requiredEchoIds,
  requiredSpecialItem: automaton.requiredSpecialItem,
  image: resolveEntryImage(automaton.id, automaton.name),
  sourceUrl: automaton.sourceUrl,
  nameVerifiedInGame: false,
  locations: [
    {
      id: `${automaton.id}-location-1`,
      region: automaton.region,
      description: automaton.locationDetail,
      x: null,
      y: null,
      precision: 'région',
      sourceUrl: automaton.sourceUrl,
      verifiedInGame: false
    }
  ]
}));

export const catalog: CatalogEntry[] = [
  ...echoCatalog,
  ...recipeCatalog,
  ...ingredientCatalog,
  ...accessoryCatalog,
  ...equipmentCatalog,
  ...automatonCatalog
];

export const mapFilterOptions: Array<{ id: CatalogKind; label: string }> = [
  { id: 'echo', label: 'Échos' },
  { id: 'recipe', label: 'Recettes' },
  { id: 'ingredient', label: 'Ingrédients' },
  { id: 'accessory', label: 'Accessoires' },
  { id: 'equipment', label: 'Équipements' },
  { id: 'collectible', label: 'Collectibles' },
  { id: 'heart', label: 'Fragments de cœur' },
  { id: 'crystal', label: 'Cristaux de puissance' },
  { id: 'stamp', label: 'Tampons' },
  { id: 'cave', label: 'Grottes' },
  { id: 'quest', label: 'Quêtes secondaires' },
  { id: 'dungeon', label: 'Donjons' },
  { id: 'automaton', label: 'Automates' },
  { id: 'shop', label: 'Boutiques' },
  { id: 'enemy', label: 'Ennemis' },
  { id: 'character', label: 'Personnages' }
];

export const catalogCoverage = {
  expectedEchoes: 127,
  registeredEntries: catalog.length,
  registeredEchoes: echoCatalog.length,
  registeredObjectEchoes: echoCatalog.filter(entry => entry.echoType === 'objet').length,
  registeredMonsterEchoes: echoCatalog.filter(entry => entry.echoType === 'monstre').length,
  registeredRecipes: recipeCatalog.length,
  registeredIngredients: ingredientCatalog.length,
  registeredAccessories: accessoryCatalog.length,
  registeredEquipments: equipmentCatalog.length,
  registeredOutfits: equipmentCatalog.filter(entry => entry.countsAsOutfit).length,
  registeredAutomatons: automatonCatalog.length,
  entriesWithOriginalVisual: catalog.filter(entry => entry.image.kind === 'original-placeholder').length,
  entriesWithGameArtwork: catalog.filter(entry => entry.image.kind === 'asset').length,
  entriesWithLocations: catalog.filter(entry => entry.locations.length > 0).length,
  entriesWithVerifiedCoordinates: catalog.filter(entry =>
    entry.locations.some(location => location.x !== null && location.y !== null && location.verifiedInGame)
  ).length,
  entriesWithUnverifiedLocations: catalog.filter(entry => entry.locations.some(location => !location.verifiedInGame))
    .length
};

export const catalogSources = [
  ...echoSources,
  ...gearSources,
  { label: 'Millenium — pistes françaises initiales', url: millenium },
  { label: 'ZeldaCentral — liste de référence des échos', url: 'https://fr.zeldacentral.com/games/echoes-of-wisdom/echoes/' },
  {
    label: 'ZeldaCollection — limites et fonctionnement des marqueurs de carte',
    url: 'https://zeldacollection.de/en/walkthroughs/echoes-of-wisdom/echoes-of-wisdom-interactive-map/'
  }
];
