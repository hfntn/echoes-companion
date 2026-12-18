import { memo } from 'react';
import { WORLD_HEIGHT, WORLD_WIDTH } from '../mapData';

type Props = {
  viewBox: string;
  activeRegion: string;
  showLabels?: boolean;
  zoom?: number;
  onSelectRegion: (region: string) => void;
};

const MAP_LABELS: Array<{ id: string; label: string; x: number; y: number }> = [
  { id: 'Eldin', label: 'Volcan d’Ordinn', x: 295, y: 315 },
  { id: 'Hyrule', label: 'Village de Cocorico', x: 280, y: 465 },
  { id: 'Forêt éternelle', label: 'Forêt éternelle', x: 560, y: 175 },
  { id: 'Hebra', label: 'Mont Hébra', x: 960, y: 110 },
  { id: 'Château d’Hyrule', label: 'Citadelle d’Hyrule', x: 760, y: 572 },
  { id: 'Hyrule', label: 'Plaine d’Hyrule', x: 640, y: 655 },
  { id: 'Désert Gerudo', label: 'Cité Gerudo', x: 145, y: 882 },
  { id: 'Désert Gerudo', label: 'Oasis', x: 320, y: 882 },
  { id: 'Suthorn', label: 'Plage d’Ussude', x: 545, y: 1038 },
  { id: 'Suthorn', label: 'Village d’Ussude', x: 728, y: 970 },
  { id: 'Jabul', label: 'Domaine Zora', x: 1265, y: 235 },
  { id: 'Jabul', label: 'Village Kothié', x: 1265, y: 565 },
  { id: 'Jabul', label: 'Baie Zora', x: 1410, y: 660 },
  { id: 'Faron', label: 'Village Mojo', x: 1345, y: 865 }
];

function HyruleMapSvgBase({ viewBox, activeRegion, showLabels = true, zoom = 1, onSelectRegion }: Props) {
  const labelScale = 1 / Math.pow(Math.max(1, zoom), 0.48);
  const labelStyle = {
    fontSize: `${(22 * labelScale).toFixed(1)}px`,
    strokeWidth: `${(4.8 * labelScale).toFixed(2)}px`
  };

  return (
    <svg
      className="hyrule-map-svg"
      viewBox={viewBox}
      preserveAspectRatio="xMidYMid meet"
      aria-label="Carte parchemin interactive d’Hyrule"
    >
      {/* Fond noir profond style tableau de carte */}
      <rect x="-1200" y="-1200" width="4000" height="3500" fill="#050606" />

      {/* Ombre sous la feuille de parchemin */}
      <rect x="6" y="8" width={WORLD_WIDTH} height={WORLD_HEIGHT} rx="4" fill="#000000" fillOpacity="0.55" />

      {/* Fond parchemin coloré en jeu */}
      <image
        href="./images/map/hyrule-map-color.jpg"
        x="0"
        y="0"
        width={WORLD_WIDTH}
        height={WORLD_HEIGHT}
        preserveAspectRatio="none"
      />

      {/* Vignette subtile sur les bords du parchemin */}
      <rect
        x="0"
        y="0"
        width={WORLD_WIDTH}
        height={WORLD_HEIGHT}
        fill="none"
        stroke="#2a1b0c"
        strokeOpacity="0.65"
        strokeWidth="6"
      />

      {/* Noms des lieux en français (lisibles, blancs avec contour sombre comme sur la référence) */}
      {showLabels &&
        MAP_LABELS.map(item => {
          const isActive = activeRegion === item.id;
          return (
            <text
              key={`${item.id}-${item.label}`}
              className={`zmap-region-text ${isActive ? 'is-active' : ''}`}
              x={item.x}
              y={item.y}
              style={labelStyle}
              textAnchor="middle"
              onClick={event => {
                event.stopPropagation();
                onSelectRegion(item.id);
              }}
            >
              {item.label}
            </text>
          );
        })}
    </svg>
  );
}

export default memo(HyruleMapSvgBase);
