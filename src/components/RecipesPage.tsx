import { useEffect, useMemo, useState } from 'react';
import { Check, Heart, Search, Utensils, X } from 'lucide-react';
import { catalog, type CatalogEntry } from '../catalog';
import type { Save } from '../db';
import { getRecipesUsingIngredient, ingredients, recipes } from '../recipeData';
import { matchesSearch } from '../searchUtils';
import EntryDetailModal from './EntryDetailModal';
import OriginalArtwork from './OriginalArtwork';

type Props = {
  save: Save;
  onToggle: (id: string) => void;
  onFavorite: (id: string) => void;
  onLocate: (entry: CatalogEntry) => void;
  focusId?: string | null;
  onFocusHandled?: () => void;
};

type RecipesTab = 'recipes' | 'ingredients';
type RecipeStatusFilter = 'all' | 'missing' | 'obtained';
type IngredientFilter = 'all' | 'shop' | 'non-shop' | 'missing' | 'obtained';

const recipeFilters = [
  'Tous',
  'Soins',
  'Énergie',
  'Feu',
  'Froid',
  'Foudre',
  'Plongée',
  'Nage',
  'Escalade',
  'Lumière',
  'Automates',
  'Potions'
];

function matchesRecipeFilter(filter: string, effect: string, kind: string): boolean {
  if (filter === 'Tous') return true;
  if (filter === 'Potions') return kind === 'potion';
  if (filter === 'Soins') return /cœur/i.test(effect);
  if (filter === 'Énergie') return /énergie/i.test(effect);
  const terms: Record<string, RegExp> = {
    Feu: /feu/i,
    Froid: /froid|gel/i,
    Foudre: /foudre/i,
    Plongée: /plong/i,
    Nage: /nage/i,
    Escalade: /escalade|grimpe/i,
    Lumière: /brill|lumi/i,
    Automates: /automate/i
  };
  return terms[filter]?.test(effect) ?? false;
}

