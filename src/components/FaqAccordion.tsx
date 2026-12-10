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
    <section className="space-y-4">
      {heading && (
        <h2 className="text-xl sm:text-2xl font-bold text-[#172B20] dark:text-[#EFF7F1] tracking-tight">
          {heading}
        </h2>
      )}
      <div className="space-y-3">
        {items.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={item.question}
              className="bg-white dark:bg-[#112218] rounded-2xl border border-[#DCE9DE] dark:border-[#1E3A2A] overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                aria-expanded={isOpen}
                className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-[#F5FAF5]/60 dark:hover:bg-[#173022]/60 transition-colors cursor-pointer"
              >
                <span className="text-[15px] sm:text-base font-semibold text-[#172B20] dark:text-[#EFF7F1]">
                  {item.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-[#059669] shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {isOpen && (
                <div className="px-5 pb-5 pt-1 text-sm sm:text-[15px] text-[#647568] dark:text-[#97B09F] leading-relaxed border-t border-[#DCE9DE]/60 dark:border-[#1E3A2A]">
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
