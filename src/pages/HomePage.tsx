import { FormEvent, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  BookmarkCheck,
  Check,
  Globe2,
  Layers,
  Search,
  ShieldCheck,
  Smartphone,
  Sun,
  X,
  Zap,
} from 'lucide-react';
import { getPublishedTools, TOOL_CATEGORIES } from '../data/tools';
import { COUNTRIES, HERO_SOLAR_IMAGE } from '../data/countries';
import { CountryCode } from '../types';
import { ToolCard } from '../components/ToolCard';
import { FaqAccordion } from '../components/FaqAccordion';
import { SITE_URL, useSeo } from '../utils/seo';
import { Adsterra300x250, Adsterra320x50, AdsterraNativeBanner } from '../components/ads';

interface HomePageProps {
  isBookmarked: (slug: string) => boolean;
  onToggleBookmark: (slug: string) => void;
  bookmarksCount: number;
  preferredCountry: CountryCode | 'all';
  rememberCountry: boolean;
  onSelectCountry: (country: CountryCode | 'all') => void;
  onToggleRememberCountry: (remember: boolean) => void;
}

const FEATURED_SLUGS = [
  'solar-system-size-calculator',
  'solar-panel-size-calculator',
  'solar-savings-calculator',
  'solar-battery-backup-calculator',
];

const HOME_FAQS = [
  {
    question: 'Are all RajSolarBox calculators free to use?',
    answer:
      'Yes. All 18 solar energy calculators and planning tools on RajSolarBox are 100% free with no account signup required. Every calculation runs privately right inside your browser.',
  },
  {
    question: 'Which countries and currencies are supported?',
    answer:
      'RajSolarBox supports 10 countries (India, USA, UK, Canada, Australia, Germany, France, UAE, Singapore and Japan) and 9 currencies (INR, USD, GBP, CAD, AUD, EUR, AED, SGD and JPY) across all cost, savings and ROI calculators.',
  },
  {
    question: 'How accurate are the solar estimates?',
    answer:
      'Our tools use standard photovoltaic engineering and financial formulas incorporating system efficiency, panel losses, depth of discharge and your own local electricity tariffs and equipment quotes. All figures are planning estimates; actual output depends on site shading, weather, roof angle and utility billing policies.',
  },
  {
    question: 'Where can I read detailed solar guides and tutorials?',
    answer:
      'RajSolarBox.online is strictly dedicated to fast, interactive solar calculators and tools. Detailed guides and educational tutorials are hosted separately on our companion guide site RajSolarBox.info.',
  },
];

