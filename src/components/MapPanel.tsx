import { useMemo, useState } from 'react';
import { Check, Crosshair, MapPin, Search } from 'lucide-react';
import { catalog, mapFilterOptions, type CatalogEntry, type CatalogKind } from '../catalog';
import { regions } from '../data';

const initial = new Set<CatalogKind>(mapFilterOptions.map(option => option.id));
type Props = { region: string; setRegion: (region: string) => void; focusedId: string | null; onOpen: (entry: CatalogEntry) => void; onToggle: (id: string) => void; checked: string[] };
export default function MapPanel({ region, setRegion, focusedId, onOpen, onToggle, checked }: Props) {
  const [query, setQuery] = useState('');
  const [enabled, setEnabled] = useState(initial);
  const locations = useMemo(() => catalog.flatMap(entry => entry.locations.map(location => ({ entry, location })))
    .filter(({ entry, location }) => enabled.has(entry.kind) && location.region === region && `${entry.name} ${location.description}`.toLocaleLowerCase('fr').includes(query.toLocaleLowerCase('fr'))), [enabled, query, region]);
  const exactCount = catalog.reduce((total, entry) => total + entry.locations.filter(location => location.x !== null && location.y !== null && location.verifiedInGame).length, 0);
  const toggleFilter = (id: CatalogKind) => setEnabled(current => { const next = new Set(current); if (next.has(id)) next.delete(id); else next.add(id); return next; });
  return <>
    <div className="banner note-banner"><Crosshair size={19}/><p><b>Repères en cours de géoréférencement</b><br/>Le fond cartographique et les coordonnées exactes ne sont pas encore intégrés. Les fiches ci-dessous indiquent uniquement une région et une piste de recherche.</p></div>
    <section className="map-data-status card"><div><span className="eyebrow">COORDONNÉES VÉRIFIÉES</span><strong>{exactCount}</strong></div><p>Aucun marqueur n’est placé tant que son point exact et son fond de carte ne sont pas validés.</p></section>
    <h2 className="subhead">Filtres de catégories</h2>
    <div className="map-filter-grid">{mapFilterOptions.map(option => <label key={option.id}><input type="checkbox" checked={enabled.has(option.id)} onChange={() => toggleFilter(option.id)}/><span className={`filter-dot filter-${option.id}`}/>{option.label}<small>{catalog.filter(entry => entry.kind === option.id).length}</small></label>)}</div>
    <div className="section-title map-region-heading"><div><span className="eyebrow">PAR RÉGION</span><h2>{region}</h2></div></div>
    <div className="chips map-regions">{regions.map(name => <button key={name} className={region === name ? 'active' : ''} onClick={() => setRegion(name)}>{name}</button>)}</div>
    <div className="searchbox"><Search size={17}/><input aria-label="Rechercher un repère" placeholder="Rechercher une fiche ou un lieu…" value={query} onChange={event => setQuery(event.target.value)}/></div>
    {focusedId && <p className="map-focus"><MapPin size={15}/> Fiche ciblée depuis l’encyclopédie</p>}
    <div className="map-location-list">{locations.length ? locations.map(({ entry, location }) => <article className={`map-location card ${focusedId === entry.id ? 'focused' : ''}`} key={location.id}>
      <span className="map-marker"><MapPin size={17}/></span><div><span className="catalog-kind">{mapFilterOptions.find(item => item.id === entry.kind)?.label || entry.kind}</span><b>{entry.name}</b><small>{location.region} · repère régional</small><p>{location.description}</p></div>
      <div className="map-location-actions"><button onClick={() => onOpen(entry)}>Voir la fiche</button><button className={checked.includes(entry.id) ? 'got' : ''} onClick={() => onToggle(entry.id)}>{checked.includes(entry.id) ? <Check size={14}/> : 'Obtenu'}</button></div>
    </article>) : <div className="card map-empty"><MapPin size={22}/><b>Aucun repère détaillé pour cette région</b><p>Les autres localisations seront ajoutées après contrôle. Les coordonnées restent volontairement vides.</p></div>}</div>
  </>;
}
