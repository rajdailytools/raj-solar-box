import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { Info, Search, SlidersHorizontal, X } from 'lucide-react';
import { COUNTRIES, getCountryBySlug } from '../data/countries';
import {
  getCategoryBySlug,
  getToolsByCountry,
  TOOL_CATEGORIES,
} from '../data/tools';
import { CountryCode, SortOption, ToolType } from '../types';
import { useSeo } from '../utils/seo';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { CategoryCarousel } from '../components/CategoryCarousel';
import { ToolCard } from '../components/ToolCard';
import { NotFoundPage } from './NotFoundPage';

interface CountryPageProps {
  isBookmarked: (slug: string) => boolean;
  onToggleBookmark: (slug: string) => void;
  preferredCountry?: CountryCode;
  onSelectAndRememberCountry: (code: CountryCode) => void;
}

const COUNTRY_SUGGESTIONS = ['System Size', 'Battery', 'Inverter', 'Cost', 'ROI', 'Efficiency'];

export function CountryPage({
  isBookmarked,
  onToggleBookmark,
  onSelectAndRememberCountry,
}: CountryPageProps) {
  const { slug, categorySlug: routeCatSlug } = useParams<{
    slug: string;
    categorySlug?: string;
  }>();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const country = slug ? getCountryBySlug(slug) : undefined;
  const activeCatSlug = routeCatSlug || searchParams.get('category') || '';
  const activeCategory = activeCatSlug ? getCategoryBySlug(activeCatSlug) : undefined;

  const [query, setQuery] = useState('');
  const [filterOpen, setFilterOpen] = useState(false);
  const [toolType, setToolType] = useState<ToolType | 'all'>('all');
  const [onlyPopular, setOnlyPopular] = useState(false);
  const [onlyRecent, setOnlyRecent] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('relevant');

  useEffect(() => {
    if (country) {
      onSelectAndRememberCountry(country.code);
    }
  }, [country?.code]);

  useSeo({
    title: country
      ? activeCategory
        ? `${country.name} ${activeCategory.label} | RajSolarBox`
        : `${country.name} Solar Calculators & Tools (${country.currency}) | RajSolarBox`
      : 'Country Not Found | RajSolarBox',
    description: country
      ? `${country.overview} Browse free solar calculators tailored for ${country.name} using ${country.currency} (${country.currencySymbol}).`
      : 'Explore international solar calculators across 10 countries on RajSolarBox.',
    path: country
      ? activeCategory
        ? `/country/${country.slug}/${activeCategory.slug}`
        : `/country/${country.slug}`
      : '/countries',
  });

  const countryTools = useMemo(
    () => (country ? getToolsByCountry(country.code) : []),
    [country]
  );

  const filteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = countryTools.filter((t) => {
      if (activeCategory) {
        const matchesCat =
          t.category === activeCategory.id ||
          (t.secondaryCategories?.includes(activeCategory.id) ?? false);
        if (!matchesCat) return false;
      }
      if (toolType !== 'all' && t.toolType !== toolType) return false;
      if (onlyPopular && !t.popular) return false;
      if (onlyRecent && !t.recentlyAdded) return false;
      if (!q) return true;
      return [
        t.name,
        t.shortName,
        t.category,
        t.description,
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
  }, [countryTools, activeCategory, query, toolType, onlyPopular, onlyRecent, sortBy]);

  if (!country) return <NotFoundPage />;

  const featuredCountryTools = countryTools.filter((t) =>
    country.featuredSlugs.includes(t.slug)
  );

  const clearAllFilters = () => {
    setQuery('');
    setToolType('all');
    setOnlyPopular(false);
    setOnlyRecent(false);
    setSortBy('relevant');
    if (activeCategory) {
      navigate(`/country/${country.slug}`);
    }
  };

  const activeFilterCount =
    (activeCategory ? 1 : 0) +
    (toolType !== 'all' ? 1 : 0) +
    (onlyPopular ? 1 : 0) +
    (onlyRecent ? 1 : 0);

  const breadcrumbItems = activeCategory
    ? [
        { label: 'Home', to: '/' },
        { label: 'Countries', to: '/countries' },
        { label: country.shortName, to: `/country/${country.slug}` },
        { label: activeCategory.label },
      ]
    : [
        { label: 'Home', to: '/' },
        { label: 'Countries', to: '/countries' },
        { label: country.name },
      ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 sm:pt-8 space-y-8 animate-fade-up">
      <Breadcrumbs items={breadcrumbItems} />

      {/* Country Hero Banner */}
      <section className="rounded-3xl bg-gradient-to-br from-[#073B5C] via-[#06528A] to-[#0878D1] p-6 sm:p-9 text-white shadow-xl border border-[#38BDF8]/25">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
          <span className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white/15 border-2 border-white/35 text-5xl shadow-lg shrink-0">
            {country.flag}
          </span>
          <div className="flex-1 space-y-2">
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#FFC928]">
              {country.currency} ({country.currencySymbol}) · {country.gridVoltage} · {country.gridFrequency}
            </p>
            <h1 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight">
              {activeCategory
                ? `${country.shortName} — ${activeCategory.label}`
                : `${country.name} Solar Calculators`}
            </h1>
            <p className="text-sm sm:text-base text-[#DCEEFF] max-w-3xl leading-relaxed">
              {activeCategory ? activeCategory.description : country.overview}
            </p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
          <div className="rounded-2xl bg-white/10 border border-white/15 px-3.5 py-2.5">
            <span className="block text-[#BAE6FD]">Typical Sun Hours</span>
            <span className="font-bold text-white">{country.typicalSunHoursHint}</span>
          </div>
          <div className="rounded-2xl bg-white/10 border border-white/15 px-3.5 py-2.5">
            <span className="block text-[#BAE6FD]">Units Used</span>
            <span className="font-bold text-white">{country.unitSystem}</span>
          </div>
          <div className="rounded-2xl bg-white/10 border border-white/15 px-3.5 py-2.5">
            <span className="block text-[#BAE6FD]">Available Tools</span>
            <span className="font-bold text-[#FFC928]">{countryTools.length} Solar Calculators</span>
          </div>
        </div>
      </section>

      {/* Country-Specific Search Bar + Filter Button */}
      <section aria-label={`Search ${country.name} solar tools`} className="space-y-3">
        <div className="flex items-center gap-2.5 sm:gap-3">
          <div className="relative flex-1">
            <Search className="w-5 h-5 text-[#0878D1] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Search solar tools for ${country.shortName}...`}
              aria-label={`Search solar tools for ${country.name}`}
              className="w-full h-12 sm:h-13 pl-12 pr-10 rounded-full bg-white dark:bg-[#0D2038] border border-[#D5E4F5] dark:border-[#1B3656] shadow-sm text-sm sm:text-base font-medium text-[#102A43] dark:text-white placeholder:text-[#526B82] focus:outline-none focus:ring-2 focus:ring-[#0878D1]/50"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear country search"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#526B82] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => setFilterOpen((v) => !v)}
            aria-label={`Filter ${country.name} solar tools`}
            aria-expanded={filterOpen}
            className="relative inline-flex items-center justify-center w-12 h-12 sm:w-13 sm:h-13 rounded-2xl bg-gradient-to-br from-[#7C3AED] to-[#5B21B6] text-white shadow-lg cursor-pointer shrink-0 hover:brightness-110"
          >
            <SlidersHorizontal className="w-5 h-5" />
            {activeFilterCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#FFC928] text-[#073B5C] text-[10px] font-extrabold leading-5 text-center">
                {activeFilterCount}
              </span>
            )}
          </button>
        </div>

        {/* Suggested quick terms */}
        <div className="flex flex-wrap items-center gap-1.5 px-1">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#526B82] dark:text-[#8FB0CE] mr-1">
            Quick:
          </span>
          {COUNTRY_SUGGESTIONS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setQuery(s)}
              className="text-xs font-semibold px-2.5 py-1 rounded-full bg-white dark:bg-[#0D2038] border border-[#D5E4F5] dark:border-[#1B3656] text-[#073B5C] dark:text-[#C5D8EC] hover:border-[#0878D1] cursor-pointer"
            >
              {s}
            </button>
          ))}
        </div>

        {/* Collapsible country filter panel */}
        {filterOpen && (
          <div className="rounded-2xl bg-white dark:bg-[#0D2038] border border-[#D5E4F5] dark:border-[#1B3656] p-4 sm:p-5 shadow-lg space-y-4 animate-fade-up">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <label className="block space-y-1">
                <span className="text-xs font-bold text-[#526B82] dark:text-[#8FB0CE]">Category</span>
                <select
                  value={activeCategory?.slug || ''}
                  onChange={(e) => {
                    const next = e.target.value;
                    navigate(next ? `/country/${country.slug}/${next}` : `/country/${country.slug}`);
                  }}
                  className="w-full h-10 px-3 rounded-xl border border-[#D5E4F5] dark:border-[#1B3656] bg-[#F3F7FF] dark:bg-[#071426] text-sm font-medium"
                >
                  <option value="">All 15 Categories</option>
                  {TOOL_CATEGORIES.map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block space-y-1">
                <span className="text-xs font-bold text-[#526B82] dark:text-[#8FB0CE]">Tool Type</span>
                <select
                  value={toolType}
                  onChange={(e) => setToolType(e.target.value as ToolType | 'all')}
                  className="w-full h-10 px-3 rounded-xl border border-[#D5E4F5] dark:border-[#1B3656] bg-[#F3F7FF] dark:bg-[#071426] text-sm font-medium"
                >
                  <option value="all">All Types</option>
                  <option value="Calculator">Calculator</option>
                  <option value="Estimator">Estimator</option>
                  <option value="Planner">Planner</option>
                  <option value="Converter">Converter</option>
                </select>
              </label>

              <label className="block space-y-1">
                <span className="text-xs font-bold text-[#526B82] dark:text-[#8FB0CE]">Sort</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="w-full h-10 px-3 rounded-xl border border-[#D5E4F5] dark:border-[#1B3656] bg-[#F3F7FF] dark:bg-[#071426] text-sm font-medium"
                >
                  <option value="relevant">Most Relevant</option>
                  <option value="alphabetical">A–Z</option>
                  <option value="recent">Recently Added</option>
                </select>
              </label>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div className="flex flex-wrap gap-4 text-sm font-semibold">
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={onlyPopular}
                    onChange={(e) => setOnlyPopular(e.target.checked)}
                    className="accent-[#7C3AED]"
                  />
                  Popular
                </label>
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={onlyRecent}
                    onChange={(e) => setOnlyRecent(e.target.checked)}
                    className="accent-[#0878D1]"
                  />
                  Recently Added
                </label>
              </div>
              <button
                type="button"
                onClick={clearAllFilters}
                className="text-xs font-bold text-[#7C3AED] hover:underline cursor-pointer"
              >
                Clear All Filters
              </button>
            </div>
          </div>
        )}

        {/* Active filter chips + result count */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="font-bold text-[#526B82] dark:text-[#8FB0CE]">
              {filteredTools.length} {filteredTools.length === 1 ? 'tool' : 'tools'} in {country.shortName}
            </span>
            {activeCategory && (
              <Link
                to={`/country/${country.slug}`}
                className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#0878D1] text-white font-bold"
              >
                {activeCategory.shortLabel}
                <X className="w-3 h-3" />
              </Link>
            )}
            {toolType !== 'all' && (
              <button
                type="button"
                onClick={() => setToolType('all')}
                className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#7C3AED] text-white font-bold cursor-pointer"
              >
                {toolType} <X className="w-3 h-3" />
              </button>
            )}
            {onlyPopular && (
              <button
                type="button"
                onClick={() => setOnlyPopular(false)}
                className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#16A765] text-white font-bold cursor-pointer"
              >
                Popular <X className="w-3 h-3" />
              </button>
            )}
            {onlyRecent && (
              <button
                type="button"
                onClick={() => setOnlyRecent(false)}
                className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#FFC928] text-[#073B5C] font-bold cursor-pointer"
              >
                Recent <X className="w-3 h-3" />
              </button>
            )}
          </div>
          {(activeFilterCount > 0 || query.trim()) && (
            <button
              type="button"
              onClick={clearAllFilters}
              className="font-bold text-[#7C3AED] hover:underline cursor-pointer"
            >
              Clear All
            </button>
          )}
        </div>
      </section>

      {/* All 15 Circular Categories — stays INSIDE country context! */}
      <CategoryCarousel
        categories={TOOL_CATEGORIES}
        countrySlug={country.slug}
        activeCategorySlug={activeCategory?.slug}
        title={`Browse ${country.shortName} Categories`}
        viewAllHref={activeCategory ? `/country/${country.slug}` : '/categories'}
        viewAllLabel={activeCategory ? `All ${country.shortName} Tools →` : 'All 15 →'}
      />

      {/* Country Filtered Tools Grid */}
      <section aria-labelledby="country-tools-heading">
        <h2
          id="country-tools-heading"
          className="font-display text-lg sm:text-2xl font-extrabold text-[#102A43] dark:text-white mb-4"
        >
          {activeCategory
            ? `${activeCategory.label} in ${country.shortName}`
            : `All ${country.shortName} Solar Calculators`}
        </h2>

        {filteredTools.length === 0 ? (
          <div className="rounded-2xl bg-white dark:bg-[#0D2038] border border-[#D5E4F5] dark:border-[#1B3656] p-10 text-center space-y-2.5">
            <p className="font-display font-bold text-[#102A43] dark:text-white">
              No matching tools found in {country.shortName}
            </p>
            <p className="text-sm text-[#526B82] dark:text-[#9CB8D4]">
              Try clearing your search term or selecting a different category.
            </p>
            <button
              type="button"
              onClick={clearAllFilters}
              className="mt-2 inline-flex px-5 py-2 rounded-full bg-[#0878D1] text-white text-sm font-bold cursor-pointer"
            >
              Show All {country.shortName} Tools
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
                countryCode={country.code}
              />
            ))}
          </div>
        )}
      </section>

      {/* Featured Country Tools when viewing inside a category */}
      {activeCategory && featuredCountryTools.length > 0 && (
        <section>
          <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#102A43] dark:text-white mb-4">
            Popular Calculators in {country.name}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {featuredCountryTools.slice(0, 4).map((tool) => (
              <ToolCard
                key={`feat-${tool.slug}`}
                tool={tool}
                bookmarked={isBookmarked(tool.slug)}
                onToggleBookmark={onToggleBookmark}
                countryCode={country.code}
              />
            ))}
          </div>
        </section>
      )}

      {/* Country Planning Notes */}
      <section className="rounded-2xl bg-white dark:bg-[#0D2038] border border-[#D5E4F5] dark:border-[#1B3656] p-5 sm:p-6">
        <h2 className="flex items-center gap-2 font-display text-base sm:text-lg font-extrabold text-[#102A43] dark:text-white mb-3">
          <Info className="w-5 h-5 text-[#0878D1]" />
          Solar Planning Notes for {country.name}
        </h2>
        <ul className="space-y-2 text-sm text-[#526B82] dark:text-[#A8C4DE] list-disc pl-5">
          {country.planningNotes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
      </section>

      {/* Quick switch to other countries */}
      <section>
        <h2 className="font-display text-base font-extrabold text-[#102A43] dark:text-white mb-3">
          Switch Country
        </h2>
        <div className="flex flex-wrap gap-2">
          {COUNTRIES.filter((c) => c.code !== country.code).map((c) => (
            <Link
              key={c.code}
              to={`/country/${c.slug}`}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white dark:bg-[#0D2038] border border-[#D5E4F5] dark:border-[#1B3656] text-xs font-bold text-[#102A43] dark:text-white hover:border-[#0878D1] transition-colors"
            >
              <span>{c.flag}</span>
              <span>{c.shortName}</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
