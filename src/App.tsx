/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useMemo, useState } from 'react';
import { ColoringStudio } from './components/ColoringStudio';
import { GalleryView } from './components/GalleryView';
import { AppView, TopNav } from './components/TopNav';
import { ILLUSTRATION_PLATES } from './data/illustrations';
import { PAPER_TONES } from './data/palettes';
import { IllustrationPlate, PaperTone, RegionFillMap, SavedArtworkStore } from './types/coloring';
import { downloadPngArtwork, downloadSvgArtwork } from './utils/exportArtwork';
import {
  loadRecentColors,
  loadSavedArtworks,
  persistRecentColors,
  persistSavedArtworks,
} from './utils/storage';

export default function App() {
  const [activeView, setActiveView] = useState<AppView>('gallery');
  const [selectedPlateId, setSelectedPlateId] = useState<string>(ILLUSTRATION_PLATES[0].id);
  const [savedArtworks, setSavedArtworks] = useState<SavedArtworkStore>(() => loadSavedArtworks());
  const [recentColors, setRecentColors] = useState<string[]>(() => loadRecentColors());
  const [paperTone, setPaperTone] = useState<PaperTone>(PAPER_TONES[0]);
  const [isExporting, setIsExporting] = useState<boolean>(false);

  const selectedPlate = useMemo(
    () => ILLUSTRATION_PLATES.find((p) => p.id === selectedPlateId) ?? ILLUSTRATION_PLATES[0],
    [selectedPlateId]
  );

  const currentFills = useMemo(
    () => savedArtworks[selectedPlate.id]?.fills ?? {},
    [savedArtworks, selectedPlate.id]
  );

  useEffect(() => {
    persistSavedArtworks(savedArtworks);
  }, [savedArtworks]);

  useEffect(() => {
    persistRecentColors(recentColors);
  }, [recentColors]);

  const handleSelectPlate = useCallback((plateId: string) => {
    setSelectedPlateId(plateId);
    setActiveView('studio');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleUpdateFills = useCallback(
    (nextFills: RegionFillMap) => {
      setSavedArtworks((prev) => {
        const cleaned: RegionFillMap = {};
        for (const [k, v] of Object.entries(nextFills)) {
          if (v) cleaned[k] = v;
        }
        return {
          ...prev,
          [selectedPlate.id]: {
            fills: cleaned,
            updatedAt: Date.now(),
          },
        };
      });
    },
    [selectedPlate.id]
  );

  const handleAddRecentColor = useCallback((hex: string) => {
    const normalized = hex.toUpperCase();
    setRecentColors((prev) => {
      const filtered = prev.filter((c) => c.toUpperCase() !== normalized);
      return [normalized, ...filtered].slice(0, 12);
    });
  }, []);

  const handleDownloadPngForPlate = useCallback(
    async (plate: IllustrationPlate) => {
      setIsExporting(true);
      try {
        const fills = savedArtworks[plate.id]?.fills ?? {};
        await downloadPngArtwork(plate, fills, paperTone.hex, 2400);
      } finally {
        setIsExporting(false);
      }
    },
    [savedArtworks, paperTone.hex]
  );

  const handleDownloadSvgForPlate = useCallback(
    (plate: IllustrationPlate) => {
      const fills = savedArtworks[plate.id]?.fills ?? {};
      downloadSvgArtwork(plate, fills, paperTone.hex);
    },
    [savedArtworks, paperTone.hex]
  );

  const handlePrimaryHeaderAction = useCallback(() => {
    if (activeView === 'studio') {
      void handleDownloadPngForPlate(selectedPlate);
    } else {
      setActiveView('studio');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [activeView, handleDownloadPngForPlate, selectedPlate]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF9F5] text-[#1C1917]">
      <TopNav
        activeView={activeView}
        onNavigate={(view) => {
          setActiveView(view);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onPrimaryAction={handlePrimaryHeaderAction}
        isExporting={isExporting}
      />

      <div className="flex-1">
        {activeView === 'studio' ? (
          <ColoringStudio
            plate={selectedPlate}
            allPlates={ILLUSTRATION_PLATES}
            fills={currentFills}
            recentColors={recentColors}
            paperTone={paperTone}
            onChangePaperTone={setPaperTone}
            onUpdateFills={handleUpdateFills}
            onAddRecentColor={handleAddRecentColor}
            onSelectPlate={(plateId) => setSelectedPlateId(plateId)}
            onBackToGallery={() => setActiveView('gallery')}
            onDownloadPng={() => handleDownloadPngForPlate(selectedPlate)}
            onDownloadSvg={() => handleDownloadSvgForPlate(selectedPlate)}
            isExporting={isExporting}
          />
        ) : (
          <GalleryView
            plates={ILLUSTRATION_PLATES}
            savedArtworks={savedArtworks}
            mode={activeView === 'saved' ? 'saved' : 'gallery'}
            onSelectPlate={handleSelectPlate}
            onQuickDownload={(plate) => void handleDownloadPngForPlate(plate)}
            onBrowseAll={() => setActiveView('gallery')}
          />
        )}
      </div>

      <footer className="border-t border-stone-200 bg-[#FBF9F5]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <p>Folio Studio · Digital Coloring Book Atelier</p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => {
                setActiveView('gallery');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="hover:text-[#1C1917] transition-colors cursor-pointer"
            >
              Illustrations
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveView('studio');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="hover:text-[#1C1917] transition-colors cursor-pointer"
            >
              Studio
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveView('saved');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="hover:text-[#1C1917] transition-colors cursor-pointer"
            >
              Saved Works
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
