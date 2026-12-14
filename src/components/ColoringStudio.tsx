import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Check,
  ChevronDown,
  Download,
  Eraser,
  FileCode2,
  Hand,
  Maximize2,
  PaintBucket,
  Pipette,
  Redo2,
  RotateCcw,
  Undo2,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { getFillableRegionCount } from '../data/illustrations';
import { CURATED_PALETTES, PAPER_TONES } from '../data/palettes';
import {
  ColoringRegion,
  IllustrationPlate,
  PaperTone,
  RegionFillMap,
  ToolMode,
} from '../types/coloring';
import { PlateArtworkSvg } from './PlateArtworkSvg';

interface ColoringStudioProps {
  plate: IllustrationPlate;
  allPlates: IllustrationPlate[];
  fills: RegionFillMap;
  recentColors: string[];
  paperTone: PaperTone;
  onChangePaperTone: (tone: PaperTone) => void;
  onUpdateFills: (nextFills: RegionFillMap) => void;
  onAddRecentColor: (hex: string) => void;
  onSelectPlate: (plateId: string) => void;
  onBackToGallery: () => void;
  onDownloadPng: () => Promise<void>;
  onDownloadSvg: () => void;
  isExporting: boolean;
}

const MIN_ZOOM = 0.5;
const MAX_ZOOM = 4.0;

