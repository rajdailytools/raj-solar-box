import { useEffect, useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Calculator, CheckCircle2 } from 'lucide-react';
import { getArticleBySlug, SOLAR_ARTICLES } from '../data/articles';
import { SOLAR_TOOLS } from '../data/tools';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { FaqAccordion } from '../components/FaqAccordion';
import { SITE_URL, useSeo } from '../utils/seo';
import { NotFoundPage } from './NotFoundPage';
import {
  Adsterra160x600,
  Adsterra300x250,
  Adsterra320x50,
  AdsterraNativeBanner,
} from '../components/ads';

export function ArticleDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const article = slug ? getArticleBySlug(slug) : undefined;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [slug]);

  useSeo({
    title: article ? article.metaTitle : 'Article Not Found | RajSolarBox',
    description: article
      ? article.metaDescription
      : 'The solar guide you requested could not be found on RajSolarBox.',
    path: article ? `/articles/${article.slug}` : '/articles',
    type: article ? 'article' : 'website',
    jsonLd: article
      ? [
          {
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: article.title,
            description: article.metaDescription,
            author: { '@type': 'Person', name: 'Raj Singh Sengar' },
            publisher: { '@type': 'Organization', name: 'RajSolarBox (RajToolBox Network)' },
            mainEntityOfPage: `${SITE_URL}/articles/${article.slug}`,
          },
          {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: article.faqs.map((f) => ({
              '@type': 'Question',
              name: f.question,
              acceptedAnswer: { '@type': 'Answer', text: f.answer },
            })),
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
              { '@type': 'ListItem', position: 2, name: 'Articles', item: `${SITE_URL}/articles` },
              {
                '@type': 'ListItem',
                position: 3,
                name: article.title,
                item: `${SITE_URL}/articles/${article.slug}`,
              },
            ],
          },
        ]
      : undefined,
  });

  const relatedTools = useMemo(() => {
    if (!article) return [];
    return article.relatedToolSlugs
      .map((s) => SOLAR_TOOLS.find((t) => t.slug === s))
      .filter((t): t is NonNullable<typeof t> => Boolean(t));
  }, [article]);

  const relatedArticles = useMemo(() => {
    if (!article) return [];
    const sameCategory = SOLAR_ARTICLES.filter(
      (a) => a.category === article.category && a.slug !== article.slug
    );
    const others = SOLAR_ARTICLES.filter(
      (a) => a.category !== article.category && a.slug !== article.slug
    );
    return [...sameCategory, ...others].slice(0, 3);
  }, [article]);

  if (!article) {
    return <NotFoundPage />;
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_180px] lg:gap-8 lg:items-start">
        <article className="min-w-0 space-y-10">
          <div>
            <Breadcrumbs
              items={[
                { label: 'Home', to: '/' },
                { label: 'Solar Articles', to: '/articles' },
                { label: article.title },
              ]}
            />

            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-[#647568] dark:text-[#97B09F] mb-3">
              <span className="font-semibold text-[#059669] dark:text-[#34D399]">
                {article.category}
              </span>
              <span aria-hidden="true">&middot;</span>
              <span>{article.readTime}</span>
              <span aria-hidden="true">&middot;</span>
              <span>Reviewed {article.reviewedDate}</span>
              <span aria-hidden="true">&middot;</span>
              <span>By Raj Singh Sengar</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#172B20] dark:text-[#EFF7F1] tracking-tight leading-tight mb-4 [text-wrap:balance]">
              {article.title}
            </h1>

            <p className="text-base sm:text-lg text-[#647568] dark:text-[#97B09F] leading-relaxed mb-6">
              {article.intro}
            </p>

            <div className="rounded-2xl overflow-hidden border border-[#DCE9DE] dark:border-[#1E3A2A] aspect-[16/9] bg-[#14532D]/10">
              <img
                src={article.heroImage}
                alt={article.heroAlt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Mobile-only 320x50 Banner below article intro */}
            <Adsterra320x50 className="mt-6 mb-0" />
          </div>

          {/* Article Body Sections */}
          <div className="bg-white dark:bg-[#112218] rounded-2xl border border-[#DCE9DE] dark:border-[#1E3A2A] p-6 sm:p-8 space-y-8">
            {article.sections.map((section, sectionIndex) => (
              <div key={section.heading} className="space-y-8">
                <section className="space-y-4">
                  <h2 className="text-xl sm:text-2xl font-bold text-[#172B20] dark:text-[#EFF7F1] tracking-tight">
                    {section.heading}
                  </h2>

            {section.paragraphs.map((para) => (
              <p
                key={para}
                className="text-[15px] sm:text-base text-[#172B20]/85 dark:text-[#DCE9DE] leading-relaxed"
              >
                {para}
              </p>
            ))}

            {section.subheadings &&
              section.subheadings.map((sub) => (
                <div key={sub.title} className="space-y-2 pt-1">
                  <h3 className="text-lg font-bold text-[#14532D] dark:text-[#34D399]">
                    {sub.title}
                  </h3>
                  {sub.paragraphs.map((p) => (
                    <p
                      key={p}
                      className="text-[15px] sm:text-base text-[#172B20]/85 dark:text-[#DCE9DE] leading-relaxed"
                    >
                      {p}
                    </p>
                  ))}
                </div>
              ))}

            {section.bullets && (
              <ul className="space-y-2.5 pt-1">
                {section.bullets.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-[15px] text-[#172B20]/85 dark:text-[#DCE9DE] leading-relaxed"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}

            {section.table && (
              <div className="overflow-x-auto rounded-xl border border-[#DCE9DE] dark:border-[#1E3A2A]">
                <table className="w-full text-left text-sm min-w-[520px]">
                  <thead className="bg-[#F5FAF5] dark:bg-[#0F1F16] text-xs font-bold uppercase tracking-wider text-[#14532D] dark:text-[#34D399]">
                    <tr>
                      {section.table.headers.map((header) => (
                        <th key={header} className="px-4 py-3">
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#DCE9DE] dark:divide-[#1E3A2A]">
                    {section.table.rows.map((row, idx) => (
                      <tr key={idx} className="hover:bg-[#F5FAF5]/60 dark:hover:bg-[#173022]/40">
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className={`px-4 py-3 ${
                              cIdx === 0
                                ? 'font-semibold text-[#172B20] dark:text-[#EFF7F1]'
                                : 'text-[#647568] dark:text-[#97B09F]'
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

                {/* 300x250 Medium Rectangle Banner after the first major article section */}
                {sectionIndex === 0 && <Adsterra300x250 className="my-2" />}
              </div>
            ))}

        {/* Practical Example Box */}
        <section className="rounded-xl bg-[#F5FAF5] dark:bg-[#0F1F16] border border-[#DCE9DE] dark:border-[#1E3A2A] p-5 space-y-2.5">
          <h2 className="text-base sm:text-lg font-bold text-[#14532D] dark:text-[#34D399]">
            {article.practicalExample.title}
          </h2>
          <ul className="space-y-1.5 text-sm text-[#172B20]/90 dark:text-[#DCE9DE] leading-relaxed">
            {article.practicalExample.details.map((line) => (
              <li key={line} className="flex items-start gap-2">
                <span className="text-[#EAB308] font-bold">&bull;</span>
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Internal Links to Relevant Calculators */}
      {relatedTools.length > 0 && (
        <section className="bg-gradient-to-br from-[#14532D] to-[#059669] rounded-2xl p-6 sm:p-7 text-white space-y-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#FDE047]">
            <Calculator className="w-4 h-4" />
            <span>Try Related RajSolarBox Calculators</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {relatedTools.map((tool) => (
              <Link
                key={tool.slug}
                to={`/tools/${tool.slug}`}
                className="bg-white/12 hover:bg-white/20 border border-white/15 rounded-xl p-4 flex flex-col justify-between gap-2 transition-colors"
              >
                <span className="text-sm font-bold leading-snug">{tool.name}</span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#FDE047]">
                  Open Tool <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Native Banner before FAQs and Related Articles */}
      <AdsterraNativeBanner />

      {/* Article FAQs */}
      <FaqAccordion items={article.faqs} heading="Frequently Asked Questions" />

      {/* More Solar Guides */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-[#172B20] dark:text-[#EFF7F1]">
            Continue Reading
          </h2>
          <Link
            to="/articles"
            className="text-sm font-semibold text-[#14532D] dark:text-[#34D399] hover:text-[#059669]"
          >
            All 30 Articles &rarr;
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {relatedArticles.map((rel) => (
            <Link
              key={rel.slug}
              to={`/articles/${rel.slug}`}
              className="bg-white dark:bg-[#112218] rounded-2xl border border-[#DCE9DE] dark:border-[#1E3A2A] p-5 hover:border-[#059669]/50 transition-colors flex flex-col justify-between gap-3"
            >
              <div>
                <p className="text-xs font-semibold text-[#059669] dark:text-[#34D399] mb-1">
                  {rel.category}
                </p>
                <h3 className="text-sm font-bold text-[#172B20] dark:text-[#EFF7F1] leading-snug">
                  {rel.title}
                </h3>
              </div>
              <span className="text-xs font-semibold text-[#14532D] dark:text-[#34D399]">
                Read Guide &rarr;
              </span>
            </Link>
          ))}
        </div>
      </section>
        </article>

        {/* Desktop Right Sidebar — 160x600 Skyscraper Banner */}
        <div className="hidden lg:block sticky top-24">
          <Adsterra160x600 />
        </div>
      </div>
    </div>
  );
}
