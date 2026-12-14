import { ColoringRegion, IllustrationPlate } from '../../types/coloring';
import {
  makeAnnularWedgePath,
  makePetalPath,
  makeRadialDiamondPath,
  makeScallopedWedgePath,
  makeStarPoints,
} from '../svgHelpers';

function buildLotusRoseMandala(): ColoringRegion[] {
  const regions: ColoringRegion[] = [];
  const cx = 400;
  const cy = 400;

  regions.push({
    id: 'lotus-bg',
    label: 'Outer Parchment Field',
    tag: 'rect',
    attrs: { x: 24, y: 24, width: 752, height: 752, rx: 12 },
  });

  const corners = [
    { name: 'Top-Left', x: 92, y: 92 },
    { name: 'Top-Right', x: 708, y: 92 },
    { name: 'Bottom-Left', x: 92, y: 708 },
    { name: 'Bottom-Right', x: 708, y: 708 },
  ];
  corners.forEach((c, idx) => {
    regions.push({
      id: `lotus-corner-outer-${idx}`,
      label: `${c.name} Corner Ring`,
      tag: 'circle',
      attrs: { cx: c.x, cy: c.y, r: 42 },
    });
    regions.push({
      id: `lotus-corner-star-${idx}`,
      label: `${c.name} Corner Blossom`,
      tag: 'polygon',
      attrs: { points: makeStarPoints(c.x, c.y, 32, 14, 6, 0) },
    });
    regions.push({
      id: `lotus-corner-core-${idx}`,
      label: `${c.name} Corner Seed`,
      tag: 'circle',
      attrs: { cx: c.x, cy: c.y, r: 10 },
    });
  });

  for (let i = 0; i < 16; i++) {
    const start = i * 22.5 - 90;
    const end = (i + 1) * 22.5 - 90;
    regions.push({
      id: `lotus-outer-scallop-${i}`,
      label: `Outer Scallop Arch ${i + 1}`,
      tag: 'path',
      attrs: { d: makeScallopedWedgePath(cx, cy, 290, 325, start, end, 26) },
    });
  }

  for (let i = 0; i < 16; i++) {
    const angle = i * 22.5 - 90;
    regions.push({
      id: `lotus-outer-petal-${i}`,
      label: `Outer Lotus Petal ${i + 1}`,
      tag: 'path',
      attrs: { d: makePetalPath(cx, cy, 210, 306, angle, 11.2, 0.58) },
    });
  }

  for (let i = 0; i < 16; i++) {
    const angle = i * 22.5 - 90 + 11.25;
    regions.push({
      id: `lotus-mid-diamond-${i}`,
      label: `Interstitial Diamond ${i + 1}`,
      tag: 'path',
      attrs: { d: makeRadialDiamondPath(cx, cy, 212, 286, angle, 6.5) },
    });
  }

  for (let i = 0; i < 12; i++) {
    const start = i * 30 - 90;
    const end = (i + 1) * 30 - 90;
    regions.push({
      id: `lotus-mid-band-${i}`,
      label: `Harmonic Band ${i + 1}`,
      tag: 'path',
      attrs: { d: makeAnnularWedgePath(cx, cy, 168, 212, start, end) },
    });
  }

  for (let i = 0; i < 12; i++) {
    const angle = i * 30 - 90;
    regions.push({
      id: `lotus-inner-petal-${i}`,
      label: `Inner Lotus Petal ${i + 1}`,
      tag: 'path',
      attrs: { d: makePetalPath(cx, cy, 88, 174, angle, 15, 0.52) },
    });
  }

  regions.push({
    id: 'lotus-core-halo',
    label: 'Central Halo Ring',
    tag: 'circle',
    attrs: { cx, cy, r: 90 },
  });
  regions.push({
    id: 'lotus-core-star',
    label: 'Central Sunburst',
    tag: 'polygon',
    attrs: { points: makeStarPoints(cx, cy, 78, 42, 12, -90) },
  });
  regions.push({
    id: 'lotus-core-jewel',
    label: 'Heart Medallion',
    tag: 'circle',
    attrs: { cx, cy, r: 28 },
  });

  return regions;
}

export const RADIAL_PLATES: IllustrationPlate[] = [
  {
    id: 'lotus-rose-mandala',
    plateNumber: 'Plate 09',
    title: 'Lotus Rose Mandala',
    subtitle: 'Detailed sacred geometry mandala for older kids and mindful coloring',
    category: 'Mandala',
    complexity: 'Intricate',
    audience: 'All Ages',
    keywords: ['mandala', 'lotus', 'symmetry', 'intricate', 'complex', 'geometric'],
    strokeWidth: 2.2,
    regions: buildLotusRoseMandala(),
  },
];
