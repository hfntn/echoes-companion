import { useId } from 'react';
import type { CatalogEntry } from '../catalog';

const symbols: Record<string, string> = {
  echo: '✧', recipe: '◉', ingredient: '❋', accessory: '◇', equipment: '♙', automaton: '⚙',
  enemy: '◈', character: '♧', collectible: '◆', quest: '☷', heart: '♡', crystal: '◆', stamp: '▧', cave: '⌂', dungeon: '⌂', shop: '◈'
};
function hash(value: string) { let n = 0; for (const char of value) n = (n * 31 + char.charCodeAt(0)) >>> 0; return n; }

/** Illustration vectorielle originale et abstraite. Elle ne reproduit aucun visuel du jeu. */
export default function OriginalArtwork({ entry, compact = false }: { entry: CatalogEntry; compact?: boolean }) {
  const id = useId().replace(/:/g, '');
  const seed = hash(entry.id);
  const hue = 34 + seed % 42;
  const symbol = symbols[entry.kind] || '✧';
  return <div className={`original-art ${compact ? 'original-art-compact' : ''}`} role="img" aria-label={`${entry.name} — illustration originale provisoire, pas une image du jeu`}>
    <svg viewBox="0 0 160 160" aria-hidden="true">
      <defs>
        <linearGradient id={`paper-${id}`} x1="0" y1="0" x2="1" y2="1"><stop stopColor={`hsl(${hue} 34% 91%)`}/><stop offset="1" stopColor={`hsl(${hue + 9} 24% 76%)`}/></linearGradient>
        <pattern id={`grain-${id}`} width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="3" cy="4" r=".7" fill="#526b4f" opacity=".15"/><circle cx="13" cy="12" r=".6" fill="#806c3b" opacity=".16"/></pattern>
      </defs>
      <rect x="5" y="5" width="150" height="150" rx="25" fill={`url(#paper-${id})`}/>
      <rect x="5" y="5" width="150" height="150" rx="25" fill={`url(#grain-${id})`}/>
      <circle cx="80" cy="73" r="43" fill="none" stroke="#395847" strokeOpacity=".38" strokeWidth="1.5"/>
      <circle cx="80" cy="73" r="34" fill="none" stroke="#a48646" strokeOpacity=".55" strokeDasharray="2 5"/>
      <path d={`M80 ${29 + seed % 5} L89 61 L120 73 L89 84 L80 117 L70 84 L40 73 L70 61 Z`} fill="#285044" fillOpacity=".83"/>
      <circle cx="80" cy="73" r="14" fill="#ead9a5" stroke="#9b8244" strokeWidth="1.5"/>
      <text x="80" y="79" textAnchor="middle" fontSize="18" fill="#365846" fontFamily="serif">{symbol}</text>
      <text x="80" y="137" textAnchor="middle" fontSize="7" letterSpacing="1.2" fill="#58694e" fontFamily="sans-serif">VISUEL PROVISOIRE</text>
    </svg>
  </div>;
}
