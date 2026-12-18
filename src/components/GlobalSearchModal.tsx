import { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  Check,
  Compass,
  EyeOff,
  Gem,
  Heart,
  MapPin,
  Search,
  Sparkles,
  Stamp,
  X
} from 'lucide-react';
import { catalog, type CatalogEntry } from '../catalog';
import type { Save } from '../db';
import { SIDE_QUESTS, STORY_CHAPTERS, type SideQuestRecord, type StoryChapterRecord } from '../guideData';
import { COLLECTIBLE_META, MAP_COLLECTIBLES, type MapCollectible } from '../mapCollectibles';
import { MAP_POIS, POI_META, type MapPoi } from '../mapData';
import { normalizeSearch, scoreSearchMatch, tokenizeQuery } from '../searchUtils';
import OriginalArtwork from './OriginalArtwork';

export type SearchGroup = 'all' | 'echoes' | 'recipes' | 'gear' | 'guide' | 'map';

type IndexedItem = {
  itemKey: string;
  id: string;
  group: Exclude<SearchGroup, 'all'>;
  badge: string;
  title: string;
  subtitle: string;
  keywords: string;
  canLocateOnMap: boolean;
  payload:
    | { type: 'catalog'; entry: CatalogEntry }
    | { type: 'quest'; quest: SideQuestRecord }
    | { type: 'chapter'; chapter: StoryChapterRecord }
    | { type: 'poi'; poi: MapPoi }
    | { type: 'collectible'; collectible: MapCollectible };
};

type Props = {
  open: boolean;
  save: Save;
  onClose: () => void;
  onToggle: (id: string) => void;
  onOpenCatalogEntry: (entry: CatalogEntry) => void;
  onOpenRecipeEntry: (entry: CatalogEntry) => void;
  onLocateEntryOnMap: (entry: CatalogEntry) => void;
  onOpenQuestInGuide: (questId: string) => void;
  onOpenChapterInGuide: (chapterId: string) => void;
  onLocatePoiOnMap: (poi: MapPoi) => void;
  onLocateCollectibleOnMap: (collectible: MapCollectible) => void;
};

const GROUP_OPTIONS: Array<{ id: SearchGroup; label: string }> = [
  { id: 'all', label: 'Tout' },
  { id: 'echoes', label: 'Échos (127)' },
  { id: 'recipes', label: 'Recettes & Ingr. (85)' },
  { id: 'gear', label: 'Équipement (49)' },
  { id: 'guide', label: 'Quêtes & Guide (59)' },
  { id: 'map', label: 'Carte 100 % (231)' }
];

const MAX_RESULTS = 40;
const MAX_EMPTY_SUGGESTIONS = 30;

function formatCatalogBadge(entry: CatalogEntry): string {
  if (entry.kind === 'echo') {
    const num = entry.number !== undefined ? `#${String(entry.number).padStart(3, '0')}` : '';
    const tri = entry.triCost !== undefined ? ` · ▲ ${entry.triCost}` : '';
    return `Écho ${num}${tri}`.trim();
  }
  if (entry.kind === 'recipe') {
    const num = entry.number !== undefined ? `#${String(entry.number).padStart(2, '0')}` : '';
    const cat = entry.recipeCategory === 'potion' ? 'Potion' : 'Smoothie';
    return `Recette ${num} · ${cat}`.trim();
  }
  if (entry.kind === 'ingredient') {
    return `Ingrédient · ${entry.soldInShop ? 'Boutique' : 'Hors boutique'}`;
  }
  if (entry.kind === 'accessory') {
    return 'Accessoire';
  }
  if (entry.kind === 'equipment') {
    return entry.equipmentType === 'arme' ? 'Équipement' : 'Tenue';
  }
  return `Automate d’Igor #${entry.number ?? ''}`.trim();
}

