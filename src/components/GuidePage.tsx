import { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Check,
  Cog,
  Compass,
  FileText,
  MapPin,
  Search,
  Sparkles,
  X
} from 'lucide-react';
import { catalog, type CatalogEntry } from '../catalog';
import type { Save } from '../db';
import { AUTOMATONS, FAIRY_BOTTLES, SIDE_QUESTS, STORY_CHAPTERS } from '../guideData';
import { MAIN_DUNGEON_IDS } from '../mapData';
import { matchesSearch } from '../searchUtils';
import EntryDetailModal from './EntryDetailModal';
import OriginalArtwork from './OriginalArtwork';

export type GuideTab = 'story' | 'quests' | 'workshop' | 'notes';

type QuestStatusFilter = 'all' | 'todo' | 'done';

const QUEST_REGIONS = [
  'Toutes',
  'Suthorn',
  'Hyrule',
  'Château d’Hyrule',
  'Désert Gerudo',
  'Jabul',
  'Eldin',
  'Hebra',
  'Faron'
];

type Props = {
  save: Save;
  onToggle: (id: string) => void;
  onFavorite: (id: string) => void;
  onUpdateNotes: (notes: string) => void;
  onLocateEntry: (entry: CatalogEntry) => void;
  onLocateDungeon: (dungeonId: string) => void;
  onLocateBottle: (bottleId: string) => void;
  onLocateQuest: (questId: string) => void;
  presetTab?: GuideTab | null;
  onPresetTabHandled?: () => void;
  focusedQuestId?: string | null;
  onFocusedQuestHandled?: () => void;
  focusedChapterId?: string | null;
  onFocusedChapterHandled?: () => void;
};

