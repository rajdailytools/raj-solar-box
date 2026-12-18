import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { RotateCcw, Search, SlidersHorizontal, X } from 'lucide-react';
import { getPublishedTools, TOOL_CATEGORIES } from '../data/tools';
import { COUNTRIES } from '../data/countries';
import { CountryCode, SortOption, ToolCategory, ToolType } from '../types';
import { ToolCard } from '../components/ToolCard';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { useSeo } from '../utils/seo';
import { Adsterra320x50, AdsterraNativeBanner } from '../components/ads';

interface ToolsIndexPageProps {
  isBookmarked: (slug: string) => boolean;
  onToggleBookmark: (slug: string) => void;
  preferredCountry: CountryCode | 'all';
}

const TOOL_TYPE_OPTIONS: { id: ToolType | 'All'; label: string }[] = [
  { id: 'All', label: 'All Types' },
  { id: 'Calculator', label: 'Calculators' },
  { id: 'Converter', label: 'Converters' },
  { id: 'Planner', label: 'Planners' },
  { id: 'Estimator', label: 'Estimators' },
];

const SORT_OPTIONS: { id: SortOption; label: string }[] = [
  { id: 'relevant', label: 'Most Relevant' },
  { id: 'recent', label: 'Recently Added' },
  { id: 'alphabetical', label: 'Alphabetical (A–Z)' },
];

