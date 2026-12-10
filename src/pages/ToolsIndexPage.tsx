import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { SOLAR_TOOLS, TOOL_CATEGORIES } from '../data/tools';
import { ToolCategory } from '../types';
import { ToolCard } from '../components/ToolCard';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { useSeo } from '../utils/seo';
import { Adsterra320x50, AdsterraNativeBanner } from '../components/ads';

interface ToolsIndexPageProps {
  isBookmarked: (slug: string) => boolean;
  onToggleBookmark: (slug: string) => void;
}

export function ToolsIndexPage({ isBookmarked, onToggleBookmark }: ToolsIndexPageProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = (searchParams.get('category') as ToolCategory | 'All') || 'All';
  const initialQuery = searchParams.get('q') || '';

  const [category, setCategory] = useState<ToolCategory | 'All'>(
    TOOL_CATEGORIES.some((c) => c.id === initialCategory) ? initialCategory : 'All'
  );
  const [query, setQuery] = useState(initialQuery);

  useEffect(() => {
    const paramCat = searchParams.get('category') as ToolCategory | 'All' | null;
    const paramQ = searchParams.get('q') || '';
    if (paramCat && TOOL_CATEGORIES.some((c) => c.id === paramCat)) {
      setCategory(paramCat);
    } else if (!paramCat) {
      setCategory('All');
    }
    setQuery(paramQ);
  }, [searchParams]);

  useSeo({
    title: 'All 18 Solar Energy Calculators & Tools | RajSolarBox',
    description:
      'Browse all 18 free online solar energy calculators on RajSolarBox covering panel sizing, system kW capacity, electricity output, cost, ROI, batteries and inverters.',
    path: '/tools',
  });

  const handleCategoryChange = (next: ToolCategory | 'All') => {
    setCategory(next);
    const params = new URLSearchParams(searchParams);
    if (next === 'All') {
      params.delete('category');
    } else {
      params.set('category', next);
    }
    setSearchParams(params, { replace: true });
  };

  const filteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SOLAR_TOOLS.filter((tool) => {
      const catMatch = category === 'All' || tool.category === category;
      const textMatch =
        !q ||
        tool.name.toLowerCase().includes(q) ||
        tool.description.toLowerCase().includes(q) ||
        tool.category.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [category, query]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Solar Tools' }]} />

      <div className="max-w-2xl mb-8">
        <p className="text-xs font-bold tracking-wider uppercase text-[#059669] dark:text-[#34D399] mb-2">
          18 FREE CLIENT-SIDE CALCULATORS
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#172B20] dark:text-[#EFF7F1] tracking-tight mb-3">
          Solar Energy Calculators Directory
        </h1>
        <p className="text-[#647568] dark:text-[#97B09F] text-base leading-relaxed">
          Choose any calculator below to estimate solar system capacity, panel wattage, electricity
          output, turnkey installation budgets, battery backup or financial payback.
        </p>
      </div>

      <Adsterra320x50 className="mb-6" />

      {/* Search & Category Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#059669] absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter solar calculators..."
            aria-label="Filter solar calculators"
            className="w-full pl-11 pr-9 py-2.5 rounded-xl bg-white dark:bg-[#112218] border border-[#DCE9DE] dark:border-[#1E3A2A] text-sm text-[#172B20] dark:text-[#EFF7F1] placeholder:text-[#647568] focus:outline-none focus:border-[#059669]"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#647568] hover:text-[#172B20] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-white dark:bg-[#112218] border border-[#DCE9DE] dark:border-[#1E3A2A] rounded-xl">
          {TOOL_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => handleCategoryChange(cat.id)}
              className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                category === cat.id
                  ? 'bg-[#14532D] text-white'
                  : 'text-[#647568] dark:text-[#97B09F] hover:text-[#14532D] dark:hover:text-[#EFF7F1]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {filteredTools.length === 0 ? (
        <div className="bg-white dark:bg-[#112218] rounded-2xl border border-[#DCE9DE] dark:border-[#1E3A2A] p-12 text-center">
          <p className="text-base font-semibold text-[#172B20] dark:text-[#EFF7F1] mb-2">
            No solar tools matched &ldquo;{query}&rdquo;
          </p>
          <p className="text-sm text-[#647568] dark:text-[#97B09F] mb-5">
            Try clearing your search filter or switching back to All Solar Tools.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              handleCategoryChange('All');
            }}
            className="px-5 py-2.5 rounded-xl bg-[#14532D] text-white text-sm font-semibold hover:bg-[#059669] transition-colors cursor-pointer"
          >
            Show All 18 Tools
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
