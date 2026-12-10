import { FormEvent, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Layers,
  Search,
  ShieldCheck,
  Smartphone,
  Sun,
  Zap,
} from 'lucide-react';
import { SOLAR_TOOLS, TOOL_CATEGORIES } from '../data/tools';
import { SOLAR_ARTICLES, SOLAR_IMAGES } from '../data/articles';
import { ToolCategory } from '../types';
import { ToolCard } from '../components/ToolCard';
import { FaqAccordion } from '../components/FaqAccordion';
import { SITE_URL, useSeo } from '../utils/seo';
import { Adsterra300x250, Adsterra320x50, AdsterraNativeBanner } from '../components/ads';

interface HomePageProps {
  isBookmarked: (slug: string) => boolean;
  onToggleBookmark: (slug: string) => void;
  bookmarksCount: number;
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
      'Yes. All 18 solar energy calculators and all 30 solar guides on RajSolarBox are 100% free with no account signup required. Every calculation runs privately right inside your browser.',
  },
  {
    question: 'How accurate are the solar estimates?',
    answer:
      'Our tools use standard photovoltaic engineering and financial formulas incorporating system efficiency, panel losses, depth of discharge and your own local electricity tariffs and equipment quotes. All figures are planning estimates; actual output depends on site shading, weather, roof angle and utility billing policies.',
  },
  {
    question: 'Can I enter my local currency and electricity tariff?',
    answer:
      'Yes. Every cost, savings, payback and ROI calculator lets you choose INR (₹), USD ($), EUR (€) or GBP (£) and enter your exact local electricity tariff and installer quotes.',
  },
  {
    question: 'Who built and maintains RajSolarBox?',
    answer:
      'RajSolarBox is part of the RajToolBox Network, founded by Raj Singh Sengar to make practical, fast, transparent online calculators accessible to homeowners, students and solar professionals.',
  },
];

