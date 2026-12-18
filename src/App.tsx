import { useEffect, useMemo, useRef, useState, type CSSProperties, type FormEvent } from 'react';
import {
  BookOpen,
  Check,
  ChevronRight,
  Compass,
  Download,
  HardDriveDownload,
  Home,
  Map,
  MapPin,
  Moon,
  Plus,
  RefreshCw,
  Search,
  Settings2,
  Shield,
  Sparkles,
  Sun,
  Upload,
  Utensils,
  Wifi,
  WifiOff,
  X
} from 'lucide-react';
import { catalog, type CatalogEntry, type CatalogKind } from './catalog';
import CatalogPage from './components/CatalogPage';
import GlobalSearchModal from './components/GlobalSearchModal';
import GuidePage, { type GuideTab } from './components/GuidePage';
import MapPanel, { type MapLayerPreset, type MapRegionPreset } from './components/MapPanel';
import RecipesPage from './components/RecipesPage';
import { categories, sections, type Section } from './data';
import {
  emptySave,
  exportCorruptBackup,
  exportSave,
  importSave,
  readSaveOutcome,
  writeSave,
  type Save
} from './db';
import { AUTOMATONS, FAIRY_BOTTLES, SIDE_QUESTS } from './guideData';
import { MAP_COLLECTIBLES } from './mapCollectibles';
import { MAIN_DUNGEON_IDS, MAP_POIS } from './mapData';
import { getOfflineCacheStatus, preloadAllOfflineImages, TOTAL_OFFLINE_IMAGES } from './offlineImages';
import { computeRegionalProgress } from './regionProgress';

type StorageStatus = 'loading' | 'ok' | 'corrupt' | 'unavailable';

const icons = [Home, Map, BookOpen, Check, Utensils, Compass];

