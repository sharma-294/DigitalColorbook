export function degToRad(deg: number): number {
  return (deg * Math.PI) / 180;
}

export function polarPoint(
  cx: number,
  cy: number,
  r: number,
  angleDeg: number
): { x: number; y: number } {
  const rad = degToRad(angleDeg);
  return {
    x: Number((cx + r * Math.cos(rad)).toFixed(2)),
    y: Number((cy + r * Math.sin(rad)).toFixed(2)),
  };
}

/**
 * Generates a symmetric pointed petal path radiating from innerRadius to outerRadius
 */
export function makePetalPath(
  cx: number,
  cy: number,
  innerR: number,
  outerR: number,
  angleDeg: number,
  spreadDeg: number,
  bulbFactor = 0.55
): string {
  const baseLeft = polarPoint(cx, cy, innerR, angleDeg - spreadDeg * 0.45);
  const baseRight = polarPoint(cx, cy, innerR, angleDeg + spreadDeg * 0.45);
  const tip = polarPoint(cx, cy, outerR, angleDeg);
  const midR = innerR + (outerR - innerR) * bulbFactor;
  const ctrlLeft = polarPoint(cx, cy, midR, angleDeg - spreadDeg * 0.95);
  const ctrlRight = polarPoint(cx, cy, midR, angleDeg + spreadDeg * 0.95);

  return [
    `M ${baseLeft.x} ${baseLeft.y}`,
    `Q ${ctrlLeft.x} ${ctrlLeft.y} ${tip.x} ${tip.y}`,
    `Q ${ctrlRight.x} ${ctrlRight.y} ${baseRight.x} ${baseRight.y}`,
    innerR > 0
      ? `A ${innerR} ${innerR} 0 0 0 ${baseLeft.x} ${baseLeft.y}`
      : `L ${cx} ${cy} Z`,
    'Z',
  ].join(' ');
}

/**
 * Generates an annular sector (ring wedge) between r1 and r2
 */
export function makeAnnularWedgePath(
  cx: number,
  cy: number,
  rInner: number,
  rOuter: number,
  startDeg: number,
  endDeg: number
): string {
  const p1 = polarPoint(cx, cy, rOuter, startDeg);
  const p2 = polarPoint(cx, cy, rOuter, endDeg);
  const p3 = polarPoint(cx, cy, rInner, endDeg);
  const p4 = polarPoint(cx, cy, rInner, startDeg);
  const largeArc = endDeg - startDeg > 180 ? 1 : 0;

  return [
    `M ${p1.x} ${p1.y}`,
    `A ${rOuter} ${rOuter} 0 ${largeArc} 1 ${p2.x} ${p2.y}`,
    `L ${p3.x} ${p3.y}`,
    `A ${rInner} ${rInner} 0 ${largeArc} 0 ${p4.x} ${p4.y}`,
    'Z',
  ].join(' ');
}

/**
 * Generates a scalloped arch / Gothic lancet segment between rInner and rOuter
 */
export function makeScallopedWedgePath(
  cx: number,
  cy: number,
  rInner: number,
  rOuter: number,
  startDeg: number,
  endDeg: number,
  archPeakBoost = 22
): string {
  const midDeg = (startDeg + endDeg) / 2;
  const p1 = polarPoint(cx, cy, rOuter, startDeg);
  const peak = polarPoint(cx, cy, rOuter + archPeakBoost, midDeg);
  const p2 = polarPoint(cx, cy, rOuter, endDeg);
  const p3 = polarPoint(cx, cy, rInner, endDeg);
  const p4 = polarPoint(cx, cy, rInner, startDeg);

  const c1 = polarPoint(cx, cy, rOuter + archPeakBoost * 0.65, startDeg + (endDeg - startDeg) * 0.25);
  const c2 = polarPoint(cx, cy, rOuter + archPeakBoost * 0.65, startDeg + (endDeg - startDeg) * 0.75);

  return [
    `M ${p1.x} ${p1.y}`,
    `Q ${c1.x} ${c1.y} ${peak.x} ${peak.y}`,
    `Q ${c2.x} ${c2.y} ${p2.x} ${p2.y}`,
    `L ${p3.x} ${p3.y}`,
    `A ${rInner} ${rInner} 0 0 0 ${p4.x} ${p4.y}`,
    'Z',
  ].join(' ');
}

/**
 * Generates an N-pointed star polygon points string
 */
export function makeStarPoints(
  cx: number,
  cy: number,
  outerR: number,
  innerR: number,
  points: number,
  rotationOffsetDeg = -90
): string {
  const coords: string[] = [];
  const step = 180 / points;
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const pt = polarPoint(cx, cy, r, rotationOffsetDeg + i * step);
    coords.push(`${pt.x},${pt.y}`);
  }
  return coords.join(' ');
}

/**
 * Generates a diamond/rhombus centered along a radial angle
 */
export function makeRadialDiamondPath(
  cx: number,
  cy: number,
  rInner: number,
  rOuter: number,
  angleDeg: number,
  halfWidthDeg: number
): string {
  const midR = (rInner + rOuter) / 2;
  const pInner = polarPoint(cx, cy, rInner, angleDeg);
  const pOuter = polarPoint(cx, cy, rOuter, angleDeg);
  const pLeft = polarPoint(cx, cy, midR, angleDeg - halfWidthDeg);
  const pRight = polarPoint(cx, cy, midR, angleDeg + halfWidthDeg);

  return `M ${pInner.x} ${pInner.y} L ${pLeft.x} ${pLeft.y} L ${pOuter.x} ${pOuter.y} L ${pRight.x} ${pRight.y} Z`;
}
