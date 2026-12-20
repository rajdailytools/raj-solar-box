import { Link } from 'react-router-dom';
import { ArrowRight, Bookmark } from 'lucide-react';
import { CountryCode, SolarToolDefinition } from '../types';
import { ToolIcon } from './ToolIcon';

interface ToolCardProps {
  tool: SolarToolDefinition;
  bookmarked: boolean;
  onToggleBookmark: (slug: string) => void;
  countryCode?: CountryCode;
}

const SECTION_ACCENTS: Record<SolarToolDefinition['sectionGroup'], string> = {
  sizing: 'from-[#0878D1] to-[#06B6D4] text-white shadow-[#0878D1]/25',
  cost: 'from-[#F59E0B] to-[#FFC928] text-[#073B5C] shadow-[#F59E0B]/25',
  battery: 'from-[#16A765] to-[#10B981] text-white shadow-[#16A765]/25',
  planning: 'from-[#7C3AED] to-[#0878D1] text-white shadow-[#7C3AED]/25',
};

export function ToolCard({
  tool,
  bookmarked,
  onToggleBookmark,
  countryCode,
}: ToolCardProps) {
  const href = countryCode
    ? `${tool.canonicalPath}?country=${countryCode}`
    : tool.canonicalPath;

  const iconClasses = SECTION_ACCENTS[tool.sectionGroup] || SECTION_ACCENTS.sizing;

  return (
    <article className="group relative flex flex-col rounded-2xl bg-white dark:bg-[#0D2038] border border-[#D5E4F5] dark:border-[#1B3656] p-5 shadow-[0_8px_24px_-12px_rgba(7,59,92,0.14)] hover:shadow-[0_16px_34px_-10px_rgba(8,120,209,0.24)] hover:border-[#0878D1]/60 dark:hover:border-[#38BDF8]/50 hover:-translate-y-0.5 transition-all duration-200">
      <div className="flex items-start justify-between gap-3 mb-3.5">
        <Link
          to={href}
          aria-label={`Open ${tool.name}`}
          className={`inline-flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-br shadow-lg shrink-0 transition-transform duration-200 group-hover:scale-105 ${iconClasses}`}
        >
          <ToolIcon name={tool.icon} className="w-5 h-5" />
        </Link>

        <button
          type="button"
          onClick={() => onToggleBookmark(tool.slug)}
          aria-label={bookmarked ? `Remove ${tool.name} from saved tools` : `Save ${tool.name}`}
          aria-pressed={bookmarked}
          className={`inline-flex items-center justify-center w-9 h-9 rounded-full border transition-colors cursor-pointer shrink-0 ${
            bookmarked
              ? 'bg-[#FFC928]/20 border-[#FFC928] text-[#B45309] dark:text-[#FFC928]'
              : 'bg-[#F3F7FF] dark:bg-[#071426] border-[#D5E4F5] dark:border-[#1B3656] text-[#526B82] dark:text-[#8FB0CE] hover:border-[#7C3AED] hover:text-[#7C3AED]'
          }`}
        >
          <Bookmark className={`w-4 h-4 ${bookmarked ? 'fill-current' : ''}`} />
        </button>
      </div>

      <p className="text-[11px] font-bold uppercase tracking-wider text-[#0878D1] dark:text-[#38BDF8] mb-1">
        {tool.categoryBadge} · {tool.toolType}
      </p>

      <h3 className="font-display text-base sm:text-[17px] font-bold text-[#102A43] dark:text-white leading-snug mb-2 group-hover:text-[#0878D1] dark:group-hover:text-[#FFC928] transition-colors">
        <Link to={href} className="focus:outline-none">
          {tool.name}
        </Link>
      </h3>

      <p className="text-sm text-[#526B82] dark:text-[#9CB8D4] leading-relaxed line-clamp-2 mb-4 flex-1">
        {tool.description}
      </p>

      <div className="pt-3 border-t border-[#E6EEF7] dark:border-[#17304D] flex items-center justify-between gap-2">
        <span className="text-xs font-medium text-[#526B82] dark:text-[#8FB0CE] truncate">
          {tool.energyUnits.slice(0, 3).join(' · ')}
        </span>
        <Link
          to={href}
          className="inline-flex items-center gap-1 text-sm font-bold text-[#0878D1] dark:text-[#FFC928] group-hover:text-[#7C3AED] dark:group-hover:text-[#38BDF8] transition-colors whitespace-nowrap"
        >
          Open Tool
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
    </article>
  );
}
