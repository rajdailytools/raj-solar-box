import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { getCategoryBySlug, getPublishedTools, TOOL_CATEGORIES } from '../data/tools';
import { COUNTRIES, getCountryBySlug } from '../data/countries';
import { CountryCode, SortOption, ToolType } from '../types';
import { useSeo } from '../utils/seo';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ToolCard } from '../components/ToolCard';

interface ToolsIndexPageProps {
  isBookmarked: (slug: string) => boolean;
  onToggleBookmark: (slug: string) => void;
  preferredCountry?: CountryCode;
}

export function ToolsIndexPage({
  isBookmarked,
  onToggleBookmark,
  preferredCountry,
}: ToolsIndexPageProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [categorySlug, setCategorySlug] = useState(searchParams.get('category') || 'all');
  const [countrySlug, setCountrySlug] = useState(searchParams.get('country') || 'all');
  const [toolType, setToolType] = useState<ToolType | 'all'>(
    (searchParams.get('type') as ToolType) || 'all'
  );
  const [onlyPopular, setOnlyPopular] = useState(searchParams.get('filter') === 'popular');
  const [onlyRecent, setOnlyRecent] = useState(searchParams.get('sort') === 'recent');
  const [sortBy, setSortBy] = useState<SortOption>(
    (searchParams.get('sort') as SortOption) || 'relevant'
  );
  const [filterOpen, setFilterOpen] = useState(true);

  const allTools = useMemo(() => getPublishedTools(), []);

  useSeo({
    title: `All ${allTools.length} Free Solar Energy Calculators & Tools | RajSolarBox`,
    description:
      'Browse and filter all free solar energy calculators on RajSolarBox across 15 categories and 10 countries.',
    path: '/tools',
  });

  const filteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    const catMeta = categorySlug !== 'all' ? getCategoryBySlug(categorySlug) : undefined;
    const countryMeta = countrySlug !== 'all' ? getCountryBySlug(countrySlug) : undefined;

    let list = allTools.filter((t) => {
      if (catMeta) {
        const matches =
          t.category === catMeta.id || (t.secondaryCategories?.includes(catMeta.id) ?? false);
        if (!matches) return false;
      }
      if (countryMeta && !t.countries.includes(countryMeta.code)) return false;
      if (toolType !== 'all' && t.toolType !== toolType) return false;
      if (onlyPopular && !t.popular) return false;
      if (onlyRecent && !t.recentlyAdded) return false;
      if (!q) return true;
      return [
        t.name,
        t.shortName,
        t.category,
        t.description,
        t.toolType,
        ...t.keywords,
        ...t.energyUnits,
        ...t.systemTypes,
      ]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });

    if (sortBy === 'alphabetical') {
      list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'recent') {
      list = [...list].sort((a, b) => Number(!!b.recentlyAdded) - Number(!!a.recentlyAdded));
    }
    return list;
  }, [allTools, query, categorySlug, countrySlug, toolType, onlyPopular, onlyRecent, sortBy]);

  const clearAll = () => {
    setQuery('');
    setCategorySlug('all');
    setCountrySlug('all');
    setToolType('all');
    setOnlyPopular(false);
    setOnlyRecent(false);
    setSortBy('relevant');
    setSearchParams({});
  };

  const activeFilters =
    (categorySlug !== 'all' ? 1 : 0) +
    (countrySlug !== 'all' ? 1 : 0) +
    (toolType !== 'all' ? 1 : 0) +
    (onlyPopular ? 1 : 0) +
    (onlyRecent ? 1 : 0);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 sm:pt-8 space-y-6 animate-fade-up">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'All Solar Tools' }]} />

      <div className="rounded-3xl bg-gradient-to-br from-[#073B5C] via-[#06528A] to-[#0878D1] p-6 sm:p-8 text-white shadow-xl">
        <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#FFC928] mb-2">
          {allTools.length} Free Calculators · 15 Categories · 10 Countries
        </p>
        <h1 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight">
          All Solar Energy Calculators &amp; Tools
        </h1>
        <p className="mt-2 text-sm sm:text-base text-[#DCEEFF] max-w-2xl">
          Search, filter and compare solar sizing, battery storage, inverter, cost, ROI, efficiency
          and renewable energy calculators in one place.
        </p>
      </div>

      {/* Search & Filter Controls */}
      <div className="space-y-3">
        <div className="flex items-center gap-2.5">
          <div className="relative flex-1">
            <Search className="w-5 h-5 text-[#0878D1] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search solar tools, calculators or categories..."
              aria-label="Search all solar tools"
              className="w-full h-12 sm:h-13 pl-12 pr-10 rounded-full bg-white dark:bg-[#0D2038] border border-[#D5E4F5] dark:border-[#1B3656] text-sm sm:text-base font-medium text-[#102A43] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0878D1]/50"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#526B82] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          <button
            type="button"
            onClick={() => setFilterOpen((v) => !v)}
            aria-label="Toggle filters"
            className="relative inline-flex items-center justify-center w-12 h-12 sm:w-13 sm:h-13 rounded-2xl bg-gradient-to-br from-[#7C3AED] to-[#5B21B6] text-white shadow-md cursor-pointer shrink-0"
          >
            <SlidersHorizontal className="w-5 h-5" />
            {activeFilters > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#FFC928] text-[#073B5C] text-[10px] font-extrabold leading-5 text-center">
                {activeFilters}
              </span>
            )}
          </button>
        </div>

        {filterOpen && (
          <div className="rounded-2xl bg-white dark:bg-[#0D2038] border border-[#D5E4F5] dark:border-[#1B3656] p-4 sm:p-5 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <select
                value={categorySlug}
                onChange={(e) => setCategorySlug(e.target.value)}
                aria-label="Filter by category"
                className="h-10 px-3 rounded-xl border border-[#D5E4F5] dark:border-[#1B3656] bg-[#F3F7FF] dark:bg-[#071426] text-sm font-medium"
              >
                <option value="all">All 15 Categories</option>
                {TOOL_CATEGORIES.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.label}
                  </option>
                ))}
              </select>

              <select
                value={countrySlug}
                onChange={(e) => setCountrySlug(e.target.value)}
                aria-label="Filter by country"
                className="h-10 px-3 rounded-xl border border-[#D5E4F5] dark:border-[#1B3656] bg-[#F3F7FF] dark:bg-[#071426] text-sm font-medium"
              >
                <option value="all">All 10 Countries</option>
                {COUNTRIES.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.flag} {c.name} ({c.currency})
                  </option>
                ))}
              </select>

              <select
                value={toolType}
                onChange={(e) => setToolType(e.target.value as ToolType | 'all')}
                aria-label="Filter by tool type"
                className="h-10 px-3 rounded-xl border border-[#D5E4F5] dark:border-[#1B3656] bg-[#F3F7FF] dark:bg-[#071426] text-sm font-medium"
              >
                <option value="all">All Tool Types</option>
                <option value="Calculator">Calculator</option>
                <option value="Estimator">Estimator</option>
                <option value="Planner">Planner</option>
                <option value="Converter">Converter</option>
              </select>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                aria-label="Sort tools"
                className="h-10 px-3 rounded-xl border border-[#D5E4F5] dark:border-[#1B3656] bg-[#F3F7FF] dark:bg-[#071426] text-sm font-medium"
              >
                <option value="relevant">Sort: Most Relevant</option>
                <option value="alphabetical">Sort: A–Z</option>
                <option value="recent">Sort: Recently Added</option>
              </select>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-4 text-sm font-semibold">
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={onlyPopular}
                    onChange={(e) => setOnlyPopular(e.target.checked)}
                    className="accent-[#7C3AED]"
                  />
                  Popular Only
                </label>
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={onlyRecent}
                    onChange={(e) => setOnlyRecent(e.target.checked)}
                    className="accent-[#0878D1]"
                  />
                  Recently Added Only
                </label>
              </div>
              <button
                type="button"
                onClick={clearAll}
                className="text-xs font-bold text-[#7C3AED] hover:underline cursor-pointer"
              >
                Clear All Filters
              </button>
            </div>
          </div>
        )}

        <p className="text-xs font-semibold text-[#526B82] dark:text-[#8FB0CE] px-1">
          Showing {filteredTools.length} of {allTools.length} solar tools
        </p>
      </div>

      {filteredTools.length === 0 ? (
        <div className="rounded-2xl bg-white dark:bg-[#0D2038] border border-[#D5E4F5] dark:border-[#1B3656] p-12 text-center space-y-3">
          <p className="font-display text-lg font-bold text-[#102A43] dark:text-white">
            No matching solar calculators found
          </p>
          <p className="text-sm text-[#526B82] dark:text-[#9CB8D4]">
            Adjust your filters or clear your search term to browse all {allTools.length} tools.
          </p>
          <button
            type="button"
            onClick={clearAll}
            className="inline-flex px-5 py-2.5 rounded-full bg-[#0878D1] text-white text-sm font-bold cursor-pointer"
          >
            Clear All Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {filteredTools.map((tool) => (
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
