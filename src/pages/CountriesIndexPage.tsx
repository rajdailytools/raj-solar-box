import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Globe } from 'lucide-react';
import { COUNTRIES } from '../data/countries';
import { getToolsByCountry } from '../data/tools';
import { CountryCode } from '../types';
import { useSeo } from '../utils/seo';
import { Breadcrumbs } from '../components/Breadcrumbs';

interface CountriesIndexPageProps {
  preferredCountry?: CountryCode;
  rememberCountry: boolean;
  onSelectCountry: (code: CountryCode) => void;
  onToggleRememberCountry: (val: boolean) => void;
}

export function CountriesIndexPage({
  preferredCountry,
  rememberCountry,
  onSelectCountry,
  onToggleRememberCountry,
}: CountriesIndexPageProps) {
  useSeo({
    title: 'Solar Calculators for 10 Countries | RajSolarBox',
    description:
      'Choose your country for localized solar calculators covering grid voltage, frequency, peak sun hour guidance and 9 international currencies.',
    path: '/countries',
  });

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 sm:pt-8 space-y-6 animate-fade-up">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Countries' }]} />

      <div className="rounded-3xl bg-gradient-to-br from-[#073B5C] via-[#0B557E] to-[#16A765] p-6 sm:p-9 text-white shadow-xl border border-[#38BDF8]/25">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.16em] text-[#FFC928] mb-2">
              <Globe className="w-3.5 h-3.5" /> International Solar Hub
            </p>
            <h1 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight">
              Solar Tools by Country
            </h1>
            <p className="mt-2 text-sm sm:text-base text-[#DCEEFF]">
              Select any of our 10 supported countries to browse solar calculators with country-specific
              search, currency notes, grid voltage standards and irradiance guidance.
            </p>
          </div>

          <label className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-white/15 border border-white/25 text-xs sm:text-sm font-bold cursor-pointer">
            <input
              type="checkbox"
              checked={rememberCountry}
              onChange={(e) => onToggleRememberCountry(e.target.checked)}
              className="accent-[#FFC928] w-4 h-4"
            />
            Remember my country
          </label>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
        {COUNTRIES.map((country) => {
          const isSelected = preferredCountry === country.code;
          const toolCount = getToolsByCountry(country.code).length;
          return (
            <Link
              key={country.code}
              to={`/country/${country.slug}`}
              onClick={() => onSelectCountry(country.code)}
              className={`group flex flex-col rounded-3xl bg-white dark:bg-[#0D2038] border p-5 sm:p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-xl ${
                isSelected
                  ? 'border-[#0878D1] ring-2 ring-[#0878D1]/20'
                  : 'border-[#D5E4F5] dark:border-[#1B3656] hover:border-[#0878D1]/60'
              }`}
            >
              <div className="flex items-start justify-between gap-3 mb-4">
                <div className="flex items-center gap-3.5">
                  <span className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-[#F3F7FF] to-[#DBEAFE] dark:from-[#071426] dark:to-[#132C4A] border-2 border-[#0878D1]/30 text-4xl shadow-md group-hover:scale-105 transition-transform">
                    {country.flag}
                  </span>
                  <div>
                    <h2 className="font-display text-lg font-extrabold text-[#102A43] dark:text-white group-hover:text-[#0878D1] dark:group-hover:text-[#FFC928] transition-colors">
                      {country.name}
                    </h2>
                    <p className="text-xs font-bold text-[#16A765]">
                      {country.currency} ({country.currencySymbol}) · {toolCount} Tools
                    </p>
                  </div>
                </div>
                {isSelected && (
                  <CheckCircle2 className="w-5 h-5 text-[#0878D1] shrink-0" aria-label="Preferred country" />
                )}
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs mb-4 rounded-2xl bg-[#F3F7FF] dark:bg-[#071426] p-3">
                <div>
                  <span className="block text-[#526B82] dark:text-[#7E9EBC]">Grid Voltage</span>
                  <span className="font-bold text-[#102A43] dark:text-white">{country.gridVoltage}</span>
                </div>
                <div>
                  <span className="block text-[#526B82] dark:text-[#7E9EBC]">Sun Hours</span>
                  <span className="font-bold text-[#102A43] dark:text-white">{country.typicalSunHoursHint}</span>
                </div>
              </div>

              <p className="text-sm text-[#526B82] dark:text-[#9CB8D4] line-clamp-2 flex-1 mb-4">
                {country.overview}
              </p>

              <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0878D1] dark:text-[#FFC928] group-hover:text-[#7C3AED] transition-colors">
                Explore {country.shortName} Solar Tools
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
