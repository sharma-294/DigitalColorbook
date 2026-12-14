import React from 'react';
import { Download, Paintbrush } from 'lucide-react';

export type AppView = 'gallery' | 'studio' | 'saved';

interface TopNavProps {
  activeView: AppView;
  onNavigate: (view: AppView) => void;
  onPrimaryAction: () => void;
  isExporting?: boolean;
}

export const TopNav: React.FC<TopNavProps> = ({
  activeView,
  onNavigate,
  onPrimaryAction,
  isExporting = false,
}) => {
  return (
    <header className="sticky top-0 z-30 bg-[#FBF9F5]/95 backdrop-blur-sm border-b border-stone-200">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element brand wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('gallery')}
          className="font-serif text-xl font-semibold tracking-tight text-[#1C1917] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A8A]"
        >
          Folio Studio
        </button>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav className="flex items-center gap-6 md:gap-8 text-sm font-medium">
          <button
            type="button"
            onClick={() => onNavigate('gallery')}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A8A] ${
              activeView === 'gallery'
                ? 'border-[#1E3A8A] text-[#1C1917]'
                : 'border-transparent text-stone-600 hover:text-[#1C1917] hover:border-stone-300'
            }`}
          >
            Illustrations
          </button>
          <button
            type="button"
            onClick={() => onNavigate('studio')}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A8A] ${
              activeView === 'studio'
                ? 'border-[#1E3A8A] text-[#1C1917]'
                : 'border-transparent text-stone-600 hover:text-[#1C1917] hover:border-stone-300'
            }`}
          >
            Studio
          </button>
          <button
            type="button"
            onClick={() => onNavigate('saved')}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A8A] ${
              activeView === 'saved'
                ? 'border-[#1E3A8A] text-[#1C1917]'
                : 'border-transparent text-stone-600 hover:text-[#1C1917] hover:border-stone-300'
            }`}
          >
            Saved Works
          </button>
        </nav>

        {/* Zone 3: Single primary action button */}
        <div className="shrink-0">
          <button
            type="button"
            onClick={onPrimaryAction}
            disabled={isExporting}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#1E3A8A] hover:bg-[#172D6E] disabled:opacity-60 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
          >
            {activeView === 'studio' ? (
              <>
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{isExporting ? 'Exporting...' : 'Download PNG'}</span>
              </>
            ) : (
              <>
                <Paintbrush className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Open Studio</span>
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
