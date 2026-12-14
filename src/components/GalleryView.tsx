import React, { useMemo, useState } from 'react';
import { ArrowRight, Download, Search, X } from 'lucide-react';
import { getFillableRegionCount } from '../data/illustrations';
import {
  ComplexityLevel,
  IllustrationCategory,
  IllustrationPlate,
  SavedArtworkStore,
} from '../types/coloring';
import { PlateArtworkSvg } from './PlateArtworkSvg';

interface GalleryViewProps {
  plates: IllustrationPlate[];
  savedArtworks: SavedArtworkStore;
  mode: 'gallery' | 'saved';
  onSelectPlate: (plateId: string) => void;
  onQuickDownload: (plate: IllustrationPlate) => void;
  onBrowseAll: () => void;
}

const CATEGORIES: ('All' | IllustrationCategory)[] = [
  'All',
  'Dinosaurs',
  'Space',
  'Animals',
  'Vehicles',
  'Nature',
  'Fantasy',
  'Mandala',
];

const COMPLEXITIES: ('All' | ComplexityLevel)[] = [
  'All',
  'Simple',
  'Moderate',
  'Intricate',
];

type ProgressFilter = 'all' | 'in-progress' | 'completed' | 'uncolored';

export const GalleryView: React.FC<GalleryViewProps> = ({
  plates,
  savedArtworks,
  mode,
  onSelectPlate,
  onQuickDownload,
  onBrowseAll,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | IllustrationCategory>('All');
  const [selectedComplexity, setSelectedComplexity] = useState<'All' | ComplexityLevel>('All');
  const [progressFilter, setProgressFilter] = useState<ProgressFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const getPlateProgress = (plate: IllustrationPlate) => {
    const total = getFillableRegionCount(plate);
    const fills = savedArtworks[plate.id]?.fills ?? {};
    const filledCount = Object.keys(fills).filter((id) => Boolean(fills[id])).length;
    const percent = total > 0 ? Math.round((filledCount / total) * 100) : 0;
    return { total, filledCount, percent, fills };
  };

  const filteredPlates = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return plates.filter((plate) => {
      const { filledCount, total } = getPlateProgress(plate);

      if (mode === 'saved' && filledCount === 0) {
        return false;
      }

      if (selectedCategory !== 'All' && plate.category !== selectedCategory) {
        return false;
      }

      if (selectedComplexity !== 'All' && plate.complexity !== selectedComplexity) {
        return false;
      }

      if (progressFilter === 'uncolored' && filledCount > 0) return false;
      if (progressFilter === 'in-progress' && (filledCount === 0 || filledCount >= total)) {
        return false;
      }
      if (progressFilter === 'completed' && filledCount < total) return false;

      if (q) {
        const haystack = [
          plate.title,
          plate.subtitle,
          plate.category,
          plate.complexity,
          plate.plateNumber,
          plate.audience,
          ...plate.keywords,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      return true;
    });
  }, [plates, savedArtworks, mode, selectedCategory, selectedComplexity, progressFilter, searchQuery]);

  const totalStarted = useMemo(
    () =>
      plates.filter((p) => {
        const fills = savedArtworks[p.id]?.fills ?? {};
        return Object.keys(fills).length > 0;
      }).length,
    [plates, savedArtworks]
  );

  const resetFilters = () => {
    setSelectedCategory('All');
    setSelectedComplexity('All');
    setProgressFilter('all');
    setSearchQuery('');
  };

  const hasActiveFilters =
    selectedCategory !== 'All' ||
    selectedComplexity !== 'All' ||
    progressFilter !== 'all' ||
    searchQuery.trim() !== '';

  return (
    <main className="max-w-[1440px] mx-auto px-6 lg:px-10 py-10">
      {/* Editorial Header */}
      <section className="pb-8 border-b border-stone-200 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-stone-500 mb-2">
            {mode === 'saved'
              ? 'Personal Archive · Local Portfolio'
              : 'Kids & Family Coloring Book · 9 Engraved Plates'}
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight text-[#1C1917] leading-[1.15] [text-wrap:balance]">
            {mode === 'saved'
              ? 'Your saved & colored illustrations'
              : 'Pick a coloring page and start painting'}
          </h1>
          <p className="mt-3 text-[15px] leading-relaxed text-stone-600">
            {mode === 'saved'
              ? 'Resume any coloring page in progress or export finished works as high-resolution PNG and lossless SVG prints.'
              : 'Designed for kids with bold outlines and easy-to-tap shapes—dinosaurs, rockets, trains, animals, and castles—plus one intricate mandala option.'}
          </p>
        </div>

        <div className="flex items-center gap-6 text-sm text-stone-600 shrink-0 font-mono tabular-nums">
          <div>
            <span className="block text-xs font-sans text-stone-500">Catalog Plates</span>
            <span className="text-lg font-medium text-[#1C1917]">{plates.length}</span>
          </div>
          <div className="h-8 w-px bg-stone-200" aria-hidden="true" />
          <div>
            <span className="block text-xs font-sans text-stone-500">Works Started</span>
            <span className="text-lg font-medium text-[#1C1917]">{totalStarted}</span>
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <section aria-label="Illustration filters" className="py-6 border-b border-stone-200 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Category Filter Tabs */}
          <div
            role="group"
            aria-label="Filter by category"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#EBE6DF]/70 rounded-lg w-fit"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A] ${
                    active
                      ? 'bg-white text-[#1C1917] shadow-xs'
                      : 'text-stone-600 hover:text-[#1C1917]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-72">
            <Search
              className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search motif or plate..."
              aria-label="Search illustrations by title, category, or motif"
              className="w-full pl-9 pr-8 py-2 text-sm bg-white border border-stone-200 rounded-lg text-[#1C1917] placeholder:text-stone-400 focus:outline-none focus:border-[#1E3A8A]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Secondary row: Complexity + Progress Filter + Result count */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-4">
            {/* Complexity segmented control */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-stone-500">Detail:</span>
              <div
                role="group"
                aria-label="Filter by detail level"
                className="flex items-center gap-1 p-1 bg-[#EBE6DF]/70 rounded-lg"
              >
                {COMPLEXITIES.map((level) => {
                  const active = selectedComplexity === level;
                  return (
                    <button
                      key={level}
                      type="button"
                      onClick={() => setSelectedComplexity(level)}
                      className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-white text-[#1C1917] shadow-xs'
                          : 'text-stone-600 hover:text-[#1C1917]'
                      }`}
                    >
                      {level}
                    </button>
                  );
                })}
              </div>
            </div>

            {mode === 'gallery' && (
              <div className="flex items-center gap-2">
                <span className="text-xs font-medium text-stone-500">Progress:</span>
                <div
                  role="group"
                  aria-label="Filter by coloring progress"
                  className="flex items-center gap-1 p-1 bg-[#EBE6DF]/70 rounded-lg"
                >
                  {(
                    [
                      { id: 'all', label: 'All' },
                      { id: 'uncolored', label: 'Blank' },
                      { id: 'in-progress', label: 'In Progress' },
                      { id: 'completed', label: 'Completed' },
                    ] as const
                  ).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setProgressFilter(item.id)}
                      className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        progressFilter === item.id
                          ? 'bg-white text-[#1C1917] shadow-xs'
                          : 'text-stone-600 hover:text-[#1C1917]'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center gap-4 text-xs text-stone-500">
            <span className="font-mono tabular-nums">
              Showing {filteredPlates.length} of {plates.length}
            </span>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="text-[#1E3A8A] font-medium hover:underline cursor-pointer"
              >
                Reset filters
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      {filteredPlates.length === 0 ? (
        <section className="py-20 text-center max-w-md mx-auto">
          <h2 className="font-serif text-2xl font-semibold text-[#1C1917]">
            {mode === 'saved' && totalStarted === 0
              ? 'No colored plates saved yet'
              : 'No matching plates found'}
          </h2>
          <p className="mt-2 text-sm text-stone-600">
            {mode === 'saved' && totalStarted === 0
              ? 'Choose any illustration from the catalog to begin coloring. Your progress saves automatically.'
              : 'Try broadening your category, detail level, or search query.'}
          </p>
          <div className="mt-6">
            {mode === 'saved' && totalStarted === 0 ? (
              <button
                type="button"
                onClick={onBrowseAll}
                className="px-4 py-2 text-xs font-semibold text-white bg-[#1E3A8A] hover:bg-[#172D6E] rounded-lg transition-colors cursor-pointer"
              >
                Browse Illustrations
              </button>
            ) : (
              <button
                type="button"
                onClick={resetFilters}
                className="px-4 py-2 text-xs font-semibold text-white bg-[#1E3A8A] hover:bg-[#172D6E] rounded-lg transition-colors cursor-pointer"
              >
                Clear All Filters
              </button>
            )}
          </div>
        </section>
      ) : (
        <section
          aria-label="Illustration plates catalog"
          className="pt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
        >
          {filteredPlates.map((plate) => {
            const { total, filledCount, percent, fills } = getPlateProgress(plate);
            return (
              <article
                key={plate.id}
                className="group bg-white border border-stone-200 rounded-xl overflow-hidden flex flex-col transition-shadow hover:shadow-md"
              >
                {/* Illustration Preview Frame */}
                <button
                  type="button"
                  onClick={() => onSelectPlate(plate.id)}
                  aria-label={`Open ${plate.title} in coloring studio`}
                  className="block w-full aspect-square bg-[#FAF7F0] p-5 border-b border-stone-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#1E3A8A]"
                >
                  <div className="w-full h-full bg-white border border-stone-200/80 rounded-lg overflow-hidden transition-transform duration-200 group-hover:scale-[1.015]">
                    <PlateArtworkSvg plate={plate} fills={fills} paperHex="#FFFFFF" />
                  </div>
                </button>

                {/* Plate Details (Zero-Pill Metadata) */}
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-stone-500">
                      <span className="font-mono tabular-nums">{plate.plateNumber}</span>
                      <span aria-hidden="true">·</span>
                      <span>{plate.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{plate.complexity}</span>
                      <span aria-hidden="true">·</span>
                      <span>{plate.audience}</span>
                    </div>
                    <h2 className="mt-1.5 font-serif text-xl font-semibold text-[#1C1917] leading-snug">
                      {plate.title}
                    </h2>
                    <p className="mt-1 text-sm text-stone-600 line-clamp-2">{plate.subtitle}</p>
                  </div>

                  <div className="pt-3 border-t border-stone-100 flex items-center justify-between gap-3">
                    <div className="text-xs text-stone-500 font-mono tabular-nums">
                      {filledCount > 0 ? (
                        <span>
                          {filledCount}/{total} regions ({percent}%)
                        </span>
                      ) : (
                        <span>{total} regions</span>
                      )}
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {filledCount > 0 && (
                        <button
                          type="button"
                          onClick={() => onQuickDownload(plate)}
                          title="Download 2400px PNG"
                          aria-label={`Download ${plate.title} PNG`}
                          className="p-2 text-stone-600 hover:text-[#1C1917] hover:bg-stone-100 rounded-lg transition-colors cursor-pointer"
                        >
                          <Download className="w-4 h-4" />
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => onSelectPlate(plate.id)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#1E3A8A] hover:bg-[#1E3A8A]/8 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>{filledCount > 0 ? 'Continue' : 'Color Plate'}</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </section>
      )}
    </main>
  );
};
