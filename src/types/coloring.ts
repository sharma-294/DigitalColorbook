export type IllustrationCategory =
  | 'Animals'
  | 'Dinosaurs'
  | 'Space'
  | 'Vehicles'
  | 'Nature'
  | 'Fantasy'
  | 'Mandala';

export type ComplexityLevel = 'Simple' | 'Moderate' | 'Intricate';

export type ToolMode = 'fill' | 'eyedropper' | 'eraser' | 'pan';

export type PaperTone = {
  id: 'pure-white' | 'warm-paper' | 'cool-limestone';
  label: string;
  hex: string;
};

export interface ColoringRegion {
  id: string;
  label: string;
  tag: 'path' | 'circle' | 'ellipse' | 'rect' | 'polygon';
  attrs: Record<string, string | number>;
  /** True for pure ink lines (e.g. smiles, veins, creases) that should not accept color fills */
  inkOnly?: boolean;
  /** Default fill for unfillable ink accents or black pupils */
  fixedFill?: string;
}

export interface IllustrationPlate {
  id: string;
  plateNumber: string;
  title: string;
  subtitle: string;
  category: IllustrationCategory;
  complexity: ComplexityLevel;
  audience: 'Kids' | 'All Ages';
  keywords: string[];
  strokeWidth: number;
  regions: ColoringRegion[];
}

export interface PigmentSwatch {
  hex: string;
  name: string;
}

export interface CuratedPalette {
  id: string;
  name: string;
  origin: string;
  swatches: PigmentSwatch[];
}

export type RegionFillMap = Record<string, string>;

export type SavedArtworkStore = Record<
  string,
  {
    fills: RegionFillMap;
    updatedAt: number;
  }
>;
