import { useEffect, useMemo, useRef } from 'react';
import { Check, ChevronLeft, ChevronRight, Heart, MapPin, X } from 'lucide-react';
import { catalog, mapFilterOptions, type CatalogEntry, type CatalogKind } from '../catalog';
import { getRecipesUsingIngredient } from '../recipeData';
import OriginalArtwork from './OriginalArtwork';

type Props = {
  entry: CatalogEntry | null;
  list?: CatalogEntry[];
  obtained: Set<string>;
  favorites: Set<string>;
  onClose: () => void;
  onSelectEntry: (entry: CatalogEntry) => void;
  onToggle: (id: string) => void;
  onFavorite: (id: string) => void;
  onLocate: (entry: CatalogEntry) => void;
};

const kindLabel = (kind: CatalogKind) => mapFilterOptions.find(item => item.id === kind)?.label || kind;

const accessoryGroupLabel: Record<string, string> = {
  exploration: 'EXPLORATION',
  combat: 'COMBAT & ÉNERGIE',
  butin: 'BUTIN & FÉES'
};

function renderTriTriangles(cost: number): string {
  return '▲'.repeat(Math.max(1, cost));
}

function getHeaderLabel(entry: CatalogEntry): string {
  if (entry.kind === 'echo' && entry.number !== undefined) {
    return `#${String(entry.number).padStart(3, '0')} · ${entry.echoType === 'monstre' ? 'ÉCHO DE MONSTRE' : 'ÉCHO D’OBJET'} · À VÉRIFIER`;
  }
  if (entry.kind === 'recipe' && entry.number !== undefined) {
    return `#${String(entry.number).padStart(2, '0')} · ${entry.recipeCategory === 'potion' ? 'POTION' : 'SMOOTHIE'} · À VÉRIFIER`;
  }
  if (entry.kind === 'ingredient') {
    return `INGRÉDIENT · ${entry.soldInShop ? 'VENDU EN BOUTIQUE' : 'HORS BOUTIQUE'}`;
  }
  if (entry.kind === 'accessory') {
    const group = entry.accessoryGroup ? accessoryGroupLabel[entry.accessoryGroup] || 'ACCESSOIRE' : 'ACCESSOIRE';
    return `ACCESSOIRE · ${group}`;
  }
  if (entry.kind === 'equipment') {
    if (entry.equipmentType === 'amiibo') return 'TENUE AMIIBO';
    if (entry.equipmentType === 'arme') return 'ÉQUIPEMENT DE ZELDA';
    return 'TENUE';
  }
  if (entry.kind === 'automaton') {
    return `AUTOMATE D’IGOR · #${entry.number ?? ''} · MÉCANISME À REMONTER`.replace(' · # ·', ' ·');
  }
  return `${kindLabel(entry.kind).toLocaleUpperCase('fr')} · FICHE À VALIDER`;
}

