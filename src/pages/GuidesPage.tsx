import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, ArrowRight, BookOpen, Clock, Search, X } from 'lucide-react';
import { GUIDE_CATEGORIES, SOLAR_GUIDES } from '../data/guides';
import { SITE_URL, useSeo } from '../utils/seo';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { AdsterraNativeBanner } from '../components/ads';

type GuideCategoryFilter = (typeof GUIDE_CATEGORIES)[number];

export function GuidesPage() {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<GuideCategoryFilter>('All');

  useSeo({
    title: 'Solar Energy Guides & Educational Library (20 Guides) | RajSolarBox',
    description:
      'Read 20 practical educational guides on solar panels, system sizing, batteries, inverters, charge controllers, costs, ROI, net metering, maintenance and safety.',
    path: '/guides',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Solar Energy Guides & Educational Library',
        url: `${SITE_URL}/guides`,
        description:
          '20 practical, easy-to-follow solar energy guides designed to help homeowners, students, and businesses plan solar installations responsibly.',
        publisher: {
          '@type': 'Organization',
          name: 'RajToolBox Network',
          url: 'https://www.rajtoolbox.com/',
        },
        hasPart: SOLAR_GUIDES.map((g) => ({
          '@type': 'Article',
          headline: g.title,
          url: `${SITE_URL}/guides/${g.slug}`,
        })),
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Solar Guides', item: `${SITE_URL}/guides` },
        ],
      },
    ],
  });

  const filteredGuides = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SOLAR_GUIDES.filter((guide) => {
      if (selectedCategory !== 'All' && guide.category !== selectedCategory) return false;
      if (!q) return true;
      return [
        guide.title,
        guide.shortTitle,
        guide.category,
        guide.excerpt,
        ...guide.keyTakeaways,
      ]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [query, selectedCategory]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 sm:pt-8 space-y-7 animate-fade-up">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Solar Guides' }]} />

      {/* Guides Hero */}
      <section className="rounded-3xl bg-gradient-to-br from-[#073B5C] via-[#06528A] to-[#0878D1] p-6 sm:p-9 text-white shadow-xl border border-[#38BDF8]/25">
        <p className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.16em] text-[#FFC928] mb-2">
          <BookOpen className="w-3.5 h-3.5" />
          {SOLAR_GUIDES.length} Educational Guides
        </p>
        <h1 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight">
          Solar Energy Guides &amp; Planning Library
        </h1>
        <p className="mt-2.5 text-sm sm:text-base text-[#DCEEFF] max-w-2xl leading-relaxed">
          Clear, practical explanations of solar PV fundamentals, equipment selection, sizing math,
          installation safety, maintenance, and financial planning—linked directly to our
          interactive calculators.
        </p>

        <div className="relative mt-5 max-w-lg">
          <Search className="w-4.5 h-4.5 text-[#073B5C] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search guides (e.g., inverter, battery, ROI, net metering)..."
            aria-label="Search solar energy guides"
            className="w-full h-11 pl-11 pr-9 rounded-full bg-white text-[#102A43] placeholder:text-[#526B82] text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#FFC928]"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear guide search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#526B82] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </section>

      {/* Category Filter Tabs */}
      <div
        className="flex flex-wrap items-center gap-2"
        role="tablist"
        aria-label="Filter guides by category"
      >
        {GUIDE_CATEGORIES.map((category) => {
          const isActive = selectedCategory === category;
          const count =
            category === 'All'
              ? SOLAR_GUIDES.length
              : SOLAR_GUIDES.filter((g) => g.category === category).length;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelectedCategory(category)}
              className={`px-3.5 py-2 rounded-full text-xs sm:text-sm font-bold border transition-all cursor-pointer ${
                isActive
                  ? 'bg-gradient-to-r from-[#073B5C] to-[#0878D1] text-white border-[#0878D1] shadow-md'
                  : 'bg-white dark:bg-[#0D2038] text-[#102A43] dark:text-[#DCE9F5] border-[#D5E4F5] dark:border-[#1B3656] hover:border-[#0878D1]'
              }`}
            >
              {category}{' '}
              <span className={isActive ? 'text-[#FFC928]' : 'text-[#526B82] dark:text-[#8FB0CE]'}>
                ({count})
              </span>
            </button>
          );
        })}
      </div>

      <p className="text-xs font-semibold text-[#526B82] dark:text-[#8FB0CE] px-1">
        Showing {filteredGuides.length} of {SOLAR_GUIDES.length} solar guides
      </p>

      {/* Guides Grid */}
      {filteredGuides.length === 0 ? (
        <div className="rounded-2xl bg-white dark:bg-[#0D2038] border border-[#D5E4F5] dark:border-[#1B3656] p-12 text-center space-y-3">
          <p className="font-display text-lg font-bold text-[#102A43] dark:text-white">
            No matching guides found
          </p>
          <p className="text-sm text-[#526B82] dark:text-[#9CB8D4]">
            Try a different keyword or select &ldquo;All&rdquo; categories.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setSelectedCategory('All');
            }}
            className="inline-flex px-5 py-2.5 rounded-full bg-[#0878D1] text-white text-sm font-bold cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredGuides.map((guide, index) => (
            <article
              key={guide.slug}
              className="group flex flex-col rounded-2xl bg-white dark:bg-[#0D2038] border border-[#D5E4F5] dark:border-[#1B3656] p-5 shadow-[0_8px_24px_-12px_rgba(7,59,92,0.14)] hover:shadow-[0_16px_34px_-10px_rgba(8,120,209,0.22)] hover:border-[#0878D1]/60 hover:-translate-y-0.5 transition-all duration-200"
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#0878D1] dark:text-[#38BDF8]">
                  {guide.category}
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#526B82] dark:text-[#8FB0CE]">
                  <Clock className="w-3.5 h-3.5" />
                  {guide.readingTime}
                </span>
              </div>

              <h2 className="font-display text-lg font-extrabold text-[#102A43] dark:text-white leading-snug mb-2 group-hover:text-[#0878D1] dark:group-hover:text-[#FFC928] transition-colors">
                <Link to={`/guides/${guide.slug}`} className="focus:outline-none">
                  {index + 1 < 10 ? `0${index + 1}. ` : `${index + 1}. `}
                  {guide.title}
                </Link>
              </h2>

              <p className="text-sm text-[#526B82] dark:text-[#9CB8D4] leading-relaxed line-clamp-3 mb-4 flex-1">
                {guide.excerpt}
              </p>

              <div className="pt-3 border-t border-[#E6EEF7] dark:border-[#17304D] flex items-center justify-between gap-2">
                <span className="text-xs text-[#526B82] dark:text-[#8FB0CE]">
                  Updated {guide.updatedDate}
                </span>
                <Link
                  to={`/guides/${guide.slug}`}
                  className="inline-flex items-center gap-1 text-sm font-bold text-[#0878D1] dark:text-[#FFC928] group-hover:text-[#7C3AED] dark:group-hover:text-[#38BDF8] transition-colors whitespace-nowrap"
                >
                  Open Guide
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}

      <AdsterraNativeBanner />

      {/* Educational Disclaimer */}
      <section className="rounded-2xl bg-[#FFFBEB] dark:bg-[#1B1A12] border border-[#FDE68A] dark:border-[#6B5A1B] p-4 sm:p-5 flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 text-[#D97706] dark:text-[#FFC928] shrink-0 mt-0.5" />
        <p className="text-xs sm:text-sm text-[#78350F] dark:text-[#FDE68A]/90 leading-relaxed">
          <strong className="font-bold">Educational Notice:</strong> All guides on RajSolarBox are
          written for informational and preliminary planning purposes only. Local building codes,
          electrical standards, utility net-metering policies, subsidies, and solar equipment
          specifications vary by jurisdiction. Always verify final designs and compliance with a
          licensed solar installer or electrical engineer.
        </p>
      </section>
    </div>
  );
}
