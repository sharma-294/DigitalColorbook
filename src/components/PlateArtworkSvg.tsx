import React from 'react';
import { ColoringRegion, IllustrationPlate, RegionFillMap } from '../types/coloring';

interface PlateArtworkSvgProps {
  plate: IllustrationPlate;
  fills: RegionFillMap;
  paperHex?: string;
  interactive?: boolean;
  canFillCursor?: boolean;
  onRegionClick?: (region: ColoringRegion) => void;
  onRegionHover?: (region: ColoringRegion | null) => void;
  className?: string;
}

export const PlateArtworkSvg: React.FC<PlateArtworkSvgProps> = ({
  plate,
  fills,
  paperHex = '#FFFFFF',
  interactive = false,
  canFillCursor = false,
  onRegionClick,
  onRegionHover,
  className = 'w-full h-full',
}) => {
  return (
    <svg
      viewBox="0 0 800 800"
      className={className}
      role="img"
      aria-label={`${plate.title} digital coloring illustration`}
      onMouseLeave={interactive && onRegionHover ? () => onRegionHover(null) : undefined}
    >
      <rect x="0" y="0" width="800" height="800" fill={paperHex} />
      {plate.regions.map((region) => {
        const isInkOnly = Boolean(region.inkOnly);
        const fill = isInkOnly
          ? region.fixedFill ?? 'none'
          : fills[region.id] ?? paperHex;

        const commonProps: Record<string, unknown> = {
          ...region.attrs,
          fill,
          stroke: '#1C1917',
          strokeWidth: plate.strokeWidth,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
          className:
            interactive && !isInkOnly
              ? `coloring-region ${canFillCursor ? 'coloring-region-interactive cursor-crosshair' : ''}`
              : 'coloring-region',
          style: isInkOnly && !region.fixedFill ? { pointerEvents: 'none' as const } : undefined,
        };

        if (interactive && !isInkOnly) {
          commonProps.onClick = (e: React.MouseEvent) => {
            if (!canFillCursor) return;
            e.stopPropagation();
            onRegionClick?.(region);
          };
          commonProps.onMouseEnter = () => {
            onRegionHover?.(region);
          };
        }

        switch (region.tag) {
          case 'path':
            return <path key={region.id} {...commonProps} />;
          case 'circle':
            return <circle key={region.id} {...commonProps} />;
          case 'ellipse':
            return <ellipse key={region.id} {...commonProps} />;
          case 'rect':
            return <rect key={region.id} {...commonProps} />;
          case 'polygon':
            return <polygon key={region.id} {...commonProps} />;
          default:
            return null;
        }
      })}
    </svg>
  );
};