export default function EntryDetailModal({
  entry,
  list,
  obtained,
  favorites,
  onClose,
  onSelectEntry,
  onToggle,
  onFavorite,
  onLocate
}: Props) {
  const modalRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!entry) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [entry, onClose]);

  useEffect(() => {
    if (entry && modalRef.current) {
      modalRef.current.scrollTo({ top: 0 });
    }
  }, [entry?.id]);

  const ingredientCatalogMap = useMemo(() => {
    const map = new Map<string, CatalogEntry>();
    for (const item of catalog) {
      if (item.kind === 'ingredient') map.set(item.name, item);
    }
    return map;
  }, []);

  const recipeCatalogMap = useMemo(() => {
    const map = new Map<string, CatalogEntry>();
    for (const item of catalog) {
      if (item.kind === 'recipe') map.set(item.id, item);
    }
    return map;
  }, []);

  const requiredEchoEntries = useMemo(() => {
    if (!entry || entry.kind !== 'automaton' || !entry.requiredEchoIds?.length) return [];
    return entry.requiredEchoIds
      .map(id => catalog.find(item => item.id === id))
      .filter((item): item is CatalogEntry => Boolean(item));
  }, [entry]);

  const linkedRecipes = useMemo(() => {
    if (!entry || entry.kind !== 'ingredient') return [];
    return getRecipesUsingIngredient(entry.name)
      .map(recipe => ({ recipe, catalogEntry: recipeCatalogMap.get(recipe.id) }))
      .filter((pair): pair is { recipe: (typeof pair)['recipe']; catalogEntry: CatalogEntry } =>
        Boolean(pair.catalogEntry)
      );
  }, [entry, recipeCatalogMap]);

  if (!entry) return null;

  const activeIndex = list ? list.findIndex(item => item.id === entry.id) : -1;
  const ingredientAEntry = entry.ingredientA ? ingredientCatalogMap.get(entry.ingredientA) : undefined;
  const ingredientBEntries = (entry.ingredientBOptions || [])
    .map(name => ({ name, catalogEntry: ingredientCatalogMap.get(name) }))
    .filter((item): item is { name: string; catalogEntry: CatalogEntry } => Boolean(item.catalogEntry));

  return (
    <div
      className="detail-backdrop"
      role="presentation"
      onClick={event => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section ref={modalRef} className="entry-detail" role="dialog" aria-modal="true" aria-labelledby="entry-title">
        <button type="button" className="detail-close" aria-label="Fermer la fiche" onClick={onClose}>
          <X size={19} />
        </button>

        <OriginalArtwork entry={entry} />
        <span className="catalog-kind">{getHeaderLabel(entry)}</span>
        <h2 id="entry-title">{entry.name}</h2>
        <p>{entry.summary}</p>

        {entry.triCost !== undefined && (
          <div className="tri-panel">
            <div className="tri-panel-head">
              <span className="eyebrow">COÛT EN ÉNERGIE TRI</span>
              <span className="tri-panel-cost">
                <span className="tri-triangles" aria-hidden="true">
                  {renderTriTriangles(entry.triCost)}
                </span>
                <b>
                  {entry.triCost} {entry.triCost > 1 ? 'triangles' : 'triangle'} Tri
                </b>
              </span>
            </div>
            {entry.echoType === 'monstre' && entry.triCost >= 3 && (
              <small>Coût initial ; peut diminuer de 1 triangle en progressant avec Tri.</small>
            )}
          </div>
        )}

        {entry.kind === 'recipe' && (
          <>
            <div className="info-box">
              <span className="eyebrow">EFFETS &amp; DURÉE</span>
              <p>
                <b>{entry.effectText}</b>
              </p>
              <div className="info-meta-pills">
                <span>{entry.durationMinutes ? `Durée : ${entry.durationMinutes} min` : 'Effet instantané'}</span>
                {entry.salePriceRupees !== undefined && <span>Vente : {entry.salePriceRupees} rubis</span>}
              </div>
            </div>

            <div className="linked-section">
              <h3>Ingrédients nécessaires</h3>

              {ingredientAEntry && (
                <div className="linked-group">
                  <span className="eyebrow">INGRÉDIENT 1</span>
                  <button
                    type="button"
                    className="linked-item-btn"
                    onClick={() => onSelectEntry(ingredientAEntry)}
                  >
                    <OriginalArtwork entry={ingredientAEntry} compact />
                    <span className="linked-item-copy">
                      <b>{ingredientAEntry.name}</b>
                      <small>{ingredientAEntry.effectText}</small>
                    </span>
                    <ChevronRight size={16} />
                  </button>
                </div>
              )}

              {ingredientBEntries.length > 0 && (
                <div className="linked-group">
                  <span className="eyebrow">
                    {ingredientBEntries.length > 1 ? 'INGRÉDIENT 2 (AU CHOIX)' : 'INGRÉDIENT 2'}
                  </span>
                  <div className="linked-list">
                    {ingredientBEntries.map(({ name, catalogEntry }) => (
                      <button
                        type="button"
                        key={name}
                        className="linked-item-btn"
                        onClick={() => onSelectEntry(catalogEntry)}
                      >
                        <OriginalArtwork entry={catalogEntry} compact />
                        <span className="linked-item-copy">
                          <b>{catalogEntry.name}</b>
                          <small>{catalogEntry.effectText}</small>
                        </span>
                        <ChevronRight size={16} />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {entry.condition && (
              <div className="info-box">
                <span className="eyebrow">MÉTHODE DE FABRICATION</span>
                <p>{entry.condition}</p>
              </div>
            )}
          </>
        )}

        {entry.kind === 'ingredient' && (
          <>
            {entry.effectText && (
              <div className="info-box">
                <span className="eyebrow">EFFET EN CUISINE</span>
                <p>{entry.effectText}</p>
              </div>
            )}

            {entry.condition && (
              <div className="info-box">
                <span className="eyebrow">OBTENTION</span>
                <p>{entry.condition}</p>
              </div>
            )}

            <div className="linked-section">
              <h3>Utilisé dans {linkedRecipes.length} recettes</h3>
              <div className="linked-list">
                {linkedRecipes.map(({ recipe, catalogEntry }) => (
                  <button
                    type="button"
                    key={recipe.id}
                    className="linked-recipe-row"
                    onClick={() => onSelectEntry(catalogEntry)}
                  >
                    <span className="linked-recipe-no">#{String(recipe.number).padStart(2, '0')}</span>
                    <span className="linked-item-copy">
                      <b>{recipe.name}</b>
                      <small>{recipe.effect}</small>
                    </span>
                    {obtained.has(recipe.id) && (
                      <span className="linked-done" aria-label="Recette découverte">
                        <Check size={13} />
                      </span>
                    )}
                    <ChevronRight size={16} />
                  </button>
                ))}
              </div>
            </div>
          </>
        )}

        {(entry.kind === 'accessory' || entry.kind === 'equipment') && (
          <>
            {entry.effectText && (
              <div className="info-box">
                <span className="eyebrow">EFFET &amp; BONUS</span>
                <p>{entry.effectText}</p>
              </div>
            )}
            {entry.condition && (
              <div className="info-box">
                <span className="eyebrow">CONDITIONS D’OBTENTION</span>
                <p>{entry.condition}</p>
              </div>
            )}
          </>
        )}

        {entry.kind === 'automaton' && (
          <>
            {entry.effectText && (
              <div className="info-box">
                <span className="eyebrow">EFFET MÉCANIQUE</span>
                <p>{entry.effectText}</p>
              </div>
            )}
            {entry.condition && (
              <div className="info-box">
                <span className="eyebrow">FABRICATION CHEZ IGOR</span>
                <p>{entry.condition}</p>
              </div>
            )}
            {requiredEchoEntries.length > 0 && (
              <div className="linked-section">
                <h3>Échos requis pour l’inspiration</h3>
                <div className="linked-list">
                  {requiredEchoEntries.map(echoItem => (
                    <button
                      type="button"
                      key={echoItem.id}
                      className="linked-item-btn"
                      onClick={() => onSelectEntry(echoItem)}
                    >
                      <OriginalArtwork entry={echoItem} compact />
                      <span className="linked-item-copy">
                        <b>{echoItem.name}</b>
                        <small>{echoItem.locations[0]?.region || echoItem.summary}</small>
                      </span>
                      {obtained.has(echoItem.id) && (
                        <span className="linked-done" aria-label="Écho obtenu">
                          <Check size={13} />
                        </span>
                      )}
                      <ChevronRight size={16} />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </>
        )}

        {entry.kind === 'echo' && entry.function && (
          <div className="entry-function">
            <span className="eyebrow">CAPACITÉS &amp; UTILITÉ</span>
            <p>{entry.function}</p>
          </div>
        )}

        <div className="detail-data">
          {entry.kind === 'echo' && entry.number !== undefined && (
            <>
              <span>N° du carnet</span>
              <b>{entry.number} / 127</b>
            </>
          )}
          {entry.number !== undefined && entry.kind === 'accessory' && (
            <>
              <span>N° accessoire</span>
              <b>{entry.number} / 28</b>
            </>
          )}
          {entry.echoType && (
            <>
              <span>Type</span>
              <b>{entry.echoType === 'objet' ? 'Objet' : 'Monstre'}</b>
            </>
          )}
          {entry.triCost !== undefined && (
            <>
              <span>Coût Tri</span>
              <b>{entry.triCost} ▲</b>
            </>
          )}
          {entry.locations[0]?.region && (
            <>
              <span>Région principale</span>
              <b>{entry.locations[0].region}</b>
            </>
          )}
          <span>Catégorie</span>
          <b>{kindLabel(entry.kind)}</b>
          <span>Nom vérifié en jeu</span>
          <b>{entry.nameVerifiedInGame ? 'Oui' : 'Non'}</b>
          <span>Visuel</span>
          <b>{entry.image.kind === 'asset' ? 'Icône du jeu (© Nintendo)' : 'Pictogramme original'}</b>
        </div>

        {entry.locations.length > 0 && (
          <>
            <h3>Localisation</h3>
            {entry.locations.map(location => (
              <article className="location-card" key={location.id}>
                <b>{location.region}</b>
                <p>{location.description}</p>
                <small>Indication régionale · coordonnées non vérifiées en jeu</small>
              </article>
            ))}
          </>
        )}

        <div className="detail-actions">
          <button type="button" className="primary-action" onClick={() => onToggle(entry.id)}>
            {obtained.has(entry.id) ? (
              <>
                <Check size={16} /> Obtenu
              </>
            ) : (
              'Marquer comme obtenu'
            )}
          </button>
          <button
            type="button"
            className={`secondary-action ${favorites.has(entry.id) ? 'chosen' : ''}`}
            onClick={() => onFavorite(entry.id)}
          >
            <Heart size={16} /> Favori
          </button>
          {entry.locations.length > 0 && (
            <button
              type="button"
              className="secondary-action"
              onClick={() => {
                onLocate(entry);
                onClose();
              }}
            >
              <MapPin size={16} /> Voir sur la carte
            </button>
          )}
        </div>

        {list && activeIndex >= 0 && list.length > 1 && (
          <div className="detail-nav" aria-label="Navigation entre les fiches">
            <button
              type="button"
              disabled={activeIndex === 0}
              onClick={() => onSelectEntry(list[activeIndex - 1])}
            >
              <ChevronLeft size={16} /> Précédent
            </button>
            <span>
              {activeIndex + 1} / {list.length}
            </span>
            <button
              type="button"
              disabled={activeIndex === list.length - 1}
              onClick={() => onSelectEntry(list[activeIndex + 1])}
            >
              Suivant <ChevronRight size={16} />
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
