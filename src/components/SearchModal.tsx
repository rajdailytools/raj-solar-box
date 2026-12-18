import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Calculator, Globe2, Search, X } from 'lucide-react';
import { getPublishedTools } from '../data/tools';
import { COUNTRIES } from '../data/countries';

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

  const publishedTools = useMemo(() => getPublishedTools(), []);

  const { matchedTools, matchedCountries } = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return {
        matchedTools: publishedTools.slice(0, 8),
        matchedCountries: COUNTRIES.slice(0, 5),
      };
    }

    const tools = publishedTools
      .filter((t) => {
        const countryMatch = t.countries.some((code) => {
          const c = COUNTRIES.find((item) => item.code === code);
          return c && (c.name.toLowerCase().includes(q) || c.shortName.toLowerCase().includes(q) || c.currency.toLowerCase().includes(q));
        });
        return (
          t.name.toLowerCase().includes(q) ||
          t.description.toLowerCase().includes(q) ||
          t.category.toLowerCase().includes(q) ||
          t.toolType.toLowerCase().includes(q) ||
          t.systemTypes.some((s) => s.toLowerCase().includes(q)) ||
          t.energyUnits.some((u) => u.toLowerCase().includes(q)) ||
          t.keywords.some((k) => k.toLowerCase().includes(q)) ||
          countryMatch
        );
      })
      .slice(0, 10);

    const countries = COUNTRIES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.shortName.toLowerCase().includes(q) ||
        c.currency.toLowerCase().includes(q)
    ).slice(0, 4);

    return { matchedTools: tools, matchedCountries: countries };
  }, [query, publishedTools]);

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
      aria-label="Search RajSolarBox Solar Calculators"
    >
      <div
        className="w-full max-w-2xl bg-white dark:bg-[#112218] rounded-2xl border border-[#DCE8D8] dark:border-[#1E3A2A] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#DCE8D8] dark:border-[#1E3A2A]">
          <Search className="w-5 h-5 text-[#059669] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search solar calculators, panel tools, countries or currencies..."
            className="w-full bg-transparent text-[#193326] dark:text-[#EFF7F1] placeholder:text-[#64756E] dark:placeholder:text-[#86A391] focus:outline-none text-base"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search text"
              className="text-xs font-medium text-[#64756E] hover:text-[#193326] dark:hover:text-[#EFF7F1] px-2 py-1 cursor-pointer"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="w-8 h-8 rounded-lg flex items-center justify-center text-[#64756E] hover:bg-[#F5FAF5] dark:hover:bg-[#173022] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto p-4 space-y-5">
          {matchedTools.length === 0 && matchedCountries.length === 0 ? (
            <div className="py-10 text-center text-sm text-[#64756E] dark:text-[#97B09F] space-y-3">
              <p>No matching solar calculators found for &ldquo;{query}&rdquo;.</p>
              <button
                type="button"
                onClick={() => go('/tools')}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#14532D] text-white text-xs font-semibold hover:bg-[#059669] transition-colors cursor-pointer"
              >
                Browse All Solar Tools
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <>
              {matchedTools.length > 0 && (
                <div>
                  <div className="flex items-center justify-between px-2 mb-2">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#059669]">
                      Solar Calculators &amp; Tools ({matchedTools.length})
                    </p>
                    {query.trim() && (
                      <button
                        type="button"
                        onClick={() => go(`/tools?q=${encodeURIComponent(query.trim())}`)}
                        className="text-xs font-semibold text-[#14532D] dark:text-[#34D399] hover:underline cursor-pointer"
                      >
                        Filter in Directory
                      </button>
                    )}
                  </div>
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
                            <p className="text-sm font-semibold text-[#193326] dark:text-[#EFF7F1] truncate">
                              {tool.name}
                            </p>
                            <p className="text-xs text-[#64756E] dark:text-[#97B09F] truncate">
                              {tool.category} &middot; {tool.toolType} &middot; {tool.energyUnits.slice(0, 3).join(', ')}
                            </p>
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[#059669] shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {matchedCountries.length > 0 && (
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#059669] px-2 mb-2">
                    Country Solar Hubs
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    {matchedCountries.map((country) => (
                      <button
                        key={country.slug}
                        type="button"
                        onClick={() => go(`/country/${country.slug}`)}
                        className="text-left px-3 py-2 rounded-xl hover:bg-[#F5FAF5] dark:hover:bg-[#173022] flex items-center justify-between gap-2 transition-colors cursor-pointer"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span className="text-lg leading-none" aria-hidden="true">
                            {country.flag}
                          </span>
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-[#193326] dark:text-[#EFF7F1] truncate">
                              {country.name}
                            </p>
                            <p className="text-xs text-[#64756E] dark:text-[#97B09F] truncate">
                              {country.currency} ({country.currencySymbol})
                            </p>
                          </div>
                        </div>
                        <Globe2 className="w-3.5 h-3.5 text-[#059669] shrink-0" />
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