export function ToolsIndexPage({
  isBookmarked,
  onToggleBookmark,
  preferredCountry,
}: ToolsIndexPageProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const publishedTools = useMemo(() => getPublishedTools(), []);

  const validCategory = (val: string | null): ToolCategory | 'All' => {
    if (!val) return 'All';
    const match = TOOL_CATEGORIES.find((c) => c.id === val || c.slug === val.toLowerCase());
    return match ? match.id : 'All';
  };

  const validCountry = (val: string | null): CountryCode | 'all' => {
    if (!val) return preferredCountry;
    return COUNTRIES.some((c) => c.code === val.toLowerCase()) ? (val.toLowerCase() as CountryCode) : 'all';
  };

  const validType = (val: string | null): ToolType | 'All' => {
    if (!val) return 'All';
    const match = TOOL_TYPE_OPTIONS.find((t) => t.id.toLowerCase() === val.toLowerCase());
    return match ? match.id : 'All';
  };

  const validSort = (val: string | null): SortOption => {
    if (val === 'recent' || val === 'alphabetical' || val === 'relevant') return val;
    return 'relevant';
  };

  const [query, setQuery] = useState(() => searchParams.get('q') || '');
  const [category, setCategory] = useState<ToolCategory | 'All'>(() => validCategory(searchParams.get('category')));
  const [country, setCountry] = useState<CountryCode | 'all'>(() => validCountry(searchParams.get('country')));
  const [toolType, setToolType] = useState<ToolType | 'All'>(() => validType(searchParams.get('type')));
  const [sortBy, setSortBy] = useState<SortOption>(() => validSort(searchParams.get('sort')));

  useEffect(() => {
    setQuery(searchParams.get('q') || '');
    setCategory(validCategory(searchParams.get('category')));
    if (searchParams.has('country')) {
      setCountry(validCountry(searchParams.get('country')));
    }
    setToolType(validType(searchParams.get('type')));
    setSortBy(validSort(searchParams.get('sort')));
  }, [searchParams]);

  useSeo({
    title: 'All 18 Solar Energy Calculators & Tools | RajSolarBox',
    description:
      'Browse and filter all 18 free online solar energy calculators on RajSolarBox by country, category, tool type, energy unit or keyword.',
    path: '/tools',
  });

  const syncParams = (next: {
    q?: string;
    category?: ToolCategory | 'All';
    country?: CountryCode | 'all';
    type?: ToolType | 'All';
    sort?: SortOption;
  }) => {
    const params = new URLSearchParams();
    const qVal = next.q !== undefined ? next.q : query;
    const catVal = next.category !== undefined ? next.category : category;
    const countryVal = next.country !== undefined ? next.country : country;
    const typeVal = next.type !== undefined ? next.type : toolType;
    const sortVal = next.sort !== undefined ? next.sort : sortBy;

    if (qVal.trim()) params.set('q', qVal.trim());
    if (catVal !== 'All') params.set('category', catVal);
    if (countryVal !== 'all') params.set('country', countryVal);
    if (typeVal !== 'All') params.set('type', typeVal);
    if (sortVal !== 'relevant') params.set('sort', sortVal);
    setSearchParams(params, { replace: true });
  };

  const clearAllFilters = () => {
    setQuery('');
    setCategory('All');
    setCountry('all');
    setToolType('All');
    setSortBy('relevant');
    setSearchParams({}, { replace: true });
  };

  const filteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    const matched = publishedTools.filter((tool) => {
      const catMatch = category === 'All' || tool.category === category;
      const countryMatch = country === 'all' || tool.countries.includes(country);
      const typeMatch = toolType === 'All' || tool.toolType === toolType;
      const textMatch =
        !q ||
        tool.name.toLowerCase().includes(q) ||
        tool.description.toLowerCase().includes(q) ||
        tool.category.toLowerCase().includes(q) ||
        tool.toolType.toLowerCase().includes(q) ||
        tool.systemTypes.some((s) => s.toLowerCase().includes(q)) ||
        tool.energyUnits.some((u) => u.toLowerCase().includes(q)) ||
        tool.keywords.some((k) => k.toLowerCase().includes(q)) ||
        tool.countries.some((c) => {
          const profile = COUNTRIES.find((item) => item.code === c);
          return profile && (profile.name.toLowerCase().includes(q) || profile.currency.toLowerCase().includes(q));
        });
      return catMatch && countryMatch && typeMatch && textMatch;
    });

    if (sortBy === 'alphabetical') {
      return [...matched].sort((a, b) => a.name.localeCompare(b.name));
    }
    if (sortBy === 'recent') {
      return [...matched].sort((a, b) => {
        if (Boolean(a.recentlyAdded) !== Boolean(b.recentlyAdded)) {
          return a.recentlyAdded ? -1 : 1;
        }
        return a.name.localeCompare(b.name);
      });
    }
    return [...matched].sort((a, b) => {
      if (q) {
        const aExact = a.name.toLowerCase().includes(q) ? 1 : 0;
        const bExact = b.name.toLowerCase().includes(q) ? 1 : 0;
        if (aExact !== bExact) return bExact - aExact;
      }
      const aScore = (a.featured ? 2 : 0) + (a.popular ? 1 : 0);
      const bScore = (b.featured ? 2 : 0) + (b.popular ? 1 : 0);
      return bScore - aScore;
    });
  }, [publishedTools, query, category, country, toolType, sortBy]);

  const activeFiltersCount =
    (query.trim() ? 1 : 0) +
    (category !== 'All' ? 1 : 0) +
    (country !== 'all' ? 1 : 0) +
    (toolType !== 'All' ? 1 : 0) +
    (sortBy !== 'relevant' ? 1 : 0);

  const selectedCountryProfile =
    country !== 'all' ? COUNTRIES.find((c) => c.code === country) : undefined;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Solar Tools' }]} />

      <div className="max-w-3xl mb-8">
        <p className="text-xs font-bold tracking-wider uppercase text-[#059669] dark:text-[#34D399] mb-2">
          {publishedTools.length} FREE CLIENT-SIDE CALCULATORS
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#193326] dark:text-[#EFF7F1] tracking-tight mb-3">
          International Solar Calculators Directory
        </h1>
        <p className="text-[#64756E] dark:text-[#97B09F] text-base leading-relaxed">
          Filter solar calculators, converters, planners and cost estimators by country, category,
          energy unit or tool type. All calculations run privately in your browser.
        </p>
      </div>

      <Adsterra320x50 className="mb-6" />

      {/* Multi-Filter Engine */}
      <div className="bg-white dark:bg-[#112218] rounded-2xl border border-[#DCE8D8] dark:border-[#1E3A2A] p-4 sm:p-5 mb-8 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5">
          {/* Search Input */}
          <div className="md:col-span-5 relative">
            <Search className="w-4 h-4 text-[#059669] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => {
                const next = e.target.value;
                setQuery(next);
                syncParams({ q: next });
              }}
              placeholder="Search calculators, kWh, battery, ROI, India..."
              aria-label="Search solar calculators"
              className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-[#F5FAF5]/70 dark:bg-[#0B1710] border border-[#DCE8D8] dark:border-[#1E3A2A] text-sm text-[#193326] dark:text-[#EFF7F1] placeholder:text-[#64756E] focus:outline-none focus:border-[#059669]"
            />
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  syncParams({ q: '' });
                }}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64756E] hover:text-[#193326] dark:hover:text-[#EFF7F1] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Country Filter */}
          <div className="md:col-span-3">
            <select
              aria-label="Filter by country"
              value={country}
              onChange={(e) => {
                const next = e.target.value as CountryCode | 'all';
                setCountry(next);
                syncParams({ country: next });
              }}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5FAF5]/70 dark:bg-[#0B1710] border border-[#DCE8D8] dark:border-[#1E3A2A] text-sm text-[#193326] dark:text-[#EFF7F1] focus:outline-none focus:border-[#059669]"
            >
              <option value="all">All Countries (10)</option>
              {COUNTRIES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.flag} {c.name} ({c.currency})
                </option>
              ))}
            </select>
          </div>

          {/* Category Dropdown */}
          <div className="md:col-span-2">
            <select
              aria-label="Filter by category"
              value={category}
              onChange={(e) => {
                const next = e.target.value as ToolCategory | 'All';
                setCategory(next);
                syncParams({ category: next });
              }}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5FAF5]/70 dark:bg-[#0B1710] border border-[#DCE8D8] dark:border-[#1E3A2A] text-sm text-[#193326] dark:text-[#EFF7F1] focus:outline-none focus:border-[#059669]"
            >
              <option value="All">All Categories (10)</option>
              {TOOL_CATEGORIES.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.label}
                </option>
              ))}
            </select>
          </div>

          {/* Sorting Dropdown */}
          <div className="md:col-span-2">
            <select
              aria-label="Sort solar tools"
              value={sortBy}
              onChange={(e) => {
                const next = e.target.value as SortOption;
                setSortBy(next);
                syncParams({ sort: next });
              }}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5FAF5]/70 dark:bg-[#0B1710] border border-[#DCE8D8] dark:border-[#1E3A2A] text-sm text-[#193326] dark:text-[#EFF7F1] focus:outline-none focus:border-[#059669]"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Tool Type Tabs + Result Counter + Clear All */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-[#DCE8D8]/70 dark:border-[#1E3A2A]">
          <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Filter by tool type">
            {TOOL_TYPE_OPTIONS.map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={toolType === t.id}
                onClick={() => {
                  setToolType(t.id);
                  syncParams({ type: t.id });
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  toolType === t.id
                    ? 'bg-[#14532D] text-white'
                    : 'bg-[#F5FAF5] dark:bg-[#0B1710] text-[#64756E] dark:text-[#97B09F] hover:text-[#14532D] dark:hover:text-[#EFF7F1]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs text-[#64756E] dark:text-[#97B09F]">
            <span className="inline-flex items-center gap-1.5 font-medium text-[#193326] dark:text-[#EFF7F1]">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#059669]" />
              Showing {filteredTools.length} of {publishedTools.length} tools
              {selectedCountryProfile ? ` for ${selectedCountryProfile.name}` : ''}
            </span>
            {activeFiltersCount > 0 && (
              <button
                type="button"
                onClick={clearAllFilters}
                className="inline-flex items-center gap-1 font-semibold text-[#14532D] dark:text-[#34D399] hover:text-[#059669] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Clear All Filters
              </button>
            )}
          </div>
        </div>
      </div>

      {filteredTools.length === 0 ? (
        <div className="bg-white dark:bg-[#112218] rounded-2xl border border-[#DCE8D8] dark:border-[#1E3A2A] p-12 text-center space-y-4">
          <p className="text-lg font-bold text-[#193326] dark:text-[#EFF7F1]">
            No matching solar calculators found
          </p>
          <p className="text-sm text-[#64756E] dark:text-[#97B09F] max-w-md mx-auto">
            No published tools matched your combined search, category, country or tool type filters.
          </p>
          <button
            type="button"
            onClick={clearAllFilters}
            className="px-5 py-2.5 rounded-xl bg-[#14532D] text-white text-sm font-semibold hover:bg-[#059669] transition-colors cursor-pointer"
          >
            Clear All Filters &amp; Show All {publishedTools.length} Tools
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredTools.map((tool) => (
            <ToolCard
              key={tool.slug}
              tool={tool}
              bookmarked={isBookmarked(tool.slug)}
              onToggleBookmark={onToggleBookmark}
              countryCode={country !== 'all' ? country : undefined}
            />
          ))}
        </div>
      )}

      <div className="mt-10">
        <AdsterraNativeBanner />
      </div>
    </div>
  );
}
