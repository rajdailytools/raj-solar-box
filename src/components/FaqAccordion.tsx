import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FaqItem } from '../types';

interface FaqAccordionProps {
  items: FaqItem[];
  heading?: string;
}

export function FaqAccordion({ items, heading = 'Frequently Asked Questions' }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="space-y-3">
      <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#102A43] dark:text-white tracking-tight">
        {heading}
      </h2>
      <div className="space-y-2.5">
        {items.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={item.question}
              className="rounded-2xl border border-[#D5E4F5] dark:border-[#1B3656] bg-white dark:bg-[#0D2038] overflow-hidden transition-colors"
            >
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                aria-expanded={isOpen}
                className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left font-display text-sm sm:text-base font-bold text-[#102A43] dark:text-white hover:text-[#0878D1] dark:hover:text-[#FFC928] transition-colors cursor-pointer"
              >
                <span>{item.question}</span>
                <ChevronDown
                  className={`w-5 h-5 text-[#0878D1] dark:text-[#38BDF8] shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {isOpen && (
                <div className="px-5 pb-4 text-sm text-[#526B82] dark:text-[#A8C4DE] leading-relaxed border-t border-[#EDF3FA] dark:border-[#16304E] pt-3">
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
