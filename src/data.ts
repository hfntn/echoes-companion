export type Section = 'Accueil' | 'Carte' | 'Encyclopédie' | 'Progression' | 'Recettes' | 'Guide';

export const sections: Section[] = ['Accueil', 'Carte', 'Encyclopédie', 'Progression', 'Recettes', 'Guide'];

export type Category = {
  id: string;
  label: string;
  total: number;
  icon: string;
  detail: string;
};

export const categories: Category[] = [
  { id: 'echoes', label: 'Échos', total: 127, icon: '✧', detail: 'Copies d’objets et de monstres' },
  { id: 'ingredients', label: 'Ingrédients', total: 16, icon: '❋', detail: 'Ingrédients recensés pour les smoothies et potions' },
  { id: 'hearts', label: 'Fragments de cœur', total: 40, icon: '♡', detail: 'Fragments répartis dans Hyrule' },
  { id: 'crystals', label: 'Cristaux de puissance', total: 150, icon: '◆', detail: 'Cristaux à remettre à Lueburry' },
  { id: 'stamps', label: 'Tampons', total: 25, icon: '▧', detail: 'Stands de tampons' },
  { id: 'waypoints', label: 'Balises', total: 41, icon: '⟁', detail: 'Balises de téléportation d’Hyrule' },
  { id: 'quests', label: 'Quêtes secondaires', total: 50, icon: '☷', detail: 'Quêtes facultatives' },
  { id: 'automatons', label: 'Automates', total: 6, icon: '⚙', detail: 'Automates de Dampé' },
  { id: 'bottles', label: 'Flacons de fée', total: 4, icon: '♧', detail: 'Flacons récupérables' },
  { id: 'dungeons', label: 'Donjons', total: 8, icon: '⌂', detail: 'Donjons principaux' },
  { id: 'outfits', label: 'Tenues', total: 11, icon: '♙', detail: 'Inclut trois tenues amiibo' },
  { id: 'accessories', label: 'Accessoires', total: 28, icon: '◇', detail: 'Accessoires à équiper (jusqu’à 5 emplacements)' },
  { id: 'recipes', label: 'Recettes', total: 69, icon: '◉', detail: '59 smoothies et 10 potions' }
];

export const regions = [
  'Suthorn',
  'Hyrule',
  'Château d’Hyrule',
  'Désert Gerudo',
  'Jabul',
  'Eldin',
  'Hebra',
  'Faron',
  'Forêt éternelle',
  'Donjon final'
];

const storyRegions = [
  'Suthorn',
  'Désert Gerudo',
  'Jabul',
  'Château d’Hyrule',
  'Eldin',
  'Hebra',
  'Faron',
  'Forêt éternelle',
  'Donjon final'
];

export { recipes } from './recipeData';

export const chapters = storyRegions.map((name, i) => ({
  name,
  step: i + 1,
  summary:
    i === 0
      ? 'Reprendre ses esprits après la faille de Suthorn.'
      : i === 1
        ? 'Explorer le désert et aider le peuple Gerudo.'
        : i === 2
          ? 'Enquêter sur les eaux et les Zoras.'
          : 'Chapitre à compléter avec les étapes et noms français vérifiés.'
}));

export const referenceSources = [
  ['ZeldaCentral – 100% Completion Checklist', 'https://zeldacentral.com/games/echoes-of-wisdom/100-completion-checklist/'],
  ['ZeldaCollection – Smoothie Recipes', 'https://zeldacollection.de/en/walkthroughs/echoes-of-wisdom/smoothie-recipes/'],
  ['Echoes of Wisdom Switch Wiki – Collectibles', 'https://zelda.mtwildwood.net/echoes-of-wisdom/collectibles/'],
  ['Nintendo – site officiel du jeu', 'https://www.nintendo.com/us/store/products/the-legend-of-zelda-echoes-of-wisdom-switch/']
];
