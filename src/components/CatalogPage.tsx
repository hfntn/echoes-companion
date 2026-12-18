import { useEffect, useMemo, useState } from 'react';
import { Check, RotateCcw, Search, Sparkles, X } from 'lucide-react';
import { catalog, catalogCoverage, mapFilterOptions, type CatalogEntry, type CatalogKind } from '../catalog';
import type { EchoSubtype } from '../echoData';
import { greatFairySlotsNote, type AccessoryCategory, type EquipmentSubtype } from '../gearData';
import type { Save } from '../db';
import { matchesSearch } from '../searchUtils';
import EntryDetailModal from './EntryDetailModal';
import OriginalArtwork from './OriginalArtwork';

type Props = {
  save: Save;
  onToggle: (id: string) => void;
  onFavorite: (id: string) => void;
  onLocate: (entry: CatalogEntry) => void;
  focusId: string | null;
  onFocusHandled: () => void;
  presetKind?: 'all' | CatalogKind | null;
  onPresetHandled?: () => void;
};

type StatusFilter = 'all' | 'missing' | 'obtained' | 'favorites';
type TriFilter = 'all' | 1 | 2 | 3 | 4 | '5+';
type SortBy = 'number' | 'name' | 'tri';

const CATALOG_FILTER_IDS = new Set<CatalogKind>([
  'echo',
  'recipe',
  'ingredient',
  'accessory',
  'equipment',
  'automaton'
]);

const filters: Array<{ id: 'all' | CatalogKind; label: string }> = [
  { id: 'all', label: 'Tout' },
  ...mapFilterOptions
    .filter(item => CATALOG_FILTER_IDS.has(item.id))
    .map(item => ({ id: item.id, label: item.label }))
];

const kindLabel = (kind: CatalogKind) => mapFilterOptions.find(item => item.id === kind)?.label || kind;

const statusOptions: Array<{ id: StatusFilter; label: string }> = [
  { id: 'all', label: 'Tous' },
  { id: 'missing', label: 'À trouver' },
  { id: 'obtained', label: 'Obtenus' },
  { id: 'favorites', label: 'Favoris' }
];

const triOptions: Array<{ id: TriFilter; label: string }> = [
  { id: 'all', label: 'Tout coût' },
  { id: 1, label: '▲ 1' },
  { id: 2, label: '▲ 2' },
  { id: 3, label: '▲ 3' },
  { id: 4, label: '▲ 4' },
  { id: '5+', label: '▲ 5–6' }
];

const sortOptions: Array<{ id: SortBy; label: string }> = [
  { id: 'number', label: 'N° carnet' },
  { id: 'name', label: 'A–Z' },
  { id: 'tri', label: 'Coût Tri' }
];

function renderTriTriangles(cost: number): string {
  return '▲'.repeat(Math.max(1, cost));
}

function categoryBadgeText(kind: CatalogKind): string | null {
  if (kind === 'echo') return `${catalogCoverage.registeredEchoes}/${catalogCoverage.expectedEchoes}`;
  if (kind === 'recipe') return String(catalogCoverage.registeredRecipes);
  if (kind === 'ingredient') return String(catalogCoverage.registeredIngredients);
  if (kind === 'accessory') return String(catalogCoverage.registeredAccessories);
  if (kind === 'equipment') return String(catalogCoverage.registeredEquipments);
  if (kind === 'automaton') return String(catalogCoverage.registeredAutomatons);
  return null;
}