export default function GuidePage({
  save,
  onToggle,
  onFavorite,
  onUpdateNotes,
  onLocateEntry,
  onLocateDungeon,
  onLocateBottle,
  onLocateQuest,
  presetTab,
  onPresetTabHandled,
  focusedQuestId,
  onFocusedQuestHandled,
  focusedChapterId,
  onFocusedChapterHandled
}: Props) {
  const [tab, setTab] = useState<GuideTab>('story');
  const [questQuery, setQuestQuery] = useState('');
  const [questStatus, setQuestStatus] = useState<QuestStatusFilter>('all');
  const [questRegion, setQuestRegion] = useState('Toutes');
  const [highlightedQuestId, setHighlightedQuestId] = useState<string | null>(null);
  const [highlightedChapterId, setHighlightedChapterId] = useState<string | null>(null);
  const [modalEntry, setModalEntry] = useState<CatalogEntry | null>(null);
  const [bottleIconBroken, setBottleIconBroken] = useState(false);

  const obtained = useMemo(() => new Set(save.checked), [save.checked]);
  const favorites = useMemo(() => new Set(save.favorites), [save.favorites]);

  const catalogById = useMemo(() => {
    const map = new Map<string, CatalogEntry>();
    for (const item of catalog) map.set(item.id, item);
    return map;
  }, []);

  useEffect(() => {
    if (!presetTab) return;
    setTab(presetTab);
    onPresetTabHandled?.();
  }, [presetTab, onPresetTabHandled]);

  const focusQuest = (questId: string) => {
    setTab('quests');
    setQuestQuery('');
    setQuestStatus('all');
    setQuestRegion('Toutes');
    setHighlightedQuestId(questId);
    window.setTimeout(() => {
      document.getElementById(`guide-quest-${questId}`)?.scrollIntoView({
        behavior: 'smooth',
        block: 'center'
      });
    }, 80);
  };

  useEffect(() => {
    if (!focusedQuestId) return;
    focusQuest(focusedQuestId);
    onFocusedQuestHandled?.();
  }, [focusedQuestId, onFocusedQuestHandled]);

  useEffect(() => {
    if (!focusedChapterId) return;
    setTab('story');
    setHighlightedChapterId(focusedChapterId);
    window.setTimeout(() => {
      document.getElementById(`guide-chapter-${focusedChapterId}`)?.scrollIntoView({
        behavior: 'smooth',
        block: 'center'
      });
    }, 80);
    onFocusedChapterHandled?.();
  }, [focusedChapterId, onFocusedChapterHandled]);

  const doneChapters = STORY_CHAPTERS.filter(chapter => obtained.has(chapter.id)).length;
  const doneDungeons = MAIN_DUNGEON_IDS.filter(id => obtained.has(id)).length;
  const doneQuests = SIDE_QUESTS.filter(quest => obtained.has(quest.id)).length;
  const doneAutomatons = AUTOMATONS.filter(item => obtained.has(item.id)).length;
  const doneBottles = FAIRY_BOTTLES.filter(item => obtained.has(item.id)).length;

  const filteredQuests = useMemo(() => {
    return SIDE_QUESTS.filter(quest => {
      if (questRegion !== 'Toutes' && quest.region !== questRegion) return false;
      const isDone = obtained.has(quest.id);
      if (questStatus === 'todo' && isDone) return false;
      if (questStatus === 'done' && !isDone) return false;
      if (!questQuery.trim()) return true;
      return matchesSearch(
        `${quest.number} ${quest.name} ${quest.region} ${quest.place} ${quest.giver} ${quest.reward} ${quest.steps}`,
        questQuery
      );
    });
  }, [questQuery, questStatus, questRegion, obtained]);

  return (
    <>
      <div className="guide-tabs" role="tablist" aria-label="Rubriques du guide">
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'story'}
          className={tab === 'story' ? 'active' : ''}
          onClick={() => setTab('story')}
        >
          <Compass size={15} /> Cheminement ({STORY_CHAPTERS.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'quests'}
          className={tab === 'quests' ? 'active' : ''}
          onClick={() => setTab('quests')}
        >
          <BookOpen size={15} /> Quêtes ({doneQuests}/{SIDE_QUESTS.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'workshop'}
          className={tab === 'workshop' ? 'active' : ''}
          onClick={() => setTab('workshop')}
        >
          <Cog size={15} /> Igor &amp; Flacons
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'notes'}
          className={tab === 'notes' ? 'active' : ''}
          onClick={() => setTab('notes')}
        >
          <FileText size={15} /> Notes
        </button>
      </div>

      {tab === 'story' && (
        <>
          <div className="banner">
            <Compass size={20} />
            <p>
              <b>
                {doneChapters}/9 chapitres terminés · {doneDungeons}/8 donjons accomplis
              </b>
              <br />
              Étapes clés, donjons, boss et échos conseillés pour parcourir Hyrule dans l’ordre de votre choix.
            </p>
          </div>

          <div className="chapter-list">
            {STORY_CHAPTERS.map(chapter => {
              const isChapterDone = obtained.has(chapter.id);
              const dungeonId = chapter.dungeonId;
              const isDungeonDone = dungeonId ? obtained.has(dungeonId) : false;
              const recommended = chapter.recommendedEchoIds
                .map(id => catalogById.get(id))
                .filter((item): item is CatalogEntry => Boolean(item));

              return (
                <article
                  id={`guide-chapter-${chapter.id}`}
                  className={`chapter card ${isChapterDone ? 'is-done' : ''} ${highlightedChapterId === chapter.id ? 'is-highlighted' : ''}`}
                  key={chapter.id}
                >
                  <span className="chapter-no">{String(chapter.step).padStart(2, '0')}</span>
                  <div className="chapter-body">
                    <span className="eyebrow">
                      CHAPITRE {chapter.step} · {chapter.name.toLocaleUpperCase('fr')}
                    </span>
                    <h3>{chapter.title}</h3>
                    <p>{chapter.summary}</p>

                    <ul className="guide-steps">
                      {chapter.keySteps.map((stepText, idx) => (
                        <li key={idx}>{stepText}</li>
                      ))}
                    </ul>

                    <div className="guide-dungeon-box">
                      <div>
                        <span className="eyebrow">
                          {chapter.dungeonName ? 'DONJON & BOSS' : 'ÉPREUVE & BOSS'}
                        </span>
                        <b>{chapter.dungeonName ? `${chapter.dungeonName} · ${chapter.bossName}` : chapter.bossName}</b>
                      </div>
                      {dungeonId && (
                        <div className="guide-inline-actions">
                          <button type="button" className="guide-mini-btn" onClick={() => onLocateDungeon(dungeonId)}>
                            <MapPin size={13} /> Carte
                          </button>
                          <button
                            type="button"
                            className={`guide-mini-btn ${isDungeonDone ? 'got' : ''}`}
                            onClick={() => onToggle(dungeonId)}
                          >
                            <Check size={13} /> {isDungeonDone ? 'Donjon terminé' : 'Valider donjon'}
                          </button>
                        </div>
                      )}
                    </div>

                    {recommended.length > 0 && (
                      <div className="guide-echo-strip">
                        <span className="eyebrow">ÉCHOS CONSEILLÉS</span>
                        <div className="guide-chip-row">
                          {recommended.map(echoItem => (
                            <button
                              type="button"
                              key={echoItem.id}
                              className={`guide-echo-chip ${obtained.has(echoItem.id) ? 'got' : ''}`}
                              onClick={() => setModalEntry(echoItem)}
                            >
                              {echoItem.name}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    <button type="button" className="checkline" onClick={() => onToggle(chapter.id)}>
                      <span className={`check ${isChapterDone ? 'checked' : ''}`}>
                        {isChapterDone && <Check size={14} />}
                      </span>
                      {isChapterDone ? 'Chapitre terminé' : 'Marquer le chapitre comme terminé'}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </>
      )}

      {tab === 'quests' && (
        <>
          <div className="banner">
            <Sparkles size={20} />
            <p>
              <b>
                {doneQuests} / {SIDE_QUESTS.length} quêtes secondaires terminées
              </b>
              <br />
              Chaque quête cochée met à jour votre jauge dans Progression et sur la carte interactive.
            </p>
          </div>

          <div className="searchbox">
            <Search size={17} />
            <input
              aria-label="Rechercher une quête secondaire"
              placeholder="Nom, PNJ, région, récompense…"
              value={questQuery}
              onChange={event => setQuestQuery(event.target.value)}
            />
            {questQuery && (
              <button
                type="button"
                className="search-clear"
                aria-label="Effacer la recherche de quêtes"
                onClick={() => setQuestQuery('')}
              >
                <X size={16} />
              </button>
            )}
          </div>

          <div className="subfilter-row" aria-label="Statut des quêtes">
            <button
              type="button"
              className={questStatus === 'all' ? 'active' : ''}
              onClick={() => setQuestStatus('all')}
            >
              Toutes ({SIDE_QUESTS.length})
            </button>
            <button
              type="button"
              className={questStatus === 'todo' ? 'active' : ''}
              onClick={() => setQuestStatus('todo')}
            >
              À faire ({SIDE_QUESTS.length - doneQuests})
            </button>
            <button
              type="button"
              className={questStatus === 'done' ? 'active' : ''}
              onClick={() => setQuestStatus('done')}
            >
              Terminées ({doneQuests})
            </button>
          </div>

          <div className="chips" aria-label="Filtrer les quêtes par région">
            {QUEST_REGIONS.map(regionName => (
              <button
                type="button"
                key={regionName}
                className={questRegion === regionName ? 'active' : ''}
                onClick={() => setQuestRegion(regionName)}
              >
                {regionName}
              </button>
            ))}
          </div>

          <div className="guide-quest-list">
            {filteredQuests.length ? (
              filteredQuests.map(quest => {
                const isDone = obtained.has(quest.id);
                const isHighlighted = highlightedQuestId === quest.id;
                return (
                  <article
                    id={`guide-quest-${quest.id}`}
                    key={quest.id}
                    className={`guide-quest-card card ${isDone ? 'is-done' : ''} ${isHighlighted ? 'is-highlighted' : ''}`}
                  >
                    <div className="guide-quest-head">
                      <span className="guide-quest-no">#{String(quest.number).padStart(2, '0')}</span>
                      <div className="guide-quest-title">
                        <span className="eyebrow">
                          {quest.region.toLocaleUpperCase('fr')} · {quest.place}
                        </span>
                        <h3>{quest.name}</h3>
                        <small>
                          PNJ : {quest.giver} · Prérequis : {quest.prerequisite}
                        </small>
                      </div>
                    </div>

                    <p className="guide-quest-steps">{quest.steps}</p>

                    <div className="guide-quest-footer">
                      <span className="guide-reward-pill">Récompense : {quest.reward}</span>
                      <div className="guide-inline-actions">
                        <button type="button" className="guide-mini-btn" onClick={() => onLocateQuest(quest.id)}>
                          <MapPin size={13} /> Carte
                        </button>
                        <button
                          type="button"
                          className={`guide-mini-btn ${isDone ? 'got' : ''}`}
                          onClick={() => onToggle(quest.id)}
                        >
                          <Check size={13} /> {isDone ? 'Terminée' : 'Valider'}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })
            ) : (
              <div className="card empty-catalog">
                <b>Aucune quête ne correspond à ce filtre</b>
                <p>Essayez une autre région ou réinitialisez la recherche.</p>
              </div>
            )}
          </div>
        </>
      )}

      {tab === 'workshop' && (
        <>
          <div className="section-title">
            <div>
              <span className="eyebrow">ATELIER D’IGOR</span>
              <h2>Les 6 Automates ({doneAutomatons}/6)</h2>
            </div>
          </div>

          <div className="guide-workshop-grid">
            {AUTOMATONS.map(automaton => {
              const catEntry = catalogById.get(automaton.id);
              const isDone = obtained.has(automaton.id);
              const reqEchoes = automaton.requiredEchoIds
                .map(id => catalogById.get(id))
                .filter((item): item is CatalogEntry => Boolean(item));

              return (
                <article className={`guide-workshop-card card ${isDone ? 'is-done' : ''}`} key={automaton.id}>
                  <div className="guide-workshop-head">
                    {catEntry && <OriginalArtwork entry={catEntry} compact />}
                    <div className="guide-workshop-copy">
                      <span className="eyebrow">
                        AUTOMATE #{automaton.number} · {automaton.questTitle.toLocaleUpperCase('fr')}
                      </span>
                      <h3>{automaton.name}</h3>
                      <small>{automaton.effect}</small>
                    </div>
                  </div>

                  <div className="guide-workshop-reqs">
                    <span className="eyebrow">ÉCHOS &amp; OBJET REQUIS</span>
                    <div className="guide-chip-row">
                      {reqEchoes.map(echoItem => (
                        <button
                          type="button"
                          key={echoItem.id}
                          className={`guide-echo-chip ${obtained.has(echoItem.id) ? 'got' : ''}`}
                          onClick={() => setModalEntry(echoItem)}
                        >
                          {echoItem.name}
                        </button>
                      ))}
                    </div>
                    <p className="guide-special-item">Objet : {automaton.requiredSpecialItem}</p>
                  </div>

                  <div className="guide-inline-actions guide-card-actions">
                    {catEntry && (
                      <>
                        <button type="button" className="guide-mini-btn" onClick={() => setModalEntry(catEntry)}>
                          Fiche
                        </button>
                        <button type="button" className="guide-mini-btn" onClick={() => onLocateEntry(catEntry)}>
                          <MapPin size={13} /> Carte
                        </button>
                      </>
                    )}
                    <button
                      type="button"
                      className={`guide-mini-btn ${isDone ? 'got' : ''}`}
                      onClick={() => onToggle(automaton.id)}
                    >
                      <Check size={13} /> {isDone ? 'Fabriqué' : 'Marquer fabriqué'}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="section-title guide-section-gap">
            <div>
              <span className="eyebrow">SURVIE &amp; FÉES</span>
              <h2>Les 4 Flacons à fée ({doneBottles}/4)</h2>
            </div>
          </div>

          <div className="guide-workshop-grid">
            {FAIRY_BOTTLES.map(bottle => {
              const isDone = obtained.has(bottle.id);
              return (
                <article className={`guide-workshop-card card ${isDone ? 'is-done' : ''}`} key={bottle.id}>
                  <div className="guide-workshop-head">
                    <div className="guide-bottle-art">
                      {!bottleIconBroken ? (
                        <img
                          src="./images/bottles/fairy-bottle.png"
                          alt={bottle.name}
                          loading="lazy"
                          onError={() => setBottleIconBroken(true)}
                        />
                      ) : (
                        <span aria-hidden="true">♧</span>
                      )}
                    </div>
                    <div className="guide-workshop-copy">
                      <span className="eyebrow">
                        FLACON #{bottle.number} · {bottle.region.toLocaleUpperCase('fr')}
                      </span>
                      <h3>{bottle.name}</h3>
                      <small>{bottle.place}</small>
                    </div>
                  </div>

                  <p className="guide-quest-steps">
                    <b>Condition :</b> {bottle.condition}. {bottle.description}
                  </p>

                  <div className="guide-inline-actions guide-card-actions">
                    <button type="button" className="guide-mini-btn" onClick={() => onLocateBottle(bottle.id)}>
                      <MapPin size={13} /> Voir sur la carte
                    </button>
                    {bottle.relatedQuestId && (
                      <button
                        type="button"
                        className="guide-mini-btn"
                        onClick={() => focusQuest(bottle.relatedQuestId!)}
                      >
                        Quête liée
                      </button>
                    )}
                    <button
                      type="button"
                      className={`guide-mini-btn ${isDone ? 'got' : ''}`}
                      onClick={() => onToggle(bottle.id)}
                    >
                      <Check size={13} /> {isDone ? 'Obtenu' : 'Marquer obtenu'}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </>
      )}

      {tab === 'notes' && (
        <section className="card notes">
          <h3>Notes personnelles</h3>
          <textarea
            value={save.notes}
            onChange={event => onUpdateNotes(event.target.value)}
            placeholder="Vos astuces, indices et objectifs…"
          />
        </section>
      )}

      <EntryDetailModal
        entry={modalEntry}
        obtained={obtained}
        favorites={favorites}
        onClose={() => setModalEntry(null)}
        onSelectEntry={setModalEntry}
        onToggle={onToggle}
        onFavorite={onFavorite}
        onLocate={entry => {
          onLocateEntry(entry);
          setModalEntry(null);
        }}
      />
    </>
  );
}
