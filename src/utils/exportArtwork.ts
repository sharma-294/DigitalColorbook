import { ColoringRegion, IllustrationPlate, RegionFillMap } from '../types/coloring';

function escapeXml(value: string | number): string {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function renderRegionToSvgString(
  region: ColoringRegion,
  fills: RegionFillMap,
  paperHex: string,
  strokeWidth: number
): string {
  const attrsStr = Object.entries(region.attrs)
    .map(([key, val]) => `${key}="${escapeXml(val)}"`)
    .join(' ');

  if (region.inkOnly) {
    const fill = region.fixedFill ?? 'none';
    return `<${region.tag} ${attrsStr} fill="${fill}" stroke="#1C1917" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round" />`;
  }

  const fill = fills[region.id] ?? paperHex;
  return `<${region.tag} ${attrsStr} fill="${escapeXml(fill)}" stroke="#1C1917" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round" />`;
}

export function serializePlateToSvg(
  plate: IllustrationPlate,
  fills: RegionFillMap,
  paperHex: string,
  exportWidth = 2400,
  exportHeight = 2400
): string {
  const body = plate.regions
    .map((r) => renderRegionToSvgString(r, fills, paperHex, plate.strokeWidth))
    .join('\n  ');

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800" width="${exportWidth}" height="${exportHeight}">
  <rect x="0" y="0" width="800" height="800" fill="${escapeXml(paperHex)}" />
  ${body}
</svg>`;
}

function triggerDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function downloadSvgArtwork(
  plate: IllustrationPlate,
  fills: RegionFillMap,
  paperHex: string
): void {
  const svgString = serializePlateToSvg(plate, fills, paperHex, 800, 800);
  const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
  triggerDownload(blob, `${plate.id}-folio-studio.svg`);
}

export async function downloadPngArtwork(
  plate: IllustrationPlate,
  fills: RegionFillMap,
  paperHex: string,
  resolution = 2400
): Promise<void> {
  const svgString = serializePlateToSvg(plate, fills, paperHex, resolution, resolution);
  const svgBlob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
  const svgUrl = URL.createObjectURL(svgBlob);

  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = () => reject(new Error('Failed to rasterize SVG illustration'));
      image.src = svgUrl;
    });

    const canvas = document.createElement('canvas');
    canvas.width = resolution;
    canvas.height = resolution;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Could not acquire 2D canvas context for PNG export');
    }

    ctx.fillStyle = paperHex;
    ctx.fillRect(0, 0, resolution, resolution);
    ctx.drawImage(img, 0, 0, resolution, resolution);

    const pngBlob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob((blob) => {
        if (blob) resolve(blob);
        else reject(new Error('Canvas PNG conversion returned empty blob'));
      }, 'image/png');
    });

    triggerDownload(pngBlob, `${plate.id}-folio-studio-${resolution}px.png`);
  } finally {
    URL.revokeObjectURL(svgUrl);
  }
}
