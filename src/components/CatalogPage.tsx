import { useEffect, useMemo, useState } from 'react';
import { Check, Heart, MapPin, Search, X } from 'lucide-react';
import { catalog, catalogCoverage, mapFilterOptions, type CatalogEntry, type CatalogKind } from '../catalog';
import type { Save } from '../db';
import OriginalArtwork from './OriginalArtwork';

type Props = {
  save: Save;
  onToggle: (id: string) => void;
  onFavorite: (id: string) => void;
  onLocate: (entry: CatalogEntry) => void;
  focusId: string | null;
  onFocusHandled: () => void;
};
const filters: Array<{ id: 'all' | CatalogKind; label: string }> = [
  { id: 'all', label: 'Tout' }, ...mapFilterOptions.map(item => ({ id: item.id, label: item.label }))
];

export default function CatalogPage({ save, onToggle, onFavorite, onLocate, focusId, onFocusHandled }: Props) {
  const [query, setQuery] = useState('');
  const [kind, setKind] = useState<'all' | CatalogKind>('all');
  const [active, setActive] = useState<CatalogEntry | null>(null);
  useEffect(() => { if (!focusId) return; setActive(catalog.find(entry => entry.id === focusId) || null); onFocusHandled(); }, [focusId, onFocusHandled]);
  const visible = useMemo(() => catalog.filter(entry => {
    const haystack = `${entry.name} ${entry.summary} ${entry.locations.map(location => `${location.region} ${location.description}`).join(' ')}`.toLocaleLowerCase('fr');
    return (kind === 'all' || entry.kind === kind) && haystack.includes(query.toLocaleLowerCase('fr'));
  }), [kind, query]);
  const obtained = new Set(save.checked);
  const favorites = new Set(save.favorites);

  return <>
    <div className="catalog-coverage">
      <div className="coverage-number"><b>{catalogCoverage.registeredEntries}</b><span>fiches enregistrées</span></div>
      <div className="coverage-number"><b>{catalogCoverage.entriesWithOriginalVisual}</b><span>visuels originaux provisoires</span></div>
      <div className="coverage-number"><b>{catalogCoverage.entriesWithVerifiedCoordinates}</b><span>coordonnées vérifiées</span></div>
    </div>
    <div className="banner note-banner catalog-disclaimer"><Search size={18}/><p><b>Références en cours de validation</b><br/>Les visuels sont des pictogrammes originaux de remplacement. Les noms et régions viennent de guides français, mais restent à confirmer en jeu ; aucun visuel officiel ni point exact n’est revendiqué.</p></div>
    <div className="searchbox"><Search size={17}/><input aria-label="Rechercher une fiche" placeholder="Nom, fonction ou région…" value={query} onChange={event => setQuery(event.target.value)}/></div>
    <div className="catalog-filters" aria-label="Filtres de l’encyclopédie">{filters.map(option => <button key={option.id} className={kind === option.id ? 'active' : ''} onClick={() => setKind(option.id)}>{option.label}{option.id === 'echo' && <small>{catalog.filter(entry => entry.kind === 'echo').length}/127</small>}</button>)}</div>
    {visible.length ? <div className="catalog-grid">{visible.map(entry => {
      const location = entry.locations[0];
      return <button className={`catalog-card ${obtained.has(entry.id) ? 'is-obtained' : ''}`} key={entry.id} onClick={() => setActive(entry)}>
        <OriginalArtwork entry={entry}/>
        <span className="catalog-card-copy"><span className="catalog-kind">ÉCHO · NOM À CONFIRMER</span><b>{entry.name}</b><small>{location?.region || 'Région à vérifier'}</small></span>
        <span className={`catalog-status ${obtained.has(entry.id) ? 'complete' : ''}`}>{obtained.has(entry.id) ? <Check size={14}/> : <span>À trouver</span>}</span>
      </button>;
    })}</div> : <div className="empty-catalog card"><b>Aucune fiche dans ce filtre</b><p>Les données de cette catégorie seront ajoutées après vérification.</p></div>}
    <p className="catalog-total">Affichage : {visible.length} fiche{visible.length > 1 ? 's' : ''} · total de jeu annoncé : 127 échos. L’encyclopédie n’est pas encore complète.</p>
    {active && <div className="detail-backdrop" role="presentation" onClick={event => { if (event.target === event.currentTarget) setActive(null); }}>
      <section className="entry-detail" role="dialog" aria-modal="true" aria-labelledby="entry-title">
        <button className="detail-close" aria-label="Fermer la fiche" onClick={() => setActive(null)}><X size={19}/></button>
        <OriginalArtwork entry={active}/>
        <span className="catalog-kind">ÉCHO · NOM ET FICHE À VALIDER</span>
        <h2 id="entry-title">{active.name}</h2>
        <p>{active.summary}</p>
        {active.function && <div className="entry-function"><span className="eyebrow">UTILITÉ INDICATIVE</span><p>{active.function}</p></div>}
        <div className="detail-data"><span>Catégorie</span><b>Écho</b><span>Nom vérifié en jeu</span><b>Non</b><span>Visuel</span><b>Illustration originale provisoire</b></div>
        <h3>Repères publiés</h3>
        {active.locations.map(location => <article className="location-card" key={location.id}><b>{location.region}</b><p>{location.description}</p><small>Indication régionale · coordonnées non vérifiées en jeu</small></article>)}
        <div className="detail-actions">
          <button className="primary-action" onClick={() => onToggle(active.id)}>{obtained.has(active.id) ? <><Check size={16}/> Obtenu</> : 'Marquer comme obtenu'}</button>
          <button className={`secondary-action ${favorites.has(active.id) ? 'chosen' : ''}`} onClick={() => onFavorite(active.id)}><Heart size={16}/> Favori</button>
          <button className="secondary-action" onClick={() => { onLocate(active); setActive(null); }}><MapPin size={16}/> Voir sur la carte</button>
        </div>
      </section>
    </div>}
  </>;
}
