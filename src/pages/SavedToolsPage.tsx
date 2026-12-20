import { Link } from 'react-router-dom';
import { ArrowRight, Bookmark, Trash2 } from 'lucide-react';
import { getPublishedTools } from '../data/tools';
import { CountryCode } from '../types';
import { useSeo } from '../utils/seo';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ToolCard } from '../components/ToolCard';

interface SavedToolsPageProps {
  bookmarks: string[];
  isBookmarked: (slug: string) => boolean;
  onToggleBookmark: (slug: string) => void;
  onClearAll?: () => void;
  preferredCountry?: CountryCode;
}

export function SavedToolsPage({
  bookmarks,
  isBookmarked,
  onToggleBookmark,
  onClearAll,
  preferredCountry,
}: SavedToolsPageProps) {
  useSeo({
    title: 'Saved Solar Tools | RajSolarBox',
    description:
      'Quickly access your bookmarked solar energy calculators and tools saved locally in your browser on RajSolarBox.',
    path: '/saved',
  });

  const savedTools = getPublishedTools().filter((t) => bookmarks.includes(t.slug));

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 sm:pt-8 space-y-6 animate-fade-up">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Saved Tools' }]} />

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-gradient-to-br from-[#073B5C] via-[#3B1E78] to-[#7C3AED] p-6 sm:p-8 text-white shadow-xl">
        <div>
          <p className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.16em] text-[#FFC928] mb-2">
            <Bookmark className="w-3.5 h-3.5 fill-current" /> Personal Bookmarks
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight">
            Your Saved Solar Tools ({savedTools.length})
          </h1>
          <p className="mt-1.5 text-sm text-[#E0E7FF]">
            Stored privately in this browser using local storage—no account required.
          </p>
        </div>
        {savedTools.length > 0 && onClearAll && (
          <button
            type="button"
            onClick={onClearAll}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/15 hover:bg-white/25 text-white text-xs font-bold border border-white/25 cursor-pointer transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Clear All
          </button>
        )}
      </div>

      {savedTools.length === 0 ? (
        <div className="rounded-3xl bg-white dark:bg-[#0D2038] border border-[#D5E4F5] dark:border-[#1B3656] px-6 py-14 text-center space-y-4">
          <span className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#7C3AED]/10 text-[#7C3AED]">
            <Bookmark className="w-8 h-8" />
          </span>
          <h2 className="font-display text-xl font-extrabold text-[#102A43] dark:text-white">
            No saved tools yet
          </h2>
          <p className="text-sm sm:text-base text-[#526B82] dark:text-[#9CB8D4] max-w-md mx-auto">
            Tap the bookmark icon on any solar calculator to pin it here for instant access later.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link
              to="/tools"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-[#0878D1] to-[#7C3AED] text-white text-sm font-bold shadow-md hover:brightness-110"
            >
              Browse All Calculators
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/categories"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#D5E4F5] dark:border-[#1B3656] text-sm font-bold text-[#102A43] dark:text-white hover:border-[#0878D1]"
            >
              Explore Categories
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {savedTools.map((tool) => (
            <ToolCard
              key={tool.slug}
              tool={tool}
              bookmarked={isBookmarked(tool.slug)}
              onToggleBookmark={onToggleBookmark}
              countryCode={preferredCountry}
            />
          ))}
        </div>
      )}
    </div>
  );
}
