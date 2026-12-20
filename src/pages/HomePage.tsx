import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  BatteryCharging,
  CheckCircle2,
  Coins,
  Globe,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  TrendingUp,
  X,
  Zap,
} from 'lucide-react';
import { COUNTRIES } from '../data/countries';
import { getPublishedTools, TOOL_CATEGORIES } from '../data/tools';
import { CountryCode, ToolType } from '../types';
import { useSeo } from '../utils/seo';
import { CategoryCarousel } from '../components/CategoryCarousel';
import { ToolCard } from '../components/ToolCard';
import { ToolIcon } from '../components/ToolIcon';
import { Adsterra300x250, AdsterraNativeBanner } from '../components/ads';

interface HomePageProps {
  isBookmarked: (slug: string) => boolean;
  onToggleBookmark: (slug: string) => void;
  bookmarksCount: number;
  preferredCountry?: CountryCode;
  rememberCountry: boolean;
  onSelectCountry: (code: CountryCode) => void;
  onToggleRememberCountry: (val: boolean) => void;
}

const HERO_HOUSE_IMAGE = '/src/assets/images/solar_rooftop_home_1796896616716.jpg';

const QUICK_ACCESS = [
  {
    title: 'System Size',
    to: '/tools/solar-system-size-calculator',
    icon: Zap,
    iconBg: 'from-[#FF7A18] to-[#FFC928] text-white shadow-[#FF7A18]/35',
  },
  {
    title: 'Cost & Savings',
    to: '/tools/solar-savings-calculator',
    icon: Coins,
    iconBg: 'from-[#F59E0B] to-[#FFC928] text-[#073B5C] shadow-[#F59E0B]/35',
  },
  {
    title: 'Battery Backup',
    to: '/tools/solar-battery-backup-calculator',
    icon: BatteryCharging,
    iconBg: 'from-[#06B6D4] to-[#16A765] text-white shadow-[#16A765]/35',
  },
  {
    title: 'ROI & Payback',
    to: '/tools/solar-roi-calculator',
    icon: TrendingUp,
    iconBg: 'from-[#0878D1] to-[#16A765] text-white shadow-[#0878D1]/35',
  },
];

const SUGGESTED_SEARCHES = [
  'Solar System Size',
  'Battery Backup',
  'Inverter Size',
  'Solar Cost',
  'ROI',
  'Panel Efficiency',
];