export default function CatalogPage({
  save,
  onToggle,
  onFavorite,
  onLocate,
  focusId,
  onFocusHandled,
  presetKind,
  onPresetHandled
}: Props) {
  const [query, setQuery] = useState('');
  const [kind, setKind] = useState<'all' | CatalogKind>('all');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [echoSubtype, setEchoSubtype] = useState<'all' | EchoSubtype>('all');
  const [triFilter, setTriFilter] = useState<TriFilter>('all');
  const [accessoryGroup, setAccessoryGroup] = useState<'all' | AccessoryCategory>('all');
  const [equipmentSubtype, setEquipmentSubtype] = useState<'all' | EquipmentSubtype>('all');
  const [sortBy, setSortBy] = useState<SortBy>('number');
  const [active, setActive] = useState<CatalogEntry | null>(null);

  useEffect(() => {
    if (!presetKind) return;
    setKind(presetKind);
    setStatusFilter('all');
    setEchoSubtype('all');
    setTriFilter('all');
    setAccessoryGroup('all');
    setEquipmentSubtype('all');
    setSortBy('number');
    onPresetHandled?.();
  }, [presetKind, onPresetHandled]);

  useEffect(() => {
    if (!focusId) return;
    setActive(catalog.find(entry => entry.id === focusId) || null);
    onFocusHandled();
  }, [focusId, onFocusHandled]);

  const obtained = useMemo(() => new Set(save.checked), [save.checked]);
  const favorites = useMemo(() => new Set(save.favorites), [save.favorites]);

  const visible = useMemo(() => {
    const filtered = catalog.filter(entry => {
      if (kind !== 'all' && entry.kind !== kind) return false;
      if (statusFilter === 'missing' && obtained.has(entry.id)) return false;
      if (statusFilter === 'obtained' && !obtained.has(entry.id)) return false;
      if (statusFilter === 'favorites' && !favorites.has(entry.id)) return false;

      if (kind === 'echo') {
        if (echoSubtype !== 'all' && entry.echoType !== echoSubtype) return false;
        if (triFilter === '5+' && (entry.triCost ?? 0) < 5) return false;
        if (typeof triFilter === 'number' && entry.triCost !== triFilter) return false;
      }

      if (kind === 'accessory' && accessoryGroup !== 'all' && entry.accessoryGroup !== accessoryGroup) {
        return false;
      }

      if (kind === 'equipment' && equipmentSubtype !== 'all' && entry.equipmentType !== equipmentSubtype) {
        return false;
      }

      if (!query.trim()) return true;
      const numberTag = entry.number !== undefined ? `#${String(entry.number).padStart(3, '0')} ${entry.number}` : '';
      const haystack = `${numberTag} ${entry.name} ${entry.summary} ${entry.function || ''} ${entry.effectText || ''} ${entry.condition || ''} ${entry.locations.map(location => `${location.region} ${location.description}`).join(' ')}`;
      return matchesSearch(haystack, query);
    });

    if (sortBy === 'name') {
      return [...filtered].sort((a, b) => a.name.localeCompare(b.name, 'fr'));
    }
    if (sortBy === 'tri') {
      return [...filtered].sort(
        (a, b) => (a.triCost ?? 99) - (b.triCost ?? 99) || (a.number ?? 9999) - (b.number ?? 9999)
      );
    }
    return filtered;
  }, [kind, statusFilter, echoSubtype, triFilter, accessoryGroup, equipmentSubtype, sortBy, query, obtained, favorites]);

  const hasActiveFilters =
    query.trim() !== '' ||
    statusFilter !== 'all' ||
    (kind === 'echo' && (echoSubtype !== 'all' || triFilter !== 'all' || sortBy !== 'number')) ||
    (kind === 'accessory' && accessoryGroup !== 'all') ||
    (kind === 'equipment' && equipmentSubtype !== 'all');

  function resetSubfilters() {
    setQuery('');
    setStatusFilter('all');
    setEchoSubtype('all');
    setTriFilter('all');
    setAccessoryGroup('all');
    setEquipmentSubtype('all');
    setSortBy('number');
  }

  return (
    <>
      <div className="catalog-coverage">
        <div className="coverage-number">
          <b>
            {catalogCoverage.registeredEchoes}/{catalogCoverage.expectedEchoes}
          </b>
          <span>échos saisis</span>
        </div>
        <div className="coverage-number">
          <b>{catalogCoverage.registeredRecipes}/69</b>
          <span>recettes saisies</span>
        </div>
        <div className="coverage-number">
          <b>{catalogCoverage.registeredIngredients}/16</b>
          <span>ingrédients saisis</span>
        </div>
        <div className="coverage-number">
          <b>{catalogCoverage.registeredAccessories + catalogCoverage.registeredEquipments}</b>
          <span>accessoires &amp; équip.</span>
        </div>
      </div>

      <div className="banner note-banner catalog-disclaimer">
        <Search size={18} />
        <p>
          <b>Données issues de guides, à recouper dans le jeu</b>
          <br />
          Les échos, recettes, ingrédients, accessoires et équipements sont sourcés mais restent à valider en jeu. Les
          icônes du jeu proviennent de Zelda Wiki (© Nintendo), complétées par des pictogrammes originaux.
        </p>
      </div>

      <div className="searchbox">
        <Search size={17} />
        <input
          aria-label="Rechercher une fiche"
          placeholder="Nom, effet, capacité, n° ou région…"
          value={query}
          onChange={event => setQuery(event.target.value)}
        />
        {query && (
          <button
            type="button"
            className="search-clear"
            aria-label="Effacer la recherche"
            onClick={() => setQuery('')}
          >
            <X size={16} />
          </button>
        )}
      </div>

      <div className="catalog-filters" aria-label="Filtres de l’encyclopédie">
        {filters.map(option => {
          const badge = option.id === 'all' ? String(catalogCoverage.registeredEntries) : categoryBadgeText(option.id);
          return (
            <button
              type="button"
              key={option.id}
              className={kind === option.id ? 'active' : ''}
              onClick={() => setKind(option.id)}
            >
              {option.label}
              {badge && <small>{badge}</small>}
            </button>
          );
        })}
      </div>

      <div className="echo-subfilters" aria-label="Filtres avancés">
        <div className="subfilter-row">
          {statusOptions.map(option => (
            <button
              type="button"
              key={option.id}
              className={statusFilter === option.id ? 'active' : ''}
              onClick={() => setStatusFilter(option.id)}
            >
              {option.label}
            </button>
          ))}
        </div>

        {kind === 'echo' && (
          <>
            <div className="subfilter-row">
              <button
                type="button"
                className={echoSubtype === 'all' ? 'active' : ''}
                onClick={() => setEchoSubtype('all')}
              >
                Tous ({catalogCoverage.registeredEchoes})
              </button>
              <button
                type="button"
                className={echoSubtype === 'objet' ? 'active' : ''}
                onClick={() => setEchoSubtype('objet')}
              >
                Objets ({catalogCoverage.registeredObjectEchoes})
              </button>
              <button
                type="button"
                className={echoSubtype === 'monstre' ? 'active' : ''}
                onClick={() => setEchoSubtype('monstre')}
              >
                Monstres ({catalogCoverage.registeredMonsterEchoes})
              </button>
            </div>

            <div className="subfilter-row">
              {triOptions.map(option => (
                <button
                  type="button"
                  key={String(option.id)}
                  className={triFilter === option.id ? 'active' : ''}
                  onClick={() => setTriFilter(option.id)}
                >
                  {option.label}
                </button>
              ))}
            </div>

            <div className="subfilter-row">
              <span className="subfilter-label">Tri :</span>
              {sortOptions.map(option => (
                <button
                  type="button"
                  key={option.id}
                  className={sortBy === option.id ? 'active' : ''}
                  onClick={() => setSortBy(option.id)}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </>
        )}

        {kind === 'accessory' && (
          <>
            <div className="subfilter-row">
              <button
                type="button"
                className={accessoryGroup === 'all' ? 'active' : ''}
                onClick={() => setAccessoryGroup('all')}
              >
                Tous (28)
              </button>
              <button
                type="button"
                className={accessoryGroup === 'exploration' ? 'active' : ''}
                onClick={() => setAccessoryGroup('exploration')}
              >
                Exploration (10)
              </button>
              <button
                type="button"
                className={accessoryGroup === 'combat' ? 'active' : ''}
                onClick={() => setAccessoryGroup('combat')}
              >
                Combat &amp; Énergie (10)
              </button>
              <button
                type="button"
                className={accessoryGroup === 'butin' ? 'active' : ''}
                onClick={() => setAccessoryGroup('butin')}
              >
                Butin &amp; Fées (8)
              </button>
            </div>
            <div className="banner note-banner fairy-tip">
              <Sparkles size={17} />
              <p>{greatFairySlotsNote}</p>
            </div>
          </>
        )}

        {kind === 'equipment' && (
          <div className="subfilter-row">
            <button
              type="button"
              className={equipmentSubtype === 'all' ? 'active' : ''}
              onClick={() => setEquipmentSubtype('all')}
            >
              Tout (15)
            </button>
            <button
              type="button"
              className={equipmentSubtype === 'tenue' ? 'active' : ''}
              onClick={() => setEquipmentSubtype('tenue')}
            >
              Tenues en jeu (8)
            </button>
            <button
              type="button"
              className={equipmentSubtype === 'amiibo' ? 'active' : ''}
              onClick={() => setEquipmentSubtype('amiibo')}
            >
              Tenues amiibo (3)
            </button>
            <button
              type="button"
              className={equipmentSubtype === 'arme' ? 'active' : ''}
              onClick={() => setEquipmentSubtype('arme')}
            >
              Armes &amp; Sceptre (4)
            </button>
          </div>
        )}
      </div>

      {visible.length ? (
        <div className="catalog-grid">
          {visible.map(entry => {
            const location = entry.locations[0];
            const isEcho = entry.kind === 'echo';
            return (
              <button
                type="button"
                className={`catalog-card ${obtained.has(entry.id) ? 'is-obtained' : ''}`}
                key={entry.id}
                onClick={() => setActive(entry)}
              >
                <OriginalArtwork entry={entry} />
                {isEcho && entry.triCost !== undefined && (
                  <span className="tri-badge" aria-label={`Coût Tri : ${entry.triCost}`}>
                    {renderTriTriangles(entry.triCost)}
                  </span>
                )}
                <span className="catalog-card-copy">
                  <span className="catalog-kind">
                    {isEcho && entry.number !== undefined
                      ? `#${String(entry.number).padStart(3, '0')} · ${entry.echoType === 'monstre' ? 'MONSTRE' : 'OBJET'}`
                      : `${kindLabel(entry.kind).toLocaleUpperCase('fr')} · À VÉRIFIER`}
                  </span>
                  <b>{entry.name}</b>
                  <small>{location?.region || entry.summary}</small>
                </span>
                <span className={`catalog-status ${obtained.has(entry.id) ? 'complete' : ''}`}>
                  {obtained.has(entry.id) ? <Check size={14} /> : <span>À trouver</span>}
                </span>
              </button>
            );
          })}
        </div>
      ) : (
        <div className="empty-catalog card">
          <b>Aucune fiche dans ce filtre</b>
          <p>
            {hasActiveFilters
              ? 'Aucun élément ne correspond aux critères sélectionnés.'
              : 'Les données de cette catégorie seront ajoutées après vérification.'}
          </p>
          {hasActiveFilters && (
            <button type="button" className="reset-filters-btn" onClick={resetSubfilters}>
              <RotateCcw size={15} /> Réinitialiser les filtres
            </button>
          )}
        </div>
      )}

      <p className="catalog-total">
        Affichage : {visible.length} fiche{visible.length > 1 ? 's' : ''} · {catalogCoverage.registeredEchoes}/
        {catalogCoverage.expectedEchoes} échos, {catalogCoverage.registeredRecipes} recettes,{' '}
        {catalogCoverage.registeredIngredients} ingrédients, {catalogCoverage.registeredAccessories} accessoires,{' '}
        {catalogCoverage.registeredEquipments} équipements et {catalogCoverage.registeredAutomatons} automates saisis.
      </p>

      <EntryDetailModal
        entry={active}
        list={visible}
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
