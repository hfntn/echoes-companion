import { useEffect, useId, useState } from 'react';
import type { CatalogEntry } from '../catalog';

const symbols: Record<string, string> = {
  echo: '✧',
  recipe: '◉',
  ingredient: '❋',
  accessory: '◇',
  equipment: '♙',
  automaton: '⚙',
  enemy: '◈',
  character: '♧',
  collectible: '◆',
  quest: '☷',
  heart: '♡',
  crystal: '◆',
  stamp: '▧',
  cave: '⌂',
  dungeon: '⌂',
  shop: '◈'
};

function hash(value: string) {
  let n = 0;
  for (const char of value) n = (n * 31 + char.charCodeAt(0)) >>> 0;
  return n;
}

function getPalette(entry: CatalogEntry, seed: number) {
  if (entry.kind === 'echo' && entry.echoType === 'monstre') {
    return {
      hue: 24 + (seed % 26),
      badge: '#5a3a2e',
      ring: '#7a4b38',
      center: '#f2d9b8',
      symColor: '#5c3424',
      sym: '◈'
    };
  }
  if (entry.kind === 'accessory') {
    return {
      hue: 138 + (seed % 24),
      badge: '#1f4f3e',
      ring: '#346d57',
      center: '#ead9a5',
      symColor: '#1f4f3e',
      sym: '◇'
    };
  }
  if (entry.kind === 'equipment') {
    return {
      hue: 210 + (seed % 24),
      badge: '#26435e',
      ring: '#3b6184',
      center: '#f0dfad',
      symColor: '#26435e',
      sym: '♙'
    };
  }
  if (entry.kind === 'recipe') {
    return {
      hue: 30 + (seed % 22),
      badge: '#6e4527',
      ring: '#8e5e38',
      center: '#f7e5bc',
      symColor: '#6e4527',
      sym: entry.recipeCategory === 'potion' ? '⚗' : '◉'
    };
  }
  if (entry.kind === 'ingredient') {
    return {
      hue: 86 + (seed % 28),
      badge: '#385831',
      ring: '#537748',
      center: '#eef1d2',
      symColor: '#385831',
      sym: '❋'
    };
  }
  if (entry.kind === 'automaton') {
    return {
      hue: 32 + (seed % 16),
      badge: '#7a5228',
      ring: '#a57439',
      center: '#f6e4ba',
      symColor: '#7a5228',
      sym: '⚙'
    };
  }
  return {
    hue: 34 + (seed % 42),
    badge: '#285044',
    ring: '#395847',
    center: '#ead9a5',
    symColor: '#365846',
    sym: symbols[entry.kind] || '✧'
  };
}

function renderThematicMotif(entry: CatalogEntry, palette: ReturnType<typeof getPalette>, seed: number) {
  if (entry.kind === 'recipe') {
    if (entry.recipeCategory === 'potion') {
      return (
        <g>
          <rect x="70" y="34" width="20" height="10" rx="3" fill={palette.badge} />
          <path d="M72 44 L88 44 L92 60 L110 92 C113 102 106 116 94 116 L66 116 C54 116 47 102 50 92 L68 60 Z" fill={palette.badge} fillOpacity=".86" stroke="#a48646" strokeWidth="2" />
          <circle cx="80" cy="86" r="14" fill={palette.center} />
          <text x="80" y="92" textAnchor="middle" fontSize="16" fill={palette.symColor} fontFamily="serif">⚗</text>
        </g>
      );
    }
    return (
      <g>
        <path d="M56 54 L104 54 L96 114 C95 119 90 122 80 122 C70 122 65 119 64 114 Z" fill={palette.badge} fillOpacity=".86" stroke="#a48646" strokeWidth="2" />
        <path d="M84 54 L96 32" stroke="#a48646" strokeWidth="4" strokeLinecap="round" />
        <ellipse cx="80" cy="54" rx="24" ry="7" fill={palette.center} stroke="#a48646" strokeWidth="1.8" />
        <circle cx="80" cy="86" r="13" fill={palette.center} />
        <text x="80" y="92" textAnchor="middle" fontSize="15" fill={palette.symColor} fontFamily="serif">◉</text>
      </g>
    );
  }

  return (
    <g>
      <circle cx="80" cy="80" r="46" fill="none" stroke={palette.ring} strokeOpacity=".38" strokeWidth="1.6" />
      <circle cx="80" cy="80" r="36" fill="none" stroke="#a48646" strokeOpacity=".58" strokeDasharray="3 5" />
      <path
        d={`M80 ${33 + (seed % 5)} L90 67 L124 80 L90 92 L80 126 L69 92 L36 80 L69 67 Z`}
        fill={palette.badge}
        fillOpacity=".86"
      />
      <circle cx="80" cy="80" r="16" fill={palette.center} stroke="#9b8244" strokeWidth="1.6" />
      <text x="80" y="86" textAnchor="middle" fontSize="19" fill={palette.symColor} fontFamily="serif">
        {palette.sym}
      </text>
    </g>
  );
}

/** Affiche l'icône du jeu si disponible localement, ou un pictogramme vectoriel thématique. */
export default function OriginalArtwork({ entry, compact = false }: { entry: CatalogEntry; compact?: boolean }) {
  const id = useId().replace(/:/g, '');
  const [imgFailed, setImgFailed] = useState(false);

  const assetSrc = entry.image.kind === 'asset' ? entry.image.src : '';
  useEffect(() => {
    setImgFailed(false);
  }, [entry.id, assetSrc]);

  if (entry.image.kind === 'asset' && !imgFailed) {
    return (
      <div className={`original-art is-asset ${compact ? 'original-art-compact' : ''}`}>
        <img
          src={entry.image.src}
          alt={entry.image.alt}
          loading="lazy"
          decoding="async"
          onError={() => setImgFailed(true)}
        />
      </div>
    );
  }

  const seed = hash(entry.id);
  const palette = getPalette(entry, seed);

  return (
    <div
      className={`original-art ${compact ? 'original-art-compact' : ''}`}
      role="img"
      aria-label={`${entry.name} — pictogramme original du compagnon`}
    >
      <svg viewBox="0 0 160 160" aria-hidden="true">
        <defs>
          <linearGradient id={`paper-${id}`} x1="0" y1="0" x2="1" y2="1">
            <stop stopColor={`hsl(${palette.hue} 34% 91%)`} />
            <stop offset="1" stopColor={`hsl(${palette.hue + 9} 24% 76%)`} />
          </linearGradient>
          <pattern id={`grain-${id}`} width="18" height="18" patternUnits="userSpaceOnUse">
            <circle cx="3" cy="4" r=".7" fill="#526b4f" opacity=".15" />
            <circle cx="13" cy="12" r=".6" fill="#806c3b" opacity=".16" />
          </pattern>
        </defs>
        <rect x="5" y="5" width="150" height="150" rx="25" fill={`url(#paper-${id})`} />
        <rect x="5" y="5" width="150" height="150" rx="25" fill={`url(#grain-${id})`} />
        {renderThematicMotif(entry, palette, seed)}
      </svg>
    </div>
  );
}
