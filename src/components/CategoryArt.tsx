import type { CategoryMetadata } from '../data/tools';

interface CategoryArtProps {
  category: CategoryMetadata;
  size?: 'sm' | 'md' | 'lg';
  active?: boolean;
  labelInside?: boolean;
}

function CategoryEmblemSvg({ id }: { id: CategoryMetadata['emblemId'] }) {
  switch (id) {
    case 'system':
      return (
        <svg viewBox="0 0 80 80" className="w-full h-full" aria-hidden="true">
          <circle cx="24" cy="22" r="9" fill="#FFC928" />
          <g stroke="#FFC928" strokeWidth="2.5" strokeLinecap="round">
            <line x1="24" y1="7" x2="24" y2="11" />
            <line x1="24" y1="33" x2="24" y2="37" />
            <line x1="9" y1="22" x2="13" y2="22" />
            <line x1="35" y1="22" x2="39" y2="22" />
            <line x1="14" y1="12" x2="16.5" y2="14.5" />
            <line x1="31.5" y1="29.5" x2="34" y2="32" />
          </g>
          <path d="M26 42h38l7 22H18l8-22z" fill="#0878D1" stroke="#E0F2FE" strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M38 42l-3 22M52 42l3 22M22 53h46" stroke="#BAE6FD" strokeWidth="1.8" />
          <path d="M40 64v6M32 70h18" stroke="#E0F2FE" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      );
    case 'panel':
      return (
        <svg viewBox="0 0 80 80" className="w-full h-full" aria-hidden="true">
          <path d="M12 22l44-6 12 42-48 8L12 22z" fill="#0284C7" stroke="#E0F2FE" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M27 20l10 44M42 18l11 42M16 36l47-7M19 50l46-8" stroke="#7DD3FC" strokeWidth="2" />
          <path d="M16 26l14-2-6 18z" fill="#FFFFFF" opacity="0.28" />
          <circle cx="62" cy="18" r="6" fill="#FFC928" />
        </svg>
      );
    case 'battery':
      return (
        <svg viewBox="0 0 80 80" className="w-full h-full" aria-hidden="true">
          <rect x="24" y="18" width="10" height="7" rx="2" fill="#E2E8F0" />
          <rect x="46" y="18" width="10" height="7" rx="2" fill="#E2E8F0" />
          <rect x="14" y="25" width="52" height="38" rx="7" fill="#0F172A" fillOpacity="0.28" stroke="#ECFDF5" strokeWidth="2.8" />
          <rect x="20" y="31" width="40" height="26" rx="4" fill="#34D399" fillOpacity="0.32" />
          <path d="M43 32l-9 13h7l-2 11 10-13h-7l1-11z" fill="#FFC928" stroke="#FEF9C3" strokeWidth="1.2" strokeLinejoin="round" />
        </svg>
      );
    case 'inverter':
      return (
        <svg viewBox="0 0 80 80" className="w-full h-full" aria-hidden="true">
          <rect x="18" y="14" width="44" height="52" rx="7" fill="#F8FAFC" fillOpacity="0.96" stroke="#C4B5FD" strokeWidth="2.5" />
          <rect x="25" y="22" width="30" height="14" rx="3" fill="#073B5C" />
          <path d="M29 29c2.5-4.5 5-4.5 7 0s4.5 4.5 7 0 5-4.5 7 0" fill="none" stroke="#38BDF8" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="30" cy="46" r="3" fill="#16A765" />
          <circle cx="40" cy="46" r="3" fill="#FFC928" />
          <circle cx="50" cy="46" r="3" fill="#0878D1" />
          <path d="M28 56h24" stroke="#94A3B8" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      );
    case 'controller':
      return (
        <svg viewBox="0 0 80 80" className="w-full h-full" aria-hidden="true">
          <rect x="15" y="16" width="50" height="44" rx="6" fill="#073B5C" stroke="#E0F2FE" strokeWidth="2.4" />
          <rect x="22" y="23" width="36" height="16" rx="3" fill="#06B6D4" fillOpacity="0.28" stroke="#67E8F9" strokeWidth="1.5" />
          <text x="40" y="34.5" textAnchor="middle" fill="#FFC928" fontSize="11" fontWeight="800" fontFamily="sans-serif">MPPT</text>
          <circle cx="28" cy="48" r="3" fill="#34D399" />
          <circle cx="40" cy="48" r="3" fill="#FFC928" />
          <circle cx="52" cy="48" r="3" fill="#38BDF8" />
          <path d="M24 60v7M34 60v7M46 60v7M56 60v7" stroke="#CBD5E1" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    case 'generation':
      return (
        <svg viewBox="0 0 80 80" className="w-full h-full" aria-hidden="true">
          <circle cx="40" cy="30" r="14" fill="#FEF08A" />
          <circle cx="40" cy="30" r="10" fill="#FFFFFF" />
          <g stroke="#FEF08A" strokeWidth="3" strokeLinecap="round">
            <line x1="40" y1="8" x2="40" y2="12" />
            <line x1="18" y1="30" x2="22" y2="30" />
            <line x1="58" y1="30" x2="62" y2="30" />
            <line x1="25" y1="15" x2="27.5" y2="17.5" />
            <line x1="55" y1="15" x2="52.5" y2="17.5" />
          </g>
          <path d="M44 37l-12 18h9l-3 15 14-19h-9l1-14z" fill="#073B5C" stroke="#FFFFFF" strokeWidth="1.8" strokeLinejoin="round" />
        </svg>
      );
    case 'consumption':
      return (
        <svg viewBox="0 0 80 80" className="w-full h-full" aria-hidden="true">
          <path d="M16 38L40 16l24 22v25a3 3 0 0 1-3 3H19a3 3 0 0 1-3-3V38z" fill="#FFFFFF" fillOpacity="0.94" stroke="#BAE6FD" strokeWidth="2.2" strokeLinejoin="round" />
          <rect x="26" y="45" width="7" height="14" rx="2" fill="#06B6D4" />
          <rect x="36.5" y="38" width="7" height="21" rx="2" fill="#0878D1" />
          <rect x="47" y="32" width="7" height="27" rx="2" fill="#FFC928" />
          <circle cx="40" cy="24" r="3" fill="#7C3AED" />
        </svg>
      );
    case 'cost':
      return (
        <svg viewBox="0 0 80 80" className="w-full h-full" aria-hidden="true">
          <ellipse cx="30" cy="54" rx="13" ry="5" fill="#D97706" />
          <rect x="17" y="47" width="26" height="7" fill="#F59E0B" />
          <ellipse cx="30" cy="47" rx="13" ry="5" fill="#FFC928" />
          <rect x="17" y="39" width="26" height="7" fill="#F59E0B" />
          <ellipse cx="30" cy="39" rx="13" ry="5" fill="#FEF08A" />
          <ellipse cx="50" cy="50" rx="13" ry="5" fill="#B45309" />
          <rect x="37" y="42" width="26" height="8" fill="#F59E0B" />
          <ellipse cx="50" cy="42" rx="13" ry="5" fill="#FFC928" />
          <rect x="37" y="34" width="26" height="8" fill="#F59E0B" />
          <ellipse cx="50" cy="34" rx="13" ry="5" fill="#FEF08A" />
          <rect x="37" y="26" width="26" height="8" fill="#F59E0B" />
          <ellipse cx="50" cy="26" rx="13" ry="5" fill="#FFFFFF" />
          <text x="50" y="29" textAnchor="middle" fill="#B45309" fontSize="9" fontWeight="900">$</text>
        </svg>
      );
    case 'savings':
      return (
        <svg viewBox="0 0 80 80" className="w-full h-full" aria-hidden="true">
          <rect x="16" y="46" width="9" height="18" rx="2.5" fill="#BAE6FD" />
          <rect x="29" y="38" width="9" height="26" rx="2.5" fill="#34D399" />
          <rect x="42" y="30" width="9" height="34" rx="2.5" fill="#FFC928" />
          <rect x="55" y="22" width="9" height="42" rx="2.5" fill="#FFFFFF" />
          <path d="M18 40l14-9 13 5 17-19" fill="none" stroke="#FEF08A" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M54 17h9v9" fill="none" stroke="#FEF08A" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'installation':
      return (
        <svg viewBox="0 0 80 80" className="w-full h-full" aria-hidden="true">
          <line x1="14" y1="62" x2="66" y2="62" stroke="#E0F2FE" strokeWidth="3" strokeLinecap="round" />
          <path d="M16 44l40-18 8 10-40 18z" fill="#0878D1" stroke="#FFFFFF" strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M27 39l8 10M39 34l8 10M49 29l8 10" stroke="#7DD3FC" strokeWidth="1.8" />
          <path d="M26 52v10M52 40v22" stroke="#FFC928" strokeWidth="3" strokeLinecap="round" />
          <path d="M26 62A14 14 0 0 1 39 48" fill="none" stroke="#FEF08A" strokeWidth="2" strokeDasharray="3 2" />
        </svg>
      );
    case 'efficiency':
      return (
        <svg viewBox="0 0 80 80" className="w-full h-full" aria-hidden="true">
          <path d="M16 54a24 24 0 1 1 48 0" fill="none" stroke="#E0E7FF" strokeWidth="7" strokeLinecap="round" opacity="0.35" />
          <path d="M16 54a24 24 0 0 1 41-17" fill="none" stroke="#34D399" strokeWidth="7" strokeLinecap="round" />
          <path d="M57 37a24 24 0 0 1 7 17" fill="none" stroke="#FFC928" strokeWidth="7" strokeLinecap="round" />
          <line x1="40" y1="54" x2="54" y2="33" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="40" cy="54" r="5" fill="#FFC928" stroke="#FFFFFF" strokeWidth="2" />
        </svg>
      );
    case 'offgrid':
      return (
        <svg viewBox="0 0 80 80" className="w-full h-full" aria-hidden="true">
          <path d="M10 60c10-12 22-14 34-8 10 5 18 4 26-2v18H10z" fill="#10B981" opacity="0.65" />
          <path d="M24 38l16-14 16 14v20H24V38z" fill="#FFFFFF" fillOpacity="0.95" />
          <path d="M26 36l14-12 14 12" fill="none" stroke="#0878D1" strokeWidth="5" strokeLinejoin="round" />
          <rect x="36" y="45" width="8" height="13" rx="1" fill="#073B5C" />
          <circle cx="60" cy="18" r="7" fill="#FFC928" />
        </svg>
      );
    case 'maintenance':
      return (
        <svg viewBox="0 0 80 80" className="w-full h-full" aria-hidden="true">
          <path d="M16 40h42l6 20H12l4-20z" fill="#0284C7" stroke="#E0F2FE" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M29 40l-2 20M43 40l2 20M14 50h48" stroke="#BAE6FD" strokeWidth="1.6" />
          <path d="M27 16c0 0-8 9-8 14a8 8 0 1 0 16 0c0-5-8-14-8-14z" fill="#E0F2FE" />
          <path d="M51 12c0 0-6 7-6 11a6 6 0 1 0 12 0c0-4-6-11-6-11z" fill="#FEF08A" />
        </svg>
      );
    case 'business':
      return (
        <svg viewBox="0 0 80 80" className="w-full h-full" aria-hidden="true">
          <rect x="18" y="28" width="16" height="36" rx="2" fill="#E0E7FF" />
          <rect x="38" y="16" width="24" height="48" rx="2" fill="#FFFFFF" />
          <rect x="44" y="23" width="4" height="4" fill="#7C3AED" />
          <rect x="52" y="23" width="4" height="4" fill="#7C3AED" />
          <rect x="44" y="32" width="4" height="4" fill="#0878D1" />
          <rect x="52" y="32" width="4" height="4" fill="#0878D1" />
          <rect x="44" y="41" width="4" height="4" fill="#06B6D4" />
          <rect x="52" y="41" width="4" height="4" fill="#06B6D4" />
          <circle cx="26" cy="18" r="7" fill="#FFC928" />
          <text x="26" y="21.5" textAnchor="middle" fill="#78350F" fontSize="9" fontWeight="900">$</text>
        </svg>
      );
    case 'renewable':
    default:
      return (
        <svg viewBox="0 0 80 80" className="w-full h-full" aria-hidden="true">
          <line x1="48" y1="30" x2="48" y2="66" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M48 30l-3-18 6 0-3 18z" fill="#FFFFFF" />
          <path d="M48 30l16 9-3 5-13-14z" fill="#E0F2FE" />
          <path d="M48 30l-16 9 3 5 13-14z" fill="#E0F2FE" />
          <circle cx="48" cy="30" r="3.5" fill="#FFC928" />
          <path d="M12 52h26l4 12H8l4-12z" fill="#0878D1" stroke="#E0F2FE" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="24" cy="22" r="8" fill="#FFC928" />
        </svg>
      );
  }
}

export function CategoryArt({
  category,
  size = 'md',
  active = false,
  labelInside = false,
}: CategoryArtProps) {
  const outerSize =
    size === 'sm'
      ? 'w-16 h-16 p-[3px]'
      : size === 'lg'
      ? 'w-28 h-28 sm:w-32 sm:h-32 p-[5px]'
      : 'w-[104px] h-[104px] sm:w-[114px] sm:h-[114px] p-[4px]';

  const emblemPad = labelInside
    ? 'w-11 h-11 sm:w-12 sm:h-12 -mt-4'
    : size === 'sm'
    ? 'w-10 h-10'
    : size === 'lg'
    ? 'w-16 h-16 sm:w-20 sm:h-20'
    : 'w-14 h-14 sm:w-16 sm:h-16';

  return (
    <div
      className={`relative rounded-full bg-gradient-to-br ${category.ringGradient} ${outerSize} transition-transform duration-300 ${
        active ? 'scale-105' : ''
      }`}
      style={{
        boxShadow: active
          ? `0 12px 28px -6px ${category.glowColor}, 0 0 0 4px rgba(255,255,255,0.65)`
          : `0 10px 22px -8px ${category.glowColor}`,
      }}
    >
      <div
        className={`relative w-full h-full rounded-full overflow-hidden border-[2.5px] border-white/90 bg-gradient-to-br ${category.bgGradient} flex flex-col items-center justify-center`}
      >
        {/* Soft glossy dome highlight */}
        <div
          className="pointer-events-none absolute -top-5 -left-4 w-24 h-16 rounded-full bg-white/25 blur-[6px]"
          aria-hidden="true"
        />
        <div className={`relative z-10 ${emblemPad} drop-shadow-md`}>
          <CategoryEmblemSvg id={category.emblemId} />
        </div>
        {labelInside && (
          <span className="relative z-10 -mt-1 px-2 text-center font-display text-[11px] font-extrabold leading-[1.1] text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]">
            {category.shortLabel}
          </span>
        )}
      </div>
    </div>
  );
}