export const ColoringStudio: React.FC<ColoringStudioProps> = ({
  plate,
  allPlates,
  fills,
  recentColors,
  paperTone,
  onChangePaperTone,
  onUpdateFills,
  onAddRecentColor,
  onSelectPlate,
  onBackToGallery,
  onDownloadPng,
  onDownloadSvg,
  isExporting,
}) => {
  const [tool, setTool] = useState<ToolMode>('fill');
  const [activeColor, setActiveColor] = useState<string>(recentColors[0] ?? '#1E3A8A');
  const [selectedPaletteId, setSelectedPaletteId] = useState<string>(CURATED_PALETTES[0].id);
  const [hoveredRegion, setHoveredRegion] = useState<ColoringRegion | null>(null);

  // Undo / Redo history per current plate session
  const [history, setHistory] = useState<RegionFillMap[]>([fills]);
  const [historyIndex, setHistoryIndex] = useState<number>(0);

  // Inline reset confirmation state
  const [confirmReset, setConfirmReset] = useState<boolean>(false);

  // Export status feedback
  const [exportNotice, setExportNotice] = useState<string | null>(null);

  // Zoom & Pan state
  const [zoom, setZoom] = useState<number>(1);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState<boolean>(false);
  const [spacePressed, setSpacePressed] = useState<boolean>(false);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const dragStateRef = useRef<{
    active: boolean;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
    didDrag: boolean;
  }>({
    active: false,
    startX: 0,
    startY: 0,
    originX: 0,
    originY: 0,
    didDrag: false,
  });

  // Reset studio history and viewport when switching plates
  useEffect(() => {
    setHistory([fills]);
    setHistoryIndex(0);
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setConfirmReset(false);
    setHoveredRegion(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [plate.id]);

  const activePalette = useMemo(
    () => CURATED_PALETTES.find((p) => p.id === selectedPaletteId) ?? CURATED_PALETTES[0],
    [selectedPaletteId]
  );

  const totalRegions = useMemo(() => getFillableRegionCount(plate), [plate]);
  const filledCount = useMemo(
    () => Object.keys(fills).filter((key) => Boolean(fills[key])).length,
    [fills]
  );

  const commitFills = useCallback(
    (nextFills: RegionFillMap) => {
      const sliced = history.slice(0, historyIndex + 1);
      const updatedHistory = [...sliced, nextFills].slice(-60);
      setHistory(updatedHistory);
      setHistoryIndex(updatedHistory.length - 1);
      onUpdateFills(nextFills);
    },
    [history, historyIndex, onUpdateFills]
  );

  const handleUndo = useCallback(() => {
    if (historyIndex <= 0) return;
    const nextIdx = historyIndex - 1;
    setHistoryIndex(nextIdx);
    onUpdateFills(history[nextIdx]);
  }, [history, historyIndex, onUpdateFills]);

  const handleRedo = useCallback(() => {
    if (historyIndex >= history.length - 1) return;
    const nextIdx = historyIndex + 1;
    setHistoryIndex(nextIdx);
    onUpdateFills(history[nextIdx]);
  }, [history, historyIndex, onUpdateFills]);

  // Keyboard shortcuts: Undo, Redo, Zoom +/-, Reset View, Spacebar to Pan
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'SELECT')) {
        return;
      }

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        if (e.shiftKey) handleRedo();
        else handleUndo();
      } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'y') {
        e.preventDefault();
        handleRedo();
      } else if (e.code === 'Space') {
        e.preventDefault();
        setSpacePressed(true);
      } else if (e.key === '=' || e.key === '+') {
        setZoom((z) => Math.min(MAX_ZOOM, Number((z + 0.25).toFixed(2))));
      } else if (e.key === '-') {
        setZoom((z) => Math.max(MIN_ZOOM, Number((z - 0.25).toFixed(2))));
      } else if (e.key === '0') {
        setZoom(1);
        setPan({ x: 0, y: 0 });
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        setSpacePressed(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [handleUndo, handleRedo]);

  const handleRegionClick = (region: ColoringRegion) => {
    if (dragStateRef.current.didDrag || tool === 'pan' || spacePressed) {
      return;
    }

    if (tool === 'eyedropper') {
      const picked = fills[region.id] ?? paperTone.hex;
      setActiveColor(picked);
      onAddRecentColor(picked);
      setTool('fill');
      return;
    }

    if (tool === 'eraser') {
      if (!fills[region.id]) return;
      const next = { ...fills };
      delete next[region.id];
      commitFills(next);
      return;
    }

    // Default: Color fill
    if (fills[region.id] === activeColor) return;
    const next = { ...fills, [region.id]: activeColor };
    commitFills(next);
    onAddRecentColor(activeColor);
  };

  const handleClearPlate = () => {
    if (Object.keys(fills).length === 0) {
      setConfirmReset(false);
      return;
    }
    commitFills({});
    setConfirmReset(false);
  };

  const handleZoomStep = (delta: number) => {
    setZoom((prev) => {
      const next = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, Number((prev + delta).toFixed(2))));
      return next;
    });
  };

  const handleResetViewport = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    e.preventDefault();
    const factor = e.deltaY < 0 ? 0.15 : -0.15;
    setZoom((prev) => {
      const next = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, Number((prev + factor).toFixed(2))));
      return next;
    });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const isMiddleMouse = e.button === 1;
    if (tool === 'pan' || spacePressed || isMiddleMouse || e.button === 0) {
      dragStateRef.current = {
        active: true,
        startX: e.clientX,
        startY: e.clientY,
        originX: pan.x,
        originY: pan.y,
        didDrag: false,
      };
      if (tool === 'pan' || spacePressed || isMiddleMouse) {
        setIsPanning(true);
      }
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current.active) return;
    const dx = e.clientX - dragStateRef.current.startX;
    const dy = e.clientY - dragStateRef.current.startY;
    const distance = Math.hypot(dx, dy);

    const forcePan = tool === 'pan' || spacePressed;
    if (forcePan || distance > 6) {
      dragStateRef.current.didDrag = true;
      setIsPanning(true);
      setPan({
        x: dragStateRef.current.originX + dx,
        y: dragStateRef.current.originY + dy,
      });
    }
  };

  const handlePointerUp = () => {
    dragStateRef.current.active = false;
    setIsPanning(false);
    // Reset didDrag slightly after click event fires so click handler sees it accurately
    setTimeout(() => {
      dragStateRef.current.didDrag = false;
    }, 0);
  };

  const handleTriggerPng = async () => {
    await onDownloadPng();
    setExportNotice('PNG artwork downloaded (2400 × 2400 px)');
    setTimeout(() => setExportNotice(null), 3200);
  };

  const handleTriggerSvg = () => {
    onDownloadSvg();
    setExportNotice('Vector SVG downloaded');
    setTimeout(() => setExportNotice(null), 3200);
  };

  const zoomPercent = Math.round(zoom * 100);
  const canFillCursor = tool !== 'pan' && !spacePressed && !isPanning;

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-6">
      {/* Studio Top Utility Bar */}
      <div className="pb-4 mb-5 border-b border-stone-200 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4 min-w-0">
          <button
            type="button"
            onClick={onBackToGallery}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-stone-700 bg-white border border-stone-200 hover:bg-stone-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>All Plates</span>
          </button>

          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs text-stone-500">
              <span className="font-mono tabular-nums">{plate.plateNumber}</span>
              <span aria-hidden="true">·</span>
              <span>{plate.category}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">
                {filledCount}/{totalRegions} filled
              </span>
            </div>
            <div className="flex items-center gap-2 mt-0.5">
              <label htmlFor="plate-switcher" className="sr-only">
                Switch illustration plate
              </label>
              <div className="relative inline-flex items-center">
                <select
                  id="plate-switcher"
                  value={plate.id}
                  onChange={(e) => onSelectPlate(e.target.value)}
                  className="appearance-none bg-transparent pr-6 font-serif text-xl font-semibold text-[#1C1917] focus:outline-none cursor-pointer"
                >
                  {allPlates.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.title}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="w-4 h-4 text-stone-500 pointer-events-none absolute right-0"
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>
        </div>

        {/* History, Clear, and Download Controls */}
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <div className="flex items-center bg-white border border-stone-200 rounded-lg p-0.5">
            <button
              type="button"
              onClick={handleUndo}
              disabled={historyIndex <= 0}
              title="Undo (Ctrl+Z)"
              aria-label="Undo last fill"
              className="p-2 text-stone-700 hover:bg-stone-100 disabled:opacity-35 disabled:hover:bg-transparent rounded-md transition-colors cursor-pointer disabled:cursor-not-allowed"
            >
              <Undo2 className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleRedo}
              disabled={historyIndex >= history.length - 1}
              title="Redo (Ctrl+Shift+Z)"
              aria-label="Redo last fill"
              className="p-2 text-stone-700 hover:bg-stone-100 disabled:opacity-35 disabled:hover:bg-transparent rounded-md transition-colors cursor-pointer disabled:cursor-not-allowed"
            >
              <Redo2 className="w-4 h-4" />
            </button>
          </div>

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              disabled={filledCount === 0}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-stone-700 bg-white border border-stone-200 hover:bg-stone-50 disabled:opacity-40 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:cursor-not-allowed"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Clear Canvas</span>
            </button>
          ) : (
            <div className="inline-flex items-center gap-1.5 bg-white border border-stone-300 rounded-lg p-1">
              <button
                type="button"
                onClick={handleClearPlate}
                className="px-2.5 py-1 text-xs font-semibold text-white bg-[#9A3412] hover:bg-[#7C2D12] rounded-md transition-colors cursor-pointer"
              >
                Confirm Clear
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-2.5 py-1 text-xs font-medium text-stone-600 hover:text-[#1C1917] rounded-md cursor-pointer"
              >
                Cancel
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={handleTriggerSvg}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-stone-700 bg-white border border-stone-200 hover:bg-stone-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <FileCode2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>SVG</span>
          </button>

          <button
            type="button"
            onClick={handleTriggerPng}
            disabled={isExporting}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#1E3A8A] hover:bg-[#172D6E] disabled:opacity-60 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{isExporting ? 'Exporting...' : 'Download PNG'}</span>
          </button>
        </div>
      </div>

      {/* Main Studio Two-Column Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-[310px_minmax(0,1fr)] gap-6 items-start">
        {/* Left Palette & Tool Dock */}
        <aside
          aria-label="Coloring tools and pigment palettes"
          className="bg-white border border-stone-200 rounded-xl p-5 space-y-6"
        >
          {/* Tool Mode Selector */}
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-stone-500 mb-2.5">
              Tools
            </h2>
            <div className="grid grid-cols-4 gap-1.5 p-1 bg-[#EBE6DF]/70 rounded-lg">
              {(
                [
                  { id: 'fill', label: 'Fill', icon: PaintBucket },
                  { id: 'eyedropper', label: 'Pick', icon: Pipette },
                  { id: 'eraser', label: 'Erase', icon: Eraser },
                  { id: 'pan', label: 'Pan', icon: Hand },
                ] as const
              ).map((item) => {
                const Icon = item.icon;
                const active = tool === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTool(item.id)}
                    aria-pressed={active}
                    className={`flex flex-col items-center justify-center gap-1 py-2 px-1 rounded-md text-[11px] font-medium transition-colors cursor-pointer ${
                      active
                        ? 'bg-white text-[#1E3A8A] shadow-xs'
                        : 'text-stone-600 hover:text-[#1C1917]'
                    }`}
                  >
                    <Icon className="w-4 h-4" aria-hidden="true" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Pigment & Custom Picker */}
          <div>
            <div className="flex items-center justify-between mb-2.5">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                Active Pigment
              </h2>
              <span className="font-mono text-xs text-stone-600 uppercase">{activeColor}</span>
            </div>
            <div className="flex items-center gap-3">
              <label
                className="relative w-12 h-12 rounded-lg border border-stone-300 shrink-0 cursor-pointer overflow-hidden shadow-xs"
                style={{ backgroundColor: activeColor }}
                title="Open custom color wheel"
              >
                <input
                  type="color"
                  value={activeColor}
                  onChange={(e) => {
                    setActiveColor(e.target.value.toUpperCase());
                    setTool('fill');
                  }}
                  aria-label="Choose custom hex color"
                  className="opacity-0 absolute inset-0 w-full h-full cursor-pointer"
                />
              </label>

              <div className="flex-1 min-w-0">
                <label htmlFor="custom-hex-input" className="sr-only">
                  Hex color code
                </label>
                <input
                  id="custom-hex-input"
                  type="text"
                  value={activeColor}
                  onChange={(e) => {
                    const val = e.target.value;
                    if (/^#[0-9A-Fa-f]{0,6}$/.test(val)) {
                      setActiveColor(val.toUpperCase());
                    }
                  }}
                  onBlur={() => {
                    if (/^#[0-9A-Fa-f]{6}$/.test(activeColor)) {
                      onAddRecentColor(activeColor);
                    } else {
                      setActiveColor('#1E3A8A');
                    }
                  }}
                  className="w-full px-3 py-2 text-xs font-mono uppercase bg-[#FAF7F0] border border-stone-200 rounded-lg text-[#1C1917] focus:outline-none focus:border-[#1E3A8A]"
                />
                <p className="mt-1 text-[11px] text-stone-500">Click swatch for custom color</p>
              </div>
            </div>
          </div>

          {/* Curated Artist Palettes */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                Curated Palettes
              </h2>
            </div>
            <label htmlFor="palette-select" className="sr-only">
              Select curated pigment palette
            </label>
            <select
              id="palette-select"
              value={selectedPaletteId}
              onChange={(e) => setSelectedPaletteId(e.target.value)}
              className="w-full px-3 py-2 text-xs font-medium bg-[#FAF7F0] border border-stone-200 rounded-lg text-[#1C1917] focus:outline-none focus:border-[#1E3A8A] cursor-pointer"
            >
              {CURATED_PALETTES.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} — {p.origin}
                </option>
              ))}
            </select>

            <div className="mt-3 grid grid-cols-5 gap-2">
              {activePalette.swatches.map((swatch) => {
                const isSelected = activeColor.toLowerCase() === swatch.hex.toLowerCase();
                return (
                  <button
                    key={swatch.hex}
                    type="button"
                    title={`${swatch.name} (${swatch.hex})`}
                    aria-label={`${swatch.name} ${swatch.hex}`}
                    onClick={() => {
                      setActiveColor(swatch.hex);
                      setTool('fill');
                    }}
                    className={`relative aspect-square rounded-lg border transition-transform cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A] ${
                      isSelected
                        ? 'border-[#1C1917] ring-2 ring-[#1E3A8A] ring-offset-1 scale-105'
                        : 'border-stone-300/80 hover:scale-105'
                    }`}
                    style={{ backgroundColor: swatch.hex }}
                  >
                    {isSelected && (
                      <Check
                        className="w-3.5 h-3.5 absolute inset-0 m-auto drop-shadow-xs text-white mix-blend-difference"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Recent Colors */}
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-stone-500 mb-2.5">
              Recent Colors
            </h2>
            <div className="grid grid-cols-6 gap-1.5">
              {recentColors.slice(0, 12).map((hex) => {
                const isSelected = activeColor.toLowerCase() === hex.toLowerCase();
                return (
                  <button
                    key={hex}
                    type="button"
                    title={hex}
                    aria-label={`Use recent color ${hex}`}
                    onClick={() => {
                      setActiveColor(hex);
                      setTool('fill');
                    }}
                    className={`aspect-square rounded-md border transition-transform cursor-pointer ${
                      isSelected
                        ? 'border-[#1C1917] ring-2 ring-[#1E3A8A] ring-offset-1'
                        : 'border-stone-300 hover:scale-105'
                    }`}
                    style={{ backgroundColor: hex }}
                  />
                );
              })}
            </div>
          </div>

          {/* Paper Finish */}
          <div className="pt-4 border-t border-stone-100">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-stone-500 mb-2.5">
              Paper Surface
            </h2>
            <div className="grid grid-cols-3 gap-1.5">
              {PAPER_TONES.map((tone) => {
                const active = paperTone.id === tone.id;
                return (
                  <button
                    key={tone.id}
                    type="button"
                    onClick={() => onChangePaperTone(tone)}
                    className={`px-2 py-2 text-[11px] font-medium rounded-lg border text-center transition-colors cursor-pointer ${
                      active
                        ? 'border-[#1E3A8A] bg-[#1E3A8A]/6 text-[#1E3A8A]'
                        : 'border-stone-200 bg-white text-stone-600 hover:border-stone-300'
                    }`}
                  >
                    <span
                      className="block w-4 h-4 rounded-full border border-stone-300 mx-auto mb-1"
                      style={{ backgroundColor: tone.hex }}
                      aria-hidden="true"
                    />
                    <span className="block truncate">{tone.label.split(' ')[0]}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        {/* Right/Center Interactive Zoomable Coloring Stage */}
        <section aria-label="Coloring canvas stage" className="flex flex-col gap-3 min-w-0">
          {/* Interactive Viewport */}
          <div
            ref={stageRef}
            onWheel={handleWheel}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className={`relative w-full h-[64vh] min-h-[480px] max-h-[780px] bg-[#EBE6DF]/70 border border-stone-200 rounded-xl overflow-hidden select-none flex items-center justify-center ${
              tool === 'pan' || spacePressed
                ? isPanning
                  ? 'cursor-grabbing'
                  : 'cursor-grab'
                : ''
            }`}
          >
            {/* Top-left region inspector readout */}
            <div className="absolute top-3 left-3 z-10 pointer-events-none bg-white/95 backdrop-blur-xs border border-stone-200 rounded-lg px-3 py-1.5 text-xs text-stone-700 shadow-xs">
              {hoveredRegion ? (
                <span>
                  Region: <strong className="font-medium text-[#1C1917]">{hoveredRegion.label}</strong>
                </span>
              ) : (
                <span>
                  {tool === 'pan' || spacePressed
                    ? 'Drag canvas to pan · Scroll to zoom'
                    : tool === 'eyedropper'
                    ? 'Click any region to sample its color'
                    : tool === 'eraser'
                    ? 'Click any painted region to clear it'
                    : 'Click any region to fill · Drag or scroll to pan & zoom'}
                </span>
              )}
            </div>

            {/* Export confirmation notice */}
            {exportNotice && (
              <div
                role="status"
                className="absolute top-3 right-3 z-10 bg-[#1C1917] text-white text-xs font-medium px-3.5 py-2 rounded-lg shadow-sm"
              >
                {exportNotice}
              </div>
            )}

            {/* Transformed Artwork Sheet */}
            <div
              style={{
                transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
                transformOrigin: 'center center',
                transition: isPanning ? 'none' : 'transform 120ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
              className="w-[min(86%,640px)] aspect-square bg-white shadow-md border border-stone-300/80 rounded-sm overflow-hidden"
            >
              <PlateArtworkSvg
                plate={plate}
                fills={fills}
                paperHex={paperTone.hex}
                interactive
                canFillCursor={canFillCursor}
                onRegionClick={handleRegionClick}
                onRegionHover={setHoveredRegion}
              />
            </div>

            {/* Bottom Floating Zoom Dock */}
            <div
              onPointerDown={(e) => e.stopPropagation()}
              className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 bg-white/95 backdrop-blur-xs border border-stone-200 rounded-lg px-2.5 py-1.5 shadow-sm flex items-center gap-2"
            >
              <button
                type="button"
                onClick={() => handleZoomStep(-0.25)}
                disabled={zoom <= MIN_ZOOM}
                title="Zoom Out (-)"
                aria-label="Zoom out"
                className="p-1.5 text-stone-700 hover:bg-stone-100 disabled:opacity-35 rounded-md transition-colors cursor-pointer"
              >
                <ZoomOut className="w-4 h-4" />
              </button>

              <label htmlFor="zoom-slider" className="sr-only">
                Zoom magnification
              </label>
              <input
                id="zoom-slider"
                type="range"
                min={MIN_ZOOM}
                max={MAX_ZOOM}
                step={0.05}
                value={zoom}
                onChange={(e) => setZoom(Number(e.target.value))}
                className="w-24 sm:w-32 accent-[#1E3A8A] cursor-pointer"
              />

              <button
                type="button"
                onClick={() => handleZoomStep(0.25)}
                disabled={zoom >= MAX_ZOOM}
                title="Zoom In (+)"
                aria-label="Zoom in"
                className="p-1.5 text-stone-700 hover:bg-stone-100 disabled:opacity-35 rounded-md transition-colors cursor-pointer"
              >
                <ZoomIn className="w-4 h-4" />
              </button>

              <span className="font-mono tabular-nums text-xs font-medium text-[#1C1917] w-12 text-center">
                {zoomPercent}%
              </span>

              <div className="h-4 w-px bg-stone-200" aria-hidden="true" />

              <button
                type="button"
                onClick={handleResetViewport}
                title="Reset Zoom & Position (0)"
                aria-label="Reset zoom and center view"
                className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium text-stone-600 hover:text-[#1C1917] hover:bg-stone-100 rounded-md transition-colors cursor-pointer whitespace-nowrap"
              >
                <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Fit</span>
              </button>
            </div>
          </div>

          {/* Quiet Tip Footer */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500 px-1">
            <span>
              Tip: Scroll to zoom up to 400%, hold Space or drag to pan, and use Ctrl+Z / Ctrl+Y for undo & redo.
            </span>
            <span className="font-mono tabular-nums">
              Export: 2400 × 2400 px PNG · Lossless SVG
            </span>
          </div>
        </section>
      </div>
    </div>
  );
};
