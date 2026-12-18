import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { getCategoryBySlug, getToolsByCategory, TOOL_CATEGORIES } from '../data/tools';
import { COUNTRIES } from '../data/countries';
import { CountryCode } from '../types';
import { ToolCard } from '../components/ToolCard';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { NotFoundPage } from './NotFoundPage';
import { SITE_URL, useSeo } from '../utils/seo';
import { Adsterra160x600, Adsterra320x50, AdsterraNativeBanner } from '../components/ads';

interface CategoryPageProps {
  isBookmarked: (slug: string) => boolean;
  onToggleBookmark: (slug: string) => void;
  preferredCountry: CountryCode | 'all';
}

export function CategoryPage({
  isBookmarked,
  onToggleBookmark,
  preferredCountry,
}: CategoryPageProps) {
  const { slug } = useParams<{ slug: string }>();
  const category = slug ? getCategoryBySlug(slug) : undefined;
  const [countryFilter, setCountryFilter] = useState<CountryCode | 'all'>(preferredCountry);

  const tools = useMemo(
    () => (category ? getToolsByCategory(category.id) : []),
    [category]
  );

  const visibleTools = useMemo(() => {
    if (countryFilter === 'all') return tools;
    return tools.filter((t) => t.countries.includes(countryFilter));
  }, [tools, countryFilter]);

  useSeo({
    title: category
      ? `${category.label} – Free Solar Tools | RajSolarBox`
      : 'Solar Tool Category | RajSolarBox',
    description: category
      ? `${category.description} Browse free ${category.label.toLowerCase()} on RajSolarBox.`
      : 'Solar tool categories on RajSolarBox.',
    path: category ? `/category/${category.slug}` : '/tools',
    jsonLd: category
      ? [
          {
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: category.label,
            url: `${SITE_URL}/category/${category.slug}`,
            description: category.description,
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
              { '@type': 'ListItem', position: 2, name: 'Solar Tools', item: `${SITE_URL}/tools` },
              {
                '@type': 'ListItem',
                position: 3,
                name: category.label,
                item: `${SITE_URL}/category/${category.slug}`,
              },
            ],
          },
        ]
      : undefined,
  });

  if (!category) {
    return <NotFoundPage />;
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <div className="xl:grid xl:grid-cols-[minmax(0,1fr)_180px] xl:gap-8 xl:items-start">
        <div className="min-w-0 space-y-8">
          <div>
            <Breadcrumbs
              items={[
                { label: 'Home', to: '/' },
                { label: 'Solar Tools', to: '/tools' },
                { label: category.label },
              ]}
            />

            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="max-w-2xl">
                <p className="text-xs font-bold tracking-wider uppercase text-[#059669] dark:text-[#34D399] mb-2">
                  SOLAR CATEGORY &middot; {tools.length} {tools.length === 1 ? 'TOOL' : 'TOOLS'}
                </p>
                <h1 className="text-3xl sm:text-4xl font-extrabold text-[#193326] dark:text-[#EFF7F1] tracking-tight mb-3">
                  {category.label}
                </h1>
                <p className="text-[#64756E] dark:text-[#97B09F] text-base leading-relaxed">
                  {category.description}
                </p>
              </div>

              <select
                aria-label="Filter category tools by country"
                value={countryFilter}
                onChange={(e) => setCountryFilter(e.target.value as CountryCode | 'all')}
                className="px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#112218] border border-[#DCE8D8] dark:border-[#1E3A2A] text-sm text-[#193326] dark:text-[#EFF7F1] focus:outline-none focus:border-[#059669]"
              >
                <option value="all">All Countries (10)</option>
                {COUNTRIES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.flag} {c.name} ({c.currency})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <Adsterra320x50 />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {visibleTools.map((tool) => (
              <ToolCard
                key={tool.slug}
                tool={tool}
                bookmarked={isBookmarked(tool.slug)}
                onToggleBookmark={onToggleBookmark}
                countryCode={countryFilter !== 'all' ? countryFilter : undefined}
              />
            ))}
          </div>

          <AdsterraNativeBanner />

          {/* Other Categories */}
          <section className="bg-white dark:bg-[#112218] rounded-2xl border border-[#DCE8D8] dark:border-[#1E3A2A] p-6 space-y-4">
            <h2 className="text-lg font-bold text-[#193326] dark:text-[#EFF7F1]">
              Explore Other Solar Tool Categories
            </h2>
            <div className="flex flex-wrap gap-2">
              {TOOL_CATEGORIES.filter((c) => c.slug !== category.slug).map((other) => (
                <Link
                  key={other.slug}
                  to={`/category/${other.slug}`}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#F5FAF5] dark:bg-[#0B1710] border border-[#DCE8D8] dark:border-[#1E3A2A] text-xs font-semibold text-[#193326] dark:text-[#EFF7F1] hover:border-[#059669] transition-colors"
                >
                  <span>{other.label}</span>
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
