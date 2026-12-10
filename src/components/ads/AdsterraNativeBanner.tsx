import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

const NATIVE_SCRIPT_SRC = 'https://bauval.org/21/e129417c0bbef85ad7d27f241184f4d3';
const NATIVE_CONTAINER_ID = 'container-e129417c0bbef85ad7d27f241184f4d3';

interface AdsterraNativeBannerProps {
  className?: string;
}

export function AdsterraNativeBanner({ className = '' }: AdsterraNativeBannerProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    // Guarantee the exact container ID is never duplicated in the active DOM
    const existingContainers = document.querySelectorAll(`#${NATIVE_CONTAINER_ID}`);
    if (existingContainers.length > 1) {
      return;
    }

    // Remove any leftover script from a previous SPA route so it only executes once per page
    const previousScripts = document.querySelectorAll('script[data-adsterra-native="true"]');
    previousScripts.forEach((node) => node.remove());

    const container = host.querySelector(`#${NATIVE_CONTAINER_ID}`);
    if (container) {
      container.innerHTML = '';
    }

    const script = document.createElement('script');
    script.async = true;
    script.setAttribute('fetchpriority', 'high');
    script.setAttribute('data-cfasync', 'false');
    script.setAttribute('data-adsterra-native', 'true');
    script.src = NATIVE_SCRIPT_SRC;

    host.appendChild(script);

    return () => {
      script.remove();
      if (container) {
        container.innerHTML = '';
      }
    };
  }, [pathname]);

  return (
    <aside
      aria-label="Sponsored Content"
      className={`w-full max-w-full overflow-hidden my-6 ${className}`}
    >
      <div className="bg-white dark:bg-[#112218] rounded-2xl border border-[#DCE9DE] dark:border-[#1E3A2A] p-4 sm:p-5">
        <p className="text-[11px] font-medium tracking-wider uppercase text-[#647568] dark:text-[#86A391] mb-3 select-none">
          Sponsored Recommendations
        </p>
        <div
          ref={hostRef}
          className="w-full min-h-[120px] flex flex-col items-center justify-center overflow-hidden"
        >
          <div id={NATIVE_CONTAINER_ID} className="w-full" />
        </div>
      </div>
    </aside>
  );
}
