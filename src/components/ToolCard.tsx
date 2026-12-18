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

export function ToolCard({ tool, bookmarked, onToggleBookmark, countryCode }: ToolCardProps) {
  const targetUrl =
    countryCode && countryCode !== undefined
      ? `/tools/${tool.slug}?country=${countryCode}`
      : `/tools/${tool.slug}`;

  return (
    <article className="group bg-white dark:bg-[#112218] rounded-2xl border border-[#DCE8D8] dark:border-[#1E3A2A] p-6 shadow-xs hover:shadow-md hover:border-[#059669]/50 dark:hover:border-[#059669]/60 transition-all duration-200 flex flex-col justify-between h-full">
      <div>
        {/* Top Row: Soft Tinted Icon Box + Category Label + Bookmark Icon (Exact RajToolBox Anatomy) */}
        <div className="flex items-start justify-between gap-3 mb-5">
          <div className="w-12 h-12 rounded-2xl bg-[#14532D]/10 dark:bg-[#059669]/20 text-[#14532D] dark:text-[#34D399] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-200">
            <ToolIcon name={tool.icon} className="w-6 h-6" />
          </div>

          <div className="flex items-center gap-2.5 pt-1">
            <span className="text-xs font-semibold tracking-wider uppercase text-[#059669] dark:text-[#34D399]">
              {tool.categoryBadge}
            </span>
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onToggleBookmark(tool.slug);
              }}
              aria-label={bookmarked ? `Remove ${tool.name} from bookmarks` : `Bookmark ${tool.name}`}
              aria-pressed={bookmarked}
              className={`p-1 rounded-lg transition-colors cursor-pointer ${
                bookmarked
                  ? 'text-[#EAB308]'
                  : 'text-[#64756E] dark:text-[#86A391] hover:text-[#14532D] dark:hover:text-[#EFF7F1]'
              }`}
            >
              <Bookmark className={`w-4 h-4 ${bookmarked ? 'fill-current' : ''}`} />
            </button>
          </div>
        </div>

        {/* Title & 2-Line Description */}
        <Link to={targetUrl} className="block focus-visible:outline-none">
          <h3 className="text-lg font-bold text-[#193326] dark:text-[#EFF7F1] group-hover:text-[#14532D] dark:group-hover:text-[#34D399] transition-colors mb-2 leading-snug">
            {tool.name}
          </h3>
          <p className="text-sm text-[#64756E] dark:text-[#97B09F] leading-relaxed line-clamp-2">
            {tool.description}
          </p>
        </Link>
      </div>

      {/* Hairline Divider & Bottom Action Row */}
      <div className="mt-5 pt-4 border-t border-[#DCE8D8]/80 dark:border-[#1E3A2A] flex items-center justify-between gap-2">
        <Link
          to={targetUrl}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#14532D] dark:text-[#34D399] group-hover:text-[#059669] transition-colors whitespace-nowrap"
        >
          Open Tool
          <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
        </Link>
        <span className="text-xs font-medium tracking-wider uppercase text-[#64756E] dark:text-[#86A391] whitespace-nowrap">
          {tool.toolType} &middot; Free
        </span>
      </div>
    </article>
  );
}