function catalogGroup(entry: CatalogEntry): Exclude<SearchGroup, 'all'> {
  if (entry.kind === 'echo') return 'echoes';
  if (entry.kind === 'recipe' || entry.kind === 'ingredient') return 'recipes';
  return 'gear';
}

function poiIconSrc(poi: MapPoi): string | null {
  if (poi.poiKind === 'fairy') return './images/map/great-fairy.png';
  if (poi.poiKind === 'smoothie') return './images/map/smoothie-shop.png';
  if (poi.poiKind === 'lueburry') return './images/map/lueburry-house.png';
  if (poi.poiKind === 'dampe') return './images/map/dampe-studio.png';
  if (poi.poiKind === 'waypoint') return './images/map/waypoint.png';
  return null;
}

function ItemThumb({ item }: { item: IndexedItem }) {
  if (item.payload.type === 'catalog') {
    return <OriginalArtwork entry={item.payload.entry} compact />;
  }
  if (item.payload.type === 'collectible') {
    const c = item.payload.collectible;
    if (c.kind === 'heart') {
      return (
        <span className="gsearch-thumb is-art">
          <img src="./images/map/heart-piece.png" alt="" />
        </span>
      );
    }
    if (c.kind === 'crystal') {
      return (
        <span className="gsearch-thumb is-art">
          <img src="./images/map/might-crystal.png" alt="" />
        </span>
      );
    }
    if (c.kind === 'bottle') {
      return (
        <span className="gsearch-thumb is-art">
          <img src="./images/bottles/fairy-bottle.png" alt="" />
        </span>
      );
    }
    return (
      <span className="gsearch-thumb is-stamp">
        <Stamp size={20} />
      </span>
    );
  }
  if (item.payload.type === 'poi') {
    const src = poiIconSrc(item.payload.poi);
    if (src) {
      return (
        <span className="gsearch-thumb is-art">
          <img src={src} alt="" />
        </span>
      );
    }
    return (
      <span className="gsearch-thumb is-poi">
        <MapPin size={20} />
      </span>
    );
  }
  if (item.payload.type === 'quest') {
    return (
      <span className="gsearch-thumb is-quest">
        <BookOpen size={20} />
      </span>
    );
  }
  return (
    <span className="gsearch-thumb is-chapter">
      <Compass size={20} />
    </span>
  );
}

