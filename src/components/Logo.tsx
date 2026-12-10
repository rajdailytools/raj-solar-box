interface LogoProps {
  size?: 'sm' | 'md';
}

export function Logo({ size = 'md' }: LogoProps) {
  const iconDim = size === 'sm' ? 'w-9 h-9 rounded-xl' : 'w-10 h-10 rounded-xl';
  const textSize = size === 'sm' ? 'text-lg' : 'text-xl';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      <span
        className={`${iconDim} bg-gradient-to-br from-[#14532D] to-[#059669] flex items-center justify-center shadow-sm shrink-0`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 36 36" className="w-6 h-6" fill="none">
          <circle cx="18" cy="11.5" r="4.2" fill="#EAB308" />
          <path
            d="M18 4.2v1.6M12.2 6.6l1.1 1.1M23.8 6.6l-1.1 1.1M9.5 11.5h1.6M24.9 11.5h1.6"
            stroke="#FDE047"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M9.5 20.5h17l2.5 8.5H7l2.5-8.5z"
            fill="#FFFFFF"
            fillOpacity="0.16"
            stroke="#FFFFFF"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M14.8 20.5l-1.2 8.5M21.2 20.5l1.2 8.5M8.4 24.8h19.2"
            stroke="#FFFFFF"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span className={`font-extrabold tracking-tight font-[var(--font-display)] ${textSize}`}>
        <span className="text-[#172B20] dark:text-[#EFF7F1]">Raj</span>
        <span className="text-[#14532D] dark:text-[#34D399]">SolarBox</span>
      </span>
    </span>
  );
}