export function HomePage({
  isBookmarked,
  onToggleBookmark,
  preferredCountry,
  rememberCountry,
  onSelectCountry,
  onToggleRememberCountry,
}: HomePageProps) {
  useSeo({
    title: 'RajSolarBox – Free Solar Energy Calculators & Tools',
    description:
      'Free international solar energy calculators and tools to estimate solar system size, panel output, battery backup, inverter rating, installation costs, savings and ROI across 10 countries.',
    path: '/',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'RajSolarBox',
      url: 'https://rajsolarbox.online/',
      description:
        'Free international solar energy calculators and tools for system sizing, battery storage, costs, savings and ROI.',
      publisher: {
        '@type': 'Organization',
        name: 'RajToolBox Network',
        founder: { '@type': 'Person', name: 'Raj Singh Sengar' },
      },
    },
  });

  const navigate = useNavigate();
  const allTools = useMemo(() => getPublishedTools(), []);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterCountry, setFilterCountry] = useState<string>('all');
  const [filterType, setFilterType] = useState<ToolType | 'all'>('all');
  const searchBoxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target as Node)) {
        setSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, []);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return { tools: [], categories: [] };
    return {
      tools: allTools
        .filter((t) =>
          [
            t.name,
            t.shortName,
            t.category,
            t.description,
            ...t.keywords,
            ...t.energyUnits,
          ]
            .join(' ')
            .toLowerCase()
            .includes(q)
        )
        .slice(0, 6),
      categories: TOOL_CATEGORIES.filter((c) =>
        [c.label, c.shortLabel, c.description].join(' ').toLowerCase().includes(q)
      ).slice(0, 4),
    };
  }, [searchQuery, allTools]);

  const featuredTools = useMemo(
    () => allTools.filter((t) => t.featured).slice(0, 6),
    [allTools]
  );

  const popularTools = useMemo(
    () => allTools.filter((t) => t.popular).slice(0, 6),
    [allTools]
  );

  const recentTools = useMemo(
    () => allTools.filter((t) => t.recentlyAdded).slice(0, 6),
    [allTools]
  );

  const handleApplyFilters = () => {
    const params = new URLSearchParams();
    if (searchQuery.trim()) params.set('q', searchQuery.trim());
    if (filterCategory !== 'all') params.set('category', filterCategory);
    if (filterCountry !== 'all') params.set('country', filterCountry);
    if (filterType !== 'all') params.set('type', filterType);
    const qs = params.toString();
    navigate(qs ? `/tools?${qs}` : '/tools');
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchResults.tools.length === 1 && searchQuery.trim()) {
      navigate(searchResults.tools[0].canonicalPath);
      return;
    }
    handleApplyFilters();
  };

  const activeFilterCount =
    (filterCategory !== 'all' ? 1 : 0) +
    (filterCountry !== 'all' ? 1 : 0) +
    (filterType !== 'all' ? 1 : 0);

  return (
    <div className="max-w-6xl mx-auto px-3 sm:px-6 pt-3 sm:pt-5 space-y-7 sm:space-y-10">
      {/* 2. ANIMATED SOLAR HERO BANNER */}
      <section aria-label="RajSolarBox Solar Energy Calculators" className="relative">
        <div className="relative overflow-hidden rounded-[26px] sm:rounded-[32px] bg-gradient-to-br from-[#041E3A] via-[#073B5C] to-[#0B668A] border border-[#38BDF8]/30 shadow-[0_20px_50px_-18px_rgba(7,59,92,0.55)]">
          {/* Background Solar House Visual blended cleanly on the right */}
          <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
            <img
              src={HERO_HOUSE_IMAGE}
              alt=""
              className="absolute right-0 top-0 h-full w-full sm:w-[68%] object-cover object-center opacity-50 sm:opacity-80 mix-blend-luminosity sm:mix-blend-normal"
              loading="eager"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#041E3A] via-[#073B5C]/92 sm:via-[#073B5C]/78 to-[#073B5C]/25" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#041E3A]/90 via-transparent to-[#0878D1]/25" />
            {/* Emerald energy horizon glow */}
            <div className="absolute -bottom-16 right-4 w-72 h-44 rounded-full bg-[#16A765]/45 blur-3xl" />
            {/* Animated sunlight glow orb */}
            <div className="animate-sunlight-sweep absolute -top-10 right-6 sm:right-12 w-44 h-44 sm:w-64 sm:h-64 rounded-full bg-radial from-[#FFC928]/55 via-[#38BDF8]/25 to-transparent blur-2xl" />
            {/* Slow glossy panel sheen */}
            <div className="animate-panel-sheen absolute inset-y-0 left-0 w-36 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
            {/* Subtle floating energy particles */}
            <span className="animate-particle-float absolute top-[22%] right-[18%] w-2 h-2 rounded-full bg-[#FFC928]/80 shadow-[0_0_12px_#FFC928]" />
            <span
              className="animate-particle-float absolute top-[54%] right-[32%] w-1.5 h-1.5 rounded-full bg-[#38BDF8]/90 shadow-[0_0_10px_#38BDF8]"
              style={{ animationDelay: '1.6s' }}
            />
            <span
              className="animate-particle-float absolute bottom-[26%] right-[12%] w-2 h-2 rounded-full bg-[#34D399]/80 shadow-[0_0_10px_#34D399]"
              style={{ animationDelay: '3.1s' }}
            />
          </div>

          <div className="relative z-10 px-5 sm:px-9 md:px-12 pt-7 pb-14 sm:pt-12 sm:pb-20 max-w-2xl">
            <p className="font-display text-[11px] sm:text-xs font-extrabold tracking-[0.18em] text-[#E0F2FE] uppercase mb-3">
              CALCULATE • PLAN • SAVE • GO SOLAR
            </p>
            <h1 className="font-display text-[29px] sm:text-[42px] md:text-[48px] font-extrabold leading-[1.08] tracking-tight text-white">
              Free Online{' '}
              <span className="text-[#FFC928] drop-shadow-[0_2px_16px_rgba(255,201,40,0.35)]">
                Solar Calculators
              </span>{' '}
              &amp; Tools
            </h1>
            <p className="mt-3.5 text-sm sm:text-base text-[#DCEEFF] leading-relaxed max-w-lg">
              Plan your solar system, estimate costs, calculate savings and optimize solar
              performance with powerful free tools across 10 countries.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                to="/tools"
                className="animate-cta-glow inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#FFC928] to-[#F59E0B] text-[#073B5C] font-display text-sm sm:text-[15px] font-extrabold hover:brightness-105 active:scale-[0.98] transition-all"
              >
                Explore Solar Tools
                <ArrowRight className="w-4 h-4 stroke-[2.6]" />
              </Link>
              <Link
                to="/countries"
                className="hidden sm:inline-flex items-center gap-1.5 px-5 py-3 rounded-full bg-white/12 hover:bg-white/20 text-white border border-white/25 text-sm font-bold backdrop-blur-xs transition-colors"
              >
                <Globe className="w-4 h-4 text-[#38BDF8]" />
                10 Countries
              </Link>
            </div>
          </div>
        </div>

        {/* 3. QUICK-ACCESS 4-SHORTCUT DOCKED STRIP */}
        <div className="relative z-20 -mt-9 sm:-mt-11 mx-2 sm:mx-6">
          <div className="rounded-[24px] bg-white dark:bg-[#0D2038] border border-[#D5E4F5] dark:border-[#1B3656] shadow-[0_14px_34px_-12px_rgba(7,59,92,0.22)] px-2 sm:px-4 py-3 sm:py-4">
            <div className="grid grid-cols-4 gap-1.5 sm:gap-4">
              {QUICK_ACCESS.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="group flex flex-col items-center text-center gap-1.5 sm:gap-2 px-1 py-1.5 rounded-2xl hover:bg-[#F3F7FF] dark:hover:bg-[#132C4A] transition-colors"
                  >
                    <span
                      className={`inline-flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-gradient-to-br shadow-md transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:scale-105 ${item.iconBg}`}
                    >
                      <Icon className="w-5 h-5 sm:w-6 sm:h-6" strokeWidth={2.3} />
                    </span>
                    <span className="font-display text-[11px] sm:text-sm font-extrabold text-[#102A43] dark:text-white leading-tight group-hover:text-[#0878D1] dark:group-hover:text-[#FFC928] transition-colors">
                      {item.title}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 4. GLOBAL SEARCH BAR & GLOWING PURPLE FILTER BUTTON */}
      <section ref={searchBoxRef} aria-label="Search solar tools" className="relative z-30">
        <form onSubmit={handleSearchSubmit} className="flex items-center gap-2.5 sm:gap-3">
          <div className="relative flex-1">
            <Search className="w-5 h-5 text-[#073B5C] dark:text-[#38BDF8] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onFocus={() => setSearchFocused(true)}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search solar tools, calculators or categories..."
              aria-label="Search solar tools, calculators or categories"
              className="w-full h-12 sm:h-14 pl-12 pr-10 rounded-full bg-white dark:bg-[#0D2038] border border-[#D5E4F5] dark:border-[#1B3656] shadow-[0_8px_22px_-10px_rgba(7,59,92,0.18)] text-sm sm:text-base font-medium text-[#102A43] dark:text-white placeholder:text-[#526B82] dark:placeholder:text-[#7E9EBC] focus:outline-none focus:ring-2 focus:ring-[#0878D1]/50 focus:border-[#0878D1]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search query"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-full text-[#526B82] hover:bg-[#F3F7FF] dark:hover:bg-[#153154] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}

            {/* Instant autocomplete dropdown */}
            {searchFocused && (
              <div className="absolute left-0 right-0 mt-2 rounded-2xl bg-white dark:bg-[#0D2038] border border-[#D5E4F5] dark:border-[#1B3656] shadow-2xl overflow-hidden animate-fade-up">
                {!searchQuery.trim() ? (
                  <div className="p-3.5">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#526B82] dark:text-[#8FB0CE] mb-2">
                      Suggested Searches
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {SUGGESTED_SEARCHES.map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => {
                            setSearchQuery(s);
                            setSearchFocused(true);
                          }}
                          className="text-xs font-semibold px-3 py-1.5 rounded-full bg-[#F3F7FF] dark:bg-[#071426] text-[#073B5C] dark:text-[#C5D8EC] hover:bg-[#0878D1] hover:text-white transition-colors cursor-pointer"
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : searchResults.tools.length === 0 && searchResults.categories.length === 0 ? (
                  <div className="p-5 text-center text-sm text-[#526B82] dark:text-[#9CB8D4]">
                    No solar tools found for &ldquo;{searchQuery}&rdquo;. Try another keyword.
                  </div>
                ) : (
                  <div className="p-2.5 max-h-72 overflow-y-auto space-y-2">
                    {searchResults.tools.map((t) => (
                      <Link
                        key={t.slug}
                        to={t.canonicalPath}
                        onClick={() => setSearchFocused(false)}
                        className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-[#F3F7FF] dark:hover:bg-[#132C4A] transition-colors"
                      >
                        <span className="w-8 h-8 rounded-lg bg-[#0878D1]/12 text-[#0878D1] dark:text-[#38BDF8] inline-flex items-center justify-center shrink-0">
                          <ToolIcon name={t.icon} className="w-4 h-4" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-sm font-bold text-[#102A43] dark:text-white truncate">
                            {t.name}
                          </span>
                          <span className="block text-xs text-[#526B82] dark:text-[#8FB0CE] truncate">
                            {t.category}
                          </span>
                        </span>
                        <ArrowRight className="w-4 h-4 text-[#0878D1] shrink-0" />
                      </Link>
                    ))}
                    {searchResults.categories.length > 0 && (
                      <div className="pt-2 border-t border-[#E6EEF7] dark:border-[#1B3656] px-2 flex flex-wrap gap-1.5 pb-1">
                        {searchResults.categories.map((c) => (
                          <Link
                            key={c.slug}
                            to={`/category/${c.slug}`}
                            onClick={() => setSearchFocused(false)}
                            className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#7C3AED]/10 text-[#7C3AED] dark:text-[#C4B5FD] hover:bg-[#7C3AED] hover:text-white transition-colors"
                          >
                            {c.shortLabel}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => setFilterOpen((v) => !v)}
            aria-label="Toggle solar tool filters"
            aria-expanded={filterOpen}
            className="relative inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br from-[#7C3AED] to-[#5B21B6] text-white shadow-[0_10px_24px_-6px_rgba(124,58,237,0.7)] hover:brightness-110 active:scale-95 transition-all cursor-pointer shrink-0"
          >
            <SlidersHorizontal className="w-5 h-5" />
            {activeFilterCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#FFC928] text-[#073B5C] text-[10px] font-extrabold leading-5 text-center shadow">
                {activeFilterCount}
              </span>
            )}
          </button>
        </form>

        {/* Collapsible Filter Panel */}
        {filterOpen && (
          <div className="mt-3 rounded-2xl bg-white dark:bg-[#0D2038] border border-[#D5E4F5] dark:border-[#1B3656] p-4 sm:p-5 shadow-xl animate-fade-up">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <label className="block space-y-1">
                <span className="text-xs font-bold text-[#526B82] dark:text-[#8FB0CE]">Category</span>
                <select
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value)}
                  className="w-full h-10 px-3 rounded-xl border border-[#D5E4F5] dark:border-[#1B3656] bg-[#F3F7FF] dark:bg-[#071426] text-sm font-medium text-[#102A43] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/40"
                >
                  <option value="all">All 15 Categories</option>
                  {TOOL_CATEGORIES.map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block space-y-1">
                <span className="text-xs font-bold text-[#526B82] dark:text-[#8FB0CE]">Country</span>
                <select
                  value={filterCountry}
                  onChange={(e) => setFilterCountry(e.target.value)}
                  className="w-full h-10 px-3 rounded-xl border border-[#D5E4F5] dark:border-[#1B3656] bg-[#F3F7FF] dark:bg-[#071426] text-sm font-medium text-[#102A43] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/40"
                >
                  <option value="all">All 10 Countries</option>
                  {COUNTRIES.map((c) => (
                    <option key={c.code} value={c.slug}>
                      {c.flag} {c.name} ({c.currency})
                    </option>
                  ))}
                </select>
              </label>

              <label className="block space-y-1">
                <span className="text-xs font-bold text-[#526B82] dark:text-[#8FB0CE]">Tool Type</span>
                <select
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value as ToolType | 'all')}
                  className="w-full h-10 px-3 rounded-xl border border-[#D5E4F5] dark:border-[#1B3656] bg-[#F3F7FF] dark:bg-[#071426] text-sm font-medium text-[#102A43] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/40"
                >
                  <option value="all">All Types</option>
                  <option value="Calculator">Calculator</option>
                  <option value="Estimator">Estimator</option>
                  <option value="Planner">Planner</option>
                  <option value="Converter">Converter</option>
                </select>
              </label>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  setFilterCategory('all');
                  setFilterCountry('all');
                  setFilterType('all');
                  setSearchQuery('');
                }}
                className="text-xs font-bold text-[#526B82] hover:text-[#0878D1] cursor-pointer"
              >
                Clear All Filters
              </button>
              <button
                type="button"
                onClick={handleApplyFilters}
                className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#0878D1] text-white text-sm font-bold shadow-md hover:brightness-110 cursor-pointer"
              >
                Apply &amp; Browse Tools
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </section>

      {/* 5 & 6. POPULAR SOLAR CATEGORIES HEADING + AUTO-MOVING CIRCULAR CAROUSEL */}
      <CategoryCarousel
        categories={TOOL_CATEGORIES}
        title="Popular Solar Categories"
        viewAllHref="/categories"
        viewAllLabel="View All →"
      />

      {/* 7. FEATURED SOLAR TOOLS */}
      <section aria-labelledby="featured-tools-heading">
        <div className="flex items-center justify-between gap-3 mb-4 px-1">
          <h2
            id="featured-tools-heading"
            className="flex items-center gap-2.5 font-display text-lg sm:text-2xl font-extrabold text-[#102A43] dark:text-white tracking-tight"
          >
            <span className="inline-block w-1.5 h-6 rounded-full bg-gradient-to-b from-[#FFC928] to-[#F97316]" aria-hidden="true" />
            Featured Solar Tools
          </h2>
          <Link
            to="/tools"
            className="text-xs sm:text-sm font-bold text-[#7C3AED] hover:text-[#0878D1] dark:text-[#A78BFA] whitespace-nowrap"
          >
            All {allTools.length} Tools →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {featuredTools.map((tool) => (
            <ToolCard
              key={tool.slug}
              tool={tool}
              bookmarked={isBookmarked(tool.slug)}
              onToggleBookmark={onToggleBookmark}
              countryCode={preferredCountry}
            />
          ))}
        </div>
      </section>

      {/* Ad Placement cleanly separated from interactive hero/search/calculator controls */}
      <AdsterraNativeBanner />

      {/* 8. INTERNATIONAL COUNTRIES SECTION (10 Countries) */}
      <section aria-labelledby="countries-heading">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4 px-1">
          <h2
            id="countries-heading"
            className="flex items-center gap-2.5 font-display text-lg sm:text-2xl font-extrabold text-[#102A43] dark:text-white tracking-tight"
          >
            <span className="inline-block w-1.5 h-6 rounded-full bg-gradient-to-b from-[#16A765] to-[#06B6D4]" aria-hidden="true" />
            International Countries
          </h2>
          <div className="flex items-center gap-4">
            <label className="hidden sm:inline-flex items-center gap-2 text-xs font-semibold text-[#526B82] dark:text-[#9CB8D4] cursor-pointer">
              <input
                type="checkbox"
                checked={rememberCountry}
                onChange={(e) => onToggleRememberCountry(e.target.checked)}
                className="accent-[#0878D1] rounded"
              />
              Remember my country
            </label>
            <Link
              to="/countries"
              className="text-xs sm:text-sm font-bold text-[#7C3AED] hover:text-[#0878D1] dark:text-[#A78BFA] whitespace-nowrap"
            >
              View All →
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 sm:gap-4">
          {COUNTRIES.map((country) => {
            const isPreferred = preferredCountry === country.code;
            return (
              <Link
                key={country.code}
                to={`/country/${country.slug}`}
                onClick={() => onSelectCountry(country.code)}
                className={`group flex flex-col items-center text-center rounded-2xl p-4 bg-white dark:bg-[#0D2038] border transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg ${
                  isPreferred
                    ? 'border-[#0878D1] ring-2 ring-[#0878D1]/20'
                    : 'border-[#D5E4F5] dark:border-[#1B3656] hover:border-[#0878D1]/60'
                }`}
              >
                <span className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-br from-[#F3F7FF] to-[#E0F2FE] dark:from-[#071426] dark:to-[#132C4A] border-2 border-[#D5E4F5] dark:border-[#1E3E63] text-3xl shadow-sm mb-2.5 group-hover:scale-110 transition-transform">
                  {country.flag}
                </span>
                <span className="font-display text-sm font-bold text-[#102A43] dark:text-white group-hover:text-[#0878D1] dark:group-hover:text-[#FFC928] transition-colors">
                  {country.shortName}
                </span>
                <span className="text-[11px] font-semibold text-[#526B82] dark:text-[#8FB0CE] mt-0.5">
                  {country.currency} ({country.currencySymbol})
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 9. POPULAR CALCULATORS */}
      <section aria-labelledby="popular-tools-heading">
        <div className="flex items-center justify-between gap-3 mb-4 px-1">
          <h2
            id="popular-tools-heading"
            className="flex items-center gap-2.5 font-display text-lg sm:text-2xl font-extrabold text-[#102A43] dark:text-white tracking-tight"
          >
            <span className="inline-block w-1.5 h-6 rounded-full bg-gradient-to-b from-[#0878D1] to-[#7C3AED]" aria-hidden="true" />
            Popular Calculators
          </h2>
          <Link
            to="/tools?filter=popular"
            className="text-xs sm:text-sm font-bold text-[#7C3AED] hover:text-[#0878D1] dark:text-[#A78BFA] whitespace-nowrap"
          >
            Explore →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {popularTools.map((tool) => (
            <ToolCard
              key={`pop-${tool.slug}`}
              tool={tool}
              bookmarked={isBookmarked(tool.slug)}
              onToggleBookmark={onToggleBookmark}
              countryCode={preferredCountry}
            />
          ))}
        </div>
      </section>

      {/* 10. RECENTLY ADDED TOOLS */}
      {recentTools.length > 0 && (
        <section aria-labelledby="recent-tools-heading">
          <div className="flex items-center justify-between gap-3 mb-4 px-1">
            <h2
              id="recent-tools-heading"
              className="flex items-center gap-2.5 font-display text-lg sm:text-2xl font-extrabold text-[#102A43] dark:text-white tracking-tight"
            >
              <span className="inline-block w-1.5 h-6 rounded-full bg-gradient-to-b from-[#7C3AED] to-[#06B6D4]" aria-hidden="true" />
              Recently Added Tools
            </h2>
            <Link
              to="/tools?sort=recent"
              className="text-xs sm:text-sm font-bold text-[#7C3AED] hover:text-[#0878D1] dark:text-[#A78BFA] whitespace-nowrap"
            >
              See All New →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {recentTools.map((tool) => (
              <ToolCard
                key={`rec-${tool.slug}`}
                tool={tool}
                bookmarked={isBookmarked(tool.slug)}
                onToggleBookmark={onToggleBookmark}
                countryCode={preferredCountry}
              />
            ))}
          </div>
        </section>
      )}

      {/* 11. WHY CHOOSE RAJSOLARBOX */}
      <section aria-labelledby="why-heading" className="rounded-3xl bg-white dark:bg-[#0D2038] border border-[#D5E4F5] dark:border-[#1B3656] p-6 sm:p-8 shadow-sm">
        <div className="max-w-2xl mb-6">
          <h2
            id="why-heading"
            className="font-display text-xl sm:text-2xl font-extrabold text-[#102A43] dark:text-white tracking-tight"
          >
            Why Choose <span className="solar-gradient-text">RajSolarBox</span>?
          </h2>
          <p className="text-sm sm:text-base text-[#526B82] dark:text-[#9CB8D4] mt-1.5">
            Built as a fast, focused, tools-only solar calculator platform under the RajToolBox Network.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              icon: Sparkles,
              color: 'text-[#7C3AED] bg-[#7C3AED]/10',
              title: `${allTools.length} Free Calculators`,
              desc: 'Instant browser-based sizing, efficiency, battery, cost, loan and ROI tools with zero sign-up.',
            },
            {
              icon: Globe,
              color: 'text-[#0878D1] bg-[#0878D1]/10',
              title: '10 Countries & 9 Currencies',
              desc: 'Tailored voltage notes, irradiance guidance and currency formatting for global solar planning.',
            },
            {
              icon: CheckCircle2,
              color: 'text-[#16A765] bg-[#16A765]/10',
              title: 'Transparent Formulas',
              desc: 'Every calculator shows the exact equation, variable definitions, worked example and assumptions.',
            },
            {
              icon: ShieldCheck,
              color: 'text-[#D97706] bg-[#FFC928]/20',
              title: '100% Tools-Only Focus',
              desc: 'No cluttered blog feeds—just clean calculators. Read guides separately on RajSolarBox.info.',
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="space-y-2.5">
                <span className={`inline-flex items-center justify-center w-11 h-11 rounded-2xl ${item.color}`}>
                  <Icon className="w-5 h-5" />
                </span>
                <h3 className="font-display text-base font-bold text-[#102A43] dark:text-white">
                  {item.title}
                </h3>
                <p className="text-sm text-[#526B82] dark:text-[#9CB8D4] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Optional ad slot in non-intrusive bottom content band */}
      <div className="flex justify-center">
        <Adsterra300x250 />
      </div>

      {/* 12. FINANCIAL & CALCULATION DISCLAIMER */}
      <section
        aria-label="Financial and calculation disclaimer"
        className="rounded-2xl bg-[#FFFBEB] dark:bg-[#1B1A12] border border-[#FDE68A] dark:border-[#6B5A1B] p-4 sm:p-5 flex items-start gap-3"
      >
        <AlertTriangle className="w-5 h-5 text-[#D97706] dark:text-[#FFC928] shrink-0 mt-0.5" />
        <p className="text-xs sm:text-sm text-[#78350F] dark:text-[#FDE68A]/90 leading-relaxed">
          <strong className="font-bold">Calculation Disclaimer:</strong> All results produced by
          RajSolarBox are educational estimates based on user-entered inputs and simplified solar
          engineering formulas. Actual solar electricity generation, installation prices, utility
          tariffs, savings, payback periods and ROI are not guaranteed and vary by location, weather,
          shading, equipment warranties and local regulations. Always confirm final system design and
          pricing with a licensed solar installer.
        </p>
      </section>
    </div>
  );
}
