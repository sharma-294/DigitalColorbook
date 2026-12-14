import { SavedArtworkStore } from '../types/coloring';

const ARTWORK_STORAGE_KEY = 'folio_studio_artworks_v1';
const RECENT_COLORS_KEY = 'folio_studio_recent_colors_v1';

export function loadSavedArtworks(): SavedArtworkStore {
  try {
    const raw = localStorage.getItem(ARTWORK_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return typeof parsed === 'object' && parsed !== null ? parsed : {};
  } catch {
    return {};
  }
}

export function persistSavedArtworks(store: SavedArtworkStore): void {
  try {
    localStorage.setItem(ARTWORK_STORAGE_KEY, JSON.stringify(store));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function loadRecentColors(): string[] {
  try {
    const raw = localStorage.getItem(RECENT_COLORS_KEY);
    if (!raw) return ['#EF4444', '#FACC15', '#22C55E', '#2563EB', '#F97316', '#8B5CF6'];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0
      ? parsed
      : ['#EF4444', '#FACC15', '#22C55E', '#2563EB', '#F97316', '#8B5CF6'];
  } catch {
    return ['#EF4444', '#FACC15', '#22C55E', '#2563EB', '#F97316', '#8B5CF6'];
  }
}

export function persistRecentColors(colors: string[]): void {
  try {
    localStorage.setItem(RECENT_COLORS_KEY, JSON.stringify(colors.slice(0, 12)));
  } catch {
    // Ignore storage errors
  }
}