export function HomePage({
  isBookmarked,
  onToggleBookmark,
  bookmarksCount,
  preferredCountry,
  rememberCountry,
  onSelectCountry,
  onToggleRememberCountry,
}: HomePageProps) {
  const [heroQuery, setHeroQuery] = useState('');
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [showSavedOnly, setShowSavedOnly] = useState(false);
  const navigate = useNavigate();

  const publishedTools = useMemo(() => getPublishedTools(), []);

  useSeo({
    title: 'RajSolarBox – Free Solar Energy Calculators & Tools',
    description:
      'Free international solar energy calculators and tools to estimate solar system size, panel output, installation costs, battery backup, electricity savings and solar investment returns.',
    path: '/',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'RajSolarBox',
        url: `${SITE_URL}/`,
        description:
          'Free international solar energy calculators and tools to estimate solar system size, panel output, installation costs, battery backup, electricity savings and solar investment returns.',
        publisher: {
          '@type': 'Organization',
          name: 'RajToolBox Network',
          founder: { '@type': 'Person', name: 'Raj Singh Sengar' },
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: HOME_FAQS.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer },
        })),
      },
    ],
  });

  const activeCountryProfile = useMemo(
    () => (preferredCountry === 'all' ? undefined : COUNTRIES.find((c) => c.code === preferredCountry)),
    [preferredCountry]
  );

  const featuredTools = useMemo(
    () =>
      FEATURED_SLUGS.map((slug) => publishedTools.find((t) => t.slug === slug)).filter(
        (t): t is NonNullable<typeof t> => Boolean(t)
      ),
    [publishedTools]
  );

  const liveMatches = useMemo(() => {
    const q = heroQuery.trim().toLowerCase();
    if (!q) return [];
    return publishedTools
      .filter((t) => {
        const countryMatch = t.countries.some((code) => {
          const c = COUNTRIES.find((item) => item.code === code);
          return c && (c.name.toLowerCase().includes(q) || c.currency.toLowerCase().includes(q));
        });
        return (
          t.name.toLowerCase().includes(q) ||
          t.description.toLowerCase().includes(q) ||
          t.category.toLowerCase().includes(q) ||
          t.toolType.toLowerCase().includes(q) ||
          t.keywords.some((k) => k.toLowerCase().includes(q)) ||
          t.energyUnits.some((u) => u.toLowerCase().includes(q)) ||
          countryMatch
        );
      })
      .slice(0, 6);
  }, [heroQuery, publishedTools]);

  const sizingPanelTools = useMemo(
    () => publishedTools.filter((t) => t.sectionGroup === 'sizing' || t.sectionGroup === 'planning'),
    [publishedTools]
  );
  const batteryInverterTools = useMemo(
    () => publishedTools.filter((t) => t.sectionGroup === 'battery'),
    [publishedTools]
  );
  const costSavingsTools = useMemo(
    () => publishedTools.filter((t) => t.sectionGroup === 'cost'),
    [publishedTools]
  );
  const popularTools = useMemo(
    () => publishedTools.filter((t) => t.popular),
    [publishedTools]
  );
  const recentlyAddedTools = useMemo(
    () => publishedTools.filter((t) => t.recentlyAdded),
    [publishedTools]
  );
  const savedTools = useMemo(
    () => publishedTools.filter((t) => isBookmarked(t.slug)),
    [publishedTools, isBookmarked]
  );

  const handleHeroSearch = (e: FormEvent) => {
    e.preventDefault();
    const q = heroQuery.trim();
    if (!q) {
      navigate('/tools');
      return;
    }
    if (liveMatches.length === 1) {
      navigate(`/tools/${liveMatches[0].slug}`);
    } else {
      navigate(`/tools?q=${encodeURIComponent(q)}`);
    }
  };

  const passCountryCode = preferredCountry !== 'all' ? preferredCountry : undefined;

  return (
    <div className="space-y-16 sm:space-y-20">
      {/* HERO SECTION — Exact RajToolBox Centered Structure & Proportions */}
      <section className="pt-10 sm:pt-16 pb-4">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-xs sm:text-[13px] font-bold tracking-[0.16em] uppercase text-[#059669] dark:text-[#34D399] mb-4">
            INTERNATIONAL CLIENT-SIDE SOLAR CALCULATORS
          </p>

          <h1 className="text-[2.25rem] sm:text-5xl lg:text-[3.4rem] font-extrabold tracking-tight leading-[1.12] text-[#193326] dark:text-[#EFF7F1] [text-wrap:balance] mb-5">
            Free Solar Energy{' '}
            <span className="block sm:inline solar-gradient-text">
              Calculators &amp; Tools
            </span>
          </h1>

          <p className="text-base sm:text-lg text-[#64756E] dark:text-[#97B09F] leading-relaxed max-w-2xl mx-auto mb-8">
            Calculate solar panel requirements, solar system capacity, electricity generation,
            installation costs, battery backup and potential savings across 10 countries and 9
            currencies.
          </p>

          {/* RajToolBox Pill Search Bar with Live Dropdown */}
          <div className="relative max-w-xl mx-auto mb-7">
            <form
              onSubmit={handleHeroSearch}
              className="flex items-center bg-white dark:bg-[#112218] rounded-full border border-[#DCE8D8] dark:border-[#1E3A2A] shadow-md shadow-[#14532D]/5 p-1.5 pl-4 focus-within:border-[#059669] transition-colors"
            >
              <Search className="w-5 h-5 text-[#059669] shrink-0 mr-2.5" />
              <input
                type="text"
                value={heroQuery}
                onChange={(e) => setHeroQuery(e.target.value)}
                placeholder="Search solar calculators, panel tools and energy planners..."
                aria-label="Search solar calculators, panel tools and energy planners"
                className="w-full bg-transparent text-sm sm:text-base text-[#193326] dark:text-[#EFF7F1] placeholder:text-[#64756E] dark:placeholder:text-[#86A391] focus:outline-none py-2 pr-2"
              />
              {heroQuery && (
                <button
                  type="button"
                  onClick={() => setHeroQuery('')}
                  aria-label="Clear search query"
                  className="p-1.5 mr-1 rounded-full text-[#64756E] hover:text-[#193326] dark:hover:text-[#EFF7F1] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
              <button
                type="submit"
                className="px-5 sm:px-6 py-2.5 rounded-full bg-[#14532D] hover:bg-[#059669] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Search
              </button>
            </form>

            {liveMatches.length > 0 && (
              <div className="absolute left-0 right-0 top-full mt-2 bg-white dark:bg-[#112218] rounded-2xl border border-[#DCE8D8] dark:border-[#1E3A2A] shadow-xl overflow-hidden text-left z-30">
                {liveMatches.map((tool) => (
                  <Link
                    key={tool.slug}
                    to={
                      passCountryCode
                        ? `/tools/${tool.slug}?country=${passCountryCode}`
                        : `/tools/${tool.slug}`
                    }
                    className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-[#F5FAF5] dark:hover:bg-[#173022] transition-colors border-b last:border-b-0 border-[#DCE8D8]/60 dark:border-[#1E3A2A]"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#193326] dark:text-[#EFF7F1] truncate">
                        {tool.name}
                      </p>
                      <p className="text-xs text-[#64756E] dark:text-[#97B09F] truncate">
                        {tool.category} &middot; {tool.toolType}
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#059669] shrink-0" />
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* RajToolBox Stacked / Inline Hero CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 mb-10">
            <Link
              to="/tools"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl bg-gradient-to-r from-[#14532D] to-[#059669] hover:from-[#166534] hover:to-[#047857] text-white font-semibold text-[15px] shadow-md shadow-[#14532D]/20 transition-all whitespace-nowrap"
            >
              Explore All {publishedTools.length} Tools
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to={
                passCountryCode
                  ? `/tools/solar-savings-calculator?country=${passCountryCode}`
                  : '/tools/solar-savings-calculator'
              }
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl bg-white dark:bg-[#112218] hover:bg-[#F5FAF5] dark:hover:bg-[#173022] text-[#193326] dark:text-[#EFF7F1] font-semibold text-[15px] border border-[#DCE8D8] dark:border-[#1E3A2A] shadow-xs transition-colors whitespace-nowrap"
            >
              Calculate Solar Savings
            </Link>
          </div>

          {/* Hairline Divider & 4-Item Trust Strip (Exact RajToolBox Hero Feature Grid) */}
          <div className="border-t border-[#DCE8D8] dark:border-[#1E3A2A] pt-7 pb-10">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-y-4 gap-x-4 max-w-3xl mx-auto text-sm font-medium text-[#193326] dark:text-[#EFF7F1]">
              <div className="inline-flex items-center justify-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#059669] shrink-0" />
                <span>100% In-Browser</span>
              </div>
              <div className="inline-flex items-center justify-center gap-2">
                <Zap className="w-4 h-4 text-[#EAB308] shrink-0" />
                <span>10 Countries Supported</span>
              </div>
              <div className="inline-flex items-center justify-center gap-2">
                <Smartphone className="w-4 h-4 text-[#14532D] dark:text-[#34D399] shrink-0" />
                <span>Mobile Optimized</span>
              </div>
              <div className="inline-flex items-center justify-center gap-2">
                <Layers className="w-4 h-4 text-[#F97316] shrink-0" />
                <span>{publishedTools.length} Solar Tools</span>
              </div>
            </div>
          </div>

          {/* High-Resolution Golden Sunrise Solar Panel Hero Photograph */}
          <div className="relative rounded-2xl overflow-hidden border border-[#DCE8D8] dark:border-[#1E3A2A] shadow-md bg-[#14532D]/10 aspect-[16/9] max-w-4xl mx-auto">
            {!heroImgFailed ? (
              <img
                src={HERO_SOLAR_IMAGE}
                alt="Large modern monocrystalline solar panel installation under a warm golden sunrise surrounded by lush green renewable energy hills"
                referrerPolicy="no-referrer"
                onError={() => setHeroImgFailed(true)}
                className="w-full h-full object-cover object-center"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-[#14532D] via-[#059669] to-[#EAB308]/70 flex flex-col items-center justify-center p-6 text-white">
                <Sun className="w-12 h-12 text-[#EAB308] mb-3" />
                <p className="font-bold text-lg">RajSolarBox — Power Your Future. Calculate Smarter.</p>
              </div>
            )}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B1710]/80 via-[#0B1710]/35 to-transparent px-5 py-4 text-left flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#FDE047]">
                  Power Your Future. Calculate Smarter.
                </p>
                <p className="text-sm sm:text-base font-semibold text-white">
                  Transparent solar sizing, generation, battery and ROI estimates
                </p>
              </div>
              <span className="text-xs text-white/85 whitespace-nowrap">
                Part of RajToolBox Network
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile-only 320x50 Banner below Hero */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <Adsterra320x50 />
      </div>

      {/* EXPLORE SOLAR TOOLS BY COUNTRY (10 TARGET MARKETS) */}
      <section id="countries" className="max-w-6xl mx-auto px-4 sm:px-6 scroll-mt-24">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-bold tracking-wider uppercase text-[#059669] dark:text-[#34D399] mb-1">
              INTERNATIONAL COVERAGE
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#193326] dark:text-[#EFF7F1] tracking-tight">
              Explore Solar Tools by Country
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <label className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#193326] dark:text-[#EFF7F1] bg-white dark:bg-[#112218] border border-[#DCE8D8] dark:border-[#1E3A2A] rounded-xl px-3.5 py-2 cursor-pointer">
              <input
                type="checkbox"
                checked={rememberCountry}
                onChange={(e) => onToggleRememberCountry(e.target.checked)}
                className="accent-[#14532D] w-4 h-4 rounded cursor-pointer"
              />
              <span>Remember My Country</span>
            </label>

            {preferredCountry !== 'all' && (
              <button
                type="button"
                onClick={() => onSelectCountry('all')}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#14532D] dark:text-[#34D399] bg-white dark:bg-[#112218] border border-[#DCE8D8] dark:border-[#1E3A2A] hover:border-[#059669] rounded-xl px-3.5 py-2 transition-colors cursor-pointer"
              >
                <Globe2 className="w-4 h-4" />
                All Countries
              </button>
            )}
          </div>
        </div>

        {activeCountryProfile && (
          <div className="mb-5 rounded-xl bg-white dark:bg-[#112218] border border-[#059669]/40 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm">
            <div className="flex items-center gap-2.5 text-[#193326] dark:text-[#EFF7F1]">
              <span className="text-lg" aria-hidden="true">
                {activeCountryProfile.flag}
              </span>
              <span>
                Preferred country set to <strong>{activeCountryProfile.name}</strong> (
                {activeCountryProfile.currency} {activeCountryProfile.currencySymbol}) &mdash; cost
                &amp; savings tools will default to {activeCountryProfile.currency}.
              </span>
            </div>
            <Link
              to={`/country/${activeCountryProfile.slug}`}
              className="inline-flex items-center gap-1 font-semibold text-[#14532D] dark:text-[#34D399] hover:text-[#059669] whitespace-nowrap"
            >
              Open {activeCountryProfile.shortName} Hub
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        )}

        <div className="grid grid-cols-2 md:grid-cols-5 gap-3.5">
          {COUNTRIES.map((country) => {
            const isSelected = preferredCountry === country.code;
            return (
              <div
                key={country.code}
                className={`group rounded-2xl border p-4 transition-all flex flex-col justify-between bg-white dark:bg-[#112218] ${
                  isSelected
                    ? 'border-[#059669] ring-2 ring-[#059669]/20 shadow-sm'
                    : 'border-[#DCE8D8] dark:border-[#1E3A2A] hover:border-[#059669]/60 hover:shadow-sm'
                }`}
              >
                <Link
                  to={`/country/${country.slug}`}
                  onClick={() => {
                    if (rememberCountry) {
                      onSelectCountry(country.code);
                    }
                  }}
                  className="block space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-2xl leading-none" aria-hidden="true">
                      {country.flag}
                    </span>
                    <span className="text-xs font-bold text-[#059669] dark:text-[#34D399]">
                      {country.currency} ({country.currencySymbol.trim()})
                    </span>
                  </div>
                  <div>
                    <h3 className="text-sm sm:text-base font-bold text-[#193326] dark:text-[#EFF7F1] group-hover:text-[#14532D] dark:group-hover:text-[#34D399] transition-colors">
                      {country.name}
                    </h3>
                    <p className="text-xs text-[#64756E] dark:text-[#97B09F] truncate">
                      {country.unitSystem}
                    </p>
                  </div>
                </Link>

                <div className="mt-3 pt-2.5 border-t border-[#DCE8D8]/70 dark:border-[#1E3A2A] flex items-center justify-between text-xs">
                  <Link
                    to={`/country/${country.slug}`}
                    className="font-semibold text-[#14532D] dark:text-[#34D399] hover:text-[#059669] inline-flex items-center gap-1"
                  >
                    Tools
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => onSelectCountry(isSelected ? 'all' : country.code)}
                    aria-label={
                      isSelected ? `Clear ${country.name} preference` : `Use ${country.name} currency`
                    }
                    className={`inline-flex items-center gap-1 font-medium cursor-pointer ${
                      isSelected
                        ? 'text-[#059669] dark:text-[#34D399]'
                        : 'text-[#64756E] dark:text-[#97B09F] hover:text-[#14532D] dark:hover:text-[#EFF7F1]'
                    }`}
                  >
                    {isSelected && <Check className="w-3 h-3" />}
                    {isSelected ? 'Selected' : 'Select'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* FEATURED SOLAR TOOLS (4 Core Calculators) */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-bold tracking-wider uppercase text-[#059669] dark:text-[#34D399] mb-1">
              ESSENTIAL CALCULATORS
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#193326] dark:text-[#EFF7F1] tracking-tight">
              Featured Solar Tools
            </h2>
          </div>
          <div className="flex items-center gap-4">
            {bookmarksCount > 0 && (
              <button
                type="button"
                onClick={() => setShowSavedOnly((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 text-sm font-semibold px-3 py-1.5 rounded-xl border transition-colors cursor-pointer ${
                  showSavedOnly
                    ? 'bg-[#EAB308]/20 border-[#EAB308] text-[#193326] dark:text-[#FEF08A]'
                    : 'bg-white dark:bg-[#112218] border-[#DCE8D8] dark:border-[#1E3A2A] text-[#64756E] dark:text-[#97B09F]'
                }`}
              >
                <BookmarkCheck className="w-4 h-4 text-[#EAB308]" />
                Saved ({bookmarksCount})
              </button>
            )}
            <Link
              to="/tools"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#14532D] dark:text-[#34D399] hover:text-[#059669] transition-colors whitespace-nowrap"
            >
              View All {publishedTools.length} Tools
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {showSavedOnly && savedTools.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {savedTools.map((tool) => (
              <ToolCard
                key={tool.slug}
                tool={tool}
                bookmarked={isBookmarked(tool.slug)}
                onToggleBookmark={onToggleBookmark}
                countryCode={passCountryCode}
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredTools.map((tool) => (
              <ToolCard
                key={tool.slug}
                tool={tool}
                bookmarked={isBookmarked(tool.slug)}
                onToggleBookmark={onToggleBookmark}
                countryCode={passCountryCode}
              />
            ))}
          </div>
        )}
      </section>

      {/* BROWSE TOOLS BY CATEGORY (10 SOLAR CATEGORIES) */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-bold tracking-wider uppercase text-[#059669] dark:text-[#34D399] mb-1">
              10 TOOL CATEGORIES
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#193326] dark:text-[#EFF7F1] tracking-tight">
              Browse Tools by Category
            </h2>
          </div>
          <Link
            to="/tools"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#14532D] dark:text-[#34D399] hover:text-[#059669] transition-colors whitespace-nowrap"
          >
            Open Full Filter Directory
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {TOOL_CATEGORIES.map((cat) => {
            const count = publishedTools.filter((t) => t.category === cat.id).length;
            return (
              <Link
                key={cat.slug}
                to={`/category/${cat.slug}`}
                className="group bg-white dark:bg-[#112218] rounded-2xl border border-[#DCE8D8] dark:border-[#1E3A2A] p-4 hover:border-[#059669]/60 hover:shadow-sm transition-all flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#059669] dark:text-[#34D399] mb-1">
                    {count} {count === 1 ? 'Tool' : 'Tools'}
                  </p>
                  <h3 className="text-base font-bold text-[#193326] dark:text-[#EFF7F1] group-hover:text-[#14532D] dark:group-hover:text-[#34D399] transition-colors mb-1.5">
                    {cat.label}
                  </h3>
                  <p className="text-xs text-[#64756E] dark:text-[#97B09F] line-clamp-2 leading-relaxed">
                    {cat.description}
                  </p>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#14532D] dark:text-[#34D399]">
                  Explore
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* GROUPED SECTION 1: SOLAR PANEL, SIZING & PLANNING TOOLS */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-bold tracking-wider uppercase text-[#059669] dark:text-[#34D399] mb-1">
              SIZING &amp; INSTALLATION PLANNING
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#193326] dark:text-[#EFF7F1] tracking-tight">
              Solar Sizing, Panel &amp; Output Calculators
            </h2>
          </div>
          <Link
            to="/category/solar-system-sizing"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#14532D] dark:text-[#34D399] hover:text-[#059669]"
          >
            View Sizing Tools
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {sizingPanelTools.map((tool) => (
            <ToolCard
              key={tool.slug}
              tool={tool}
              bookmarked={isBookmarked(tool.slug)}
              onToggleBookmark={onToggleBookmark}
              countryCode={passCountryCode}
            />
          ))}
        </div>
      </section>

      {/* Native Banner between Tool Groups */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <AdsterraNativeBanner />
      </div>

      {/* GROUPED SECTION 2: SOLAR BATTERY, INVERTER & OFF-GRID TOOLS */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-bold tracking-wider uppercase text-[#059669] dark:text-[#34D399] mb-1">
              STORAGE &amp; POWER ELECTRONICS
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#193326] dark:text-[#EFF7F1] tracking-tight">
              Solar Battery, Inverter &amp; Off-Grid Tools
            </h2>
          </div>
          <Link
            to="/category/solar-battery-tools"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#14532D] dark:text-[#34D399] hover:text-[#059669]"
          >
            View Battery Tools
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {batteryInverterTools.map((tool) => (
            <ToolCard
              key={tool.slug}
              tool={tool}
              bookmarked={isBookmarked(tool.slug)}
              onToggleBookmark={onToggleBookmark}
              countryCode={passCountryCode}
            />
          ))}
        </div>
      </section>

      {/* GROUPED SECTION 3: SOLAR COST, SAVINGS & ROI TOOLS */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-bold tracking-wider uppercase text-[#059669] dark:text-[#34D399] mb-1">
              FINANCIAL &amp; SAVINGS ANALYSIS
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#193326] dark:text-[#EFF7F1] tracking-tight">
              Solar Cost, Savings &amp; ROI Calculators
            </h2>
          </div>
          <Link
            to="/category/solar-savings"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#14532D] dark:text-[#34D399] hover:text-[#059669]"
          >
            View Savings Tools
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {costSavingsTools.map((tool) => (
            <ToolCard
              key={tool.slug}
              tool={tool}
              bookmarked={isBookmarked(tool.slug)}
              onToggleBookmark={onToggleBookmark}
              countryCode={passCountryCode}
            />
          ))}
        </div>
      </section>

      {/* POPULAR TOOLS */}
      {popularTools.length > 0 && (
        <section className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-bold tracking-wider uppercase text-[#059669] dark:text-[#34D399] mb-1">
                MOST USED GLOBALLY
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#193326] dark:text-[#EFF7F1] tracking-tight">
                Popular Solar Tools
              </h2>
            </div>
            <Link
              to="/tools"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#14532D] dark:text-[#34D399] hover:text-[#059669]"
            >
              View All {publishedTools.length} Tools
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {popularTools.map((tool) => (
              <ToolCard
                key={`pop-${tool.slug}`}
                tool={tool}
                bookmarked={isBookmarked(tool.slug)}
                onToggleBookmark={onToggleBookmark}
                countryCode={passCountryCode}
              />
            ))}
          </div>
        </section>
      )}

      {/* RECENTLY ADDED TOOLS (Strictly Conditional) */}
      {recentlyAddedTools.length > 0 && (
        <section className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-bold tracking-wider uppercase text-[#059669] dark:text-[#34D399] mb-1">
                NEWLY UPDATED &amp; ADDED
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#193326] dark:text-[#EFF7F1] tracking-tight">
                Recently Added Solar Tools
              </h2>
            </div>
            <Link
              to="/tools?sort=recent"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#14532D] dark:text-[#34D399] hover:text-[#059669]"
            >
              Sort by Recent
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {recentlyAddedTools.map((tool) => (
              <ToolCard
                key={`recent-${tool.slug}`}
                tool={tool}
                bookmarked={isBookmarked(tool.slug)}
                onToggleBookmark={onToggleBookmark}
                countryCode={passCountryCode}
              />
            ))}
          </div>
        </section>
      )}

      {/* 300x250 Medium Rectangle Banner before Homepage FAQs */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <Adsterra300x250 />
      </div>

      {/* HOMEPAGE FAQ ACCORDION */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <FaqAccordion items={HOME_FAQS} heading="Frequently Asked Questions About RajSolarBox" />
      </div>
    </div>
  );
}
