import { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  Lightbulb,
} from 'lucide-react';
import { getGuideBySlug, SOLAR_GUIDES } from '../data/guides';
import { getPublishedTools } from '../data/tools';
import { SolarToolDefinition } from '../types';
import { SITE_URL, useSeo } from '../utils/seo';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ToolCard } from '../components/ToolCard';
import { NotFoundPage } from './NotFoundPage';
import {
  Adsterra160x600,
  Adsterra300x250,
  AdsterraNativeBanner,
} from '../components/ads';

interface GuideDetailPageProps {
  isBookmarked: (slug: string) => boolean;
  onToggleBookmark: (slug: string) => void;
}

export function GuideDetailPage({
  isBookmarked,
  onToggleBookmark,
}: GuideDetailPageProps) {
  const { slug } = useParams<{ slug: string }>();
  const guide = slug ? getGuideBySlug(slug) : undefined;

  useSeo({
    title: guide ? guide.metaTitle : 'Guide Not Found | RajSolarBox',
    description:
      guide?.metaDescription ||
      'Explore practical solar energy educational guides on RajSolarBox.',
    path: guide ? `/guides/${guide.slug}` : '/guides',
    type: guide ? 'article' : 'website',
    jsonLd: guide
      ? [
          {
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: guide.title,
            description: guide.metaDescription,
            articleSection: guide.category,
            author: {
              '@type': 'Person',
              name: 'Raj Singh Sengar',
              url: `${SITE_URL}/about-founder`,
            },
            publisher: {
              '@type': 'Organization',
              name: 'RajSolarBox',
              url: `${SITE_URL}/`,
              parentOrganization: {
                '@type': 'Organization',
                name: 'RajToolBox Network',
                url: 'https://www.rajtoolbox.com/',
              },
            },
            mainEntityOfPage: {
              '@type': 'WebPage',
              '@id': `${SITE_URL}/guides/${guide.slug}`,
            },
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
              { '@type': 'ListItem', position: 2, name: 'Guides', item: `${SITE_URL}/guides` },
              {
                '@type': 'ListItem',
                position: 3,
                name: guide.title,
                item: `${SITE_URL}/guides/${guide.slug}`,
              },
            ],
          },
        ]
      : undefined,
  });

  const relatedTools = useMemo(() => {
    if (!guide) return [];
    const allTools = getPublishedTools();
    return guide.relatedToolSlugs
      .map((s) => allTools.find((t) => t.slug === s))
      .filter((t): t is SolarToolDefinition => Boolean(t));
  }, [guide]);

  const relatedGuides = useMemo(() => {
    if (!guide) return [];
    const linked = guide.relatedGuideSlugs
      .map((s) => SOLAR_GUIDES.find((g) => g.slug === s))
      .filter((g): g is NonNullable<typeof g> => Boolean(g));
    if (linked.length >= 3) return linked;
    const extras = SOLAR_GUIDES.filter(
      (g) => g.slug !== guide.slug && !linked.some((l) => l.slug === g.slug)
    );
    return [...linked, ...extras].slice(0, 3);
  }, [guide]);

  if (!guide) {
    return <NotFoundPage />;
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
      <div className="xl:grid xl:grid-cols-[minmax(0,1fr)_180px] xl:gap-8 xl:items-start">
        <article className="min-w-0 space-y-8 animate-fade-up">
          <div className="space-y-4">
            <Breadcrumbs
              items={[
                { label: 'Home', to: '/' },
                { label: 'Guides', to: '/guides' },
                { label: guide.shortTitle },
              ]}
            />

            {/* Article Header */}
            <header className="rounded-3xl bg-gradient-to-br from-[#073B5C] via-[#06528A] to-[#0878D1] p-6 sm:p-9 text-white shadow-xl border border-[#38BDF8]/25 space-y-4">
              <div className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-wider text-[#FFC928]">
                <span className="inline-flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5" />
                  {guide.category}
                </span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 text-[#DCEEFF] normal-case font-semibold">
                  <Clock className="w-3.5 h-3.5" />
                  {guide.readingTime}
                </span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 text-[#DCEEFF] normal-case font-semibold">
                  <Calendar className="w-3.5 h-3.5" />
                  Updated {guide.updatedDate}
                </span>
              </div>

              <h1 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                {guide.title}
              </h1>

              <p className="text-sm sm:text-base text-[#DCEEFF] leading-relaxed max-w-3xl">
                {guide.excerpt}
              </p>

              <p className="text-xs text-[#BFD9F2] pt-1">
                Published by{' '}
                <Link
                  to="/about-founder"
                  className="font-bold text-[#FFC928] hover:underline underline-offset-2"
                >
                  Raj Singh Sengar
                </Link>{' '}
                · RajSolarBox (RajToolBox Network)
              </p>
            </header>
          </div>

          {/* Key Takeaways */}
          <section
            aria-labelledby="takeaways-heading"
            className="rounded-2xl bg-[#F3F7FF] dark:bg-[#0A1A2E] border border-[#0878D1]/30 p-5 sm:p-6 space-y-3"
          >
            <h2
              id="takeaways-heading"
              className="flex items-center gap-2 font-display text-base sm:text-lg font-extrabold text-[#073B5C] dark:text-[#38BDF8]"
            >
              <Lightbulb className="w-5 h-5 text-[#FFC928]" />
              Key Takeaways
            </h2>
            <ul className="space-y-2 text-sm sm:text-[15px] text-[#102A43] dark:text-[#DCE9F5]">
              {guide.keyTakeaways.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#16A765] shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Guide Body Sections */}
          <div className="bg-white dark:bg-[#0D2038] rounded-3xl border border-[#D5E4F5] dark:border-[#1B3656] p-6 sm:p-9 space-y-8 shadow-sm">
            {guide.sections.map((section) => (
              <section key={section.heading} className="space-y-3.5">
                <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#102A43] dark:text-white tracking-tight">
                  {section.heading}
                </h2>
                {section.paragraphs.map((para) => (
                  <p
                    key={para}
                    className="text-sm sm:text-[15.5px] text-[#334E68] dark:text-[#CBDCEE] leading-relaxed"
                  >
                    {para}
                  </p>
                ))}
                {section.bullets && section.bullets.length > 0 && (
                  <ul className="list-disc pl-6 space-y-1.5 text-sm sm:text-[15px] text-[#334E68] dark:text-[#CBDCEE] leading-relaxed">
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}
                {section.table && (
                  <div className="overflow-x-auto rounded-2xl border border-[#D5E4F5] dark:border-[#1B3656] mt-2">
                    <table className="w-full text-left text-sm min-w-[460px]">
                      <thead className="bg-[#F3F7FF] dark:bg-[#0A1A2E] text-xs font-bold uppercase tracking-wider text-[#073B5C] dark:text-[#38BDF8]">
                        <tr>
                          {section.table.headers.map((header) => (
                            <th key={header} className="px-4 py-3 whitespace-nowrap">
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#D5E4F5] dark:divide-[#1B3656]">
                        {section.table.rows.map((row, rIdx) => (
                          <tr key={rIdx} className="hover:bg-[#F8FBFF] dark:hover:bg-[#112844]">
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={`px-4 py-3 ${
                                  cIdx === 0
                                    ? 'font-semibold text-[#102A43] dark:text-white'
                                    : 'text-[#526B82] dark:text-[#9CB8D4]'
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            ))}
          </div>

          {/* Disclaimer */}
          <section className="rounded-2xl bg-[#FFFBEB] dark:bg-[#1B1A12] border border-[#FDE68A] dark:border-[#6B5A1B] p-4 sm:p-5 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-[#D97706] dark:text-[#FFC928] shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm text-[#78350F] dark:text-[#FDE68A]/90 leading-relaxed">
              <strong className="font-bold">Educational Estimate Disclaimer:</strong> This guide is
              provided for general education and preliminary planning only. Solar performance,
              equipment pricing, safety clearances, net-metering rules, and subsidy terms vary by
              region and utility. Confirm final engineering designs with a licensed solar installer.
            </p>
          </section>

          <div className="flex justify-center">
            <Adsterra300x250 />
          </div>

          {/* Linked Interactive Calculators */}
          {relatedTools.length > 0 && (
            <section aria-labelledby="guide-tools-heading" className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <h2
                  id="guide-tools-heading"
                  className="font-display text-xl sm:text-2xl font-extrabold text-[#102A43] dark:text-white"
                >
                  Interactive Calculators for This Topic
                </h2>
                <Link
                  to="/tools"
                  className="text-xs sm:text-sm font-bold text-[#7C3AED] hover:text-[#0878D1] dark:text-[#A78BFA] whitespace-nowrap"
                >
                  All Tools →
                </Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {relatedTools.map((tool) => (
                  <ToolCard
                    key={tool.slug}
                    tool={tool}
                    bookmarked={isBookmarked(tool.slug)}
                    onToggleBookmark={onToggleBookmark}
                  />
                ))}
              </div>
            </section>
          )}

          <AdsterraNativeBanner />

          {/* Related Guides */}
          <section aria-labelledby="related-guides-heading" className="space-y-4 pt-2">
            <div className="flex items-center justify-between gap-3">
              <h2
                id="related-guides-heading"
                className="font-display text-xl sm:text-2xl font-extrabold text-[#102A43] dark:text-white"
              >
                Related Solar Guides
              </h2>
              <Link
                to="/guides"
                className="text-xs sm:text-sm font-bold text-[#0878D1] dark:text-[#FFC928] whitespace-nowrap"
              >
                All {SOLAR_GUIDES.length} Guides →
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {relatedGuides.map((rel) => (
                <Link
                  key={rel.slug}
                  to={`/guides/${rel.slug}`}
                  className="group flex flex-col rounded-2xl bg-white dark:bg-[#0D2038] border border-[#D5E4F5] dark:border-[#1B3656] p-5 hover:border-[#0878D1]/60 hover:-translate-y-0.5 transition-all"
                >
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#0878D1] dark:text-[#38BDF8] mb-1.5">
                    {rel.category}
                  </span>
                  <h3 className="font-display text-base font-bold text-[#102A43] dark:text-white leading-snug mb-2 group-hover:text-[#0878D1] dark:group-hover:text-[#FFC928] transition-colors">
                    {rel.title}
                  </h3>
                  <p className="text-xs text-[#526B82] dark:text-[#9CB8D4] line-clamp-2 flex-1 mb-3">
                    {rel.excerpt}
                  </p>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#7C3AED] dark:text-[#A78BFA]">
                    Read Guide
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </section>

          <div className="pt-2">
            <Link
              to="/guides"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#073B5C] dark:text-[#38BDF8] hover:text-[#0878D1]"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to All Solar Guides
            </Link>
          </div>
        </article>

        {/* Desktop Sidebar Ad */}
        <div className="hidden xl:block sticky top-24">
          <Adsterra160x600 className="!flex" />
        </div>
      </div>
    </div>
  );
}
