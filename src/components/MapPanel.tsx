import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent
} from 'react';
import {
  Check,
  Eye,
  EyeOff,
  List,
  LocateFixed,
  Maximize2,
  Minimize2,
  RotateCcw,
  Search,
  Settings,
  SlidersHorizontal,
  X,
  ZoomIn,
  ZoomOut
} from 'lucide-react';
import { catalog, mapFilterOptions, type CatalogEntry, type CatalogKind } from '../catalog';
import { regions } from '../data';
import type { Save } from '../db';
import {
  COLLECTIBLE_META,
  MAP_COLLECTIBLES,
  type CollectibleKind,
  type MapCollectible
} from '../mapCollectibles';
import {
  buildResolvedMarkers,
  MAIN_DUNGEON_IDS,
  MAP_POIS,
  POI_META,
  REGION_VIEWS,
  WORLD_HEIGHT,
  WORLD_WIDTH,
  type MapPoi,
  type PoiKind,
  type ResolvedMarker
} from '../mapData';
import { matchesSearch } from '../searchUtils';
import EntryDetailModal from './EntryDetailModal';
import HyruleMapSvg from './HyruleMapSvg';
import OriginalArtwork from './OriginalArtwork';

export type MapLayerPreset =
  | 'waypoint'
  | 'heart'
  | 'crystal'
  | 'stamp'
  | 'bottle'
  | 'quest'
  | 'dungeon'
  | 'automaton';

export type MapRegionPreset = {
  region: string;
  onlyMissing: boolean;
};

const MIN_ZOOM = 1;
const MAX_ZOOM = 4.5;
const CLUSTER_ZOOM_THRESHOLD = 1.75;

const CATALOG_KINDS: Array<{ id: CatalogKind; label: string }> = [
  { id: 'echo', label: 'Échos' },
  { id: 'ingredient', label: 'Ingrédients' },
  { id: 'accessory', label: 'Accessoires' },
  { id: 'equipment', label: 'Équipements' },
  { id: 'automaton', label: 'Automates' }
];

const ALL_POI_KINDS = new Set<PoiKind>(POI_META.map(p => p.id));
const ALL_COLLECTIBLE_KINDS = new Set<CollectibleKind>(COLLECTIBLE_META.map(c => c.id));
const ALL_CATALOG_KINDS = new Set<CatalogKind>(CATALOG_KINDS.map(c => c.id));
const HUNT_COLLECTIBLE_KINDS = new Set<CollectibleKind>(['heart', 'crystal', 'stamp', 'bottle']);
const QUEST_ONLY_KINDS = new Set<CollectibleKind>(['quest']);
const regionOptions = ['Toutes', ...regions];

type QuickMapMode = 'all' | 'collectibles' | 'exploration' | 'quests' | 'catalog' | 'none';

function sameSet<T>(a: Set<T>, b: Set<T>): boolean {
  if (a.size !== b.size) return false;
  for (const item of a) {
    if (!b.has(item)) return false;
  }
  return true;
}

const kindShortLabel: Record<string, string> = {
  echo: 'Écho',
  ingredient: 'Ingrédient',
  accessory: 'Accessoire',
  equipment: 'Équipement',
  automaton: 'Automate'
};

type DrawerTab = 'filters' | 'list' | 'options';
type Camera = { cx: number; cy: number; zoom: number };

type Props = {
  region: string;
  setRegion: (region: string) => void;
  focusedId: string | null;
  onClearFocus: () => void;
  focusedCollectibleId?: string | null;
  onClearFocusedCollectible?: () => void;
  focusedPoiId?: string | null;
  onClearFocusedPoi?: () => void;
  presetLayer?: MapLayerPreset | null;
  onPresetLayerHandled?: () => void;
  presetRegionView?: MapRegionPreset | null;
  onPresetRegionViewHandled?: () => void;
  onOpenGuideQuest?: (questId: string) => void;
  save: Save;
  onToggle: (id: string) => void;
  onFavorite: (id: string) => void;
  onLocate: (entry: CatalogEntry) => void;
};

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function clampCamera(next: Camera): Camera {
  return {
    cx: clamp(next.cx, 90, WORLD_WIDTH - 90),
    cy: clamp(next.cy, 70, WORLD_HEIGHT - 70),
    zoom: clamp(next.zoom, MIN_ZOOM, MAX_ZOOM)
  };
}

