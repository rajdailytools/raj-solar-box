import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, BookOpen, Layers, Search, X } from 'lucide-react';
import { getPublishedTools, TOOL_CATEGORIES } from '../data/tools';
import { SOLAR_GUIDES } from '../data/guides';
import { ToolIcon } from './ToolIcon';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
}

const SUGGESTED_QUERIES = [
  'Solar System Size',
  'Battery Backup',
  'ROI & Payback',
  'Inverter Size',
  'Off-Grid',
  'Panel Efficiency',
];

export function SearchModal({ open, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const tools = useMemo(() => getPublishedTools(), []);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      window.setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return {
        tools: tools.filter((t) => t.popular || t.featured).slice(0, 6),
        categories: TOOL_CATEGORIES.slice(0, 5),
        guides: SOLAR_GUIDES.slice(0, 4),
      };
    }

    return {
      tools: tools
        .filter((t) =>
          [
            t.name,
            t.shortName,
            t.category,
            t.description,
            t.toolType,
            ...t.keywords,
            ...t.energyUnits,
            ...t.systemTypes,
          ]
            .join(' ')
            .toLowerCase()
            .includes(q)
        )
        .slice(0, 8),
      categories: TOOL_CATEGORIES.filter((c) =>
        [c.label, c.shortLabel, c.description].join(' ').toLowerCase().includes(q)
      ).slice(0, 5),
      guides: SOLAR_GUIDES.filter((g) =>
        [g.title, g.shortTitle, g.category, g.excerpt].join(' ').toLowerCase().includes(q)
      ).slice(0, 5),
    };
  }, [query, tools]);

  const flatLinks = useMemo(() => {
    const list: { href: string; label: string }[] = [];
    results.tools.forEach((t) => list.push({ href: t.canonicalPath, label: t.name }));
    results.categories.forEach((c) => list.push({ href: `/category/${c.slug}`, label: c.label }));
    results.guides.forEach((g) => list.push({ href: `/guides/${g.slug}`, label: g.title }));
    return list;
  }, [results]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (flatLinks.length ? (prev + 1) % flatLinks.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          flatLinks.length ? (prev - 1 + flatLinks.length) % flatLinks.length : 0
        );
      } else if (e.key === 'Enter' && flatLinks[activeIndex]) {
        e.preventDefault();
        navigate(flatLinks[activeIndex].href);
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, flatLinks, activeIndex, navigate, onClose]);

  if (!open) return null;

  const totalMatches =
    results.tools.length + results.categories.length + results.guides.length;

  const goTo = (href: string) => {
    navigate(href);
    onClose();
  };

  let runningIdx = -1;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center px-3 sm:px-4 pt-12 sm:pt-20 bg-[#071426]/65 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Global solar search"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-3xl bg-white dark:bg-[#0D2038] border border-[#D5E4F5] dark:border-[#1B3656] shadow-2xl overflow-hidden animate-fade-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 sm:px-5 py-3.5 border-b border-[#D5E4F5] dark:border-[#1B3656]">
          <Search className="w-5 h-5 text-[#0878D1] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search solar tools, calculators, categories or guides..."
            className="w-full bg-transparent text-sm sm:text-base text-[#102A43] dark:text-white placeholder:text-[#647E96] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="p-1.5 rounded-full text-[#526B82] hover:bg-[#F3F7FF] dark:hover:bg-[#153154] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="text-xs font-bold px-2.5 py-1 rounded-lg bg-[#F3F7FF] dark:bg-[#071426] text-[#526B82] dark:text-[#9CB8D4] hover:text-[#102A43] dark:hover:text-white cursor-pointer"
          >
            Esc
          </button>
        </div>

        <div className="px-4 sm:px-5 pt-3 pb-2 flex flex-wrap gap-1.5 border-b border-[#EEF4FB] dark:border-[#142D4A]">
          {SUGGESTED_QUERIES.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => setQuery(tag)}
              className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#F3F7FF] dark:bg-[#071426] text-[#073B5C] dark:text-[#A8C9E8] hover:bg-[#0878D1] hover:text-white transition-colors cursor-pointer"
            >
              {tag}
            </button>
          ))}
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-3 sm:p-4 space-y-4">
          {totalMatches === 0 ? (
            <div className="py-10 text-center space-y-2">
              <p className="font-display font-bold text-[#102A43] dark:text-white">
                No matching solar tools or guides found
              </p>
              <p className="text-sm text-[#526B82] dark:text-[#9CB8D4]">
                Try searching for &ldquo;panel&rdquo;, &ldquo;battery&rdquo;, &ldquo;ROI&rdquo;, &ldquo;efficiency&rdquo;, or &ldquo;inverter&rdquo;.
              </p>
            </div>
          ) : (
            <>
              {results.tools.length > 0 && (
                <div>
                  <p className="px-2 mb-1.5 text-[11px] font-bold uppercase tracking-wider text-[#526B82] dark:text-[#8FB0CE]">
                    {query ? `Calculators & Tools (${results.tools.length})` : 'Popular Calculators'}
                  </p>
                  <div className="space-y-1">
                    {results.tools.map((tool) => {
                      runningIdx += 1;
                      const isActive = runningIdx === activeIndex;
                      return (
                        <button
                          key={tool.slug}
                          type="button"
                          onClick={() => goTo(tool.canonicalPath)}
                          className={`w-full text-left flex items-center gap-3 px-3 py-2.5 rounded-xl transition-colors cursor-pointer ${
                            isActive
                              ? 'bg-[#0878D1]/12 dark:bg-[#0878D1]/25'
                              : 'hover:bg-[#F3F7FF] dark:hover:bg-[#132C4A]'
                          }`}
                        >
                          <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#073B5C] to-[#0878D1] text-white inline-flex items-center justify-center shrink-0">
                            <ToolIcon name={tool.icon} className="w-4 h-4" />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block text-sm font-bold text-[#102A43] dark:text-white truncate">
                              {tool.name}
                            </span>
                            <span className="block text-xs text-[#526B82] dark:text-[#8FB0CE] truncate">
                              {tool.category}
                            </span>
                          </span>
                          <ArrowRight className="w-4 h-4 text-[#0878D1] shrink-0" />
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {results.categories.length > 0 && (
                <div>
                  <p className="px-2 mb-1.5 text-[11px] font-bold uppercase tracking-wider text-[#526B82] dark:text-[#8FB0CE]">
                    Categories
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    {results.categories.map((cat) => {
                      runningIdx += 1;
                      const isActive = runningIdx === activeIndex;
                      return (
                        <button
                          key={cat.slug}
                          type="button"
                          onClick={() => goTo(`/category/${cat.slug}`)}
                          className={`text-left flex items-center gap-2.5 px-3 py-2 rounded-xl transition-colors cursor-pointer ${
                            isActive
                              ? 'bg-[#7C3AED]/12 dark:bg-[#7C3AED]/25'
                              : 'hover:bg-[#F3F7FF] dark:hover:bg-[#132C4A]'
                          }`}
                        >
                          <Layers className="w-4 h-4 text-[#7C3AED] shrink-0" />
                          <span className="text-sm font-semibold text-[#102A43] dark:text-white truncate">
                            {cat.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {results.guides.length > 0 && (
                <div>
                  <p className="px-2 mb-1.5 text-[11px] font-bold uppercase tracking-wider text-[#526B82] dark:text-[#8FB0CE]">
                    {query ? `Solar Energy Guides (${results.guides.length})` : 'Featured Solar Guides'}
                  </p>
                  <div className="space-y-1">
                    {results.guides.map((guide) => {
                      runningIdx += 1;
                      const isActive = runningIdx === activeIndex;
                      return (
                        <button
                          key={guide.slug}
                          type="button"
                          onClick={() => goTo(`/guides/${guide.slug}`)}
                          className={`w-full text-left flex items-center gap-3 px-3 py-2 rounded-xl transition-colors cursor-pointer ${
                            isActive
                              ? 'bg-[#16A765]/12 dark:bg-[#16A765]/25'
                              : 'hover:bg-[#F3F7FF] dark:hover:bg-[#132C4A]'
                          }`}
                        >
                          <BookOpen className="w-4 h-4 text-[#16A765] shrink-0" />
                          <span className="min-w-0 flex-1">
                            <span className="block text-sm font-semibold text-[#102A43] dark:text-white truncate">
                              {guide.title}
                            </span>
                            <span className="block text-xs text-[#526B82] dark:text-[#8FB0CE] truncate">
                              {guide.category} · {guide.readingTime}
                            </span>
                          </span>
                          <ArrowRight className="w-4 h-4 text-[#16A765] shrink-0" />
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
