import {
  Baby,
  BookOpen,
  Briefcase,
  Building2,
  CloudSun,
  Code2,
  Cpu,
  ExternalLink,
  FileText,
  Gauge,
  Globe,
  HeartPulse,
  Home,
  Languages,
  Music,
  Package,
  PawPrint,
  Plane,
  PlayCircle,
  Printer,
  Share2,
  Shirt,
  Sigma,
  Sprout,
  Sun,
  TrendingUp,
  Users,
  Video,
} from 'lucide-react';
import { NETWORK_WEBSITES, PARENT_NETWORK, type NetworkSite } from '../data/network';

const ICON_MAP: Record<string, typeof Sun> = {
  Code2,
  FileText,
  Users,
  BookOpen,
  Briefcase,
  Building2,
  HeartPulse,
  Gauge,
  Package,
  Share2,
  Video,
  Music,
  PlayCircle,
  Sun,
  Plane,
  CloudSun,
  Sprout,
  TrendingUp,
  Cpu,
  Shirt,
  Home,
  PawPrint,
  Printer,
  Languages,
  Sigma,
  Baby,
};

function NetworkCard({ site }: { site: NetworkSite }) {
  const Icon = ICON_MAP[site.icon] || Globe;

  const content = (
    <div
      className={`group flex flex-col h-full rounded-2xl p-4 sm:p-5 bg-white dark:bg-[#0D2038] border transition-all duration-200 ${
        site.isCurrent
          ? 'border-[#FFC928] ring-2 ring-[#FFC928]/30 shadow-[0_12px_28px_-10px_rgba(255,201,40,0.3)]'
          : site.url
          ? 'border-[#D5E4F5] dark:border-[#1B3656] hover:border-[#0878D1]/60 dark:hover:border-[#38BDF8]/50 hover:-translate-y-0.5 hover:shadow-lg'
          : 'border-dashed border-[#CBD5E1] dark:border-[#244061] opacity-90'
      }`}
    >
      <div className="flex items-start justify-between gap-2.5 mb-3">
        <span
          className={`inline-flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br text-white shadow-sm shrink-0 ${site.accentClass}`}
        >
          <Icon className="w-5 h-5" />
        </span>

        {site.isCurrent ? (
          <span className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#FFC928] text-[#073B5C]">
            Current Site
          </span>
        ) : site.url ? (
          <ExternalLink className="w-4 h-4 text-[#647E96] group-hover:text-[#0878D1] dark:group-hover:text-[#FFC928] transition-colors shrink-0 mt-1" />
        ) : (
          <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#E2E8F0] dark:bg-[#1B3656] text-[#475569] dark:text-[#9CB8D4]">
            Pending URL
          </span>
        )}
      </div>

      <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#0878D1] dark:text-[#38BDF8] mb-1">
        {site.category}
      </span>
      <h3 className="font-display text-base font-extrabold text-[#102A43] dark:text-white group-hover:text-[#0878D1] dark:group-hover:text-[#FFC928] transition-colors">
        {site.name}
      </h3>
      <p className="mt-1.5 text-xs sm:text-[13px] text-[#526B82] dark:text-[#9CB8D4] leading-relaxed flex-1">
        {site.description}
      </p>

      <div className="mt-3 pt-2.5 border-t border-[#EDF3FA] dark:border-[#17304D] text-[11px] font-semibold">
        {site.isCurrent ? (
          <span className="text-[#16A765] dark:text-[#34D399]">You are viewing this website</span>
        ) : site.url ? (
          <span className="text-[#073B5C] dark:text-[#A8C9E8] group-hover:text-[#7C3AED] dark:group-hover:text-[#FFC928] transition-colors">
            Visit {site.name} →
          </span>
        ) : (
          <span className="text-[#64748B] dark:text-[#8FB0CE]">Official domain awaiting verification</span>
        )}
      </div>
    </div>
  );

  if (site.isCurrent) {
    return (
      <div aria-current="page" className="h-full">
        {content}
      </div>
    );
  }

  if (!site.url) {
    return <div className="h-full">{content}</div>;
  }

  return (
    <a
      href={site.url}
      target="_blank"
      rel="noopener noreferrer"
      className="block h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0878D1] rounded-2xl"
    >
      {content}
    </a>
  );
}

export function NetworkSection({ compact = false }: { compact?: boolean }) {
  return (
    <section
      id="rajtoolbox-network"
      aria-labelledby="network-heading"
      className={compact ? 'space-y-5' : 'space-y-6'}
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 px-1">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#7C3AED] dark:text-[#A78BFA] mb-1.5">
            Parent Network Hub · 26 Platforms
          </p>
          <h2
            id="network-heading"
            className="flex items-center gap-2.5 font-display text-xl sm:text-3xl font-extrabold text-[#102A43] dark:text-white tracking-tight"
          >
            <span
              className="inline-block w-1.5 h-7 rounded-full bg-gradient-to-b from-[#0878D1] via-[#7C3AED] to-[#FFC928]"
              aria-hidden="true"
            />
            Explore the RajToolBox Network
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#526B82] dark:text-[#9CB8D4] max-w-2xl leading-relaxed">
            {PARENT_NETWORK.description}
          </p>
        </div>

        <a
          href={PARENT_NETWORK.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 self-start sm:self-auto px-5 py-2.5 rounded-full bg-gradient-to-r from-[#073B5C] to-[#0878D1] hover:brightness-110 text-white text-sm font-bold shadow-md transition-all whitespace-nowrap shrink-0"
        >
          <Globe className="w-4 h-4 text-[#FFC928]" />
          Visit RajToolBox.com
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5 sm:gap-4">
        {NETWORK_WEBSITES.map((site) => (
          <NetworkCard key={site.id} site={site} />
        ))}
      </div>
    </section>
  );
}
