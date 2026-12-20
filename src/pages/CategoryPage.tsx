import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { getCategoryBySlug, getToolsByCategory, TOOL_CATEGORIES } from '../data/tools';
import { CountryCode, SortOption, ToolType } from '../types';
import { useSeo } from '../utils/seo';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { CategoryArt } from '../components/CategoryArt';
import { ToolCard } from '../components/ToolCard';
import { NotFoundPage } from './NotFoundPage';

interface CategoryPageProps {
  isBookmarked: (slug: string) => boolean;
  onToggleBookmark: (slug: string) => void;
  preferredCountry?: CountryCode;
}

export function CategoryPage({
  isBookmarked,
  onToggleBookmark,
  preferredCountry,
}: CategoryPageProps) {
  const { slug } = useParams<{ slug: string }>();
  const category = slug ? getCategoryBySlug(slug) : undefined;
  const [query, setQuery] = useState('');
  const [filterOpen, setFilterOpen] = useState(false);
  const [toolType, setToolType] = useState<ToolType | 'all'>('all');
  const [sortBy, setSortBy] = useState<SortOption>('relevant');
  const [onlyPopular, setOnlyPopular] = useState(false);

  useSeo({
    title: category
      ? `${category.label} – Free Solar Tools | RajSolarBox`
      : 'Category Not Found | RajSolarBox',
    description: category?.description || 'Explore solar energy calculator categories on RajSolarBox.',
    path: category ? `/category/${category.slug}` : '/categories',
  });

  const baseTools = useMemo(
    () => (category ? getToolsByCategory(category.id) : []),
    [category]
  );

  const filteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = baseTools.filter((t) => {
      if (toolType !== 'all' && t.toolType !== toolType) return false;
      if (onlyPopular && !t.popular) return false;
      if (!q) return true;
      return [t.name, t.shortName, t.description, ...t.keywords, ...t.energyUnits]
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
  }, [baseTools, query, toolType, onlyPopular, sortBy]);

  if (!category) return <NotFoundPage />;

  const relatedCategories = TOOL_CATEGORIES.filter((c) => c.slug !== category.slug).slice(0, 6);
  const hasFilters = query.trim() !== '' || toolType !== 'all' || onlyPopular;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 sm:pt-8 space-y-7 animate-fade-up">
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: 'Categories', to: '/categories' },
          { label: category.label },
        ]}
      />

      {/* Category Hero */}
      <section className="rounded-3xl bg-gradient-to-br from-[#073B5C] via-[#06528A] to-[#0878D1] p-6 sm:p-9 text-white shadow-xl border border-[#38BDF8]/25">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 sm:gap-7 text-center sm:text-left">
          <div className="shrink-0">
            <CategoryArt category={category} size="lg" active />
          </div>
          <div className="space-y-2.5 flex-1">
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#FFC928]">
              {baseTools.length} {baseTools.length === 1 ? 'Calculator' : 'Calculators'} Available
            </p>
            <h1 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight">
              {category.label}
            </h1>
            <p className="text-sm sm:text-base text-[#DCEEFF] max-w-2xl leading-relaxed">
              {category.description}
            </p>
          </div>
        </div>
      </section>

      {/* Internal Search + Filter Bar */}
      <section className="space-y-3">
        <div className="flex items-center gap-2.5">
          <div className="relative flex-1">
            <Search className="w-4.5 h-4.5 text-[#0878D1] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Search inside ${category.shortLabel} tools...`}
              aria-label={`Search inside ${category.label}`}
              className="w-full h-12 pl-11 pr-9 rounded-full bg-white dark:bg-[#0D2038] border border-[#D5E4F5] dark:border-[#1B3656] text-sm font-medium text-[#102A43] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0878D1]/50"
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
            aria-label="Toggle category filters"
            className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br from-[#7C3AED] to-[#5B21B6] text-white shadow-md cursor-pointer shrink-0"
          >
            <SlidersHorizontal className="w-5 h-5" />
          </button>
        </div>

        {filterOpen && (
          <div className="rounded-2xl bg-white dark:bg-[#0D2038] border border-[#D5E4F5] dark:border-[#1B3656] p-4 grid grid-cols-1 sm:grid-cols-3 gap-3 animate-fade-up">
            <select
              value={toolType}
              onChange={(e) => setToolType(e.target.value as ToolType | 'all')}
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
              className="h-10 px-3 rounded-xl border border-[#D5E4F5] dark:border-[#1B3656] bg-[#F3F7FF] dark:bg-[#071426] text-sm font-medium"
            >
              <option value="relevant">Sort: Most Relevant</option>
              <option value="alphabetical">Sort: A–Z</option>
              <option value="recent">Sort: Recently Added</option>
            </select>
            <label className="inline-flex items-center gap-2 text-sm font-semibold px-3 cursor-pointer">
              <input
                type="checkbox"
                checked={onlyPopular}
                onChange={(e) => setOnlyPopular(e.target.checked)}
                className="accent-[#7C3AED]"
              />
              Popular tools only
            </label>
          </div>
        )}

        <div className="flex items-center justify-between text-xs font-semibold text-[#526B82] dark:text-[#8FB0CE] px-1">
          <span>
            Showing {filteredTools.length} of {baseTools.length} tools
          </span>
          {hasFilters && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setToolType('all');
                setOnlyPopular(false);
              }}
              className="text-[#7C3AED] font-bold hover:underline cursor-pointer"
            >
              Clear Filters
            </button>
          )}
        </div>
      </section>

      {/* Filtered Tools Grid */}
      {filteredTools.length === 0 ? (
        <div className="rounded-2xl bg-white dark:bg-[#0D2038] border border-[#D5E4F5] dark:border-[#1B3656] p-10 text-center space-y-2">
          <p className="font-display font-bold text-[#102A43] dark:text-white">
            No matching tools inside {category.label}
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setToolType('all');
              setOnlyPopular(false);
            }}
            className="text-sm font-bold text-[#0878D1] cursor-pointer"
          >
            Reset filters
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

      {/* Related Categories */}
      <section className="pt-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#102A43] dark:text-white">
            Explore Related Categories
          </h2>
          <Link to="/categories" className="text-sm font-bold text-[#7C3AED] hover:text-[#0878D1]">
            View All 15 →
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
          {relatedCategories.map((cat) => (
            <Link
              key={cat.slug}
              to={`/category/${cat.slug}`}
              className="group flex flex-col items-center text-center gap-2 rounded-2xl bg-white dark:bg-[#0D2038] border border-[#D5E4F5] dark:border-[#1B3656] p-3 hover:border-[#0878D1]/60 transition-all"
            >
              <CategoryArt category={cat} size="sm" />
              <span className="text-xs font-bold text-[#102A43] dark:text-white leading-tight group-hover:text-[#0878D1]">
                {cat.shortLabel}
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
