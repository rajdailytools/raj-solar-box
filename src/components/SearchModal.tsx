import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, BookOpen, Calculator, Search, X } from 'lucide-react';
import { SOLAR_TOOLS } from '../data/tools';
import { SOLAR_ARTICLES } from '../data/articles';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
}

export function SearchModal({ open, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (open) {
      setQuery('');
      const timer = setTimeout(() => inputRef.current?.focus(), 40);
      return () => clearTimeout(timer);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  const { matchedTools, matchedArticles } = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return {
        matchedTools: SOLAR_TOOLS.slice(0, 6),
        matchedArticles: SOLAR_ARTICLES.slice(0, 4),
      };
    }
    return {
      matchedTools: SOLAR_TOOLS.filter(
        (t) =>
          t.name.toLowerCase().includes(q) ||
          t.description.toLowerCase().includes(q) ||
          t.category.toLowerCase().includes(q)
      ).slice(0, 8),
      matchedArticles: SOLAR_ARTICLES.filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          a.excerpt.toLowerCase().includes(q) ||
          a.category.toLowerCase().includes(q)
      ).slice(0, 6),
    };
  }, [query]);

  if (!open) return null;

  const go = (path: string) => {
    onClose();
    navigate(path);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0B1710]/60 backdrop-blur-xs flex items-start justify-center p-4 pt-16 sm:pt-24"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Search RajSolarBox"
    >
      <div
        className="w-full max-w-2xl bg-white dark:bg-[#112218] rounded-2xl border border-[#DCE9DE] dark:border-[#1E3A2A] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#DCE9DE] dark:border-[#1E3A2A]">
          <Search className="w-5 h-5 text-[#059669] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search 18 solar calculators or 30 solar guides..."
            className="w-full bg-transparent text-[#172B20] dark:text-[#EFF7F1] placeholder:text-[#647568] dark:placeholder:text-[#86A391] focus:outline-none text-base"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="w-8 h-8 rounded-lg flex items-center justify-center text-[#647568] hover:bg-[#F5FAF5] dark:hover:bg-[#173022] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto p-4 space-y-5">
          {matchedTools.length === 0 && matchedArticles.length === 0 ? (
            <div className="py-10 text-center text-sm text-[#647568] dark:text-[#97B09F]">
              No matching solar tools or articles found for &ldquo;{query}&rdquo;.
            </div>
          ) : (
            <>
              {matchedTools.length > 0 && (
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#059669] px-2 mb-2">
                    Solar Calculators ({matchedTools.length})
                  </p>
                  <div className="space-y-1">
                    {matchedTools.map((tool) => (
                      <button
                        key={tool.slug}
                        type="button"
                        onClick={() => go(`/tools/${tool.slug}`)}
                        className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-[#F5FAF5] dark:hover:bg-[#173022] flex items-center justify-between gap-3 transition-colors cursor-pointer"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <Calculator className="w-4 h-4 text-[#14532D] dark:text-[#34D399] shrink-0" />
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-[#172B20] dark:text-[#EFF7F1] truncate">
                              {tool.name}
                            </p>
                            <p className="text-xs text-[#647568] dark:text-[#97B09F] truncate">
                              {tool.category}
                            </p>
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[#059669] shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {matchedArticles.length > 0 && (
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#059669] px-2 mb-2">
                    Solar Articles ({matchedArticles.length})
                  </p>
                  <div className="space-y-1">
                    {matchedArticles.map((article) => (
                      <button
                        key={article.slug}
                        type="button"
                        onClick={() => go(`/articles/${article.slug}`)}
                        className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-[#F5FAF5] dark:hover:bg-[#173022] flex items-center justify-between gap-3 transition-colors cursor-pointer"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <BookOpen className="w-4 h-4 text-[#EAB308] shrink-0" />
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-[#172B20] dark:text-[#EFF7F1] truncate">
                              {article.title}
                            </p>
                            <p className="text-xs text-[#647568] dark:text-[#97B09F] truncate">
                              {article.category} &middot; {article.readTime}
                            </p>
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[#059669] shrink-0" />
                      </button>
                    ))}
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
