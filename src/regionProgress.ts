import { catalog } from './catalog';
import { regions } from './data';
import { MAP_COLLECTIBLES } from './mapCollectibles';
import { MAIN_DUNGEON_IDS, MAP_POIS } from './mapData';

export type RegionMetric = {
  key: string;
  icon: string;
  label: string;
  done: number;
  total: number;
};

export type RegionProgressSummary = {
  regionId: string;
  label: string;
  subtitle: string;
  doneChecks: number;
  totalChecks: number;
  remainingChecks: number;
  percent: number;
  isComplete: boolean;
  metrics: RegionMetric[];
};

const REGION_DISPLAY_META: Record<string, { label: string; subtitle: string }> = {
  Suthorn: {
    label: 'Ussude (Suthorn)',
    subtitle: 'Plage, village, forêt & ruines d’Ussude'
  },
  Hyrule: {
    label: 'Plaine d’Hyrule & Cocorico',
    subtitle: 'Plaine centrale, Cocorico, ranch & atelier d’Igor'
  },
  'Château d’Hyrule': {
    label: 'Citadelle & Château d’Hyrule',
    subtitle: 'Ville close, remparts, canal & château'
  },
  'Désert Gerudo': {
    label: 'Désert Gerudo',
    subtitle: 'Cité Gerudo, oasis, dunes & sanctuaire'
  },
  Jabul: {
    label: 'Eaux de Jabule',
    subtitle: 'Village Kothié, baie Zora & domaines Zoras'
  },
  Eldin: {
    label: 'Volcan d’Ordinn',
    subtitle: 'Village Goron, carrière, pentes & cratère'
  },
  Hebra: {
    label: 'Mont Hébra',
    subtitle: 'Pics enneigés, grottes glacées & temple de Lanelle'
  },
  Faron: {
    label: 'Marais de Firone',
    subtitle: 'Jungle humide, village Mojo & temple de Firone'
  },
  'Forêt éternelle': {
    label: 'Forêt éternelle',
    subtitle: 'Bois ancestral & clairière du Lynel'
  },
  'Donjon final': {
    label: 'Néant & Donjon final',
    subtitle: 'Ultime faille au cœur de la Forêt éternelle'
  }
};

const mainDungeonSet = new Set<string>(MAIN_DUNGEON_IDS);

export function computeRegionalProgress(checkedIds: Iterable<string>): RegionProgressSummary[] {
  const checked = new Set(checkedIds);

  return regions.map(regionId => {
    const echoes = catalog.filter(e => e.kind === 'echo' && e.locations[0]?.region === regionId);
    const echoesDone = echoes.filter(e => checked.has(e.id)).length;

    const hearts = MAP_COLLECTIBLES.filter(c => c.kind === 'heart' && c.region === regionId);
    const heartsDone = hearts.filter(c => checked.has(c.id)).length;

    const crystalSpots = MAP_COLLECTIBLES.filter(c => c.kind === 'crystal' && c.region === regionId);
    const crystalSpotsDone = crystalSpots.filter(c => checked.has(c.id)).length;
    const crystalsTotal = crystalSpots.reduce((sum, c) => sum + c.amount, 0);
    const crystalsDone = crystalSpots
      .filter(c => checked.has(c.id))
      .reduce((sum, c) => sum + c.amount, 0);

    const stamps = MAP_COLLECTIBLES.filter(c => c.kind === 'stamp' && c.region === regionId);
    const stampsDone = stamps.filter(c => checked.has(c.id)).length;

    const waypoints = MAP_POIS.filter(p => p.poiKind === 'waypoint' && p.region === regionId);
    const waypointsDone = waypoints.filter(p => checked.has(p.id)).length;

    const quests = MAP_COLLECTIBLES.filter(c => c.kind === 'quest' && c.region === regionId);
    const questsDone = quests.filter(c => checked.has(c.id)).length;

    const bottles = MAP_COLLECTIBLES.filter(c => c.kind === 'bottle' && c.region === regionId);
    const bottlesDone = bottles.filter(c => checked.has(c.id)).length;

    const dungeons = MAP_POIS.filter(p => mainDungeonSet.has(p.id) && p.region === regionId);
    const dungeonsDone = dungeons.filter(p => checked.has(p.id)).length;

    const gear = catalog.filter(
      e =>
        (e.kind === 'ingredient' ||
          e.kind === 'accessory' ||
          e.kind === 'equipment' ||
          e.kind === 'automaton') &&
        e.locations[0]?.region === regionId
    );
    const gearDone = gear.filter(e => checked.has(e.id)).length;

    const totalChecks =
      echoes.length +
      hearts.length +
      crystalSpots.length +
      stamps.length +
      waypoints.length +
      quests.length +
      bottles.length +
      dungeons.length +
      gear.length;

    const doneChecks =
      echoesDone +
      heartsDone +
      crystalSpotsDone +
      stampsDone +
      waypointsDone +
      questsDone +
      bottlesDone +
      dungeonsDone +
      gearDone;

    const remainingChecks = Math.max(0, totalChecks - doneChecks);
    const percent = totalChecks > 0 ? Math.round((doneChecks / totalChecks) * 100) : 100;

    const metrics: RegionMetric[] = [];
    if (echoes.length > 0) metrics.push({ key: 'echoes', icon: '✧', label: 'Échos', done: echoesDone, total: echoes.length });
    if (hearts.length > 0) metrics.push({ key: 'hearts', icon: '♡', label: 'Cœurs', done: heartsDone, total: hearts.length });
    if (crystalsTotal > 0) {
      metrics.push({ key: 'crystals', icon: '◆', label: 'Cristaux', done: crystalsDone, total: crystalsTotal });
    }
    if (stamps.length > 0) metrics.push({ key: 'stamps', icon: '▧', label: 'Tampons', done: stampsDone, total: stamps.length });
    if (waypoints.length > 0) {
      metrics.push({ key: 'waypoints', icon: '⟁', label: 'Balises', done: waypointsDone, total: waypoints.length });
    }
    if (quests.length > 0) metrics.push({ key: 'quests', icon: '☷', label: 'Quêtes', done: questsDone, total: quests.length });
    if (bottles.length > 0) {
      metrics.push({ key: 'bottles', icon: '♧', label: 'Flacons', done: bottlesDone, total: bottles.length });
    }
    if (dungeons.length > 0) {
      metrics.push({ key: 'dungeons', icon: '⌂', label: 'Donjons', done: dungeonsDone, total: dungeons.length });
    }
    if (gear.length > 0) {
      metrics.push({ key: 'gear', icon: '◇', label: 'Objets & équip.', done: gearDone, total: gear.length });
    }

    const meta = REGION_DISPLAY_META[regionId] || { label: regionId, subtitle: '' };

    return {
      regionId,
      label: meta.label,
      subtitle: meta.subtitle,
      doneChecks,
      totalChecks,
      remainingChecks,
      percent,
      isComplete: remainingChecks === 0,
      metrics
    };
  });
}
