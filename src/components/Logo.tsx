interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'dark' | 'light';
}

export function Logo({ size = 'md', variant = 'dark' }: LogoProps) {
  const iconClass =
    size === 'sm' ? 'w-8 h-8' : size === 'lg' ? 'w-11 h-11' : 'w-9 h-9 sm:w-10 sm:h-10';
  const textClass =
    size === 'sm'
      ? 'text-[17px]'
      : size === 'lg'
      ? 'text-[23px]'
      : 'text-[19px] sm:text-[21px]';

  const rajColor = variant === 'light' ? 'text-[#073B5C] dark:text-white' : 'text-white';
  const boxColor = variant === 'light' ? 'text-[#0878D1] dark:text-[#FFC928]' : 'text-[#FFC928]';

  return (
    <span className="inline-flex items-center gap-2 select-none">
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${iconClass} shrink-0 drop-shadow-[0_2px_8px_rgba(255,201,40,0.45)]`}
        aria-hidden="true"
      >
        <g stroke="#FFC928" strokeWidth="3.2" strokeLinecap="round">
          <line x1="27" y1="6" x2="27" y2="11" />
          <line x1="11" y1="22" x2="6" y2="22" />
          <line x1="48" y1="22" x2="43" y2="22" />
          <line x1="15.5" y1="10.5" x2="12" y2="7" />
          <line x1="38.5" y1="10.5" x2="42" y2="7" />
        </g>
        <circle cx="27" cy="22" r="10.5" fill="#FFC928" />
        <circle cx="27" cy="22" r="6.8" fill="#FEF08A" />
        <path
          d="M14 36h38l5 20H9l5-20z"
          fill="#0878D1"
          stroke="#FFFFFF"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        <path d="M27 36l-2.5 20M40 36l2.5 20M11.5 46h43" stroke="#BAE6FD" strokeWidth="2.2" />
        <path d="M16.5 39h10l-3 14h-9l2-14z" fill="#FFFFFF" opacity="0.2" />
      </svg>
      <span className={`font-display font-extrabold tracking-tight leading-none ${textClass}`}>
        <span className={rajColor}>RajSolar</span>
        <span className={boxColor}>Box</span>
      </span>
    </span>
  );
}