export default function GlobalSearchModal({
  open,
  save,
  onClose,
  onToggle,
  onOpenCatalogEntry,
  onOpenRecipeEntry,
  onLocateEntryOnMap,
  onOpenQuestInGuide,
  onOpenChapterInGuide,
  onLocatePoiOnMap,
  onLocateCollectibleOnMap
}: Props) {
  const [query, setQuery] = useState('');
  const [group, setGroup] = useState<SearchGroup>('all');
  const [onlyMissing, setOnlyMissing] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const obtained = useMemo(() => new Set(save.checked), [save.checked]);
  const favorites = useMemo(() => new Set(save.favorites), [save.favorites]);

  const questCollectibleMap = useMemo(() => {
    const map = new Map<string, MapCollectible>();
    for (const item of MAP_COLLECTIBLES) {
      if (item.kind === 'quest') map.set(item.id, item);
    }
    return map;
  }, []);

  const poiById = useMemo(() => {
    const map = new Map<string, MapPoi>();
    for (const poi of MAP_POIS) map.set(poi.id, poi);
    return map;
  }, []);

  const searchIndex = useMemo<IndexedItem[]>(() => {
    const items: IndexedItem[] = [];

    for (const entry of catalog) {
      const numberTag = entry.number !== undefined ? `#${entry.number} ${String(entry.number).padStart(3, '0')}` : '';
      const locationText = entry.locations.map(loc => `${loc.region} ${loc.description}`).join(' ');
      const firstLoc = entry.locations[0];
      items.push({
        itemKey: `cat:${entry.id}`,
        id: entry.id,
        group: catalogGroup(entry),
        badge: formatCatalogBadge(entry),
        title: entry.name,
        subtitle: entry.effectText || (firstLoc ? `${firstLoc.region} · ${firstLoc.description}` : entry.summary),
        keywords: `${numberTag} ${entry.summary} ${entry.function || ''} ${entry.effectText || ''} ${entry.condition || ''} ${locationText}`,
        canLocateOnMap: entry.locations.length > 0,
        payload: { type: 'catalog', entry }
      });
    }

    for (const quest of SIDE_QUESTS) {
      items.push({
        itemKey: `quest:${quest.id}`,
        id: quest.id,
        group: 'guide',
        badge: `Quête #${String(quest.number).padStart(2, '0')} · ${quest.region}`,
        title: quest.name,
        subtitle: `${quest.place} · Récompense : ${quest.reward}`,
        keywords: `quete secondaire ${quest.number} ${quest.region} ${quest.place} ${quest.giver} ${quest.prerequisite} ${quest.steps} ${quest.reward}`,
        canLocateOnMap: questCollectibleMap.has(quest.id),
        payload: { type: 'quest', quest }
      });
    }

    for (const chapter of STORY_CHAPTERS) {
      items.push({
        itemKey: `chapter:${chapter.id}`,
        id: chapter.id,
        group: 'guide',
        badge: `Chapitre ${chapter.step} · ${chapter.name}`,
        title: chapter.title,
        subtitle: chapter.dungeonName ? `${chapter.dungeonName} · Boss : ${chapter.bossName}` : `Boss : ${chapter.bossName}`,
        keywords: `chapitre ${chapter.step} ${chapter.name} ${chapter.summary} ${chapter.dungeonName || ''} ${chapter.bossName} ${chapter.keySteps.join(' ')}`,
        canLocateOnMap: Boolean(chapter.dungeonId && poiById.has(chapter.dungeonId)),
        payload: { type: 'chapter', chapter }
      });
    }

    for (const poi of MAP_POIS) {
      const label = POI_META.find(m => m.id === poi.poiKind)?.label || poi.poiKind;
      items.push({
        itemKey: `poi:${poi.id}`,
        id: poi.id,
        group: 'map',
        badge: `${label} · ${poi.region}`,
        title: poi.name,
        subtitle: poi.description,
        keywords: `${label} ${poi.region} ${poi.description}`,
        canLocateOnMap: true,
        payload: { type: 'poi', poi }
      });
    }

    for (const col of MAP_COLLECTIBLES) {
      if (col.kind === 'quest') continue;
      const metaLabel = COLLECTIBLE_META.find(m => m.id === col.kind)?.label || col.kind;
      const badgeDetail =
        col.kind === 'crystal' && col.amount > 1
          ? `Cristal (+${col.amount}) · ${col.region}`
          : `${metaLabel} #${col.number} · ${col.region}`;
      items.push({
        itemKey: `col:${col.id}`,
        id: col.id,
        group: 'map',
        badge: badgeDetail,
        title: col.name,
        subtitle: col.place ? `${col.place} — ${col.description}` : col.description,
        keywords: `${metaLabel} ${col.number} ${col.region} ${col.place || ''} ${col.giver || ''} ${col.reward || ''} ${col.description}`,
        canLocateOnMap: true,
        payload: { type: 'collectible', collectible: col }
      });
    }

    return items;
  }, [questCollectibleMap, poiById]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 30);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.clearTimeout(timer);
    };
  }, [open]);

  const { visibleItems, totalCount } = useMemo(() => {
    const tokens = tokenizeQuery(query);
    const rawNorm = normalizeSearch(query);

    const pool = searchIndex.filter(item => {
      if (group !== 'all' && item.group !== group) return false;
      if (onlyMissing && obtained.has(item.id)) return false;
      return true;
    });

    if (tokens.length === 0) {
      const sortedEmpty = [...pool].sort((a, b) => {
        const aFav = favorites.has(a.id) ? 1 : 0;
        const bFav = favorites.has(b.id) ? 1 : 0;
        if (aFav !== bFav) return bFav - aFav;
        const aDone = obtained.has(a.id) ? 1 : 0;
        const bDone = obtained.has(b.id) ? 1 : 0;
        return aDone - bDone;
      });
      return {
        visibleItems: sortedEmpty.slice(0, MAX_EMPTY_SUGGESTIONS),
        totalCount: pool.length
      };
    }

    const scored: Array<{ item: IndexedItem; score: number }> = [];
    for (const item of pool) {
      const score = scoreSearchMatch(
        { title: item.title, subtitle: `${item.badge} ${item.subtitle}`, keywords: item.keywords },
        tokens,
        rawNorm
      );
      if (score > 0) {
        scored.push({
          item,
          score: score + (favorites.has(item.id) ? 18 : 0) + (!obtained.has(item.id) ? 4 : 0)
        });
      }
    }

    scored.sort((a, b) => b.score - a.score || a.item.title.localeCompare(b.item.title, 'fr'));
    return {
      visibleItems: scored.slice(0, MAX_RESULTS).map(s => s.item),
      totalCount: scored.length
    };
  }, [searchIndex, query, group, onlyMissing, obtained, favorites]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, group, onlyMissing, open]);

  if (!open) return null;

  const openPrimary = (item: IndexedItem) => {
    const p = item.payload;
    if (p.type === 'catalog') {
      if (p.entry.kind === 'recipe' || p.entry.kind === 'ingredient') {
        onOpenRecipeEntry(p.entry);
      } else {
        onOpenCatalogEntry(p.entry);
      }
    } else if (p.type === 'quest') {
      onOpenQuestInGuide(p.quest.id);
    } else if (p.type === 'chapter') {
      onOpenChapterInGuide(p.chapter.id);
    } else if (p.type === 'poi') {
      onLocatePoiOnMap(p.poi);
    } else {
      onLocateCollectibleOnMap(p.collectible);
    }
    onClose();
  };

  const openOnMap = (item: IndexedItem) => {
    const p = item.payload;
    if (p.type === 'catalog') {
      onLocateEntryOnMap(p.entry);
    } else if (p.type === 'quest') {
      const questPin = questCollectibleMap.get(p.quest.id);
      if (questPin) onLocateCollectibleOnMap(questPin);
    } else if (p.type === 'chapter') {
      const dungeonPoi = p.chapter.dungeonId ? poiById.get(p.chapter.dungeonId) : undefined;
      if (dungeonPoi) onLocatePoiOnMap(dungeonPoi);
    } else if (p.type === 'poi') {
      onLocatePoiOnMap(p.poi);
    } else {
      onLocateCollectibleOnMap(p.collectible);
    }
    onClose();
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      onClose();
      return;
    }
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex(idx => (visibleItems.length > 0 ? Math.min(visibleItems.length - 1, idx + 1) : 0));
      return;
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex(idx => Math.max(0, idx - 1));
      return;
    }
    if (event.key === 'Enter' && visibleItems[activeIndex]) {
      const target = event.target as HTMLElement;
      if (target.tagName === 'INPUT') {
        event.preventDefault();
        openPrimary(visibleItems[activeIndex]);
      }
    }
  };

  const hasQuery = query.trim().length > 0;

  return (
    <div
      className="gsearch-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Recherche globale dans Echoes Companion"
      onClick={onClose}
      onKeyDown={handleKeyDown}
    >
      <div className="gsearch-modal" onClick={event => event.stopPropagation()}>
        <div className="gsearch-head">
          <Search size={18} className="gsearch-lead-icon" aria-hidden="true" />
          <input
            ref={inputRef}
            className="gsearch-input"
            type="search"
            aria-label="Rechercher dans tout le carnet"
            placeholder="Écho, recette, quête, cœur, cristal, balise…"
            value={query}
            onChange={event => setQuery(event.target.value)}
          />
          {query && (
            <button
              type="button"
              className="gsearch-icon-btn"
              aria-label="Effacer la recherche"
              onClick={() => setQuery('')}
            >
              <X size={16} />
            </button>
          )}
          <button
            type="button"
            className="gsearch-close-btn"
            aria-label="Fermer la recherche globale"
            onClick={onClose}
          >
            Fermer
          </button>
        </div>

        <div className="gsearch-toolbar">
          <div className="gsearch-filters" role="tablist" aria-label="Filtrer par catégorie">
            {GROUP_OPTIONS.map(opt => (
              <button
                type="button"
                role="tab"
                aria-selected={group === opt.id}
                key={opt.id}
                className={`gsearch-chip ${group === opt.id ? 'active' : ''}`}
                onClick={() => setGroup(opt.id)}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            className={`gsearch-missing-btn ${onlyMissing ? 'active' : ''}`}
            aria-pressed={onlyMissing}
            onClick={() => setOnlyMissing(v => !v)}
          >
            <EyeOff size={14} /> À trouver
          </button>
        </div>

        <div className="gsearch-meta">
          {hasQuery ? (
            <span>
              {totalCount === 0
                ? 'Aucun résultat trouvé'
                : totalCount > MAX_RESULTS
                  ? `${MAX_RESULTS} premiers résultats sur ${totalCount}`
                  : `${totalCount} résultat${totalCount > 1 ? 's' : ''}`}
            </span>
          ) : (
            <span>
              <Sparkles size={12} />{' '}
              {onlyMissing
                ? `Suggestions — éléments restant à découvrir (${totalCount})`
                : `Vos favoris & suggestions (${searchIndex.length} éléments indexés)`}
            </span>
          )}
          <small className="gsearch-kbd-hint">↑↓ naviguer · ↵ ouvrir · Échap</small>
        </div>

        <div className="gsearch-list" role="listbox" aria-label="Résultats de recherche">
          {visibleItems.length === 0 ? (
            <div className="gsearch-empty">
              <Gem size={24} />
              <b>Aucun résultat pour cette recherche</b>
              <p>Essayez un autre mot-clé (ex. « coeur gerudo », « igor », « pomme volt ») ou élargissez le filtre.</p>
            </div>
          ) : (
            visibleItems.map((item, idx) => {
              const isDone = obtained.has(item.id);
              const isFav = favorites.has(item.id);
              const isActive = idx === activeIndex;
              return (
                <div
                  key={item.itemKey}
                  className={`gsearch-row ${isActive ? 'is-active' : ''} ${isDone ? 'is-obtained' : ''}`}
                  role="option"
                  aria-selected={isActive}
                >
                  <button type="button" className="gsearch-main" onClick={() => openPrimary(item)}>
                    <ItemThumb item={item} />
                    <span className="gsearch-copy">
                      <span className="gsearch-badge-row">
                        <span className="gsearch-badge">{item.badge}</span>
                        {isFav && (
                          <span className="gsearch-fav-dot" title="Favori">
                            <Heart size={11} fill="currentColor" />
                          </span>
                        )}
                      </span>
                      <b>{item.title}</b>
                      <small>{item.subtitle}</small>
                    </span>
                  </button>

                  <div className="gsearch-actions">
                    {item.canLocateOnMap && (
                      <button
                        type="button"
                        className="gsearch-act-btn"
                        aria-label={`Localiser ${item.title} sur la carte`}
                        title="Voir sur la carte"
                        onClick={() => openOnMap(item)}
                      >
                        <MapPin size={15} />
                      </button>
                    )}
                    <button
                      type="button"
                      className={`gsearch-act-btn ${isDone ? 'got' : ''}`}
                      aria-label={isDone ? `Retirer ${item.title}` : `Marquer ${item.title} comme obtenu`}
                      title={isDone ? 'Déjà obtenu' : 'Marquer obtenu'}
                      onClick={() => onToggle(item.id)}
                    >
                      <Check size={15} />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