function App() {
  const [page, setPage] = useState<Section>('Accueil');
  const [save, setSave] = useState<Save>(emptySave);
  const [storageStatus, setStorageStatus] = useState<StorageStatus>('loading');
  const [region, setRegion] = useState('Toutes');
  const [notice, setNotice] = useState('');
  const [mapFocusEntryId, setMapFocusEntryId] = useState<string | null>(null);
  const [catalogFocusId, setCatalogFocusId] = useState<string | null>(null);
  const [recipeFocusId, setRecipeFocusId] = useState<string | null>(null);
  const [focusedCollectibleId, setFocusedCollectibleId] = useState<string | null>(null);
  const [focusedPoiId, setFocusedPoiId] = useState<string | null>(null);
  const [presetCatalogKind, setPresetCatalogKind] = useState<'all' | CatalogKind | null>(null);
  const [presetMapLayer, setPresetMapLayer] = useState<MapLayerPreset | null>(null);
  const [presetRegionView, setPresetRegionView] = useState<MapRegionPreset | null>(null);
  const [presetGuideTab, setPresetGuideTab] = useState<GuideTab | null>(null);
  const [focusedQuestId, setFocusedQuestId] = useState<string | null>(null);
  const [focusedChapterId, setFocusedChapterId] = useState<string | null>(null);
  const [globalSearchOpen, setGlobalSearchOpen] = useState(false);
  const [regionFilter, setRegionFilter] = useState<'all' | 'todo' | 'done'>('all');
  const [isOnline, setIsOnline] = useState<boolean>(() =>
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );
  const [offlineCache, setOfflineCache] = useState<{
    supported: boolean;
    cached: number;
    total: number;
    loading: boolean;
    running: boolean;
    failed: number;
  }>({
    supported: true,
    cached: 0,
    total: TOTAL_OFFLINE_IMAGES,
    loading: true,
    running: false,
    failed: 0
  });
  const preloadAbortRef = useRef<AbortController | null>(null);
  const [addingGoal, setAddingGoal] = useState(false);
  const [goalDraft, setGoalDraft] = useState('');
  const skipNextWrite = useRef(true);

  useEffect(() => {
    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  useEffect(() => {
    let active = true;
    getOfflineCacheStatus().then(status => {
      if (!active) return;
      setOfflineCache(prev => ({
        ...prev,
        supported: status.supported,
        cached: status.cached,
        total: status.total,
        loading: false
      }));
    });
    return () => {
      active = false;
    };
  }, [page]);

  useEffect(() => {
    return () => {
      preloadAbortRef.current?.abort();
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setGlobalSearchOpen(v => !v);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    let active = true;
    readSaveOutcome().then(outcome => {
      if (!active) return;
      skipNextWrite.current = true;
      setSave(outcome.save);
      setPage(
        (sections as string[]).includes(outcome.save.lastSection)
          ? (outcome.save.lastSection as Section)
          : 'Accueil'
      );
      setStorageStatus(outcome.status);
      if (outcome.status === 'corrupt') {
        setNotice(
          'Sauvegarde locale incompatible mise en sécurité. Importez un JSON ou réactivez le stockage dans Progression.'
        );
      } else if (outcome.status === 'unavailable') {
        setNotice('Stockage local indisponible sur ce navigateur. Pensez à exporter votre sauvegarde JSON.');
      }
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (storageStatus !== 'ok') return;
    if (skipNextWrite.current) {
      skipNextWrite.current = false;
      return;
    }
    writeSave({ ...save, lastSection: page }).catch(() =>
      setNotice('Enregistrement impossible sur cet appareil.')
    );
  }, [save, page, storageStatus]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [page]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', save.dark);
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute('content', save.dark ? '#10251f' : '#173b31');
    }
  }, [save.dark]);

  const update = (fn: (s: Save) => Save) => setSave(s => fn({ ...s }));
  const toggle = (id: string) =>
    update(s => ({
      ...s,
      checked: s.checked.includes(id) ? s.checked.filter(x => x !== id) : [...s.checked, id]
    }));

  const checkedEchoes = catalog.filter(entry => entry.kind === 'echo' && save.checked.includes(entry.id)).length;
  const checkedIngredients = catalog.filter(
    entry => entry.kind === 'ingredient' && save.checked.includes(entry.id)
  ).length;
  const checkedRecipes = catalog.filter(entry => entry.kind === 'recipe' && save.checked.includes(entry.id)).length;
  const checkedAccessories = catalog.filter(
    entry => entry.kind === 'accessory' && save.checked.includes(entry.id)
  ).length;
  const checkedOutfits = catalog.filter(
    entry => entry.kind === 'equipment' && entry.countsAsOutfit && save.checked.includes(entry.id)
  ).length;
  const checkedHearts = MAP_COLLECTIBLES.filter(
    item => item.kind === 'heart' && save.checked.includes(item.id)
  ).length;
  const checkedCrystals = MAP_COLLECTIBLES.filter(
    item => item.kind === 'crystal' && save.checked.includes(item.id)
  ).reduce((sum, item) => sum + item.amount, 0);
  const checkedStamps = MAP_COLLECTIBLES.filter(
    item => item.kind === 'stamp' && save.checked.includes(item.id)
  ).length;
  const checkedWaypoints = MAP_POIS.filter(
    poi => poi.poiKind === 'waypoint' && save.checked.includes(poi.id)
  ).length;
  const checkedQuests = SIDE_QUESTS.filter(quest => save.checked.includes(quest.id)).length;
  const checkedAutomatons = AUTOMATONS.filter(item => save.checked.includes(item.id)).length;
  const checkedBottles = FAIRY_BOTTLES.filter(bottle => save.checked.includes(bottle.id)).length;
  const checkedDungeons = MAIN_DUNGEON_IDS.filter(id => save.checked.includes(id)).length;

  const checkedFloor = (id: string): number => {
    if (id === 'echoes') return checkedEchoes;
    if (id === 'ingredients') return checkedIngredients;
    if (id === 'recipes') return checkedRecipes;
    if (id === 'accessories') return checkedAccessories;
    if (id === 'outfits') return checkedOutfits;
    if (id === 'hearts') return checkedHearts;
    if (id === 'crystals') return checkedCrystals;
    if (id === 'stamps') return checkedStamps;
    if (id === 'waypoints') return checkedWaypoints;
    if (id === 'quests') return checkedQuests;
    if (id === 'automatons') return checkedAutomatons;
    if (id === 'bottles') return checkedBottles;
    if (id === 'dungeons') return checkedDungeons;
    return 0;
  };

  const count = (id: string) => {
    const manual = save.counts[id] || 0;
    return Math.max(manual, checkedFloor(id));
  };

  const percent = useMemo(
    () =>
      Math.round(
        (categories.reduce((a, c) => a + Math.min(count(c.id), c.total) / c.total, 0) / categories.length) * 100
      ),
    [save]
  );

  const regionalProgress = useMemo(() => computeRegionalProgress(save.checked), [save.checked]);
  const completedRegionsCount = useMemo(
    () => regionalProgress.filter(item => item.isComplete).length,
    [regionalProgress]
  );
  const homePriorityRegions = useMemo(() => {
    const incomplete = regionalProgress.filter(item => !item.isComplete);
    const hasProgress = incomplete.some(item => item.doneChecks > 0);
    const ordered = hasProgress
      ? [...incomplete].sort((a, b) => b.percent - a.percent || b.doneChecks - a.doneChecks)
      : incomplete;
    return ordered.slice(0, 3);
  }, [regionalProgress]);
  const filteredRegions = useMemo(() => {
    if (regionFilter === 'todo') return regionalProgress.filter(item => !item.isComplete);
    if (regionFilter === 'done') return regionalProgress.filter(item => item.isComplete);
    return regionalProgress;
  }, [regionalProgress, regionFilter]);

  function openRegionOnMap(regionId: string, onlyMissing: boolean) {
    setPresetRegionView({ region: regionId, onlyMissing });
    setPage('Carte');
  }

  function openRegionalBreakdown() {
    setPage('Progression');
    window.setTimeout(() => {
      document.getElementById('regional-progress-section')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }, 90);
  }

  async function refreshOfflineCacheStatus() {
    setOfflineCache(prev => ({ ...prev, loading: true }));
    const status = await getOfflineCacheStatus();
    setOfflineCache(prev => ({
      ...prev,
      supported: status.supported,
      cached: status.cached,
      total: status.total,
      loading: false
    }));
  }

  async function handlePreloadImages() {
    if (offlineCache.running) return;
    const controller = new AbortController();
    preloadAbortRef.current = controller;
    setOfflineCache(prev => ({ ...prev, running: true, failed: 0, loading: false }));

    const result = await preloadAllOfflineImages({
      signal: controller.signal,
      onProgress: (done, total) => {
        setOfflineCache(prev => ({ ...prev, cached: done, total }));
      }
    });

    const aborted = controller.signal.aborted;
    preloadAbortRef.current = null;
    setOfflineCache(prev => ({
      ...prev,
      cached: result.cached,
      total: result.total,
      running: false,
      failed: result.failed
    }));

    if (aborted) {
      setNotice('Téléchargement hors-ligne interrompu.');
    } else if (result.failed > 0) {
      setNotice(
        `${result.cached} / ${result.total} visuels enregistrés (${result.failed} échec${result.failed > 1 ? 's' : ''}). Réessayez en étant connecté.`
      );
    } else {
      setNotice(`${result.cached} / ${result.total} visuels enregistrés pour le mode hors-ligne.`);
    }
  }

  function handleCancelPreload() {
    preloadAbortRef.current?.abort();
  }

  async function handleImport(file?: File) {
    if (!file) return;
    try {
      const next = await importSave(file);
      skipNextWrite.current = false;
      setSave(next);
      setStorageStatus('ok');
      await writeSave({ ...next, lastSection: page });
      setNotice('Sauvegarde importée.');
    } catch (e) {
      setNotice(e instanceof Error ? e.message : 'Fichier invalide.');
    }
  }

  async function reactivateStorage() {
    try {
      skipNextWrite.current = false;
      await writeSave({ ...save, lastSection: page });
      setStorageStatus('ok');
      setNotice('Enregistrement local réactivé sur cet appareil.');
    } catch {
      setNotice('Enregistrement impossible sur cet appareil.');
    }
  }

  async function handleExportCorruptBackup() {
    const exported = await exportCorruptBackup();
    setNotice(
      exported
        ? 'Copie brute de secours téléchargée.'
        : 'Aucune copie brute de secours trouvée sur cet appareil.'
    );
  }

  function submitGoal(event?: FormEvent) {
    event?.preventDefault();
    const trimmed = goalDraft.trim();
    if (!trimmed) return;
    update(s => ({ ...s, goals: [...s.goals, trimmed] }));
    setGoalDraft('');
    setAddingGoal(false);
  }

  function cancelGoal() {
    setGoalDraft('');
    setAddingGoal(false);
  }

  function locate(entry: CatalogEntry) {
    setRegion(entry.locations[0]?.region || 'Toutes');
    setMapFocusEntryId(entry.id);
    setPage('Carte');
  }

  function openCatalogEntry(entry: CatalogEntry) {
    setPresetCatalogKind(entry.kind);
    setCatalogFocusId(entry.id);
    setPage('Encyclopédie');
  }

  function openRecipeEntry(entry: CatalogEntry) {
    setRecipeFocusId(entry.id);
    setPage('Recettes');
  }

  const toggleFavorite = (id: string) =>
    update(s => ({
      ...s,
      favorites: s.favorites.includes(id) ? s.favorites.filter(x => x !== id) : [...s.favorites, id]
    }));

  const title = page === 'Encyclopédie' ? 'Encyclopédie' : page;

  const isMapPage = page === 'Carte';

  return (
    <div className={`${save.dark ? 'app dark' : 'app'} ${isMapPage ? 'is-map-page' : ''}`}>
      <header className="topbar">
        <div className="brand">
          <div className="crest">✦</div>
          <div>
            <div className="brand-name">
              Echoes <span>Companion</span>
            </div>
            <div className="brand-sub">CARNET D’AVENTURE</div>
          </div>
        </div>
        <nav className="desktop-nav" aria-label="Navigation ordinateur">
          {sections.map((s, i) => {
            const Icon = icons[i];
            return (
              <button type="button" key={s} onClick={() => setPage(s)} className={page === s ? 'current' : ''}>
                <Icon size={16} strokeWidth={page === s ? 2.3 : 1.8} />
                <span>{s}</span>
              </button>
            );
          })}
        </nav>
        <div className="topbar-actions">
          <button
            type="button"
            className="icon-btn topbar-search-btn"
            aria-label="Recherche globale"
            title="Recherche globale (⌘K)"
            onClick={() => setGlobalSearchOpen(true)}
          >
            <Search size={18} />
            <kbd className="topbar-kbd">⌘K</kbd>
          </button>
          <button
            type="button"
            className="icon-btn"
            aria-label="Changer de thème"
            onClick={() => update(s => ({ ...s, dark: !s.dark }))}
          >
            {save.dark ? <Sun size={19} /> : <Moon size={19} />}
          </button>
        </div>
      </header>

      <main className="content">
        {!isMapPage && (
          <div className="page-heading">
            <div>
              <div className="eyebrow">HYRULE · JOURNAL PERSONNEL</div>
              <h1>{title}</h1>
            </div>
            <div className="orb">{page === 'Accueil' ? <Sparkles size={20} /> : <Compass size={20} />}</div>
          </div>
        )}

        {notice && (
          <div className="notice" role="status" onClick={() => setNotice('')}>
            <span>{notice}</span>
            <X size={15} />
          </div>
        )}

        {page === 'Accueil' && (
          <>
            <section className="hero">
              <div className="hero-glow" />
              <div className="hero-copy">
                <span className="tag">✦ VOTRE AVENTURE</span>
                <h2>
                  Chaque découverte
                  <br />
                  vous rapproche du
                  <br />
                  <em>cœur d’Hyrule.</em>
                </h2>
                <p>Votre carnet se sauvegarde automatiquement sur cet appareil.</p>
              </div>
              <div className="progress-ring" style={{ '--progress': `${percent * 3.6}deg` } as CSSProperties}>
                <span>
                  {percent}
                  <small>%</small>
                </span>
              </div>
            </section>

            <div className="section-title">
              <div>
                <span className="eyebrow">EN UN COUP D’ŒIL</span>
                <h2>Votre progression</h2>
              </div>
              <button type="button" className="text-action" onClick={() => setPage('Progression')}>
                Tout voir <ChevronRight size={15} />
              </button>
            </div>

            <div className="mini-grid">
              {categories.slice(0, 4).map(c => (
                <button type="button" className="mini-card" key={c.id} onClick={() => setPage('Progression')}>
                  <span className="mini-icon">{c.icon}</span>
                  <b>
                    {count(c.id)}
                    <i> / {c.total}</i>
                  </b>
                  <small>{c.label}</small>
                  <div className="bar">
                    <span style={{ width: `${Math.min(100, (count(c.id) / c.total) * 100)}%` }} />
                  </div>
                </button>
              ))}
            </div>

            <div className="section-title">
              <div>
                <span className="eyebrow">EXPLORATION D’HYRULE</span>
                <h2>
                  Régions à fouiller <small className="region-heading-count">{completedRegionsCount}/10 à 100 %</small>
                </h2>
              </div>
              <button type="button" className="text-action" onClick={openRegionalBreakdown}>
                Les 10 régions <ChevronRight size={15} />
              </button>
            </div>

            {homePriorityRegions.length === 0 ? (
              <div className="card region-all-done">
                <Sparkles size={18} />
                <span>Toutes les régions d’Hyrule sont complétées à 100 % !</span>
              </div>
            ) : (
              <div className="home-regions-list">
                {homePriorityRegions.map(item => (
                  <div className="region-mini-row" key={item.regionId}>
                    <div className="region-mini-copy">
                      <div className="region-mini-head">
                        <b>{item.label}</b>
                        <span>
                          {item.doneChecks}/{item.totalChecks} · {item.percent}%
                        </span>
                      </div>
                      <div className="bar">
                        <span style={{ width: `${item.percent}%` }} />
                      </div>
                    </div>
                    <button
                      type="button"
                      className="region-mini-go"
                      onClick={() => openRegionOnMap(item.regionId, item.doneChecks > 0 && item.remainingChecks > 0)}
                    >
                      <MapPin size={14} /> Carte
                    </button>
                  </div>
                ))}
              </div>
            )}

            <section className="discovery card">
              <div className="discovery-icon">✧</div>
              <div>
                <span className="eyebrow">CARNET DE VOYAGE</span>
                <h3>Votre prochaine étape</h3>
                <p>{save.goals[0] || 'Ajoutez un objectif personnel pour garder le cap.'}</p>
              </div>
              <button
                type="button"
                className="round-action"
                aria-label={addingGoal ? 'Fermer le formulaire d’objectif' : 'Ajouter un objectif'}
                aria-expanded={addingGoal}
                onClick={() => setAddingGoal(v => !v)}
              >
                {addingGoal ? <X size={18} /> : <Plus size={18} />}
              </button>
            </section>

            {addingGoal && (
              <form className="goal-form card" onSubmit={submitGoal}>
                <input
                  type="text"
                  aria-label="Nom de votre objectif"
                  placeholder="Ex. : Explorer le sanctuaire Gerudo…"
                  value={goalDraft}
                  onChange={e => setGoalDraft(e.target.value)}
                  autoFocus
                />
                <div className="goal-form-actions">
                  <button type="submit" className="goal-submit" disabled={!goalDraft.trim()}>
                    Ajouter
                  </button>
                  <button type="button" className="goal-cancel" onClick={cancelGoal}>
                    Annuler
                  </button>
                </div>
              </form>
            )}

            <div className="home-links-grid">
              <button
                type="button"
                className="feature-link"
                onClick={() => {
                  setPresetCatalogKind('echo');
                  setPage('Encyclopédie');
                }}
              >
                <span className="feature-icon">
                  <Sparkles />
                </span>
                <span>
                  <b>Pokédex des Échos</b>
                  <small>{count('echoes')}/127 découverts · Coûts Tri, capacités et lieux</small>
                </span>
                <ChevronRight size={18} />
              </button>

              <button
                type="button"
                className="feature-link"
                onClick={() => {
                  setPresetCatalogKind('accessory');
                  setPage('Encyclopédie');
                }}
              >
                <span className="feature-icon">
                  <Shield />
                </span>
                <span>
                  <b>Accessoires &amp; Équipements</b>
                  <small>
                    {count('accessories')}/28 accessoires · {count('outfits')}/11 tenues
                  </small>
                </span>
                <ChevronRight size={18} />
              </button>

              <button type="button" className="feature-link" onClick={() => setPage('Carte')}>
                <span className="feature-icon">
                  <Map />
                </span>
                <span>
                  <b>Explorer Hyrule</b>
                  <small>Carte 100 % · 41 balises, 50 quêtes, cœurs, cristaux &amp; échos</small>
                </span>
                <ChevronRight size={18} />
              </button>

              <button type="button" className="feature-link" onClick={() => setPage('Guide')}>
                <span className="feature-icon">
                  <BookOpen />
                </span>
                <span>
                  <b>Guide &amp; Quêtes 100 %</b>
                  <small>
                    9 chapitres · {count('quests')}/50 quêtes · {count('automatons')}/6 automates · {count('bottles')}/4 flacons
                  </small>
                </span>
                <ChevronRight size={18} />
              </button>
            </div>
          </>
        )}

        {page === 'Carte' && (
          <MapPanel
            region={region}
            setRegion={setRegion}
            focusedId={mapFocusEntryId}
            onClearFocus={() => setMapFocusEntryId(null)}
            focusedCollectibleId={focusedCollectibleId}
            onClearFocusedCollectible={() => setFocusedCollectibleId(null)}
            focusedPoiId={focusedPoiId}
            onClearFocusedPoi={() => setFocusedPoiId(null)}
            presetLayer={presetMapLayer}
            onPresetLayerHandled={() => setPresetMapLayer(null)}
            presetRegionView={presetRegionView}
            onPresetRegionViewHandled={() => setPresetRegionView(null)}
            onOpenGuideQuest={questId => {
              setFocusedQuestId(questId);
              setPage('Guide');
            }}
            save={save}
            onToggle={toggle}
            onFavorite={toggleFavorite}
            onLocate={locate}
          />
        )}

        {page === 'Encyclopédie' && (
          <CatalogPage
            save={save}
            onToggle={toggle}
            onFavorite={toggleFavorite}
            onLocate={locate}
            focusId={catalogFocusId}
            onFocusHandled={() => setCatalogFocusId(null)}
            presetKind={presetCatalogKind}
            onPresetHandled={() => setPresetCatalogKind(null)}
          />
        )}

        {page === 'Progression' && (
          <>
            <div className="banner">
              <Sparkles size={20} />
              <p>
                <b>{percent}% du carnet complété</b>
                <br />
                Moyenne simple des pourcentages de chaque collection suivie, avec un poids égal par catégorie.
              </p>
            </div>

            <div className="progress-list">
              {categories.map(c => {
                const floor = checkedFloor(c.id);
                const currentCount = count(c.id);
                const mapLayerByCategory: Partial<Record<string, MapLayerPreset>> = {
                  hearts: 'heart',
                  crystals: 'crystal',
                  stamps: 'stamp',
                  waypoints: 'waypoint',
                  bottles: 'bottle',
                  dungeons: 'dungeon',
                  quests: 'quest'
                };
                const catalogByCategory: Partial<Record<string, CatalogKind>> = {
                  echoes: 'echo',
                  ingredients: 'ingredient',
                  accessories: 'accessory',
                  outfits: 'equipment',
                  automatons: 'automaton'
                };
                const targetLayer = mapLayerByCategory[c.id];
                const targetCatalog = catalogByCategory[c.id];
                return (
                  <div className="progress-item" key={c.id}>
                    <div className="progress-line">
                      <span className="collection-icon">{c.icon}</span>
                      <div>
                        <b>{c.label}</b>
                        <small>
                          {c.detail}
                          {floor > 0 ? ` · ${floor} ${floor > 1 ? 'cochés' : 'coché'} sur le carnet` : ''}
                        </small>
                        <div className="progress-shortcuts">
                          {targetLayer && (
                            <button
                              type="button"
                              className="progress-map-btn"
                              onClick={() => {
                                setPresetMapLayer(targetLayer);
                                setPage('Carte');
                              }}
                            >
                              <Map size={12} /> Voir sur la carte
                            </button>
                          )}
                          {(c.id === 'quests' || c.id === 'automatons' || c.id === 'bottles' || c.id === 'dungeons') && (
                            <button
                              type="button"
                              className="progress-map-btn"
                              onClick={() => {
                                setPresetGuideTab(
                                  c.id === 'quests' ? 'quests' : c.id === 'dungeons' ? 'story' : 'workshop'
                                );
                                setPage('Guide');
                              }}
                            >
                              <BookOpen size={12} /> Guide
                            </button>
                          )}
                          {targetCatalog && (
                            <button
                              type="button"
                              className="progress-map-btn"
                              onClick={() => {
                                setPresetCatalogKind(targetCatalog);
                                setPage('Encyclopédie');
                              }}
                            >
                              <BookOpen size={12} /> Encyclopédie
                            </button>
                          )}
                          {c.id === 'recipes' && (
                            <button
                              type="button"
                              className="progress-map-btn"
                              onClick={() => setPage('Recettes')}
                            >
                              <Utensils size={12} /> Recettes
                            </button>
                          )}
                        </div>
                      </div>
                      <span className="count-control">
                        <button
                          type="button"
                          aria-label={`Diminuer ${c.label}`}
                          disabled={currentCount <= floor}
                          onClick={() =>
                            update(s => ({
                              ...s,
                              counts: { ...s.counts, [c.id]: Math.max(floor, currentCount - 1) }
                            }))
                          }
                        >
                          −
                        </button>
                        <strong>{currentCount}</strong>
                        <button
                          type="button"
                          aria-label={`Augmenter ${c.label}`}
                          disabled={currentCount >= c.total}
                          onClick={() =>
                            update(s => ({
                              ...s,
                              counts: { ...s.counts, [c.id]: Math.min(c.total, currentCount + 1) }
                            }))
                          }
                        >
                          +
                        </button>
                        <i>/ {c.total}</i>
                      </span>
                    </div>
                    <div className="bar">
                      <span style={{ width: `${Math.min(100, (currentCount / c.total) * 100)}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>

            <section id="regional-progress-section" className="region-section">
              <div className="section-title">
                <div>
                  <span className="eyebrow">CHASSE AU 100 %</span>
                  <h2>Bilan par région</h2>
                  <p className="region-section-sub">
                    {completedRegionsCount} / {regionalProgress.length} régions complétées à 100 %
                  </p>
                </div>
              </div>

              <div className="subfilter-row region-filter-row" aria-label="Filtrer les régions">
                <button
                  type="button"
                  className={regionFilter === 'all' ? 'active' : ''}
                  onClick={() => setRegionFilter('all')}
                >
                  Toutes ({regionalProgress.length})
                </button>
                <button
                  type="button"
                  className={regionFilter === 'todo' ? 'active' : ''}
                  onClick={() => setRegionFilter('todo')}
                >
                  À fouiller ({regionalProgress.length - completedRegionsCount})
                </button>
                <button
                  type="button"
                  className={regionFilter === 'done' ? 'active' : ''}
                  onClick={() => setRegionFilter('done')}
                >
                  Terminées ({completedRegionsCount})
                </button>
              </div>

              {filteredRegions.length === 0 ? (
                <div className="card region-empty">
                  <p className="muted">Aucune région ne correspond à ce filtre pour le moment.</p>
                </div>
              ) : (
                <div className="region-progress-grid">
                  {filteredRegions.map(r => (
                    <article className={`card region-card ${r.isComplete ? 'is-complete' : ''}`} key={r.regionId}>
                      <div className="region-card-head">
                        <div className="region-card-title">
                          <h3>{r.label}</h3>
                          <small>{r.subtitle}</small>
                        </div>
                        <span className={`region-pct ${r.isComplete ? 'is-complete' : ''}`}>{r.percent}%</span>
                      </div>

                      <div className="region-bar-wrap">
                        <div className="bar">
                          <span style={{ width: `${r.percent}%` }} />
                        </div>
                        <small>
                          {r.doneChecks} / {r.totalChecks} objectifs
                          {r.remainingChecks > 0 ? ` · ${r.remainingChecks} restant${r.remainingChecks > 1 ? 's' : ''}` : ' · Complet'}
                        </small>
                      </div>

                      <div className="region-metrics">
                        {r.metrics.map(m => (
                          <span
                            key={m.key}
                            className={`region-metric-pill ${m.done >= m.total ? 'is-done' : ''}`}
                            title={m.label}
                          >
                            <span aria-hidden="true">{m.icon}</span>
                            <b>
                              {m.done}/{m.total}
                            </b>
                          </span>
                        ))}
                      </div>

                      <div className="region-card-actions">
                        <button
                          type="button"
                          className="region-btn"
                          onClick={() => openRegionOnMap(r.regionId, false)}
                        >
                          <Map size={14} /> Voir sur la carte
                        </button>
                        {r.remainingChecks > 0 && (
                          <button
                            type="button"
                            className="region-btn is-primary"
                            onClick={() => openRegionOnMap(r.regionId, true)}
                          >
                            <MapPin size={14} /> À trouver ({r.remainingChecks})
                          </button>
                        )}
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </section>

            <section className="card goals">
              <div className="section-title">
                <h2>Objectifs personnels</h2>
                <button
                  type="button"
                  className="add-btn"
                  aria-expanded={addingGoal}
                  onClick={() => setAddingGoal(v => !v)}
                >
                  {addingGoal ? (
                    <>
                      <X size={16} /> Fermer
                    </>
                  ) : (
                    <>
                      <Plus size={16} /> Ajouter
                    </>
                  )}
                </button>
              </div>

              {addingGoal && (
                <form className="goal-form goal-form-inline" onSubmit={submitGoal}>
                  <input
                    type="text"
                    aria-label="Nom de votre objectif"
                    placeholder="Ex. : Trouver le dernier fragment de cœur…"
                    value={goalDraft}
                    onChange={e => setGoalDraft(e.target.value)}
                    autoFocus
                  />
                  <div className="goal-form-actions">
                    <button type="submit" className="goal-submit" disabled={!goalDraft.trim()}>
                      Ajouter
                    </button>
                    <button type="button" className="goal-cancel" onClick={cancelGoal}>
                      Annuler
                    </button>
                  </div>
                </form>
              )}

              {save.goals.length === 0 ? (
                <p className="muted">Aucun objectif pour le moment.</p>
              ) : (
                save.goals.map((g, i) => (
                  <div className="goal-row" key={`${g}-${i}`}>
                    <button
                      type="button"
                      className="check goal-done"
                      aria-label="Marquer l’objectif comme terminé"
                      onClick={() => update(s => ({ ...s, goals: s.goals.filter((_, n) => n !== i) }))}
                    >
                      <Check size={15} />
                    </button>
                    <span className="goal-text">{g}</span>
                    <button
                      type="button"
                      className="remove"
                      aria-label="Supprimer l’objectif"
                      onClick={() => update(s => ({ ...s, goals: s.goals.filter((_, n) => n !== i) }))}
                    >
                      <X size={16} />
                    </button>
                  </div>
                ))
              )}
            </section>

            <section className="card offline-card" aria-label="Mode hors-ligne intégral">
              <div className="offline-head">
                <div>
                  <span className="eyebrow">MODE HORS-LIGNE (PWA)</span>
                  <h2>Visuels prêts sans réseau</h2>
                </div>
                <div className="offline-badges">
                  <span className={`offline-pill ${isOnline ? '' : 'is-offline'}`}>
                    {isOnline ? <Wifi size={12} /> : <WifiOff size={12} />}
                    {isOnline ? 'En ligne' : 'Hors connexion'}
                  </span>
                  <span
                    className={`offline-pill ${offlineCache.cached >= offlineCache.total ? 'is-ready' : ''}`}
                  >
                    {offlineCache.cached >= offlineCache.total ? (
                      <>
                        <Check size={12} /> Prêt hors-ligne
                      </>
                    ) : offlineCache.loading ? (
                      'Vérification…'
                    ) : (
                      `${offlineCache.cached} / ${offlineCache.total}`
                    )}
                  </span>
                </div>
              </div>

              <p className="muted offline-copy">
                L’interface et les textes fonctionnent déjà hors connexion. Ce bouton enregistre en une fois la carte
                colorée d’Hyrule et toutes les icônes ({offlineCache.total} visuels, ~7,5 Mo) pour consulter le carnet
                en train, en avion ou sans réseau mobile.
              </p>

              {!offlineCache.supported ? (
                <p className="offline-warning">
                  Le cache hors-ligne avancé (`CacheStorage`) n’est pas disponible sur ce navigateur.
                </p>
              ) : (
                <>
                  <div className="offline-progress-row">
                    <div className="bar">
                      <span
                        style={{
                          width: `${Math.min(100, Math.round((offlineCache.cached / offlineCache.total) * 100))}%`
                        }}
                      />
                    </div>
                    <small>
                      {offlineCache.cached} / {offlineCache.total} visuels en cache (
                      {Math.round((offlineCache.cached / offlineCache.total) * 100)}%)
                    </small>
                  </div>

                  <div className="offline-actions">
                    {offlineCache.running ? (
                      <>
                        <button type="button" className="tool-primary" disabled>
                          <HardDriveDownload size={16} /> Téléchargement… {offlineCache.cached} / {offlineCache.total}
                        </button>
                        <button type="button" onClick={handleCancelPreload}>
                          <X size={15} /> Annuler
                        </button>
                      </>
                    ) : offlineCache.cached >= offlineCache.total ? (
                      <>
                        <button type="button" className="offline-ready-btn" disabled>
                          <Check size={16} /> Tous les visuels sont prêts hors-ligne
                        </button>
                        <button type="button" onClick={refreshOfflineCacheStatus}>
                          <RefreshCw size={15} /> Revérifier
                        </button>
                      </>
                    ) : (
                      <button
                        type="button"
                        className="tool-primary"
                        disabled={!isOnline}
                        onClick={handlePreloadImages}
                      >
                        <HardDriveDownload size={16} />{' '}
                        {offlineCache.cached > 0
                          ? `Compléter le cache hors-ligne (${offlineCache.total - offlineCache.cached} restants)`
                          : 'Télécharger tous les visuels (~7,5 Mo)'}
                      </button>
                    )}
                  </div>
                </>
              )}
            </section>

            <details className="data-tools" open={storageStatus !== 'ok'}>
              <summary>
                <Settings2 size={16} /> Sauvegarde et données
              </summary>
              <p>
                Les données restent sur cet appareil. iOS peut supprimer les données locales du navigateur, notamment si
                l’espace manque. Exportez régulièrement une copie.
              </p>
              {storageStatus === 'corrupt' && (
                <div className="storage-warning">
                  <p>
                    Une ancienne sauvegarde incompatible a été détectée et préservée séparément pour éviter toute perte.
                  </p>
                  <div className="tool-actions">
                    <button type="button" onClick={handleExportCorruptBackup}>
                      <Download size={16} /> Télécharger la copie brute
                    </button>
                    <button type="button" className="tool-primary" onClick={reactivateStorage}>
                      Réactiver l’enregistrement local
                    </button>
                  </div>
                </div>
              )}
              <div className="tool-actions">
                <button type="button" onClick={() => exportSave(save)}>
                  <Download size={16} /> Exporter JSON
                </button>
                <label>
                  <Upload size={16} /> Importer JSON
                  <input type="file" accept="application/json" onChange={e => handleImport(e.target.files?.[0])} />
                </label>
              </div>
            </details>
          </>
        )}

        {page === 'Recettes' && (
          <RecipesPage
            save={save}
            onToggle={toggle}
            onFavorite={toggleFavorite}
            onLocate={locate}
            focusId={recipeFocusId}
            onFocusHandled={() => setRecipeFocusId(null)}
          />
        )}

        {page === 'Guide' && (
          <GuidePage
            save={save}
            onToggle={toggle}
            onFavorite={toggleFavorite}
            onUpdateNotes={notes => update(s => ({ ...s, notes }))}
            onLocateEntry={locate}
            onLocateDungeon={dungeonId => {
              setPresetMapLayer('dungeon');
              setFocusedPoiId(dungeonId);
              setPage('Carte');
            }}
            onLocateBottle={bottleId => {
              setPresetMapLayer('bottle');
              setFocusedCollectibleId(bottleId);
              setPage('Carte');
            }}
            onLocateQuest={questId => {
              setPresetMapLayer('quest');
              setFocusedCollectibleId(questId);
              setPage('Carte');
            }}
            presetTab={presetGuideTab}
            onPresetTabHandled={() => setPresetGuideTab(null)}
            focusedQuestId={focusedQuestId}
            onFocusedQuestHandled={() => setFocusedQuestId(null)}
            focusedChapterId={focusedChapterId}
            onFocusedChapterHandled={() => setFocusedChapterId(null)}
          />
        )}

        {!isMapPage && (
          <footer className="fansite-footer">
            <strong>Echoes Companion</strong> est un site de fans non officiel, gratuit et sans but commercial, non
            affilié à Nintendo. <em>The Legend of Zelda: Echoes of Wisdom</em> et les visuels du jeu sont la propriété de
            Nintendo.
          </footer>
        )}
      </main>

      <nav className="bottom-nav" aria-label="Navigation principale">
        {sections.map((s, i) => {
          const Icon = icons[i];
          return (
            <button
              type="button"
              key={s}
              onClick={() => {
                setPage(s);
              }}
              className={page === s ? 'current' : ''}
            >
              <Icon size={20} strokeWidth={page === s ? 2.3 : 1.7} />
              <span>{s === 'Encyclopédie' ? 'Encyclo.' : s}</span>
            </button>
          );
        })}
      </nav>
      <GlobalSearchModal
        open={globalSearchOpen}
        save={save}
        onClose={() => setGlobalSearchOpen(false)}
        onToggle={toggle}
        onOpenCatalogEntry={openCatalogEntry}
        onOpenRecipeEntry={openRecipeEntry}
        onLocateEntryOnMap={locate}
        onOpenQuestInGuide={questId => {
          setFocusedQuestId(questId);
          setPage('Guide');
        }}
        onOpenChapterInGuide={chapterId => {
          setFocusedChapterId(chapterId);
          setPage('Guide');
        }}
        onLocatePoiOnMap={poi => {
          setFocusedPoiId(poi.id);
          setPage('Carte');
        }}
        onLocateCollectibleOnMap={collectible => {
          setFocusedCollectibleId(collectible.id);
          setPage('Carte');
        }}
      />
    </div>
  );
}

export default App;