function PoiGlyph({ kind }: { kind: PoiKind }) {
  if (kind === 'waypoint') {
    return (
      <svg viewBox="0 0 24 24" className="zmap-waypoint-svg" aria-hidden="true">
        <path
          d="M12 2.5 L15 8.5 L17.8 6.8 L20.5 11.2 L16.2 19.5 C15.2 21.2 8.8 21.2 7.8 19.5 L3.5 11.2 L6.2 6.8 L9 8.5 Z"
          fill="#f4ea31"
          stroke="#1f1905"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        <circle cx="12" cy="11.2" r="1.5" fill="#1f1905" />
        <path d="M11 12.6 L13 12.6 L12.4 16.5 L11.6 16.5 Z" fill="#1f1905" />
      </svg>
    );
  }
  if (kind === 'fairy') {
    return <img src="./images/map/great-fairy.png" alt="" className="zmap-glyph-img" />;
  }
  if (kind === 'smoothie') {
    return <img src="./images/map/smoothie-shop.png" alt="" className="zmap-glyph-img" />;
  }
  if (kind === 'lueburry') {
    return <img src="./images/map/lueburry-house.png" alt="" className="zmap-glyph-img zmap-glyph-full" />;
  }
  if (kind === 'dampe') {
    return <img src="./images/map/dampe-studio.png" alt="" className="zmap-glyph-img zmap-glyph-full" />;
  }
  if (kind === 'shop') {
    return (
      <svg viewBox="0 0 24 24" className="zmap-glyph-svg" aria-hidden="true">
        <path d="M7 9 H17 L19 19 C19 20 18 21 17 21 H7 C6 21 5 20 5 19 Z" fill="currentColor" />
        <path d="M9 9 C9 6.5 10.3 5 12 5 C13.7 5 15 6.5 15 9" fill="none" stroke="currentColor" strokeWidth="2" />
      </svg>
    );
  }
  if (kind === 'cave') {
    return (
      <svg viewBox="0 0 24 24" className="zmap-glyph-svg" aria-hidden="true">
        <path d="M4 20 V11 C4 6.5 7.6 4 12 4 C16.4 4 20 6.5 20 11 V20 H15.5 V13 C15.5 11 14 9.5 12 9.5 C10 9.5 8.5 11 8.5 13 V20 Z" fill="currentColor" />
      </svg>
    );
  }
  if (kind === 'dungeon') {
    return (
      <svg viewBox="0 0 24 24" className="zmap-glyph-svg" aria-hidden="true">
        <path d="M4 20 V8 L8 8 V11 H11 V6 L13 6 V11 H16 V8 L20 8 V20 Z" fill="currentColor" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="zmap-glyph-svg" aria-hidden="true">
      <path d="M12 3 L14.7 8.6 L21 9.5 L16.4 13.9 L17.5 20.1 L12 17.2 L6.5 20.1 L7.6 13.9 L3 9.5 L9.3 8.6 Z" fill="currentColor" />
    </svg>
  );
}

function CatalogGlyph({ kind }: { kind: CatalogKind }) {
  if (kind === 'echo') {
    return (
      <svg viewBox="0 0 24 24" className="zmap-catalog-svg" aria-hidden="true">
        <path
          d="M12 3 C7.6 3 4.5 6.2 4.5 10.6 C4.5 14.1 6.5 16.5 7.5 19.5 C8 20.8 9.2 21 10 20 C10.8 19 11.2 19 12 20 C12.8 21 13.2 21 14 20 C14.8 19 15.2 19 16 20 C16.8 21 18 20.8 18.5 19.5 C19.5 16.5 19.5 14.1 19.5 10.6 C19.5 6.2 16.4 3 12 3 Z"
          fill="currentColor"
        />
        <circle cx="9.6" cy="10.2" r="1.4" fill="#171717" />
        <circle cx="14.4" cy="10.2" r="1.4" fill="#171717" />
      </svg>
    );
  }
  if (kind === 'ingredient') {
    return (
      <svg viewBox="0 0 24 24" className="zmap-catalog-svg" aria-hidden="true">
        <path d="M12 4 C16.5 4 19.5 7.5 19 12 C18.5 16.5 14.5 19.5 12 20 C9.5 19.5 5.5 16.5 5 12 C4.5 7.5 7.5 4 12 4 Z" fill="currentColor" />
        <path d="M12 4 C12 2.5 13.5 1.5 15 2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  if (kind === 'accessory') {
    return (
      <svg viewBox="0 0 24 24" className="zmap-catalog-svg" aria-hidden="true">
        <circle cx="12" cy="14" r="6" fill="none" stroke="currentColor" strokeWidth="2.8" />
        <path d="M12 3 L15 7 L12 10 L9 7 Z" fill="currentColor" />
      </svg>
    );
  }
  if (kind === 'automaton') {
    return (
      <svg viewBox="0 0 24 24" className="zmap-catalog-svg" aria-hidden="true">
        <circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" strokeWidth="2.4" />
        <path
          d="M12 3 V6 M12 18 V21 M3 12 H6 M18 12 H21 M5.6 5.6 L7.8 7.8 M16.2 16.2 L18.4 18.4 M18.4 5.6 L16.2 7.8 M7.8 16.2 L5.6 18.4"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="zmap-catalog-svg" aria-hidden="true">
      <path d="M8 4 L12 6 L16 4 L20 8 L17.5 11 L16.5 10.2 V20 H7.5 V10.2 L6.5 11 L4 8 Z" fill="currentColor" />
    </svg>
  );
}

function CollectibleGlyph({ kind }: { kind: CollectibleKind }) {
  if (kind === 'heart') {
    return (
      <svg viewBox="0 0 24 24" className="zmap-collectible-svg" aria-hidden="true">
        <path
          d="M12 20.6 C12 20.6 3.5 14.9 3.5 8.8 C3.5 5.8 5.8 3.8 8.4 3.8 C10.1 3.8 11.4 4.7 12 6 C12.6 4.7 13.9 3.8 15.6 3.8 C18.2 3.8 20.5 5.8 20.5 8.8 C20.5 14.9 12 20.6 12 20.6 Z"
          fill="#261f1a"
          stroke="#fffef7"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path
          d="M12 12 V5.8 C10.8 4.4 9.5 3.9 8.3 3.9 C5.9 3.9 3.8 5.9 3.8 8.8 C3.8 10.1 4.2 11.2 4.8 12 Z"
          fill="#ff6f61"
        />
      </svg>
    );
  }
  if (kind === 'crystal') {
    return (
      <svg viewBox="0 0 24 24" className="zmap-collectible-svg" aria-hidden="true">
        <rect
          x="4.5"
          y="4.5"
          width="15"
          height="15"
          rx="1.6"
          fill="#f2fcff"
          stroke="#11191d"
          strokeWidth="2.4"
        />
        <path
          d="M18.2 8 H9 V16 H15 V11.5 H11.8 V13.6"
          fill="none"
          stroke="#11191d"
          strokeWidth="2.1"
          strokeLinecap="square"
        />
      </svg>
    );
  }
  if (kind === 'bottle') {
    return (
      <svg viewBox="0 0 24 24" className="zmap-collectible-svg" aria-hidden="true">
        <rect x="9" y="2.8" width="6" height="3" rx="1" fill="#d99344" stroke="#18130d" strokeWidth="1.6" />
        <path
          d="M9 6 H15 L17.6 10.2 V19 C17.6 20.2 16.6 21 15.4 21 H8.6 C7.4 21 6.4 20.2 6.4 19 V10.2 Z"
          fill="#dff8ff"
          stroke="#141a1d"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <circle cx="12" cy="14.5" r="2.7" fill="#ff84b7" />
      </svg>
    );
  }
  if (kind === 'quest') {
    return (
      <svg viewBox="0 0 24 24" className="zmap-collectible-svg" aria-hidden="true">
        <circle cx="12" cy="12" r="8.8" fill="#fffdf5" stroke="#17140d" strokeWidth="2.2" />
        <path d="M12 6.8 V13.4" stroke="#17140d" strokeWidth="2.8" strokeLinecap="round" />
        <circle cx="12" cy="16.8" r="1.5" fill="#17140d" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="zmap-collectible-svg" aria-hidden="true">
      <path
        d="M9.5 4.2 H14.5 L13.8 11.5 C16.2 12.2 18 14 18.2 16.5 H5.8 C6 14 7.8 12.2 10.2 11.5 Z M4.2 17 H19.8 V20 H4.2 Z"
        fill="#fffdf5"
        stroke="#18130d"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function MapPanel({
  region,
  setRegion,
  focusedId,
  onClearFocus,
  focusedCollectibleId,
  onClearFocusedCollectible,
  focusedPoiId,
  onClearFocusedPoi,
  presetLayer,
  onPresetLayerHandled,
  presetRegionView,
  onPresetRegionViewHandled,
  onOpenGuideQuest,
  save,
  onToggle,
  onFavorite,
  onLocate
}: Props) {
  const [query, setQuery] = useState('');
  const [enabledCatalog, setEnabledCatalog] = useState<Set<CatalogKind>>(() => new Set(ALL_CATALOG_KINDS));
  const [enabledPois, setEnabledPois] = useState<Set<PoiKind>>(() => new Set(ALL_POI_KINDS));
  const [enabledCollectibles, setEnabledCollectibles] = useState<Set<CollectibleKind>>(
    () => new Set(ALL_COLLECTIBLE_KINDS)
  );
  const [hideObtained, setHideObtained] = useState(false);
  const [clusterMode, setClusterMode] = useState(false);
  const [showLabels, setShowLabels] = useState(true);

  const [drawerOpen, setDrawerOpen] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 900 : false
  );
  const [drawerTab, setDrawerTab] = useState<DrawerTab>('filters');

  const [camera, setCamera] = useState<Camera>({ cx: WORLD_WIDTH / 2, cy: WORLD_HEIGHT / 2, zoom: 1 });
  const [viewport, setViewport] = useState({ width: 350, height: 520 });
  const [isFullscreen, setIsFullscreen] = useState(false);

  const [selectedMarkerId, setSelectedMarkerId] = useState<string | null>(null);
  const [selectedPoiId, setSelectedPoiId] = useState<string | null>(null);
  const [selectedCollectibleId, setSelectedCollectibleId] = useState<string | null>(null);
  const [selectedLandmarkId, setSelectedLandmarkId] = useState<string | null>(null);
  const [modalEntry, setModalEntry] = useState<CatalogEntry | null>(null);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const cameraRef = useRef<Camera>(camera);
  cameraRef.current = camera;

  const pointersRef = useRef(new Map<number, { x: number; y: number }>());
  const pinchStartRef = useRef<{ dist: number; camera: Camera } | null>(null);
  const dragStartRef = useRef<{ x: number; y: number; camera: Camera } | null>(null);
  const dragMovedRef = useRef(false);

  const obtained = useMemo(() => new Set(save.checked), [save.checked]);
  const favorites = useMemo(() => new Set(save.favorites), [save.favorites]);
  const allMarkers = useMemo(() => buildResolvedMarkers(catalog), []);

  const progressCounts = useMemo(
    () => ({
      waypoints: MAP_POIS.filter(poi => poi.poiKind === 'waypoint' && obtained.has(poi.id)).length,
      dungeons: MAIN_DUNGEON_IDS.filter(id => obtained.has(id)).length,
      heart: MAP_COLLECTIBLES.filter(item => item.kind === 'heart' && obtained.has(item.id)).length,
      crystal: MAP_COLLECTIBLES.filter(item => item.kind === 'crystal' && obtained.has(item.id)).reduce(
        (sum, item) => sum + item.amount,
        0
      ),
      stamp: MAP_COLLECTIBLES.filter(item => item.kind === 'stamp' && obtained.has(item.id)).length,
      bottle: MAP_COLLECTIBLES.filter(item => item.kind === 'bottle' && obtained.has(item.id)).length,
      quest: MAP_COLLECTIBLES.filter(item => item.kind === 'quest' && obtained.has(item.id)).length
    }),
    [obtained]
  );

  const kindCounts = useMemo(() => {
    const counts: Partial<Record<CatalogKind, number>> = {};
    for (const marker of allMarkers) {
      counts[marker.entry.kind] = (counts[marker.entry.kind] || 0) + 1;
    }
    return counts;
  }, [allMarkers]);

  const filteredMarkers = useMemo(() => {
    return allMarkers.filter(marker => {
      if (!enabledCatalog.has(marker.entry.kind)) return false;
      if (region !== 'Toutes' && marker.region !== region) return false;
      if (hideObtained && obtained.has(marker.entry.id)) return false;
      if (!query.trim()) return true;
      return matchesSearch(
        `${marker.entry.name} ${marker.region} ${marker.landmark.name} ${marker.location.description}`,
        query
      );
    });
  }, [allMarkers, enabledCatalog, region, hideObtained, obtained, query]);

  const filteredPois = useMemo(() => {
    return MAP_POIS.filter(poi => {
      if (!enabledPois.has(poi.poiKind)) return false;
      if (region !== 'Toutes' && poi.region !== region) return false;
      if (hideObtained && obtained.has(poi.id)) return false;
      if (!query.trim()) return true;
      return matchesSearch(`${poi.name} ${poi.region} ${poi.description}`, query);
    });
  }, [enabledPois, region, hideObtained, obtained, query]);

  const filteredCollectibles = useMemo(() => {
    return MAP_COLLECTIBLES.filter(item => {
      if (!enabledCollectibles.has(item.kind)) return false;
      if (region !== 'Toutes' && item.region !== region) return false;
      if (hideObtained && obtained.has(item.id)) return false;
      if (!query.trim()) return true;
      return matchesSearch(
        `${item.name} ${item.region} ${item.place || ''} ${item.giver || ''} ${item.reward || ''} ${item.description}`,
        query
      );
    });
  }, [enabledCollectibles, region, hideObtained, obtained, query]);

  useEffect(() => {
    const node = viewportRef.current;
    if (!node) return;
    const updateSize = () => {
      const rect = node.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setViewport({ width: rect.width, height: rect.height });
      }
    };
    updateSize();
    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(updateSize);
    observer.observe(node);
    return () => observer.disconnect();
  }, [isFullscreen, drawerOpen]);

  useEffect(() => {
    const node = viewportRef.current;
    if (!node) return;
    const handleWheel = (event: WheelEvent) => {
      event.preventDefault();
      const rect = node.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      const current = cameraRef.current;
      const baseScale = Math.min(rect.width / WORLD_WIDTH, rect.height / WORLD_HEIGHT);
      const vw = rect.width / (baseScale * current.zoom);
      const vh = rect.height / (baseScale * current.zoom);
      const vx = current.cx - vw / 2;
      const vy = current.cy - vh / 2;

      const relX = (event.clientX - rect.left) / rect.width;
      const relY = (event.clientY - rect.top) / rect.height;
      const worldX = vx + relX * vw;
      const worldY = vy + relY * vh;

      const factor = event.deltaY < 0 ? 1.18 : 1 / 1.18;
      const nextZoom = clamp(current.zoom * factor, MIN_ZOOM, MAX_ZOOM);
      const nextVw = rect.width / (baseScale * nextZoom);
      const nextVh = rect.height / (baseScale * nextZoom);

      setCamera(
        clampCamera({
          cx: worldX - (relX - 0.5) * nextVw,
          cy: worldY - (relY - 0.5) * nextVh,
          zoom: nextZoom
        })
      );
    };
    node.addEventListener('wheel', handleWheel, { passive: false });
    return () => node.removeEventListener('wheel', handleWheel);
  }, []);

  useEffect(() => {
    if (!isFullscreen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !modalEntry) setIsFullscreen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isFullscreen, modalEntry]);

  useEffect(() => {
    if (!focusedId) return;
    const marker = allMarkers.find(item => item.entry.id === focusedId);
    if (!marker) {
      onClearFocus();
      return;
    }
    setEnabledCatalog(current => {
      if (current.has(marker.entry.kind)) return current;
      const next = new Set(current);
      next.add(marker.entry.kind);
      return next;
    });
    setHideObtained(false);
    setSelectedLandmarkId(null);
    setSelectedPoiId(null);
    setSelectedCollectibleId(null);
    setSelectedMarkerId(marker.markerId);
    setCamera(clampCamera({ cx: marker.pinX, cy: marker.pinY, zoom: 2.6 }));
    onClearFocus();
  }, [focusedId, allMarkers, onClearFocus]);

  useEffect(() => {
    if (!presetLayer) return;
    if (presetLayer === 'waypoint' || presetLayer === 'dungeon') {
      setEnabledPois(new Set([presetLayer]));
      setEnabledCollectibles(new Set());
      setEnabledCatalog(new Set());
    } else if (presetLayer === 'automaton') {
      setEnabledPois(new Set());
      setEnabledCollectibles(new Set());
      setEnabledCatalog(new Set(['automaton']));
    } else {
      setEnabledPois(new Set());
      setEnabledCollectibles(new Set([presetLayer]));
      setEnabledCatalog(new Set());
    }
    setRegion('Toutes');
    setHideObtained(false);
    setSelectedMarkerId(null);
    setSelectedPoiId(null);
    setSelectedCollectibleId(null);
    setSelectedLandmarkId(null);
    if (!focusedId && !focusedCollectibleId && !focusedPoiId) {
      setCamera(clampCamera({ cx: WORLD_WIDTH / 2, cy: WORLD_HEIGHT / 2, zoom: 1 }));
    }
    onPresetLayerHandled?.();
  }, [presetLayer, focusedId, focusedCollectibleId, focusedPoiId, setRegion, onPresetLayerHandled]);

  useEffect(() => {
    if (!presetRegionView) return;
    if (presetRegionView.onlyMissing) {
      setEnabledPois(new Set(['waypoint', 'dungeon']));
      setEnabledCollectibles(new Set(ALL_COLLECTIBLE_KINDS));
      setEnabledCatalog(new Set(ALL_CATALOG_KINDS));
      setHideObtained(true);
    } else {
      setEnabledPois(new Set(ALL_POI_KINDS));
      setEnabledCollectibles(new Set(ALL_COLLECTIBLE_KINDS));
      setEnabledCatalog(new Set(ALL_CATALOG_KINDS));
      setHideObtained(false);
    }
    setQuery('');
    setSelectedMarkerId(null);
    setSelectedPoiId(null);
    setSelectedCollectibleId(null);
    setSelectedLandmarkId(null);
    setRegion(presetRegionView.region);
    const view = REGION_VIEWS[presetRegionView.region] || REGION_VIEWS.Toutes;
    setCamera(clampCamera({ cx: view.cx, cy: view.cy, zoom: view.zoom }));
    if (typeof window !== 'undefined' && window.innerWidth < 900) setDrawerOpen(false);
    onPresetRegionViewHandled?.();
  }, [presetRegionView, setRegion, onPresetRegionViewHandled]);

  useEffect(() => {
    if (!focusedCollectibleId) return;
    const item = MAP_COLLECTIBLES.find(entry => entry.id === focusedCollectibleId);
    if (!item) {
      onClearFocusedCollectible?.();
      return;
    }
    setEnabledCollectibles(current => {
      if (current.has(item.kind)) return current;
      const next = new Set(current);
      next.add(item.kind);
      return next;
    });
    setRegion('Toutes');
    setHideObtained(false);
    setSelectedMarkerId(null);
    setSelectedPoiId(null);
    setSelectedLandmarkId(null);
    setSelectedCollectibleId(item.id);
    setCamera(clampCamera({ cx: item.x, cy: item.y, zoom: 2.8 }));
    if (typeof window !== 'undefined' && window.innerWidth < 900) setDrawerOpen(false);
    onClearFocusedCollectible?.();
  }, [focusedCollectibleId, setRegion, onClearFocusedCollectible]);

  useEffect(() => {
    if (!focusedPoiId) return;
    const poi = MAP_POIS.find(entry => entry.id === focusedPoiId);
    if (!poi) {
      onClearFocusedPoi?.();
      return;
    }
    setEnabledPois(current => {
      if (current.has(poi.poiKind)) return current;
      const next = new Set(current);
      next.add(poi.poiKind);
      return next;
    });
    setRegion('Toutes');
    setHideObtained(false);
    setSelectedMarkerId(null);
    setSelectedCollectibleId(null);
    setSelectedLandmarkId(null);
    setSelectedPoiId(poi.id);
    setCamera(clampCamera({ cx: poi.x, cy: poi.y, zoom: 2.8 }));
    if (typeof window !== 'undefined' && window.innerWidth < 900) setDrawerOpen(false);
    onClearFocusedPoi?.();
  }, [focusedPoiId, setRegion, onClearFocusedPoi]);

  const baseScale = Math.min(viewport.width / WORLD_WIDTH, viewport.height / WORLD_HEIGHT);
  const vw = viewport.width / (baseScale * camera.zoom);
  const vh = viewport.height / (baseScale * camera.zoom);
  const vx = camera.cx - vw / 2;
  const vy = camera.cy - vh / 2;
  const viewBox = `${vx.toFixed(2)} ${vy.toFixed(2)} ${vw.toFixed(2)} ${vh.toFixed(2)}`;

  const toPercentX = (wx: number) => ((wx - vx) / vw) * 100;
  const toPercentY = (wy: number) => ((wy - vy) / vh) * 100;

  const isClustered = clusterMode && camera.zoom < CLUSTER_ZOOM_THRESHOLD;

  const clusters = useMemo(() => {
    const groups = new Map<string, ResolvedMarker[]>();
    for (const marker of filteredMarkers) {
      const list = groups.get(marker.landmark.id);
      if (list) list.push(marker);
      else groups.set(marker.landmark.id, [marker]);
    }
    return [...groups.values()];
  }, [filteredMarkers]);

  const selectedMarker = useMemo(
    () => filteredMarkers.find(item => item.markerId === selectedMarkerId) || null,
    [filteredMarkers, selectedMarkerId]
  );

  const selectedPoi = useMemo(
    () => filteredPois.find(item => item.id === selectedPoiId) || null,
    [filteredPois, selectedPoiId]
  );

  const selectedCollectible = useMemo(
    () => filteredCollectibles.find(item => item.id === selectedCollectibleId) || null,
    [filteredCollectibles, selectedCollectibleId]
  );

  const selectedCluster = useMemo(() => {
    if (!selectedLandmarkId) return null;
    const list = filteredMarkers.filter(item => item.landmark.id === selectedLandmarkId);
    return list.length > 0 ? list : null;
  }, [filteredMarkers, selectedLandmarkId]);

  const focusRegion = (nextRegion: string) => {
    setRegion(nextRegion);
    setSelectedMarkerId(null);
    setSelectedPoiId(null);
    setSelectedCollectibleId(null);
    setSelectedLandmarkId(null);
    const view = REGION_VIEWS[nextRegion] || REGION_VIEWS.Toutes;
    setCamera(clampCamera({ cx: view.cx, cy: view.cy, zoom: view.zoom }));
  };

  const resetCamera = () => {
    const view = REGION_VIEWS[region] || REGION_VIEWS.Toutes;
    setCamera(clampCamera({ cx: view.cx, cy: view.cy, zoom: region === 'Toutes' ? 1 : view.zoom }));
  };

  const zoomBy = (factor: number) => {
    setCamera(current => clampCamera({ ...current, zoom: current.zoom * factor }));
  };

  const activeQuickMode = useMemo<QuickMapMode | 'custom'>(() => {
    if (
      sameSet(enabledPois, ALL_POI_KINDS) &&
      sameSet(enabledCollectibles, ALL_COLLECTIBLE_KINDS) &&
      sameSet(enabledCatalog, ALL_CATALOG_KINDS)
    ) {
      return 'all';
    }
    if (
      enabledPois.size === 0 &&
      sameSet(enabledCollectibles, HUNT_COLLECTIBLE_KINDS) &&
      enabledCatalog.size === 0
    ) {
      return 'collectibles';
    }
    if (sameSet(enabledPois, ALL_POI_KINDS) && enabledCollectibles.size === 0 && enabledCatalog.size === 0) {
      return 'exploration';
    }
    if (enabledPois.size === 0 && sameSet(enabledCollectibles, QUEST_ONLY_KINDS) && enabledCatalog.size === 0) {
      return 'quests';
    }
    if (enabledPois.size === 0 && enabledCollectibles.size === 0 && sameSet(enabledCatalog, ALL_CATALOG_KINDS)) {
      return 'catalog';
    }
    if (enabledPois.size === 0 && enabledCollectibles.size === 0 && enabledCatalog.size === 0) {
      return 'none';
    }
    return 'custom';
  }, [enabledPois, enabledCollectibles, enabledCatalog]);

  const applyQuickMode = (mode: QuickMapMode) => {
    setSelectedMarkerId(null);
    setSelectedPoiId(null);
    setSelectedCollectibleId(null);
    setSelectedLandmarkId(null);

    if (mode === 'all') {
      setEnabledCatalog(new Set(ALL_CATALOG_KINDS));
      setEnabledPois(new Set(ALL_POI_KINDS));
      setEnabledCollectibles(new Set(ALL_COLLECTIBLE_KINDS));
    } else if (mode === 'collectibles') {
      setEnabledPois(new Set());
      setEnabledCollectibles(new Set(HUNT_COLLECTIBLE_KINDS));
      setEnabledCatalog(new Set());
    } else if (mode === 'exploration') {
      setEnabledPois(new Set(ALL_POI_KINDS));
      setEnabledCollectibles(new Set());
      setEnabledCatalog(new Set());
    } else if (mode === 'quests') {
      setEnabledPois(new Set());
      setEnabledCollectibles(new Set(QUEST_ONLY_KINDS));
      setEnabledCatalog(new Set());
    } else if (mode === 'catalog') {
      setEnabledPois(new Set());
      setEnabledCollectibles(new Set());
      setEnabledCatalog(new Set(ALL_CATALOG_KINDS));
    } else {
      setEnabledCatalog(new Set());
      setEnabledPois(new Set());
      setEnabledCollectibles(new Set());
    }
  };

  const toggleCatalogKind = (kind: CatalogKind) => {
    setEnabledCatalog(current => {
      const next = new Set(current);
      if (next.has(kind)) next.delete(kind);
      else next.add(kind);
      return next;
    });
  };

  const togglePoiKind = (kind: PoiKind) => {
    setEnabledPois(current => {
      const next = new Set(current);
      if (next.has(kind)) next.delete(kind);
      else next.add(kind);
      return next;
    });
  };

  const toggleCollectibleKind = (kind: CollectibleKind) => {
    setEnabledCollectibles(current => {
      const next = new Set(current);
      if (next.has(kind)) next.delete(kind);
      else next.add(kind);
      return next;
    });
  };

  const openDrawerTab = (tab: DrawerTab, focusSearch = false) => {
    if (drawerOpen && drawerTab === tab && !focusSearch) {
      setDrawerOpen(false);
      return;
    }
    setDrawerTab(tab);
    setDrawerOpen(true);
    if (focusSearch) {
      window.setTimeout(() => searchInputRef.current?.focus(), 60);
    }
  };

  const centerOnMarker = (marker: ResolvedMarker) => {
    setSelectedPoiId(null);
    setSelectedCollectibleId(null);
    setSelectedLandmarkId(null);
    setSelectedMarkerId(marker.markerId);
    setCamera(clampCamera({ cx: marker.pinX, cy: marker.pinY, zoom: 2.6 }));
    if (window.innerWidth < 900) setDrawerOpen(false);
  };

  const centerOnCollectible = (item: MapCollectible) => {
    setSelectedPoiId(null);
    setSelectedMarkerId(null);
    setSelectedLandmarkId(null);
    setSelectedCollectibleId(item.id);
    setCamera(clampCamera({ cx: item.x, cy: item.y, zoom: 2.6 }));
    if (window.innerWidth < 900) setDrawerOpen(false);
  };

  const centerOnPoi = (poi: MapPoi) => {
    setSelectedMarkerId(null);
    setSelectedCollectibleId(null);
    setSelectedLandmarkId(null);
    setSelectedPoiId(poi.id);
    setCamera(clampCamera({ cx: poi.x, cy: poi.y, zoom: 2.6 }));
    if (window.innerWidth < 900) setDrawerOpen(false);
  };

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest('.zmap-popup')) return;
    pointersRef.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (pointersRef.current.size === 1) {
      dragMovedRef.current = false;
      dragStartRef.current = { x: event.clientX, y: event.clientY, camera: cameraRef.current };
      pinchStartRef.current = null;
    } else if (pointersRef.current.size === 2) {
      const [p1, p2] = [...pointersRef.current.values()];
      pinchStartRef.current = {
        dist: Math.hypot(p2.x - p1.x, p2.y - p1.y) || 1,
        camera: cameraRef.current
      };
      dragStartRef.current = null;
      dragMovedRef.current = true;
    }
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!pointersRef.current.has(event.pointerId)) return;
    pointersRef.current.set(event.pointerId, { x: event.clientX, y: event.clientY });

    const rect = viewportRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0 || rect.height <= 0) return;
    const currentBaseScale = Math.min(rect.width / WORLD_WIDTH, rect.height / WORLD_HEIGHT);

    if (pointersRef.current.size === 2 && pinchStartRef.current) {
      const [p1, p2] = [...pointersRef.current.values()];
      const nextDist = Math.hypot(p2.x - p1.x, p2.y - p1.y) || 1;
      const start = pinchStartRef.current;
      const nextZoom = clamp(start.camera.zoom * (nextDist / start.dist), MIN_ZOOM, MAX_ZOOM);

      const midX = (p1.x + p2.x) / 2 - rect.left;
      const midY = (p1.y + p2.y) / 2 - rect.top;
      const relX = midX / rect.width;
      const relY = midY / rect.height;

      const startVw = rect.width / (currentBaseScale * start.camera.zoom);
      const startVh = rect.height / (currentBaseScale * start.camera.zoom);
      const worldMidX = start.camera.cx - startVw / 2 + relX * startVw;
      const worldMidY = start.camera.cy - startVh / 2 + relY * startVh;

      const nextVw = rect.width / (currentBaseScale * nextZoom);
      const nextVh = rect.height / (currentBaseScale * nextZoom);

      setCamera(
        clampCamera({
          cx: worldMidX - (relX - 0.5) * nextVw,
          cy: worldYFix(worldMidY, relY, nextVh),
          zoom: nextZoom
        })
      );
      return;
    }

    if (pointersRef.current.size === 1 && dragStartRef.current) {
      const dx = event.clientX - dragStartRef.current.x;
      const dy = event.clientY - dragStartRef.current.y;
      if (Math.hypot(dx, dy) > 5) {
        dragMovedRef.current = true;
      }
      if (!dragMovedRef.current) return;

      const start = dragStartRef.current;
      const scale = currentBaseScale * start.camera.zoom;
      setCamera(
        clampCamera({
          cx: start.camera.cx - dx / scale,
          cy: start.camera.cy - dy / scale,
          zoom: start.camera.zoom
        })
      );
    }
  };

  const handlePointerEnd = (event: ReactPointerEvent<HTMLDivElement>) => {
    pointersRef.current.delete(event.pointerId);
    if (pointersRef.current.size === 0) {
      dragStartRef.current = null;
      pinchStartRef.current = null;
      window.setTimeout(() => {
        dragMovedRef.current = false;
      }, 40);
    } else if (pointersRef.current.size === 1) {
      const [remaining] = [...pointersRef.current.values()];
      pinchStartRef.current = null;
      dragStartRef.current = { x: remaining.x, y: remaining.y, camera: cameraRef.current };
    }
  };

  const handleDoubleClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest('button')) return;
    const rect = viewportRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0 || rect.height <= 0) return;
    const relX = (event.clientX - rect.left) / rect.width;
    const relY = (event.clientY - rect.top) / rect.height;
    const worldX = vx + relX * vw;
    const worldY = vy + relY * vh;
    setCamera(clampCamera({ cx: worldX, cy: worldY, zoom: camera.zoom * 1.5 }));
  };

  const activeEntriesList = useMemo(() => {
    const seen = new Set<string>();
    const list: CatalogEntry[] = [];
    for (const marker of filteredMarkers) {
      if (!seen.has(marker.entry.id)) {
        seen.add(marker.entry.id);
        list.push(marker.entry);
      }
    }
    return list;
  }, [filteredMarkers]);

  const totalVisiblePins = filteredMarkers.length + filteredCollectibles.length + filteredPois.length;
  const minPinScale = viewport.width < 600 ? 0.64 : 0.78;
  const zoomProgress = clamp((camera.zoom - 1) / 1.5, 0, 1);
  const pinScale = Number((minPinScale + zoomProgress * (1.06 - minPinScale)).toFixed(3));
  const isOverviewZoom = camera.zoom < 1.45;
  const hasSelectionPopup = Boolean(selectedMarker || selectedPoi || selectedCollectible || selectedCluster);

  return (
    <div ref={stageRef} className={`zmap-shell ${isFullscreen ? 'is-fullscreen' : ''}`}>
      {/* Rail vertical d'outils à gauche */}
      <aside className="zmap-rail" aria-label="Outils de la carte">
        <div className="zmap-rail-group">
          <button
            type="button"
            className={drawerOpen && drawerTab === 'filters' ? 'active' : ''}
            aria-label="Rechercher sur la carte"
            title="Rechercher"
            onClick={() => openDrawerTab('filters', true)}
          >
            <Search size={18} />
          </button>
          <button
            type="button"
            className={drawerOpen && drawerTab === 'filters' ? 'active' : ''}
            aria-label="Filtrer les marqueurs"
            title="Filtrer les marqueurs"
            onClick={() => openDrawerTab('filters')}
          >
            <SlidersHorizontal size={18} />
          </button>
          <button
            type="button"
            className={drawerOpen && drawerTab === 'list' ? 'active' : ''}
            aria-label="Liste des repères"
            title="Liste des repères"
            onClick={() => openDrawerTab('list')}
          >
            <List size={18} />
          </button>
          <button
            type="button"
            className={drawerOpen && drawerTab === 'options' ? 'active' : ''}
            aria-label="Options de la carte"
            title="Options"
            onClick={() => openDrawerTab('options')}
          >
            <Settings size={18} />
          </button>
          <button
            type="button"
            className={hideObtained ? 'active' : ''}
            aria-label="Masquer les éléments obtenus"
            aria-pressed={hideObtained}
            title={hideObtained ? 'Afficher aussi les éléments obtenus' : 'Masquer les éléments obtenus'}
            onClick={() => setHideObtained(v => !v)}
          >
            {hideObtained ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>

        <div className="zmap-rail-group zmap-rail-zoom">
          <button type="button" aria-label="Zoomer" title="Zoomer" onClick={() => zoomBy(1.38)}>
            <ZoomIn size={18} />
          </button>
          <button
            type="button"
            aria-label="Dézoomer"
            title="Dézoomer"
            disabled={camera.zoom <= MIN_ZOOM + 0.02}
            onClick={() => zoomBy(1 / 1.38)}
          >
            <ZoomOut size={18} />
          </button>
          <button type="button" aria-label="Réinitialiser la vue" title="Réinitialiser la vue" onClick={resetCamera}>
            <RotateCcw size={16} />
          </button>
          <button
            type="button"
            aria-label={isFullscreen ? 'Quitter le plein écran' : 'Plein écran'}
            title={isFullscreen ? 'Quitter le plein écran' : 'Plein écran'}
            onClick={() => setIsFullscreen(v => !v)}
          >
            {isFullscreen ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
          </button>
        </div>
      </aside>

      {/* Tiroir sombre latéral / mobile */}
      {drawerOpen && (
        <aside className="zmap-drawer" aria-label="Panneau de la carte">
          <div className="zmap-drawer-head">
            <h2>
              {drawerTab === 'filters'
                ? 'Filtrer les marqueurs'
                : drawerTab === 'list'
                  ? `Repères (${totalVisiblePins})`
                  : 'Options de carte'}
            </h2>
            <button
              type="button"
              className="zmap-drawer-close"
              aria-label="Fermer le panneau"
              onClick={() => setDrawerOpen(false)}
            >
              <X size={17} />
            </button>
          </div>

          <div className="zmap-search">
            <Search size={15} />
            <input
              ref={searchInputRef}
              aria-label="Rechercher un marqueur ou lieu"
              placeholder="Écho, objet, lieu…"
              value={query}
              onChange={event => setQuery(event.target.value)}
            />
            {query && (
              <button
                type="button"
                className="zmap-search-clear"
                aria-label="Effacer la recherche"
                onClick={() => setQuery('')}
              >
                <X size={14} />
              </button>
            )}
          </div>

          <div className="zmap-region-select-row">
            <label htmlFor="zmap-region-select">Région</label>
            <select
              id="zmap-region-select"
              value={region}
              onChange={event => focusRegion(event.target.value)}
            >
              {regionOptions.map(name => (
                <option key={name} value={name}>
                  {name === 'Toutes' ? 'Toutes les régions' : name}
                </option>
              ))}
            </select>
          </div>

          {drawerTab === 'filters' && (
            <div className="zmap-drawer-body">
              <button
                type="button"
                className={`zmap-missing-toggle ${hideObtained ? 'is-active' : ''}`}
                aria-pressed={hideObtained}
                onClick={() => setHideObtained(v => !v)}
              >
                <span className="zmap-missing-copy">
                  {hideObtained ? <EyeOff size={15} /> : <Eye size={15} />}
                  <span>À trouver uniquement</span>
                </span>
                <small>{hideObtained ? 'Actif' : 'Tous'}</small>
              </button>

              <div className="zmap-preset-grid" aria-label="Modes de chasse rapides">
                <button
                  type="button"
                  className={`zmap-preset-btn ${activeQuickMode === 'collectibles' ? 'is-active' : ''}`}
                  onClick={() => applyQuickMode('collectibles')}
                >
                  Collectibles 100 %
                </button>
                <button
                  type="button"
                  className={`zmap-preset-btn ${activeQuickMode === 'exploration' ? 'is-active' : ''}`}
                  onClick={() => applyQuickMode('exploration')}
                >
                  Exploration &amp; Balises
                </button>
                <button
                  type="button"
                  className={`zmap-preset-btn ${activeQuickMode === 'quests' ? 'is-active' : ''}`}
                  onClick={() => applyQuickMode('quests')}
                >
                  Quêtes (50)
                </button>
                <button
                  type="button"
                  className={`zmap-preset-btn ${activeQuickMode === 'catalog' ? 'is-active' : ''}`}
                  onClick={() => applyQuickMode('catalog')}
                >
                  Échos &amp; Équipement
                </button>
              </div>

              <div className="zmap-bulk-actions">
                <button
                  type="button"
                  className={activeQuickMode === 'all' ? 'is-active' : ''}
                  onClick={() => applyQuickMode('all')}
                >
                  Tout
                </button>
                <button
                  type="button"
                  className={activeQuickMode === 'none' ? 'is-active' : ''}
                  onClick={() => applyQuickMode('none')}
                >
                  Aucun
                </button>
              </div>

              <div className="zmap-filter-columns">
                <div className="zmap-filter-col">
                  {POI_META.map(item => {
                    const active = enabledPois.has(item.id);
                    const isWp = item.id === 'waypoint';
                    const isDungeon = item.id === 'dungeon';
                    return (
                      <button
                        type="button"
                        key={item.id}
                        className={`zmap-legend-btn ${active ? 'is-on' : 'is-off'}`}
                        onClick={() => togglePoiKind(item.id)}
                      >
                        <span className={`zmap-legend-stamp ${isWp ? 'is-waypoint' : ''}`}>
                          <PoiGlyph kind={item.id} />
                        </span>
                        <span className="zmap-legend-label">
                          {item.label}
                          {isWp && <small> ({progressCounts.waypoints}/41)</small>}
                          {isDungeon && <small> ({progressCounts.dungeons}/8)</small>}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="zmap-filter-col">
                  {COLLECTIBLE_META.map(item => {
                    const active = enabledCollectibles.has(item.id);
                    const doneCount = progressCounts[item.id];
                    return (
                      <button
                        type="button"
                        key={item.id}
                        className={`zmap-legend-btn ${active ? 'is-on' : 'is-off'}`}
                        onClick={() => toggleCollectibleKind(item.id)}
                      >
                        <span className={`zmap-legend-item col-${item.id}`}>
                          <CollectibleGlyph kind={item.id} />
                        </span>
                        <span className="zmap-legend-label">
                          {item.label}{' '}
                          <small>
                            ({doneCount}/{item.total})
                          </small>
                        </span>
                      </button>
                    );
                  })}

                  {CATALOG_KINDS.map(item => {
                    const active = enabledCatalog.has(item.id);
                    return (
                      <button
                        type="button"
                        key={item.id}
                        className={`zmap-legend-btn ${active ? 'is-on' : 'is-off'}`}
                        onClick={() => toggleCatalogKind(item.id)}
                      >
                        <span className={`zmap-legend-item cat-${item.id}`}>
                          <CatalogGlyph kind={item.id} />
                        </span>
                        <span className="zmap-legend-label">
                          {item.label} <small>({kindCounts[item.id] || 0})</small>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <p className="zmap-drawer-note">
                {totalVisiblePins} repères affichés · Zoom {camera.zoom.toFixed(1)}×
              </p>
            </div>
          )}

          {drawerTab === 'list' && (
            <div className="zmap-drawer-body zmap-list-scroll">
              {totalVisiblePins > 0 ? (
                <>
                  {filteredCollectibles.map(item => {
                    const isDone = obtained.has(item.id);
                    const isSel = selectedCollectibleId === item.id;
                    return (
                      <div className={`zmap-list-row ${isSel ? 'is-selected' : ''}`} key={item.id}>
                        <button type="button" className="zmap-list-main" onClick={() => centerOnCollectible(item)}>
                          <span className={`zmap-legend-item col-${item.kind}`}>
                            <CollectibleGlyph kind={item.kind} />
                          </span>
                          <span className="zmap-list-copy">
                            <b>
                              {item.name}
                              {item.kind === 'crystal' && item.amount > 1 ? ` (+${item.amount})` : ''}
                            </b>
                            <small>
                              {COLLECTIBLE_META.find(m => m.id === item.kind)?.label} · {item.region}
                            </small>
                          </span>
                        </button>
                        <div className="zmap-list-actions">
                          <button type="button" aria-label={`Centrer ${item.name}`} onClick={() => centerOnCollectible(item)}>
                            <LocateFixed size={14} />
                          </button>
                          <button
                            type="button"
                            className={isDone ? 'got' : ''}
                            aria-label={isDone ? `Retirer ${item.name}` : `Marquer ${item.name}`}
                            onClick={() => onToggle(item.id)}
                          >
                            <Check size={14} />
                          </button>
                        </div>
                      </div>
                    );
                  })}

                  {filteredPois.map(poi => {
                    const isDone = obtained.has(poi.id);
                    const isSel = selectedPoiId === poi.id;
                    return (
                      <div className={`zmap-list-row ${isSel ? 'is-selected' : ''}`} key={poi.id}>
                        <button type="button" className="zmap-list-main" onClick={() => centerOnPoi(poi)}>
                          <span className={`zmap-legend-stamp ${poi.poiKind === 'waypoint' ? 'is-waypoint' : ''}`}>
                            <PoiGlyph kind={poi.poiKind} />
                          </span>
                          <span className="zmap-list-copy">
                            <b>{poi.name}</b>
                            <small>
                              {POI_META.find(m => m.id === poi.poiKind)?.label} · {poi.region}
                            </small>
                          </span>
                        </button>
                        <div className="zmap-list-actions">
                          <button type="button" aria-label={`Centrer ${poi.name}`} onClick={() => centerOnPoi(poi)}>
                            <LocateFixed size={14} />
                          </button>
                          <button
                            type="button"
                            className={isDone ? 'got' : ''}
                            aria-label={isDone ? `Retirer ${poi.name}` : `Marquer ${poi.name}`}
                            onClick={() => onToggle(poi.id)}
                          >
                            <Check size={14} />
                          </button>
                        </div>
                      </div>
                    );
                  })}

                  {filteredMarkers.map(marker => {
                    const isDone = obtained.has(marker.entry.id);
                    const isSel = selectedMarkerId === marker.markerId;
                    return (
                      <div className={`zmap-list-row ${isSel ? 'is-selected' : ''}`} key={marker.markerId}>
                        <button type="button" className="zmap-list-main" onClick={() => centerOnMarker(marker)}>
                          <span className={`zmap-legend-item cat-${marker.entry.kind}`}>
                            <CatalogGlyph kind={marker.entry.kind} />
                          </span>
                          <span className="zmap-list-copy">
                            <b>{marker.entry.name}</b>
                            <small>
                              {marker.landmark.name} · {marker.region}
                            </small>
                          </span>
                        </button>
                        <div className="zmap-list-actions">
                          <button type="button" aria-label={`Centrer ${marker.entry.name}`} onClick={() => centerOnMarker(marker)}>
                            <LocateFixed size={14} />
                          </button>
                          <button type="button" onClick={() => setModalEntry(marker.entry)}>
                            Fiche
                          </button>
                          <button
                            type="button"
                            className={isDone ? 'got' : ''}
                            aria-label={isDone ? `Retirer ${marker.entry.name}` : `Marquer ${marker.entry.name}`}
                            onClick={() => onToggle(marker.entry.id)}
                          >
                            <Check size={14} />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </>
              ) : (
                <p className="zmap-drawer-note">Aucun repère ne correspond aux filtres actifs.</p>
              )}
            </div>
          )}

          {drawerTab === 'options' && (
            <div className="zmap-drawer-body zmap-options-list">
              <label className="zmap-option-row">
                <input
                  type="checkbox"
                  checked={hideObtained}
                  onChange={event => setHideObtained(event.target.checked)}
                />
                <span>Masquer les éléments déjà obtenus</span>
              </label>
              <label className="zmap-option-row">
                <input
                  type="checkbox"
                  checked={clusterMode}
                  onChange={event => setClusterMode(event.target.checked)}
                />
                <span>Regrouper par lieu-dit en vue large</span>
              </label>
              <label className="zmap-option-row">
                <input
                  type="checkbox"
                  checked={showLabels}
                  onChange={event => setShowLabels(event.target.checked)}
                />
                <span>Afficher les noms de lieux sur la carte</span>
              </label>
              <p className="zmap-drawer-note">
                Carte parchemin issue de Zelda Wiki (© Nintendo). Le positionnement des objets est indicatif par
                lieu-dit.
              </p>
            </div>
          )}
        </aside>
      )}

      {/* Surface interactive principale */}
      <div className="zmap-stage">
        <div className="zmap-floating-bar" aria-label="Filtres rapides de carte">
          <button
            type="button"
            className={`zmap-floating-pill is-missing ${hideObtained ? 'is-active' : ''}`}
            aria-pressed={hideObtained}
            onClick={() => setHideObtained(v => !v)}
          >
            {hideObtained ? <EyeOff size={13} /> : <Eye size={13} />} À trouver
          </button>
          <button
            type="button"
            className={`zmap-floating-pill ${activeQuickMode === 'all' ? 'is-active' : ''}`}
            onClick={() => applyQuickMode('all')}
          >
            Tout
          </button>
          <button
            type="button"
            className={`zmap-floating-pill ${activeQuickMode === 'collectibles' ? 'is-active' : ''}`}
            onClick={() => applyQuickMode('collectibles')}
          >
            Collectibles 100 %
          </button>
          <button
            type="button"
            className={`zmap-floating-pill ${activeQuickMode === 'exploration' ? 'is-active' : ''}`}
            onClick={() => applyQuickMode('exploration')}
          >
            Exploration
          </button>
          <button
            type="button"
            className={`zmap-floating-pill ${activeQuickMode === 'quests' ? 'is-active' : ''}`}
            onClick={() => applyQuickMode('quests')}
          >
            Quêtes
          </button>
          <button
            type="button"
            className={`zmap-floating-pill ${activeQuickMode === 'catalog' ? 'is-active' : ''}`}
            onClick={() => applyQuickMode('catalog')}
          >
            Échos &amp; Objets
          </button>
        </div>

        <div
          ref={viewportRef}
          className="zmap-viewport"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
          onDoubleClick={handleDoubleClick}
        >
          <HyruleMapSvg
            viewBox={viewBox}
            activeRegion={region}
            showLabels={showLabels}
            zoom={camera.zoom}
            onSelectRegion={name => {
              if (!dragMovedRef.current) focusRegion(name);
            }}
          />

          <div
            className={`zmap-overlay-pins ${isOverviewZoom ? 'is-overview' : ''}`}
            style={{ '--pin-scale': pinScale } as CSSProperties}
          >
            {/* Lieux & Services (tampons parchemin + 41 balises jaunes) */}
            {filteredPois.map(poi => {
              const left = toPercentX(poi.x);
              const top = toPercentY(poi.y);
              if (left < -10 || left > 110 || top < -10 || top > 110) return null;
              const isSelected = selectedPoiId === poi.id;
              const isVisited = obtained.has(poi.id);
              return (
                <button
                  type="button"
                  key={poi.id}
                  className={`zmap-pin is-poi poi-${poi.poiKind} ${isSelected ? 'is-selected' : ''} ${isVisited ? 'is-obtained' : ''}`}
                  style={{ left: `${left}%`, top: `${top}%` }}
                  aria-label={`${poi.name} — ${poi.region}`}
                  onClick={event => {
                    event.stopPropagation();
                    if (dragMovedRef.current) return;
                    setSelectedMarkerId(null);
                    setSelectedCollectibleId(null);
                    setSelectedLandmarkId(null);
                    setSelectedPoiId(poi.id);
                  }}
                >
                  <span className="zmap-pin-stamp">
                    <PoiGlyph kind={poi.poiKind} />
                  </span>
                  {isVisited && (
                    <span className="zmap-pin-check" aria-hidden="true">
                      <Check size={9} />
                    </span>
                  )}
                </button>
              );
            })}

            {/* Collections 100 % : 40 Fragments de cœur, 88 sources de Cristaux (150), 25 Tampons */}
            {filteredCollectibles.map(item => {
              const left = toPercentX(item.x);
              const top = toPercentY(item.y);
              if (left < -10 || left > 110 || top < -10 || top > 110) return null;
              const isSelected = selectedCollectibleId === item.id;
              const isDone = obtained.has(item.id);
              return (
                <button
                  type="button"
                  key={item.id}
                  className={`zmap-pin is-collectible col-${item.kind} ${isSelected ? 'is-selected' : ''} ${isDone ? 'is-obtained' : ''}`}
                  style={{ left: `${left}%`, top: `${top}%` }}
                  aria-label={`${item.name} — ${item.region}`}
                  onClick={event => {
                    event.stopPropagation();
                    if (dragMovedRef.current) return;
                    setSelectedMarkerId(null);
                    setSelectedPoiId(null);
                    setSelectedLandmarkId(null);
                    setSelectedCollectibleId(item.id);
                  }}
                >
                  <CollectibleGlyph kind={item.kind} />
                  {item.kind === 'crystal' && item.amount > 1 && (
                    <span className="zmap-crystal-amt" aria-hidden="true">
                      {item.amount}
                    </span>
                  )}
                  {isDone && (
                    <span className="zmap-pin-check" aria-hidden="true">
                      <Check size={9} />
                    </span>
                  )}
                </button>
              );
            })}

            {/* Marqueurs du catalogue */}
            {isClustered
              ? clusters.map(group => {
                  const landmark = group[0].landmark;
                  const left = toPercentX(landmark.x);
                  const top = toPercentY(landmark.y);
                  if (left < -10 || left > 110 || top < -10 || top > 110) return null;

                  if (group.length === 1) {
                    const marker = group[0];
                    const isDone = obtained.has(marker.entry.id);
                    const isSelected = selectedMarkerId === marker.markerId;
                    return (
                      <button
                        type="button"
                        key={marker.markerId}
                        className={`zmap-pin is-catalog cat-${marker.entry.kind} ${isDone ? 'is-obtained' : ''} ${isSelected ? 'is-selected' : ''}`}
                        style={{ left: `${left}%`, top: `${top}%` }}
                        aria-label={`${marker.entry.name} — ${landmark.name}`}
                        onClick={event => {
                          event.stopPropagation();
                          if (dragMovedRef.current) return;
                          setSelectedPoiId(null);
                          setSelectedCollectibleId(null);
                          setSelectedLandmarkId(null);
                          setSelectedMarkerId(marker.markerId);
                        }}
                      >
                        <CatalogGlyph kind={marker.entry.kind} />
                        {isDone && (
                          <span className="zmap-pin-check" aria-hidden="true">
                            <Check size={9} />
                          </span>
                        )}
                      </button>
                    );
                  }

                  const isSelected = selectedLandmarkId === landmark.id;
                  return (
                    <button
                      type="button"
                      key={`cluster-${landmark.id}`}
                      className={`zmap-pin is-cluster ${isSelected ? 'is-selected' : ''}`}
                      style={{ left: `${left}%`, top: `${top}%` }}
                      aria-label={`${landmark.name} (${group.length} éléments)`}
                      onClick={event => {
                        event.stopPropagation();
                        if (dragMovedRef.current) return;
                        setSelectedPoiId(null);
                        setSelectedCollectibleId(null);
                        setSelectedMarkerId(null);
                        setSelectedLandmarkId(landmark.id);
                      }}
                    >
                      <span>{group.length}</span>
                    </button>
                  );
                })
              : filteredMarkers.map(marker => {
                  const left = toPercentX(marker.pinX);
                  const top = toPercentY(marker.pinY);
                  if (left < -10 || left > 110 || top < -10 || top > 110) return null;
                  const isDone = obtained.has(marker.entry.id);
                  const isSelected = selectedMarkerId === marker.markerId;
                  return (
                    <button
                      type="button"
                      key={marker.markerId}
                      className={`zmap-pin is-catalog cat-${marker.entry.kind} ${isDone ? 'is-obtained' : ''} ${isSelected ? 'is-selected' : ''}`}
                      style={{ left: `${left}%`, top: `${top}%` }}
                      aria-label={`${marker.entry.name} — ${marker.landmark.name}`}
                      onClick={event => {
                        event.stopPropagation();
                        if (dragMovedRef.current) return;
                        setSelectedPoiId(null);
                        setSelectedCollectibleId(null);
                        setSelectedLandmarkId(null);
                        setSelectedMarkerId(marker.markerId);
                      }}
                    >
                      <CatalogGlyph kind={marker.entry.kind} />
                      {isDone && (
                        <span className="zmap-pin-check" aria-hidden="true">
                          <Check size={9} />
                        </span>
                      )}
                    </button>
                  );
                })}
          </div>

          <div className={`zmap-hud-pill ${hasSelectionPopup ? 'is-hidden' : ''}`}>
            <span>{region === 'Toutes' ? 'Hyrule' : region}</span>
            <b>{totalVisiblePins}</b>
            <small>{camera.zoom.toFixed(1)}×</small>
          </div>
        </div>

        {(selectedMarker || selectedPoi || selectedCollectible || selectedCluster) && (
          <div className="zmap-popup">
            {selectedMarker && (
              <>
                <div className="zmap-popup-head">
                  <OriginalArtwork entry={selectedMarker.entry} compact />
                  <div className="zmap-popup-copy">
                    <span className="zmap-popup-tag">
                      {kindShortLabel[selectedMarker.entry.kind] || selectedMarker.entry.kind}
                      {selectedMarker.entry.triCost !== undefined
                        ? ` · ${'▲'.repeat(selectedMarker.entry.triCost)}`
                        : ''}
                    </span>
                    <b>{selectedMarker.entry.name}</b>
                    <small>
                      {selectedMarker.landmark.name} · {selectedMarker.region}
                    </small>
                  </div>
                  <button
                    type="button"
                    className="zmap-popup-close"
                    aria-label="Fermer la sélection"
                    onClick={() => setSelectedMarkerId(null)}
                  >
                    <X size={16} />
                  </button>
                </div>
                <p>{selectedMarker.location.description}</p>
                <div className="zmap-popup-actions">
                  <button type="button" className="zmap-btn-primary" onClick={() => setModalEntry(selectedMarker.entry)}>
                    Voir la fiche
                  </button>
                  <button
                    type="button"
                    className={obtained.has(selectedMarker.entry.id) ? 'got' : ''}
                    onClick={() => onToggle(selectedMarker.entry.id)}
                  >
                    {obtained.has(selectedMarker.entry.id) ? (
                      <>
                        <Check size={14} /> Obtenu
                      </>
                    ) : (
                      'Marquer obtenu'
                    )}
                  </button>
                </div>
              </>
            )}

            {selectedPoi && (
              <>
                <div className="zmap-popup-head">
                  <span className={`zmap-popup-stamp ${selectedPoi.poiKind === 'waypoint' ? 'is-waypoint' : ''}`}>
                    <PoiGlyph kind={selectedPoi.poiKind} />
                  </span>
                  <div className="zmap-popup-copy">
                    <span className="zmap-popup-tag">
                      {selectedPoi.poiKind === 'waypoint'
                        ? `BALISES · ${progressCounts.waypoints}/41 ACTIVÉES`
                        : POI_META.find(p => p.id === selectedPoi.poiKind)?.label || 'Lieu'}
                    </span>
                    <b>{selectedPoi.name}</b>
                    <small>{selectedPoi.region}</small>
                  </div>
                  <button
                    type="button"
                    className="zmap-popup-close"
                    aria-label="Fermer la sélection"
                    onClick={() => setSelectedPoiId(null)}
                  >
                    <X size={16} />
                  </button>
                </div>
                <p>{selectedPoi.description}</p>
                <div className="zmap-popup-actions">
                  <button
                    type="button"
                    className={obtained.has(selectedPoi.id) ? 'got' : 'zmap-btn-primary'}
                    onClick={() => onToggle(selectedPoi.id)}
                  >
                    {obtained.has(selectedPoi.id) ? (
                      <>
                        <Check size={14} /> {selectedPoi.poiKind === 'waypoint' ? 'Activée' : 'Visité'}
                      </>
                    ) : selectedPoi.poiKind === 'waypoint' ? (
                      'Marquer activée'
                    ) : (
                      'Marquer visité'
                    )}
                  </button>
                </div>
              </>
            )}

            {selectedCollectible && (
              <>
                <div className="zmap-popup-head">
                  {selectedCollectible.kind === 'heart' ? (
                    <span className="zmap-popup-stamp is-art">
                      <img src="./images/map/heart-piece.png" alt="Fragment de cœur" className="zmap-glyph-img" />
                    </span>
                  ) : selectedCollectible.kind === 'crystal' ? (
                    <span className="zmap-popup-stamp is-art">
                      <img src="./images/map/might-crystal.png" alt="Cristal de puissance" className="zmap-glyph-img" />
                    </span>
                  ) : selectedCollectible.kind === 'bottle' ? (
                    <span className="zmap-popup-stamp is-art">
                      <img src="./images/bottles/fairy-bottle.png" alt="Flacon à fée" className="zmap-glyph-img" />
                    </span>
                  ) : (
                    <span className="zmap-popup-stamp is-stamp-dark">
                      <CollectibleGlyph kind={selectedCollectible.kind} />
                    </span>
                  )}
                  <div className="zmap-popup-copy">
                    <span className="zmap-popup-tag">
                      {selectedCollectible.kind === 'heart'
                        ? `FRAGMENT DE CŒUR · #${selectedCollectible.number} · ${progressCounts.heart}/40 OBTENUS`
                        : selectedCollectible.kind === 'crystal'
                          ? `CRISTAUX DE PUISSANCE · +${selectedCollectible.amount} · ${progressCounts.crystal}/150 OBTENUS`
                          : selectedCollectible.kind === 'bottle'
                            ? `FLACON À FÉE · #${selectedCollectible.number} · ${progressCounts.bottle}/4 OBTENUS`
                            : selectedCollectible.kind === 'quest'
                              ? `QUÊTE SECONDAIRE · #${selectedCollectible.number} · ${progressCounts.quest}/50 TERMINÉES`
                              : `RALLYE TAMPON · #${selectedCollectible.number} · ${progressCounts.stamp}/25 TAMPONNÉS`}
                    </span>
                    <b>{selectedCollectible.name}</b>
                    <small>
                      {selectedCollectible.kind === 'quest' && selectedCollectible.place
                        ? `${selectedCollectible.place}${selectedCollectible.giver ? ` · ${selectedCollectible.giver}` : ''}`
                        : selectedCollectible.kind === 'bottle' && selectedCollectible.place
                          ? `${selectedCollectible.place} · ${selectedCollectible.region}`
                          : selectedCollectible.region}
                    </small>
                  </div>
                  <button
                    type="button"
                    className="zmap-popup-close"
                    aria-label="Fermer la sélection"
                    onClick={() => setSelectedCollectibleId(null)}
                  >
                    <X size={16} />
                  </button>
                </div>
                <p>{selectedCollectible.description}</p>
                {selectedCollectible.reward && (
                  <p className="zmap-quest-reward">
                    Récompense : <b>{selectedCollectible.reward}</b>
                  </p>
                )}
                <div className="zmap-popup-actions">
                  {selectedCollectible.kind === 'quest' && onOpenGuideQuest && (
                    <button type="button" onClick={() => onOpenGuideQuest(selectedCollectible.id)}>
                      Voir dans le Guide
                    </button>
                  )}
                  <button
                    type="button"
                    className={obtained.has(selectedCollectible.id) ? 'got' : 'zmap-btn-primary'}
                    onClick={() => onToggle(selectedCollectible.id)}
                  >
                    {obtained.has(selectedCollectible.id) ? (
                      <>
                        <Check size={14} />{' '}
                        {selectedCollectible.kind === 'stamp'
                          ? 'Tamponné'
                          : selectedCollectible.kind === 'quest'
                            ? 'Terminée'
                            : 'Obtenu'}
                      </>
                    ) : selectedCollectible.kind === 'crystal' && selectedCollectible.amount > 1 ? (
                      `Marquer obtenu (+${selectedCollectible.amount})`
                    ) : selectedCollectible.kind === 'stamp' ? (
                      'Marquer tamponné'
                    ) : selectedCollectible.kind === 'quest' ? (
                      'Marquer terminée'
                    ) : (
                      'Marquer obtenu'
                    )}
                  </button>
                </div>
              </>
            )}

            {selectedCluster && (
              <>
                <div className="zmap-popup-head">
                  <span className="zmap-popup-stamp">
                    <PoiGlyph kind="cave" />
                  </span>
                  <div className="zmap-popup-copy">
                    <span className="zmap-popup-tag">{selectedCluster[0].region}</span>
                    <b>{selectedCluster[0].landmark.name}</b>
                    <small>{selectedCluster.length} éléments sur ce lieu-dit</small>
                  </div>
                  <button
                    type="button"
                    className="zmap-popup-close"
                    aria-label="Fermer la sélection"
                    onClick={() => setSelectedLandmarkId(null)}
                  >
                    <X size={16} />
                  </button>
                </div>
                <div className="zmap-popup-actions">
                  <button
                    type="button"
                    className="zmap-btn-primary"
                    onClick={() => {
                      const lm = selectedCluster[0].landmark;
                      setSelectedLandmarkId(null);
                      setCamera(clampCamera({ cx: lm.x, cy: lm.y, zoom: 2.5 }));
                    }}
                  >
                    <ZoomIn size={15} /> Zoomer sur ce lieu
                  </button>
                </div>
                <div className="zmap-cluster-list">
                  {selectedCluster.map(marker => (
                    <div className="zmap-cluster-row" key={marker.markerId}>
                      <button type="button" className="zmap-cluster-open" onClick={() => setModalEntry(marker.entry)}>
                        <span className={`zmap-legend-item cat-${marker.entry.kind}`}>
                          <CatalogGlyph kind={marker.entry.kind} />
                        </span>
                        <span>
                          <b>{marker.entry.name}</b>
                          <small>{mapFilterOptions.find(m => m.id === marker.entry.kind)?.label}</small>
                        </span>
                      </button>
                      <button
                        type="button"
                        className={`zmap-cluster-toggle ${obtained.has(marker.entry.id) ? 'got' : ''}`}
                        onClick={() => onToggle(marker.entry.id)}
                      >
                        {obtained.has(marker.entry.id) ? <Check size={14} /> : 'Obtenu'}
                      </button>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        )}
      </div>

      <EntryDetailModal
        entry={modalEntry}
        list={activeEntriesList}
        obtained={obtained}
        favorites={favorites}
        onClose={() => setModalEntry(null)}
        onSelectEntry={setModalEntry}
        onToggle={onToggle}
        onFavorite={onFavorite}
        onLocate={entry => {
          onLocate(entry);
          setModalEntry(null);
        }}
      />
    </div>
  );
}

function worldYFix(worldMidY: number, relY: number, nextVh: number): number {
  return worldMidY - (relY - 0.5) * nextVh;
}
