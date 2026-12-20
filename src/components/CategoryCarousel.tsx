import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { CategoryMetadata } from '../data/tools';
import { CategoryArt } from './CategoryArt';

interface CategoryCarouselProps {
  categories: CategoryMetadata[];
  countrySlug?: string;
  activeCategorySlug?: string;
  onSelectCategory?: (slug: string) => void;
  title?: string;
  viewAllHref?: string;
  viewAllLabel?: string;
}

export function CategoryCarousel({
  categories,
  countrySlug,
  activeCategorySlug,
  onSelectCategory,
  title = 'Popular Solar Categories',
  viewAllHref = '/categories',
  viewAllLabel = 'View All →',
}: CategoryCarouselProps) {
  const [paused, setPaused] = useState(false);
  const [activeDot, setActiveDot] = useState(0);
  const [offsetPx, setOffsetPx] = useState(0);
  const [isManual, setIsManual] = useState(false);
  const viewportRef = useRef<HTMLDivElement>(null);
  const dragStartX = useRef<number | null>(null);
  const resumeTimer = useRef<number | null>(null);

  const ITEM_WIDTH = 128; // card width + gap approximation for arrow step
  const totalPages = Math.max(1, Math.ceil(categories.length / 3));

  useEffect(() => {
    const id = window.setInterval(() => {
      if (!paused && !isManual) {
        setActiveDot((prev) => (prev + 1) % totalPages);
      }
    }, 8000);
    return () => window.clearInterval(id);
  }, [paused, isManual, totalPages]);

  useEffect(() => {
    return () => {
      if (resumeTimer.current) window.clearTimeout(resumeTimer.current);
    };
  }, []);

  const pauseTemporarily = () => {
    setIsManual(true);
    setPaused(true);
    if (resumeTimer.current) window.clearTimeout(resumeTimer.current);
    resumeTimer.current = window.setTimeout(() => {
      setIsManual(false);
      setPaused(false);
    }, 4500);
  };

  const stepCarousel = (dir: -1 | 1) => {
    pauseTemporarily();
    const maxShift = Math.max(0, categories.length * ITEM_WIDTH - (viewportRef.current?.clientWidth || 360));
    setOffsetPx((prev) => {
      const next = prev + dir * ITEM_WIDTH * 2;
      if (next < 0) return maxShift;
      if (next > maxShift) return 0;
      return next;
    });
    setActiveDot((prev) => (prev + dir + totalPages) % totalPages);
  };

  const jumpToPage = (pageIdx: number) => {
    pauseTemporarily();
    const maxShift = Math.max(0, categories.length * ITEM_WIDTH - (viewportRef.current?.clientWidth || 360));
    const ratio = totalPages > 1 ? pageIdx / (totalPages - 1) : 0;
    setOffsetPx(Math.round(ratio * maxShift));
    setActiveDot(pageIdx);
  };

  const getCategoryUrl = (cat: CategoryMetadata) =>
    countrySlug ? `/country/${countrySlug}/${cat.slug}` : `/category/${cat.slug}`;

  return (
    <section aria-label={title} className="relative">
      <div className="flex items-center justify-between gap-3 mb-4 px-1">
        <h2 className="flex items-center gap-2.5 font-display text-lg sm:text-2xl font-extrabold text-[#102A43] dark:text-white tracking-tight">
          <span
            className="inline-block w-1.5 h-6 rounded-full bg-gradient-to-b from-[#06B6D4] via-[#0878D1] to-[#7C3AED]"
            aria-hidden="true"
          />
          {title}
        </h2>
        {viewAllHref && (
          <Link
            to={viewAllHref}
            className="text-xs sm:text-sm font-bold text-[#7C3AED] hover:text-[#0878D1] dark:text-[#A78BFA] dark:hover:text-[#38BDF8] transition-colors whitespace-nowrap"
          >
            {viewAllLabel}
          </Link>
        )}
      </div>

      <div
        className={`relative group ${paused ? 'carousel-paused' : ''}`}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => {
          if (!isManual) setPaused(false);
        }}
        onPointerDown={(e) => {
          dragStartX.current = e.clientX;
        }}
        onPointerUp={(e) => {
          if (dragStartX.current !== null) {
            const delta = e.clientX - dragStartX.current;
            if (Math.abs(delta) > 36) {
              stepCarousel(delta < 0 ? 1 : -1);
            }
          }
          dragStartX.current = null;
        }}
      >
        {/* Left Arrow Button */}
        <button
          type="button"
          onClick={() => stepCarousel(-1)}
          aria-label="Scroll categories left"
          className="hidden sm:flex items-center justify-center w-9 h-9 rounded-full bg-white dark:bg-[#0D2038] text-[#073B5C] dark:text-[#EFF6FF] border border-[#D5E4F5] dark:border-[#1B3656] shadow-md hover:border-[#7C3AED] hover:text-[#7C3AED] transition-colors cursor-pointer absolute -left-2.5 top-[50px] -translate-y-1/2 z-20"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        {/* Right Arrow Button */}
        <button
          type="button"
          onClick={() => stepCarousel(1)}
          aria-label="Scroll categories right"
          className="hidden sm:flex items-center justify-center w-9 h-9 rounded-full bg-white dark:bg-[#0D2038] text-[#073B5C] dark:text-[#EFF6FF] border border-[#D5E4F5] dark:border-[#1B3656] shadow-md hover:border-[#7C3AED] hover:text-[#7C3AED] transition-colors cursor-pointer absolute -right-2.5 top-[50px] -translate-y-1/2 z-20"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Mobile overlay arrows matching attached design */}
        <button
          type="button"
          onClick={() => stepCarousel(-1)}
          aria-label="Previous categories"
          className="sm:hidden flex items-center justify-center w-8 h-8 rounded-full bg-white/95 dark:bg-[#0D2038]/95 text-[#073B5C] dark:text-white border border-[#D5E4F5] dark:border-[#1B3656] shadow-md absolute left-0 top-[52px] -translate-y-1/2 z-20 cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => stepCarousel(1)}
          aria-label="Next categories"
          className="sm:hidden flex items-center justify-center w-8 h-8 rounded-full bg-white/95 dark:bg-[#0D2038]/95 text-[#073B5C] dark:text-white border border-[#D5E4F5] dark:border-[#1B3656] shadow-md absolute right-0 top-[52px] -translate-y-1/2 z-20 cursor-pointer"
        >
          <ChevronRight className="w-4 h-4" />
        </button>

        {/* Scroll viewport */}
        <div
          ref={viewportRef}
          className="overflow-hidden px-3 sm:px-4 py-2 -my-1 select-none"
        >
          <div
            className={`flex items-start w-max ${
              isManual ? 'transition-transform duration-500 ease-out' : 'animate-carousel-marquee'
            }`}
            style={
              isManual
                ? { transform: `translate3d(-${offsetPx}px, 0, 0)` }
                : undefined
            }
          >
            {/* Primary interactive set — ONLY these 15 links exist in accessibility tree / SEO */}
            <div className="flex items-start gap-3.5 sm:gap-5 pr-3.5 sm:pr-5">
              {categories.map((cat) => {
                const isActive = activeCategorySlug === cat.slug;
                const inner = (
                  <div className="flex flex-col items-center w-[108px] sm:w-[122px] shrink-0 group/item">
                    <CategoryArt
                      category={cat}
                      active={isActive}
                      labelInside
                    />
                    <span className="mt-2 text-center text-[11px] sm:text-xs font-semibold text-[#334E68] dark:text-[#C5D8EC] leading-tight line-clamp-1 group-hover/item:text-[#0878D1] dark:group-hover/item:text-[#FFC928] transition-colors">
                      {cat.shortLabel}
                    </span>
                  </div>
                );

                if (onSelectCategory) {
                  return (
                    <button
                      key={cat.slug}
                      type="button"
                      onClick={() => onSelectCategory(cat.slug)}
                      className="cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] rounded-2xl"
                    >
                      {inner}
                    </button>
                  );
                }

                return (
                  <Link
                    key={cat.slug}
                    to={getCategoryUrl(cat)}
                    title={cat.label}
                    className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] rounded-2xl hover:-translate-y-1 transition-transform duration-200"
                  >
                    {inner}
                  </Link>
                );
              })}
            </div>

            {/* Seamless non-interactive visual tail clone (zero duplicate interactive links) */}
            {!isManual && (
              <div
                aria-hidden="true"
                className="flex items-start gap-3.5 sm:gap-5 pr-3.5 sm:pr-5 pointer-events-none select-none"
              >
                {categories.map((cat) => (
                  <div
                    key={`mirror-${cat.slug}`}
                    className="flex flex-col items-center w-[108px] sm:w-[122px] shrink-0"
                  >
                    <CategoryArt category={cat} labelInside />
                    <span className="mt-2 text-center text-[11px] sm:text-xs font-semibold text-[#334E68] dark:text-[#C5D8EC] leading-tight line-clamp-1">
                      {cat.shortLabel}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Indicator Dots */}
        <div className="flex items-center justify-center gap-2 mt-3" role="tablist" aria-label="Category carousel pages">
          {Array.from({ length: totalPages }).map((_, idx) => {
            const isCurrent = idx === activeDot;
            return (
              <button
                key={idx}
                type="button"
                role="tab"
                aria-selected={isCurrent}
                aria-label={`Jump to category group ${idx + 1}`}
                onClick={() => jumpToPage(idx)}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  isCurrent
                    ? 'w-5 bg-[#7C3AED] shadow-[0_0_8px_rgba(124,58,237,0.6)]'
                    : 'w-2 bg-[#C4B5FD] dark:bg-[#334E68] hover:bg-[#7C3AED]/70'
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
