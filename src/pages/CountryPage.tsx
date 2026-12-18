import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Check, Globe2, Info, Zap } from 'lucide-react';
import { COUNTRIES, getCountryBySlug } from '../data/countries';
import { getToolsByCountry, TOOL_CATEGORIES } from '../data/tools';
import { CountryCode, ToolCategory } from '../types';
import { ToolCard } from '../components/ToolCard';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { NotFoundPage } from './NotFoundPage';
import { SITE_URL, useSeo } from '../utils/seo';
import { Adsterra160x600, Adsterra320x50, AdsterraNativeBanner } from '../components/ads';

interface CountryPageProps {
  isBookmarked: (slug: string) => boolean;
  onToggleBookmark: (slug: string) => void;
  preferredCountry: CountryCode | 'all';
  onSelectAndRememberCountry: (country: CountryCode | 'all') => void;
}

export function CountryPage({
  isBookmarked,
  onToggleBookmark,
  preferredCountry,
  onSelectAndRememberCountry,
}: CountryPageProps) {
  const { slug } = useParams<{ slug: string }>();
  const country = slug ? getCountryBySlug(slug) : undefined;
  const [selectedCategory, setSelectedCategory] = useState<ToolCategory | 'All'>('All');

  const countryTools = useMemo(
    () => (country ? getToolsByCountry(country.code) : []),
    [country]
  );

  useSeo({
    title: country
      ? `${country.name} Solar Energy Calculators (${country.currency}) | RajSolarBox`
      : 'Country Solar Calculators | RajSolarBox',
    description: country
      ? `${country.overview} Use all ${countryTools.length} free solar calculators with ${country.currency} (${country.currencySymbol.trim()}) formatting.`
      : 'Country solar calculators on RajSolarBox.',
    path: country ? `/country/${country.slug}` : '/tools',
    jsonLd: country
      ? [
          {
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: `${country.name} Solar Energy Calculators`,
            url: `${SITE_URL}/country/${country.slug}`,
            description: country.overview,
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
              { '@type': 'ListItem', position: 2, name: country.name, item: `${SITE_URL}/country/${country.slug}` },
            ],
          },
        ]
      : undefined,
  });

  if (!country) {
    return <NotFoundPage />;
  }

  const isPreferred = preferredCountry === country.code;

  const visibleTools =
    selectedCategory === 'All'
      ? countryTools
      : countryTools.filter((tool) => tool.category === selectedCategory);

  const featuredTools = country.featuredSlugs
    .map((s) => countryTools.find((t) => t.slug === s))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <div className="xl:grid xl:grid-cols-[minmax(0,1fr)_180px] xl:gap-8 xl:items-start">
        <div className="min-w-0 space-y-10">
          <div>
            <Breadcrumbs
              items={[
                { label: 'Home', to: '/' },
                { label: 'Countries', to: '/#countries' },
                { label: country.name },
              ]}
            />

            {/* Country Header Banner */}
            <div className="bg-white dark:bg-[#112218] rounded-2xl border border-[#DCE8D8] dark:border-[#1E3A2A] p-6 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <span className="text-4xl leading-none" aria-hidden="true">
                      {country.flag}
                    </span>
                    <div>
                      <p className="text-xs font-bold tracking-wider uppercase text-[#059669] dark:text-[#34D399]">
                        REGIONAL SOLAR PLANNING HUB
                      </p>
                      <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#193326] dark:text-[#EFF7F1] tracking-tight">
                        Solar Calculators for {country.name}
                      </h1>
                    </div>
                  </div>
                  <p className="text-sm sm:text-base text-[#64756E] dark:text-[#97B09F] leading-relaxed max-w-2xl pt-1">
                    {country.overview}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectAndRememberCountry(isPreferred ? 'all' : country.code)}
                  className={`self-start inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isPreferred
                      ? 'bg-[#14532D] border-[#14532D] text-white'
                      : 'bg-[#F5FAF5] dark:bg-[#0B1710] border-[#DCE8D8] dark:border-[#1E3A2A] text-[#193326] dark:text-[#EFF7F1] hover:border-[#059669]'
                  }`}
                >
                  {isPreferred ? <Check className="w-4 h-4" /> : <Globe2 className="w-4 h-4 text-[#059669]" />}
                  {isPreferred ? 'Saved as My Country' : `Set ${country.shortName} as Preferred`}
                </button>
              </div>

              {/* Technical & Currency Specs Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 pt-2">
                <div className="rounded-xl bg-[#F5FAF5] dark:bg-[#0B1710] border border-[#DCE8D8] dark:border-[#1E3A2A] p-3.5">
                  <p className="text-xs text-[#64756E] dark:text-[#97B09F]">Currency</p>
                  <p className="text-sm font-bold text-[#193326] dark:text-[#EFF7F1]">
                    {country.currency} ({country.currencySymbol.trim()})
                  </p>
                </div>
                <div className="rounded-xl bg-[#F5FAF5] dark:bg-[#0B1710] border border-[#DCE8D8] dark:border-[#1E3A2A] p-3.5">
                  <p className="text-xs text-[#64756E] dark:text-[#97B09F]">Grid Voltage &amp; Hz</p>
                  <p className="text-sm font-bold text-[#193326] dark:text-[#EFF7F1]">
                    {country.gridFrequency} &middot; {country.gridVoltage.split(' ')[0]}
                  </p>
                </div>
                <div className="rounded-xl bg-[#F5FAF5] dark:bg-[#0B1710] border border-[#DCE8D8] dark:border-[#1E3A2A] p-3.5">
                  <p className="text-xs text-[#64756E] dark:text-[#97B09F]">Units Focus</p>
                  <p className="text-sm font-bold text-[#193326] dark:text-[#EFF7F1]">{country.unitSystem}</p>
                </div>
                <div className="rounded-xl bg-[#F5FAF5] dark:bg-[#0B1710] border border-[#DCE8D8] dark:border-[#1E3A2A] p-3.5">
                  <p className="text-xs text-[#64756E] dark:text-[#97B09F]">Typical Sun Hours</p>
                  <p className="text-sm font-bold text-[#193326] dark:text-[#EFF7F1]">
                    {country.typicalSunHoursHint}
                  </p>
                </div>
              </div>

              <div className="rounded-xl bg-[#F5FAF5]/70 dark:bg-[#0F1F16] border border-[#DCE8D8] dark:border-[#1E3A2A] p-4 space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#14532D] dark:text-[#34D399]">
                  <Info className="w-4 h-4 shrink-0" />
                  <span>{country.name} Planning Notes</span>
                </div>
                <ul className="space-y-1 text-xs sm:text-sm text-[#64756E] dark:text-[#97B09F] list-disc pl-5">
                  {country.planningNotes.map((note) => (
                    <li key={note}>{note}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <Adsterra320x50 />

          {/* Recommended First Tools for this Country */}
          {featuredTools.length > 0 && (
            <section className="space-y-4">
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-[#EAB308]" />
                <h2 className="text-xl sm:text-2xl font-bold text-[#193326] dark:text-[#EFF7F1] tracking-tight">
                  Top Recommended Tools for {country.shortName}
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {featuredTools.map((tool) => (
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

          {/* All Country Tools with Category Filter */}
          <section className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="text-xs font-bold tracking-wider uppercase text-[#059669] dark:text-[#34D399] mb-1">
                  {visibleTools.length} PUBLISHED TOOLS AVAILABLE
                </p>
                <h2 className="text-xl sm:text-2xl font-bold text-[#193326] dark:text-[#EFF7F1] tracking-tight">
                  All Solar Tools Configured for {country.name}
                </h2>
              </div>

              <select
                aria-label="Filter country tools by category"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value as ToolCategory | 'All')}
                className="px-3.5 py-2 rounded-xl bg-white dark:bg-[#112218] border border-[#DCE8D8] dark:border-[#1E3A2A] text-sm text-[#193326] dark:text-[#EFF7F1] focus:outline-none focus:border-[#059669]"
              >
                <option value="All">All Categories ({countryTools.length})</option>
                {TOOL_CATEGORIES.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.label}
                  </option>
                ))}
              </select>
            </div>

            {visibleTools.length === 0 ? (
              <div className="bg-white dark:bg-[#112218] rounded-2xl border border-[#DCE8D8] dark:border-[#1E3A2A] p-8 text-center space-y-3">
                <p className="text-sm font-semibold text-[#193326] dark:text-[#EFF7F1]">
                  No tools in {selectedCategory} for {country.name}.
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedCategory('All')}
                  className="px-4 py-2 rounded-xl bg-[#14532D] text-white text-xs font-semibold cursor-pointer"
                >
                  Show All {country.shortName} Tools
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {visibleTools.map((tool) => (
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

          <AdsterraNativeBanner />

          {/* Switch Country Links */}
          <section className="bg-white dark:bg-[#112218] rounded-2xl border border-[#DCE8D8] dark:border-[#1E3A2A] p-6 space-y-4">
            <h2 className="text-lg font-bold text-[#193326] dark:text-[#EFF7F1]">
              Switch to Another Country Hub
            </h2>
            <div className="flex flex-wrap gap-2">
              {COUNTRIES.filter((c) => c.code !== country.code).map((other) => (
                <Link
                  key={other.slug}
                  to={`/country/${other.slug}`}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#F5FAF5] dark:bg-[#0B1710] border border-[#DCE8D8] dark:border-[#1E3A2A] text-xs font-semibold text-[#193326] dark:text-[#EFF7F1] hover:border-[#059669] transition-colors"
                >
                  <span aria-hidden="true">{other.flag}</span>
                  <span>{other.name}</span>
                  <ArrowRight className="w-3 h-3 text-[#059669]" />
                </Link>
              ))}
            </div>
          </section>
        </div>

        {/* Desktop Right Sidebar — 160x600 Skyscraper Banner */}
        <div className="hidden xl:block sticky top-24">
          <Adsterra160x600 className="!flex" />
        </div>
      </div>
    </div>
  );
}