export default function RecipesPage({ save, onToggle, onFavorite, onLocate, focusId, onFocusHandled }: Props) {
  const [tab, setTab] = useState<RecipesTab>('recipes');
  const [search, setSearch] = useState('');
  const [effectFilter, setEffectFilter] = useState('Tous');
  const [recipeStatus, setRecipeStatus] = useState<RecipeStatusFilter>('all');
  const [ingredientFilter, setIngredientFilter] = useState<IngredientFilter>('all');
  const [active, setActive] = useState<CatalogEntry | null>(null);

  const obtained = useMemo(() => new Set(save.checked), [save.checked]);
  const favorites = useMemo(() => new Set(save.favorites), [save.favorites]);

  const recipeEntryMap = useMemo(() => {
    const map = new Map<string, CatalogEntry>();
    for (const item of catalog) {
      if (item.kind === 'recipe') map.set(item.id, item);
    }
    return map;
  }, []);

  const ingredientEntryMap = useMemo(() => {
    const map = new Map<string, CatalogEntry>();
    for (const item of catalog) {
      if (item.kind === 'ingredient') map.set(item.id, item);
    }
    return map;
  }, []);

  useEffect(() => {
    if (!focusId) return;
    const recipeEntry = recipeEntryMap.get(focusId);
    if (recipeEntry) {
      setTab('recipes');
      setActive(recipeEntry);
      onFocusHandled?.();
      return;
    }
    const ingredientEntry = ingredientEntryMap.get(focusId);
    if (ingredientEntry) {
      setTab('ingredients');
      setActive(ingredientEntry);
      onFocusHandled?.();
      return;
    }
    onFocusHandled?.();
  }, [focusId, recipeEntryMap, ingredientEntryMap, onFocusHandled]);

  const checkedRecipesCount = useMemo(
    () => Math.max(save.counts.recipes || 0, recipes.filter(r => obtained.has(r.id)).length),
    [save.counts.recipes, obtained]
  );

  const checkedIngredientsCount = useMemo(
    () => Math.max(save.counts.ingredients || 0, ingredients.filter(i => obtained.has(i.id)).length),
    [save.counts.ingredients, obtained]
  );

  const visibleRecipes = useMemo(() => {
    return recipes.filter(recipe => {
      if (recipeStatus === 'missing' && obtained.has(recipe.id)) return false;
      if (recipeStatus === 'obtained' && !obtained.has(recipe.id)) return false;
      if (!matchesRecipeFilter(effectFilter, recipe.effect, recipe.category)) return false;
      if (!search.trim()) return true;
      return matchesSearch(`${recipe.number} ${recipe.name} ${recipe.ingredientsLabel} ${recipe.effect}`, search);
    });
  }, [search, effectFilter, recipeStatus, obtained]);

  const visibleIngredients = useMemo(() => {
    return ingredients.filter(ingredient => {
      if (ingredientFilter === 'shop' && !ingredient.soldInShop) return false;
      if (ingredientFilter === 'non-shop' && ingredient.soldInShop) return false;
      if (ingredientFilter === 'missing' && obtained.has(ingredient.id)) return false;
      if (ingredientFilter === 'obtained' && !obtained.has(ingredient.id)) return false;
      if (!search.trim()) return true;
      return matchesSearch(
        `${ingredient.name} ${ingredient.description} ${ingredient.effect} ${ingredient.region} ${ingredient.acquisition}`,
        search
      );
    });
  }, [search, ingredientFilter, obtained]);

  const activeList = useMemo(() => {
    if (!active) return undefined;
    if (active.kind === 'recipe') {
      return visibleRecipes
        .map(r => recipeEntryMap.get(r.id))
        .filter((item): item is CatalogEntry => Boolean(item));
    }
    if (active.kind === 'ingredient') {
      return visibleIngredients
        .map(i => ingredientEntryMap.get(i.id))
        .filter((item): item is CatalogEntry => Boolean(item));
    }
    return undefined;
  }, [active, visibleRecipes, visibleIngredients, recipeEntryMap, ingredientEntryMap]);

  return (
    <>
      <div className="segmented-tabs" role="tablist" aria-label="Vue Recettes ou Ingrédients">
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'recipes'}
          className={tab === 'recipes' ? 'active' : ''}
          onClick={() => {
            setTab('recipes');
            setSearch('');
          }}
        >
          Recettes (69) <small>{checkedRecipesCount}/69</small>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'ingredients'}
          className={tab === 'ingredients' ? 'active' : ''}
          onClick={() => {
            setTab('ingredients');
            setSearch('');
          }}
        >
          Ingrédients (16) <small>{checkedIngredientsCount}/16</small>
        </button>
      </div>

      {tab === 'recipes' ? (
        <>
          <div className="banner">
            <Utensils size={20} />
            <p>
              <b>{checkedRecipesCount}/69 recettes découvertes</b>
              <br />
              59 smoothies et 10 potions préparés auprès des Pestes marchandes. Touchez une recette pour voir sa
              fabrication et accéder directement à ses ingrédients.
            </p>
          </div>

          <div className="searchbox">
            <Search size={17} />
            <input
              aria-label="Rechercher une recette"
              placeholder="Ingrédient, effet, recette…"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            {search && (
              <button
                type="button"
                className="search-clear"
                aria-label="Effacer la recherche"
                onClick={() => setSearch('')}
              >
                <X size={16} />
              </button>
            )}
          </div>

          <div className="chips">
            {recipeFilters.map(x => (
              <button
                type="button"
                key={x}
                className={effectFilter === x ? 'active' : ''}
                onClick={() => setEffectFilter(x)}
              >
                {x}
              </button>
            ))}
          </div>

          <div className="subfilter-row status-row">
            <button
              type="button"
              className={recipeStatus === 'all' ? 'active' : ''}
              onClick={() => setRecipeStatus('all')}
            >
              Toutes
            </button>
            <button
              type="button"
              className={recipeStatus === 'missing' ? 'active' : ''}
              onClick={() => setRecipeStatus('missing')}
            >
              À découvrir
            </button>
            <button
              type="button"
              className={recipeStatus === 'obtained' ? 'active' : ''}
              onClick={() => setRecipeStatus('obtained')}
            >
              Découvertes
            </button>
          </div>

          <div className="recipe-list">
            {visibleRecipes.map(recipe => {
              const catalogEntry = recipeEntryMap.get(recipe.id);
              const isDone = obtained.has(recipe.id);
              return (
                <article className={`recipe-card ${isDone ? 'is-obtained' : ''}`} key={recipe.id}>
                  <button
                    type="button"
                    className="recipe-main-btn"
                    onClick={() => catalogEntry && setActive(catalogEntry)}
                  >
                    {catalogEntry && <OriginalArtwork entry={catalogEntry} compact />}
                    <span className="recipe-copy">
                      <h3>
                        {recipe.number}. {recipe.name}
                      </h3>
                      <p>{recipe.ingredientsLabel}</p>
                      <small>{recipe.effect}</small>
                      <span className="recipe-meta">
                        Vente : {recipe.salePriceRupees} rubis
                        {recipe.durationMinutes ? ` · durée : ${recipe.durationMinutes} min` : ''} ·{' '}
                        {recipe.category === 'potion' ? 'Potion' : 'Smoothie'}
                      </span>
                    </span>
                  </button>
                  <button
                    type="button"
                    aria-label={
                      isDone
                        ? `Retirer ${recipe.name} des recettes découvertes`
                        : `Marquer ${recipe.name} comme découverte`
                    }
                    className={`check ${isDone ? 'checked' : ''}`}
                    onClick={() => onToggle(recipe.id)}
                  >
                    {isDone ? <Check size={16} /> : <Heart size={16} />}
                  </button>
                </article>
              );
            })}
          </div>

          {visibleRecipes.length === 0 && (
            <div className="card empty-catalog">
              <b>Aucune recette trouvée</b>
              <p>Essaie un autre nom, ingrédient ou effet.</p>
            </div>
          )}

          <p className="catalog-total">
            Affichage : {visibleRecipes.length} recette{visibleRecipes.length > 1 ? 's' : ''} · Prix, ingrédients et
            effets issus d’un guide français.{' '}
            <a href="https://www.millenium.org/guide/417969.html" target="_blank" rel="noreferrer">
              Voir la référence
            </a>
            .
          </p>
        </>
      ) : (
        <>
          <div className="banner">
            <Utensils size={20} />
            <p>
              <b>{checkedIngredientsCount}/16 ingrédients recensés</b>
              <br />
              Touchez un ingrédient pour voir sa description, sa localisation régionale et toutes les recettes qui
              l’utilisent.
            </p>
          </div>

          <div className="searchbox">
            <Search size={17} />
            <input
              aria-label="Rechercher un ingrédient"
              placeholder="Nom, effet ou région…"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            {search && (
              <button
                type="button"
                className="search-clear"
                aria-label="Effacer la recherche"
                onClick={() => setSearch('')}
              >
                <X size={16} />
              </button>
            )}
          </div>

          <div className="subfilter-row status-row">
            <button
              type="button"
              className={ingredientFilter === 'all' ? 'active' : ''}
              onClick={() => setIngredientFilter('all')}
            >
              Tous (16)
            </button>
            <button
              type="button"
              className={ingredientFilter === 'shop' ? 'active' : ''}
              onClick={() => setIngredientFilter('shop')}
            >
              En boutique (11)
            </button>
            <button
              type="button"
              className={ingredientFilter === 'non-shop' ? 'active' : ''}
              onClick={() => setIngredientFilter('non-shop')}
            >
              Hors boutique (5)
            </button>
            <button
              type="button"
              className={ingredientFilter === 'missing' ? 'active' : ''}
              onClick={() => setIngredientFilter('missing')}
            >
              À trouver
            </button>
            <button
              type="button"
              className={ingredientFilter === 'obtained' ? 'active' : ''}
              onClick={() => setIngredientFilter('obtained')}
            >
              Obtenus
            </button>
          </div>

          <div className="recipe-list">
            {visibleIngredients.map(ingredient => {
              const catalogEntry = ingredientEntryMap.get(ingredient.id);
              const isDone = obtained.has(ingredient.id);
              const recipeCount = getRecipesUsingIngredient(ingredient.name).length;
              return (
                <article className={`recipe-card ${isDone ? 'is-obtained' : ''}`} key={ingredient.id}>
                  <button
                    type="button"
                    className="recipe-main-btn"
                    onClick={() => catalogEntry && setActive(catalogEntry)}
                  >
                    {catalogEntry && <OriginalArtwork entry={catalogEntry} compact />}
                    <span className="recipe-copy">
                      <h3>{ingredient.name}</h3>
                      <p>{ingredient.effect}</p>
                      <small>
                        {ingredient.region} · {ingredient.soldInShop ? 'Vendu en boutique' : 'Hors boutique'}
                      </small>
                      <span className="recipe-meta">
                        Utilisé dans {recipeCount} recette{recipeCount > 1 ? 's' : ''}
                      </span>
                    </span>
                  </button>
                  <button
                    type="button"
                    aria-label={
                      isDone
                        ? `Retirer ${ingredient.name} des ingrédients obtenus`
                        : `Marquer ${ingredient.name} comme obtenu`
                    }
                    className={`check ${isDone ? 'checked' : ''}`}
                    onClick={() => onToggle(ingredient.id)}
                  >
                    {isDone ? <Check size={16} /> : <Heart size={16} />}
                  </button>
                </article>
              );
            })}
          </div>

          {visibleIngredients.length === 0 && (
            <div className="card empty-catalog">
              <b>Aucun ingrédient trouvé</b>
              <p>Essaie un autre nom, effet ou filtre.</p>
            </div>
          )}
        </>
      )}

      <EntryDetailModal
        entry={active}
        list={activeList}
        obtained={obtained}
        favorites={favorites}
        onClose={() => setActive(null)}
        onSelectEntry={setActive}
        onToggle={onToggle}
        onFavorite={onFavorite}
        onLocate={onLocate}
      />
    </>
  );
}
