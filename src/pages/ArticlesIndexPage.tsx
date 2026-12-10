import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Search, X } from 'lucide-react';
import { ARTICLE_CATEGORIES, SOLAR_ARTICLES } from '../data/articles';
import { ArticleCategory } from '../types';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { useSeo } from '../utils/seo';
import { Adsterra320x50, AdsterraNativeBanner } from '../components/ads';

export function ArticlesIndexPage() {
  const [category, setCategory] = useState<ArticleCategory | 'All'>('All');
  const [query, setQuery] = useState('');

  useSeo({
    title: 'Solar Energy Guides & Articles (30 Original Guides) | RajSolarBox',
    description:
      'Explore 30 practical solar energy guides covering how solar panels work, sizing, costs in India, ROI, battery backups, inverters, tilt angles and maintenance.',
    path: '/articles',
  });

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SOLAR_ARTICLES.filter((article) => {
      const catOk = category === 'All' || article.category === category;
      const textOk =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q);
      return catOk && textOk;
    });
  }, [category, query]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Solar Articles' }]} />

      <div className="max-w-2xl mb-8">
        <p className="text-xs font-bold tracking-wider uppercase text-[#059669] dark:text-[#34D399] mb-2">
          SOLAR KNOWLEDGE HUB
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#172B20] dark:text-[#EFF7F1] tracking-tight mb-3">
          30 Practical Solar Energy Guides
        </h1>
        <p className="text-[#647568] dark:text-[#97B09F] text-base leading-relaxed">
          Clear, jargon-free articles with practical worked examples and direct links to our free
          solar calculators—written for homeowners, students and small business owners.
        </p>
      </div>

      <Adsterra320x50 className="mb-6" />

      {/* Filter Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#059669] absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search solar guides..."
            aria-label="Search solar guides"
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
          {ARTICLE_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategory(cat.id)}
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

      {filtered.length === 0 ? (
        <div className="bg-white dark:bg-[#112218] rounded-2xl border border-[#DCE9DE] dark:border-[#1E3A2A] p-12 text-center">
          <p className="text-base font-semibold text-[#172B20] dark:text-[#EFF7F1] mb-2">
            No articles matched &ldquo;{query}&rdquo;
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setCategory('All');
            }}
            className="mt-2 px-5 py-2.5 rounded-xl bg-[#14532D] text-white text-sm font-semibold hover:bg-[#059669] transition-colors cursor-pointer"
          >
            View All 30 Guides
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((article) => (
            <Link
              key={article.slug}
              to={`/articles/${article.slug}`}
              className="group bg-white dark:bg-[#112218] rounded-2xl border border-[#DCE9DE] dark:border-[#1E3A2A] overflow-hidden shadow-xs hover:shadow-md hover:border-[#059669]/50 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[16/10] overflow-hidden bg-[#14532D]/10">
                  <img
                    src={article.heroImage}
                    alt={article.heroAlt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-300"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2 text-xs text-[#647568] dark:text-[#97B09F] mb-2">
                    <span className="font-semibold text-[#059669] dark:text-[#34D399]">
                      {article.category}
                    </span>
                    <span aria-hidden="true">&middot;</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h2 className="text-base font-bold text-[#172B20] dark:text-[#EFF7F1] group-hover:text-[#14532D] dark:group-hover:text-[#34D399] transition-colors leading-snug mb-2">
                    {article.title}
                  </h2>
                  <p className="text-sm text-[#647568] dark:text-[#97B09F] line-clamp-2 leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>
              </div>
              <div className="px-5 pb-4 pt-3 border-t border-[#DCE9DE]/70 dark:border-[#1E3A2A] flex items-center justify-between text-xs font-semibold text-[#14532D] dark:text-[#34D399]">
                <span className="inline-flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5" />
                  Read Article
                </span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      )}

      <div className="mt-10">
        <AdsterraNativeBanner />
      </div>
    </div>
  );
}