export function HomePage({ isBookmarked, onToggleBookmark, bookmarksCount }: HomePageProps) {
  const [heroQuery, setHeroQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ToolCategory | 'All' | 'Saved'>('All');
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const navigate = useNavigate();

  useSeo({
    title: 'RajSolarBox – Solar Energy Calculators & Tools',
    description:
      'Free online solar energy calculators and tools to estimate solar system size, panel output, installation costs, battery backup, electricity savings and solar investment returns.',
    path: '/',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'RajSolarBox',
        url: `${SITE_URL}/`,
        description:
          'Free online solar energy calculators and tools to estimate solar system size, panel output, installation costs, battery backup, electricity savings and solar investment returns.',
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

  const featuredTools = useMemo(
    () =>
      FEATURED_SLUGS.map((slug) => SOLAR_TOOLS.find((t) => t.slug === slug)).filter(
        (t): t is NonNullable<typeof t> => Boolean(t)
      ),
    []
  );

  const liveMatches = useMemo(() => {
    const q = heroQuery.trim().toLowerCase();
    if (!q) return [];
    return SOLAR_TOOLS.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q)
    ).slice(0, 5);
  }, [heroQuery]);

  const filteredTools = useMemo(() => {
    if (selectedCategory === 'Saved') {
      return SOLAR_TOOLS.filter((t) => isBookmarked(t.slug));
    }
    if (selectedCategory === 'All') return SOLAR_TOOLS;
    return SOLAR_TOOLS.filter((t) => t.category === selectedCategory);
  }, [selectedCategory, isBookmarked]);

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

  return (
    <div className="space-y-16 sm:space-y-20">
      {/* HERO SECTION — Exact RajToolBox Centered Structure & Proportions */}
      <section className="pt-10 sm:pt-16 pb-4">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-xs sm:text-[13px] font-bold tracking-[0.16em] uppercase text-[#059669] dark:text-[#34D399] mb-4">
            CLIENT-SIDE SOLAR CALCULATORS
          </p>

          <h1 className="text-[2.35rem] sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight leading-[1.12] text-[#172B20] dark:text-[#EFF7F1] [text-wrap:balance] mb-5">
            Solar Energy{' '}
            <span className="block sm:inline solar-gradient-text">
              Calculators &amp; Tools.
            </span>
          </h1>

          <p className="text-base sm:text-lg text-[#647568] dark:text-[#97B09F] leading-relaxed max-w-2xl mx-auto mb-8">
            Calculate solar panel requirements, solar system capacity, electricity generation,
            installation costs, battery backup and potential savings with our free online solar
            tools.
          </p>

          {/* RajToolBox Pill Search Bar with Live Dropdown */}
          <div className="relative max-w-xl mx-auto mb-7">
            <form
              onSubmit={handleHeroSearch}
              className="flex items-center bg-white dark:bg-[#112218] rounded-full border border-[#DCE9DE] dark:border-[#1E3A2A] shadow-md shadow-[#14532D]/5 p-1.5 pl-4 focus-within:border-[#059669] transition-colors"
            >
              <Search className="w-5 h-5 text-[#059669] shrink-0 mr-2.5" />
              <input
                type="text"
                value={heroQuery}
                onChange={(e) => setHeroQuery(e.target.value)}
                placeholder="Search 18 free solar tools..."
                aria-label="Search solar tools"
                className="w-full bg-transparent text-sm sm:text-base text-[#172B20] dark:text-[#EFF7F1] placeholder:text-[#647568] dark:placeholder:text-[#86A391] focus:outline-none py-2"
              />
              <button
                type="submit"
                className="px-5 sm:px-6 py-2.5 rounded-full bg-[#14532D] hover:bg-[#059669] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Search
              </button>
            </form>

            {liveMatches.length > 0 && (
              <div className="absolute left-0 right-0 top-full mt-2 bg-white dark:bg-[#112218] rounded-2xl border border-[#DCE9DE] dark:border-[#1E3A2A] shadow-xl overflow-hidden text-left z-30">
                {liveMatches.map((tool) => (
                  <Link
                    key={tool.slug}
                    to={`/tools/${tool.slug}`}
                    className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-[#F5FAF5] dark:hover:bg-[#173022] transition-colors border-b last:border-b-0 border-[#DCE9DE]/60 dark:border-[#1E3A2A]"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#172B20] dark:text-[#EFF7F1] truncate">
                        {tool.name}
                      </p>
                      <p className="text-xs text-[#647568] dark:text-[#97B09F] truncate">
                        {tool.category}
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
            <a
              href="#all-solar-tools"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl bg-gradient-to-r from-[#14532D] to-[#059669] hover:from-[#166534] hover:to-[#047857] text-white font-semibold text-[15px] shadow-md shadow-[#14532D]/20 transition-all whitespace-nowrap"
            >
              Explore Solar Tools ({SOLAR_TOOLS.length})
              <ArrowRight className="w-4 h-4" />
            </a>
            <Link
              to="/tools/solar-savings-calculator"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl bg-white dark:bg-[#112218] hover:bg-[#F5FAF5] dark:hover:bg-[#173022] text-[#172B20] dark:text-[#EFF7F1] font-semibold text-[15px] border border-[#DCE9DE] dark:border-[#1E3A2A] shadow-xs transition-colors whitespace-nowrap"
            >
              Calculate Solar Savings
            </Link>
          </div>

          {/* Hairline Divider & 4-Item Trust Strip (Exact RajToolBox Hero Feature Grid) */}
          <div className="border-t border-[#DCE9DE] dark:border-[#1E3A2A] pt-7 pb-10">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-y-4 gap-x-4 max-w-3xl mx-auto text-sm font-medium text-[#172B20] dark:text-[#EFF7F1]">
              <div className="inline-flex items-center justify-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#059669] shrink-0" />
                <span>100% In-Browser</span>
              </div>
              <div className="inline-flex items-center justify-center gap-2">
                <Zap className="w-4 h-4 text-[#EAB308] shrink-0" />
                <span>Instant Estimates</span>
              </div>
              <div className="inline-flex items-center justify-center gap-2">
                <Smartphone className="w-4 h-4 text-[#14532D] dark:text-[#34D399] shrink-0" />
                <span>Mobile Optimized</span>
              </div>
              <div className="inline-flex items-center justify-center gap-2">
                <Layers className="w-4 h-4 text-[#F97316] shrink-0" />
                <span>18 Solar Tools</span>
              </div>
            </div>
          </div>

          {/* High-Resolution Golden Sunrise Solar Panel Hero Photograph */}
          <div className="relative rounded-2xl overflow-hidden border border-[#DCE9DE] dark:border-[#1E3A2A] shadow-md bg-[#14532D]/10 aspect-[16/9] max-w-4xl mx-auto">
            {!heroImgFailed ? (
              <img
                src={SOLAR_IMAGES.heroSunrise}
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

      {/* FEATURED SOLAR TOOLS (4 Core Calculators Requested) */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-bold tracking-wider uppercase text-[#059669] dark:text-[#34D399] mb-1">
              MOST POPULAR
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#172B20] dark:text-[#EFF7F1] tracking-tight">
              Featured Solar Calculators
            </h2>
          </div>
          <Link
            to="/tools"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#14532D] dark:text-[#34D399] hover:text-[#059669] transition-colors whitespace-nowrap"
          >
            View All 18 Tools
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {featuredTools.map((tool) => (
            <ToolCard
              key={tool.slug}
              tool={tool}
              bookmarked={isBookmarked(tool.slug)}
              onToggleBookmark={onToggleBookmark}
            />
          ))}
        </div>
      </section>

      {/* ALL 18 SOLAR TOOLS DIRECTORY WITH CATEGORY FILTER TABS */}
      <section id="all-solar-tools" className="max-w-6xl mx-auto px-4 sm:px-6 scroll-mt-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-bold tracking-wider uppercase text-[#059669] dark:text-[#34D399] mb-1">
              COMPLETE SOLAR TOOLKIT
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#172B20] dark:text-[#EFF7F1] tracking-tight">
              All 18 Free Solar Energy Tools
            </h2>
          </div>

          <div
            className="flex flex-wrap items-center gap-1.5 p-1 bg-white dark:bg-[#112218] border border-[#DCE9DE] dark:border-[#1E3A2A] rounded-xl"
            role="tablist"
            aria-label="Filter solar tools by category"
          >
            {TOOL_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-[#14532D] text-white shadow-xs'
                    : 'text-[#647568] dark:text-[#97B09F] hover:text-[#14532D] dark:hover:text-[#EFF7F1]'
                }`}
              >
                {cat.label}
              </button>
            ))}
            {bookmarksCount > 0 && (
              <button
                type="button"
                role="tab"
                aria-selected={selectedCategory === 'Saved'}
                onClick={() => setSelectedCategory('Saved')}
                className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  selectedCategory === 'Saved'
                    ? 'bg-[#EAB308] text-[#172B20] font-semibold'
                    : 'text-[#647568] dark:text-[#97B09F] hover:text-[#14532D] dark:hover:text-[#EFF7F1]'
                }`}
              >
                Saved ({bookmarksCount})
              </button>
            )}
          </div>
        </div>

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
      </section>

      {/* Native Banner between Tools Directory and Solar Knowledge Hub */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <AdsterraNativeBanner />
      </div>

      {/* SOLAR KNOWLEDGE HUB (PREVIEW OF 30 SEO ARTICLES) */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-bold tracking-wider uppercase text-[#059669] dark:text-[#34D399] mb-1">
              SOLAR KNOWLEDGE HUB
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#172B20] dark:text-[#EFF7F1] tracking-tight">
              Practical Solar Guides &amp; Articles
            </h2>
          </div>
          <Link
            to="/articles"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#14532D] dark:text-[#34D399] hover:text-[#059669] transition-colors whitespace-nowrap"
          >
            Read All 30 Guides
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {SOLAR_ARTICLES.slice(0, 6).map((article) => (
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
                  <h3 className="text-base font-bold text-[#172B20] dark:text-[#EFF7F1] group-hover:text-[#14532D] dark:group-hover:text-[#34D399] transition-colors leading-snug mb-2">
                    {article.title}
                  </h3>
                  <p className="text-sm text-[#647568] dark:text-[#97B09F] line-clamp-2 leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>
              </div>
              <div className="px-5 pb-4 pt-3 border-t border-[#DCE9DE]/70 dark:border-[#1E3A2A] flex items-center justify-between text-xs font-semibold text-[#14532D] dark:text-[#34D399]">
                <span className="inline-flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5" />
                  Read Guide
                </span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </section>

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
