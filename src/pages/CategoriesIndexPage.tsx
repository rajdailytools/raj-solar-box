import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import { getToolsByCategory, TOOL_CATEGORIES } from '../data/tools';
import { useSeo } from '../utils/seo';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { CategoryArt } from '../components/CategoryArt';

export function CategoriesIndexPage() {
  useSeo({
    title: 'All 15 Solar Calculator Categories | RajSolarBox',
    description:
      'Browse all 15 solar energy calculator categories on RajSolarBox covering system sizing, panels, batteries, inverters, charge controllers, costs, ROI, efficiency, off-grid and renewables.',
    path: '/categories',
  });

  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return TOOL_CATEGORIES;
    return TOOL_CATEGORIES.filter((c) =>
      [c.label, c.shortLabel, c.description].join(' ').toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 sm:pt-8 space-y-6 animate-fade-up">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Categories' }]} />

      <div className="rounded-3xl bg-gradient-to-br from-[#073B5C] via-[#06528A] to-[#0878D1] p-6 sm:p-9 text-white shadow-xl border border-[#38BDF8]/25">
        <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#FFC928] mb-2">
          15 Specialized Categories
        </p>
        <h1 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight">
          Solar Tool Categories
        </h1>
        <p className="mt-2 text-sm sm:text-base text-[#DCEEFF] max-w-2xl">
          Jump straight into the exact family of solar energy calculators you need—from rooftop
          array sizing and battery autonomy to commercial investment and wind comparisons.
        </p>

        <div className="relative mt-5 max-w-md">
          <Search className="w-4.5 h-4.5 text-[#073B5C] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter categories..."
            aria-label="Filter solar categories"
            className="w-full h-11 pl-11 pr-9 rounded-full bg-white text-[#102A43] placeholder:text-[#526B82] text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#FFC928]"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear category search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#526B82] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl bg-white dark:bg-[#0D2038] border border-[#D5E4F5] dark:border-[#1B3656] p-10 text-center">
          <p className="font-display font-bold text-[#102A43] dark:text-white">
            No categories match &ldquo;{query}&rdquo;
          </p>
          <button
            type="button"
            onClick={() => setQuery('')}
            className="mt-3 text-sm font-bold text-[#0878D1] cursor-pointer"
          >
            Show all 15 categories
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {filtered.map((cat) => {
            const count = getToolsByCategory(cat.id).length;
            return (
              <Link
                key={cat.slug}
                to={`/category/${cat.slug}`}
                className="group flex flex-col items-center text-center rounded-3xl bg-white dark:bg-[#0D2038] border border-[#D5E4F5] dark:border-[#1B3656] p-6 shadow-sm hover:shadow-xl hover:border-[#0878D1]/60 hover:-translate-y-1 transition-all duration-200"
              >
                <div className="mb-4 group-hover:scale-105 transition-transform duration-200">
                  <CategoryArt category={cat} size="lg" />
                </div>
                <h2 className="font-display text-lg font-extrabold text-[#102A43] dark:text-white group-hover:text-[#0878D1] dark:group-hover:text-[#FFC928] transition-colors">
                  {cat.label}
                </h2>
                <p className="mt-2 text-sm text-[#526B82] dark:text-[#9CB8D4] leading-relaxed flex-1">
                  {cat.description}
                </p>
                <div className="mt-4 pt-3 w-full border-t border-[#E6EEF7] dark:border-[#17304D] flex items-center justify-between text-xs font-bold">
                  <span className="text-[#16A765]">
                    {count} {count === 1 ? 'Calculator' : 'Calculators'}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[#7C3AED] dark:text-[#A78BFA] group-hover:text-[#0878D1]">
                    Open <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
