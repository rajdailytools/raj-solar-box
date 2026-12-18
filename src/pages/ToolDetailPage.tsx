import { FormEvent, useEffect, useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  Bookmark,
  Calculator,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Info,
  ListChecks,
  Plus,
  RotateCcw,
  ShieldAlert,
  Trash2,
} from 'lucide-react';
import { getCategoryById, getPublishedTools, getToolBySlug } from '../data/tools';
import { getCountryByCode } from '../data/countries';
import { ApplianceRow, CalculationResult, CountryCode, SolarToolDefinition } from '../types';
import { CalculatorValues, runSolarCalculation } from '../utils/solarCalculations';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ToolIcon } from '../components/ToolIcon';
import { ToolCard } from '../components/ToolCard';
import { FaqAccordion } from '../components/FaqAccordion';
import { SITE_URL, useSeo } from '../utils/seo';
import { NotFoundPage } from './NotFoundPage';
import {
  Adsterra160x600,
  Adsterra300x250,
  AdsterraNativeBanner,
} from '../components/ads';

interface ToolDetailPageProps {
  isBookmarked: (slug: string) => boolean;
  onToggleBookmark: (slug: string) => void;
  preferredCountry: CountryCode | 'all';
}

const DEFAULT_APPLIANCES: ApplianceRow[] = [
  { id: '1', name: 'LED Lights', watts: 12, quantity: 6, hoursPerDay: 6 },
  { id: '2', name: 'Ceiling Fans / Ventilation', watts: 70, quantity: 3, hoursPerDay: 10 },
  { id: '3', name: 'Refrigerator (Avg Duty)', watts: 150, quantity: 1, hoursPerDay: 12 },
  { id: '4', name: 'Inverter Air Conditioner', watts: 1100, quantity: 1, hoursPerDay: 6 },
  { id: '5', name: 'TV / Wi-Fi / Laptop', watts: 120, quantity: 1, hoursPerDay: 6 },
];

const LATITUDE_PRESETS = [
  { label: 'New Delhi (28.6°)', lat: '28.6' },
  { label: 'New York (40.7°)', lat: '40.7' },
  { label: 'London (51.5°)', lat: '51.5' },
  { label: 'Toronto (43.7°)', lat: '43.7' },
  { label: 'Sydney (-33.9°)', lat: '-33.9' },
  { label: 'Berlin (52.5°)', lat: '52.5' },
  { label: 'Dubai (25.2°)', lat: '25.2' },
  { label: 'Singapore (1.3°)', lat: '1.3' },
  { label: 'Tokyo (35.7°)', lat: '35.7' },
];

function buildInitialValues(
  tool: SolarToolDefinition,
  activeCountryCode?: CountryCode
): CalculatorValues {
  const init: CalculatorValues = {};
  const countryProfile = activeCountryCode ? getCountryByCode(activeCountryCode) : undefined;
  tool.inputs.forEach((field) => {
    if (field.key === 'currency' && countryProfile) {
      init[field.key] = countryProfile.currency;
    } else {
      init[field.key] = String(field.defaultValue);
    }
  });
  return init;
}

export function ToolDetailPage({
  isBookmarked,
  onToggleBookmark,
  preferredCountry,
}: ToolDetailPageProps) {
  const { slug } = useParams<{ slug: string }>();
  const [searchParams] = useSearchParams();
  const tool = slug ? getToolBySlug(slug) : undefined;

  if (!tool) {
    return <NotFoundPage />;
  }

  const urlCountry = searchParams.get('country')?.toLowerCase() as CountryCode | undefined;
  const resolvedCountry =
    urlCountry && getCountryByCode(urlCountry)
      ? urlCountry
      : preferredCountry !== 'all'
      ? preferredCountry
      : undefined;

  return (
    <ToolCalculatorView
      key={`${tool.slug}-${resolvedCountry || 'default'}`}
      tool={tool}
      activeCountry={resolvedCountry}
      bookmarked={isBookmarked(tool.slug)}
      isBookmarked={isBookmarked}
      onToggleBookmark={onToggleBookmark}
    />
  );
}

interface ToolCalculatorViewProps {
  tool: SolarToolDefinition;
  activeCountry?: CountryCode;
  bookmarked: boolean;
  isBookmarked: (slug: string) => boolean;
  onToggleBookmark: (slug: string) => void;
}

function ToolCalculatorView({
  tool,
  activeCountry,
  bookmarked,
  isBookmarked,
  onToggleBookmark,
}: ToolCalculatorViewProps) {
  const [values, setValues] = useState<CalculatorValues>(() =>
    buildInitialValues(tool, activeCountry)
  );
  const [appliances, setAppliances] = useState<ApplianceRow[]>(() =>
    DEFAULT_APPLIANCES.map((row) => ({ ...row }))
  );
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [result, setResult] = useState<CalculationResult | null>(() => {
    const initial = runSolarCalculation(
      tool.slug,
      buildInitialValues(tool, activeCountry),
      DEFAULT_APPLIANCES
    );
    return initial.result ?? null;
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [tool.slug]);

  const categoryMeta = getCategoryById(tool.category);
  const activeCountryProfile = activeCountry ? getCountryByCode(activeCountry) : undefined;

  useSeo({
    title: tool.metaTitle,
    description: tool.metaDescription,
    path: tool.canonicalPath,
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: tool.name,
        url: `${SITE_URL}${tool.canonicalPath}`,
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'All',
        description: tool.metaDescription,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: tool.faqs.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer },
        })),
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Solar Tools', item: `${SITE_URL}/tools` },
          ...(categoryMeta
            ? [
                {
                  '@type': 'ListItem',
                  position: 3,
                  name: categoryMeta.label,
                  item: `${SITE_URL}/category/${categoryMeta.slug}`,
                },
              ]
            : []),
          {
            '@type': 'ListItem',
            position: categoryMeta ? 4 : 3,
            name: tool.name,
            item: `${SITE_URL}${tool.canonicalPath}`,
          },
        ],
      },
    ],
  });

  const visibleInputs = useMemo(() => {
    if (tool.slug === 'solar-panel-wattage-calculator') {
      const mode = values.mode || 'vi';
      return tool.inputs.filter((field) => {
        if (field.key === 'vmp' || field.key === 'imp') return mode === 'vi';
        if (field.key === 'length' || field.key === 'width' || field.key === 'panelEfficiency') {
          return mode === 'area';
        }
        return true;
      });
    }
    return tool.inputs;
  }, [tool, values.mode]);

  const relatedTools = useMemo(() => {
    const published = getPublishedTools();
    return tool.relatedSlugs
      .map((s) => published.find((t) => t.slug === s))
      .filter((t): t is SolarToolDefinition => Boolean(t));
  }, [tool.relatedSlugs]);

  const handleCalculate = (e: FormEvent) => {
    e.preventDefault();
    const outcome = runSolarCalculation(tool.slug, values, appliances);
    if (outcome.error) {
      setError(outcome.error);
      setResult(null);
    } else if (outcome.result) {
      setError(null);
      setResult(outcome.result);
    }
  };

  const handleReset = () => {
    const fresh = buildInitialValues(tool, activeCountry);
    const freshApps = DEFAULT_APPLIANCES.map((row) => ({ ...row }));
    setValues(fresh);
    setAppliances(freshApps);
    setError(null);
    const outcome = runSolarCalculation(tool.slug, fresh, freshApps);
    setResult(outcome.result ?? null);
  };

  const handleCopyResult = async () => {
    if (!result) return;
    const summaryLines = [
      `${tool.name} — RajSolarBox Estimate`,
      `${result.headlineLabel}: ${result.headlineValue}`,
      result.headlineSubtext,
      '',
      ...result.metrics.map((m) => `• ${m.label}: ${m.value}${m.sublabel ? ` (${m.sublabel})` : ''}`),
      '',
      `Calculated at ${SITE_URL}${tool.canonicalPath}`,
    ];
    try {
      await navigator.clipboard.writeText(summaryLines.join('\n'));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const updateAppliance = (id: string, field: keyof ApplianceRow, val: string) => {
    setAppliances((prev) =>
      prev.map((row) => {
        if (row.id !== id) return row;
        if (field === 'name') return { ...row, name: val };
        return { ...row, [field]: val === '' ? 0 : Number(val) };
      })
    );
  };

  const addApplianceRow = () => {
    setAppliances((prev) => [
      ...prev,
      {
        id: String(Date.now()),
        name: 'New Appliance',
        watts: 100,
        quantity: 1,
        hoursPerDay: 2,
      },
    ]);
  };

  const removeApplianceRow = (id: string) => {
    setAppliances((prev) => prev.filter((row) => row.id !== id));
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
      <div className="xl:grid xl:grid-cols-[minmax(0,1fr)_180px] xl:gap-8 xl:items-start">
        <div className="min-w-0 space-y-10">
          <div>
            <Breadcrumbs
              items={[
                { label: 'Home', to: '/' },
                { label: 'Solar Tools', to: '/tools' },
                ...(categoryMeta
                  ? [{ label: categoryMeta.label, to: `/category/${categoryMeta.slug}` }]
                  : []),
                { label: tool.name },
              ]}
            />

            {/* Tool Header Card */}
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-2xl bg-[#14532D]/10 dark:bg-[#059669]/20 text-[#14532D] dark:text-[#34D399] flex items-center justify-center shrink-0">
                  <ToolIcon name={tool.icon} className="w-7 h-7" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#059669] dark:text-[#34D399] mb-1">
                    <span>{tool.category}</span>
                    <span aria-hidden="true">&middot;</span>
                    <span>{tool.toolType}</span>
                    {activeCountryProfile && (
                      <>
                        <span aria-hidden="true">&middot;</span>
                        <span>
                          {activeCountryProfile.flag} {activeCountryProfile.shortName} (
                          {activeCountryProfile.currency})
                        </span>
                      </>
                    )}
                  </div>
                  <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#193326] dark:text-[#EFF7F1] tracking-tight mb-2">
                    {tool.name}
                  </h1>
                  <p className="text-sm sm:text-base text-[#64756E] dark:text-[#97B09F] max-w-2xl leading-relaxed">
                    {tool.description}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onToggleBookmark(tool.slug)}
                aria-pressed={bookmarked}
                className={`self-start inline-flex items-center gap-2 px-4 py-2 rounded-xl border text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  bookmarked
                    ? 'bg-[#EAB308]/15 border-[#EAB308] text-[#193326] dark:text-[#FEF08A]'
                    : 'bg-white dark:bg-[#112218] border-[#DCE8D8] dark:border-[#1E3A2A] text-[#64756E] dark:text-[#97B09F] hover:border-[#059669]'
                }`}
              >
                <Bookmark className={`w-4 h-4 ${bookmarked ? 'fill-current text-[#EAB308]' : ''}`} />
                {bookmarked ? 'Bookmarked' : 'Save Tool'}
              </button>
            </div>
          </div>

          {/* INTERACTIVE CALCULATOR CARD */}
          <section className="bg-white dark:bg-[#112218] rounded-2xl border border-[#DCE8D8] dark:border-[#1E3A2A] shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-[#DCE8D8] dark:border-[#1E3A2A] bg-[#F5FAF5]/70 dark:bg-[#0F1F16] flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-sm font-bold text-[#193326] dark:text-[#EFF7F1]">
                <Calculator className="w-4 h-4 text-[#059669]" />
                <span>Enter Your Parameters</span>
              </div>
              <span className="text-xs text-[#64756E] dark:text-[#97B09F]">
                All inputs stay in your browser
              </span>
            </div>

            <form onSubmit={handleCalculate} noValidate className="p-6 space-y-6">
              {/* Quick City Latitude Presets for Solar Panel Angle Calculator */}
              {tool.slug === 'solar-panel-angle-calculator' && (
                <div>
                  <p className="text-xs font-semibold text-[#64756E] dark:text-[#97B09F] mb-2">
                    Quick Global City Latitude Presets:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {LATITUDE_PRESETS.map((city) => (
                      <button
                        key={city.label}
                        type="button"
                        onClick={() => {
                          const next = { ...values, latitude: city.lat };
                          setValues(next);
                          const outcome = runSolarCalculation(tool.slug, next, appliances);
                          if (outcome.result) {
                            setError(null);
                            setResult(outcome.result);
                          }
                        }}
                        className="px-3 py-1.5 rounded-lg text-xs font-medium bg-[#F5FAF5] dark:bg-[#0F1F16] border border-[#DCE8D8] dark:border-[#1E3A2A] text-[#193326] dark:text-[#EFF7F1] hover:border-[#059669] transition-colors cursor-pointer"
                      >
                        {city.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Standard Input Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {visibleInputs.map((field) => (
                  <div key={field.key} className="space-y-1.5">
                    <label
                      htmlFor={`input-${field.key}`}
                      className="block text-sm font-semibold text-[#193326] dark:text-[#EFF7F1]"
                    >
                      {field.label}
                    </label>
                    {field.type === 'select' && field.options ? (
                      <select
                        id={`input-${field.key}`}
                        value={values[field.key] ?? ''}
                        onChange={(e) =>
                          setValues((prev) => ({ ...prev, [field.key]: e.target.value }))
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5FAF5]/60 dark:bg-[#0B1710] border border-[#DCE8D8] dark:border-[#1E3A2A] text-sm text-[#193326] dark:text-[#EFF7F1] focus:outline-none focus:border-[#059669] focus:ring-2 focus:ring-[#059669]/20"
                      >
                        {field.options.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <div className="relative">
                        <input
                          id={`input-${field.key}`}
                          type="number"
                          step={field.step ?? 'any'}
                          value={values[field.key] ?? ''}
                          onChange={(e) =>
                            setValues((prev) => ({ ...prev, [field.key]: e.target.value }))
                          }
                          placeholder={field.placeholder ?? String(field.defaultValue)}
                          className={`w-full px-3.5 py-2.5 rounded-xl bg-[#F5FAF5]/60 dark:bg-[#0B1710] border border-[#DCE8D8] dark:border-[#1E3A2A] text-sm text-[#193326] dark:text-[#EFF7F1] tabular-nums focus:outline-none focus:border-[#059669] focus:ring-2 focus:ring-[#059669]/20 ${
                            field.unit ? 'pr-20' : ''
                          }`}
                        />
                        {field.unit && (
                          <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-medium text-[#64756E] dark:text-[#86A391] pointer-events-none">
                            {field.unit}
                          </span>
                        )}
                      </div>
                    )}
                    {field.helperText && (
                      <p className="text-xs text-[#64756E] dark:text-[#86A391] leading-snug">
                        {field.helperText}
                      </p>
                    )}
                  </div>
                ))}
              </div>

              {/* Interactive Appliance Table for Daily Electricity Consumption Calculator */}
              {tool.isApplianceBuilder && (
                <div className="space-y-3 pt-2">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-sm font-bold text-[#193326] dark:text-[#EFF7F1]">
                      Household / Office Appliances
                    </h2>
                    <button
                      type="button"
                      onClick={addApplianceRow}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#14532D]/10 dark:bg-[#059669]/20 text-[#14532D] dark:text-[#34D399] hover:bg-[#14532D]/20 transition-colors cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      Add Appliance
                    </button>
                  </div>

                  <div className="overflow-x-auto border border-[#DCE8D8] dark:border-[#1E3A2A] rounded-xl">
                    <table className="w-full text-left text-sm min-w-[560px]">
                      <thead className="bg-[#F5FAF5] dark:bg-[#0F1F16] text-xs font-semibold uppercase tracking-wider text-[#64756E] dark:text-[#97B09F]">
                        <tr>
                          <th className="px-3 py-2.5">Appliance</th>
                          <th className="px-3 py-2.5 w-28">Watts (W)</th>
                          <th className="px-3 py-2.5 w-24">Qty</th>
                          <th className="px-3 py-2.5 w-28">Hours / Day</th>
                          <th className="px-3 py-2.5 w-14 text-center">Remove</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#DCE8D8] dark:divide-[#1E3A2A]">
                        {appliances.map((row) => (
                          <tr key={row.id}>
                            <td className="p-2">
                              <input
                                type="text"
                                aria-label="Appliance name"
                                value={row.name}
                                onChange={(e) => updateAppliance(row.id, 'name', e.target.value)}
                                className="w-full px-2.5 py-1.5 rounded-lg bg-[#F5FAF5]/60 dark:bg-[#0B1710] border border-[#DCE8D8] dark:border-[#1E3A2A] text-sm text-[#193326] dark:text-[#EFF7F1]"
                              />
                            </td>
                            <td className="p-2">
                              <input
                                type="number"
                                min={0}
                                aria-label="Appliance wattage"
                                value={row.watts}
                                onChange={(e) => updateAppliance(row.id, 'watts', e.target.value)}
                                className="w-full px-2.5 py-1.5 rounded-lg bg-[#F5FAF5]/60 dark:bg-[#0B1710] border border-[#DCE8D8] dark:border-[#1E3A2A] text-sm tabular-nums text-[#193326] dark:text-[#EFF7F1]"
                              />
                            </td>
                            <td className="p-2">
                              <input
                                type="number"
                                min={0}
                                aria-label="Appliance quantity"
                                value={row.quantity}
                                onChange={(e) => updateAppliance(row.id, 'quantity', e.target.value)}
                                className="w-full px-2.5 py-1.5 rounded-lg bg-[#F5FAF5]/60 dark:bg-[#0B1710] border border-[#DCE8D8] dark:border-[#1E3A2A] text-sm tabular-nums text-[#193326] dark:text-[#EFF7F1]"
                              />
                            </td>
                            <td className="p-2">
                              <input
                                type="number"
                                min={0}
                                max={24}
                                step={0.5}
                                aria-label="Hours per day"
                                value={row.hoursPerDay}
                                onChange={(e) =>
                                  updateAppliance(row.id, 'hoursPerDay', e.target.value)
                                }
                                className="w-full px-2.5 py-1.5 rounded-lg bg-[#F5FAF5]/60 dark:bg-[#0B1710] border border-[#DCE8D8] dark:border-[#1E3A2A] text-sm tabular-nums text-[#193326] dark:text-[#EFF7F1]"
                              />
                            </td>
                            <td className="p-2 text-center">
                              <button
                                type="button"
                                onClick={() => removeApplianceRow(row.id)}
                                aria-label={`Remove ${row.name}`}
                                className="p-1.5 rounded-lg text-[#64756E] hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors cursor-pointer"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Validation Error Alert */}
              {error && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 p-4 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/60 text-sm text-red-800 dark:text-red-200"
                >
                  <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#14532D] to-[#059669] hover:from-[#166534] hover:to-[#047857] text-white font-semibold text-sm shadow-sm transition-all cursor-pointer"
                >
                  <Calculator className="w-4 h-4" />
                  Calculate Estimate
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#F5FAF5] dark:bg-[#0F1F16] hover:bg-[#DCE8D8]/60 dark:hover:bg-[#173022] text-[#193326] dark:text-[#EFF7F1] border border-[#DCE8D8] dark:border-[#1E3A2A] font-semibold text-sm transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  Reset Defaults
                </button>
              </div>
            </form>

            {/* CALCULATION RESULTS PANEL */}
            {result && (
              <div className="border-t border-[#DCE8D8] dark:border-[#1E3A2A] p-6 bg-[#F5FAF5]/50 dark:bg-[#0D1C13] space-y-6">
                {/* Primary Result Banner */}
                <div className="rounded-2xl bg-gradient-to-br from-[#14532D] to-[#059669] p-6 text-white shadow-sm">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#FDE047]">
                      {result.headlineLabel}
                    </p>
                    <div className="flex items-center gap-2.5">
                      <span className="text-xs font-medium text-white/85">Planning Estimate</span>
                      <button
                        type="button"
                        onClick={handleCopyResult}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/15 hover:bg-white/25 text-xs font-semibold text-white transition-colors cursor-pointer"
                      >
                        {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                        {copied ? 'Copied!' : 'Copy Result'}
                      </button>
                    </div>
                  </div>
                  <p className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight tabular-nums mb-1.5">
                    {result.headlineValue}
                  </p>
                  <p className="text-sm text-white/90">{result.headlineSubtext}</p>
                </div>

                {/* Secondary Metrics Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {result.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="bg-white dark:bg-[#112218] rounded-xl border border-[#DCE8D8] dark:border-[#1E3A2A] p-4"
                    >
                      <p className="text-xs font-medium text-[#64756E] dark:text-[#97B09F] mb-1">
                        {metric.label}
                      </p>
                      <p className="text-lg font-bold text-[#193326] dark:text-[#EFF7F1] tabular-nums">
                        {metric.value}
                      </p>
                      {metric.sublabel && (
                        <p className="text-xs text-[#059669] dark:text-[#34D399] mt-0.5">
                          {metric.sublabel}
                        </p>
                      )}
                    </div>
                  ))}
                </div>

                {/* Breakdown Table with Visual Progress Bars */}
                {result.breakdownRows && result.breakdownRows.length > 0 && (
                  <div className="bg-white dark:bg-[#112218] rounded-xl border border-[#DCE8D8] dark:border-[#1E3A2A] overflow-hidden">
                    <div className="px-4 py-3 border-b border-[#DCE8D8] dark:border-[#1E3A2A] bg-[#F5FAF5]/60 dark:bg-[#0F1F16]">
                      <h3 className="text-sm font-bold text-[#193326] dark:text-[#EFF7F1]">
                        {result.breakdownTitle || 'Calculation Breakdown (Estimate)'}
                      </h3>
                    </div>
                    <div className="divide-y divide-[#DCE8D8]/70 dark:divide-[#1E3A2A]">
                      {result.breakdownRows.map((row) => (
                        <div key={row.label} className="px-4 py-3 space-y-2 text-sm">
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                            <div>
                              <span className="text-[#193326] dark:text-[#EFF7F1] font-medium">
                                {row.label}
                              </span>
                              {row.note && (
                                <span className="block text-xs text-[#64756E] dark:text-[#86A391]">
                                  {row.note}
                                </span>
                              )}
                            </div>
                            <span className="font-semibold text-[#14532D] dark:text-[#34D399] tabular-nums">
                              {row.value}
                            </span>
                          </div>
                          {typeof row.barPct === 'number' && (
                            <div
                              className="w-full h-1.5 rounded-full bg-[#DCE8D8]/70 dark:bg-[#1E3A2A] overflow-hidden"
                              aria-hidden="true"
                            >
                              <div
                                className="h-full rounded-full bg-gradient-to-r from-[#14532D] to-[#059669]"
                                style={{ width: `${Math.max(2, Math.min(100, row.barPct))}%` }}
                              />
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Assumptions & Estimate Notice */}
                <div className="rounded-xl bg-white dark:bg-[#112218] border border-[#DCE8D8] dark:border-[#1E3A2A] p-4 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#14532D] dark:text-[#EAB308]">
                    <Info className="w-4 h-4 shrink-0" />
                    <span>Assumptions &amp; Estimate Notice</span>
                  </div>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-[#64756E] dark:text-[#97B09F]">
                    {result.assumptions.map((note) => (
                      <li key={note} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#059669] shrink-0 mt-1" />
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="text-xs text-[#64756E] dark:text-[#86A391] pt-1">
                    All results are estimates only. Actual solar generation, costs and savings depend
                    on local irradiance, shading, installation quality, utility tariffs and site
                    conditions.{' '}
                    <Link
                      to="/disclaimer"
                      className="underline hover:text-[#14532D] dark:hover:text-[#34D399]"
                    >
                      Read full disclaimer
                    </Link>
                    .
                  </p>
                </div>
              </div>
            )}
          </section>

          {/* HOW TO USE THIS TOOL */}
          <section className="bg-white dark:bg-[#112218] rounded-2xl border border-[#DCE8D8] dark:border-[#1E3A2A] p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <ListChecks className="w-5 h-5 text-[#059669]" />
                <h2 className="text-xl font-bold text-[#193326] dark:text-[#EFF7F1]">
                  How to Use This Tool
                </h2>
              </div>
              {tool.infoGuideUrl && (
                <a
                  href={tool.infoGuideUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#14532D] dark:text-[#34D399] hover:text-[#059669]"
                >
                  Learn how to use this solar calculator
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
            <ol className="list-decimal pl-5 space-y-2 text-sm sm:text-[15px] text-[#64756E] dark:text-[#97B09F]">
              {tool.howToUse.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </section>

          {/* FORMULA, WORKED EXAMPLE & EXPLANATION SECTIONS */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Calculation Formula */}
            <section className="bg-white dark:bg-[#112218] rounded-2xl border border-[#DCE8D8] dark:border-[#1E3A2A] p-6 space-y-4">
              <h2 className="text-lg font-bold text-[#193326] dark:text-[#EFF7F1]">
                {tool.formulaTitle}
              </h2>
              <pre className="p-4 rounded-xl bg-[#F5FAF5] dark:bg-[#0B1710] border border-[#DCE8D8] dark:border-[#1E3A2A] text-xs sm:text-sm font-[var(--font-mono)] text-[#14532D] dark:text-[#34D399] whitespace-pre-wrap leading-relaxed overflow-x-auto">
                {tool.formulaEquation}
              </pre>
              <div className="space-y-2 text-sm">
                {tool.formulaVariables.map((v) => (
                  <p key={v.symbol} className="text-[#64756E] dark:text-[#97B09F]">
                    <strong className="text-[#193326] dark:text-[#EFF7F1]">{v.symbol}:</strong>{' '}
                    {v.meaning}
                  </p>
                ))}
              </div>
            </section>

            {/* Example Calculation */}
            <section className="bg-white dark:bg-[#112218] rounded-2xl border border-[#DCE8D8] dark:border-[#1E3A2A] p-6 space-y-4">
              <h2 className="text-lg font-bold text-[#193326] dark:text-[#EFF7F1]">
                {tool.exampleTitle}
              </h2>
              <div className="space-y-2 text-sm text-[#64756E] dark:text-[#97B09F]">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#059669]">
                  Sample Inputs
                </p>
                <ul className="list-disc pl-5 space-y-1">
                  {tool.exampleInputs.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="space-y-1.5 text-sm text-[#64756E] dark:text-[#97B09F]">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#059669]">
                  Step-by-Step Math
                </p>
                <ol className="list-decimal pl-5 space-y-1 tabular-nums">
                  {tool.exampleSteps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </div>
              <p className="text-sm font-medium text-[#193326] dark:text-[#EFF7F1] bg-[#F5FAF5] dark:bg-[#0F1F16] p-3.5 rounded-xl border border-[#DCE8D8] dark:border-[#1E3A2A]">
                {tool.exampleOutcome}
              </p>
            </section>
          </div>

          {/* Explanation of Result & Electrical Safety Notes */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <section className="bg-white dark:bg-[#112218] rounded-2xl border border-[#DCE8D8] dark:border-[#1E3A2A] p-6 space-y-3">
              <h2 className="text-xl font-bold text-[#193326] dark:text-[#EFF7F1]">
                How to Interpret Your Result
              </h2>
              {tool.resultExplanation.map((para) => (
                <p
                  key={para}
                  className="text-sm sm:text-[15px] text-[#64756E] dark:text-[#97B09F] leading-relaxed"
                >
                  {para}
                </p>
              ))}
            </section>

            <section className="bg-white dark:bg-[#112218] rounded-2xl border border-[#DCE8D8] dark:border-[#1E3A2A] p-6 space-y-3">
              <div className="flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 text-[#F97316]" />
                <h2 className="text-xl font-bold text-[#193326] dark:text-[#EFF7F1]">
                  Electrical Safety &amp; Advice
                </h2>
              </div>
              <ul className="space-y-2 text-sm text-[#64756E] dark:text-[#97B09F] list-disc pl-5">
                {tool.safetyNotes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
              <p className="text-xs text-[#64756E] dark:text-[#86A391] pt-1">
                Always consult a certified solar installer or licensed electrician for final string
                sizing, earthing, breaker selection, and structural inspection.
              </p>
            </section>
          </div>

          {/* 300x250 Medium Rectangle Banner placed cleanly outside calculator form & controls */}
          <Adsterra300x250 />

          {/* Tool FAQ Accordion */}
          <FaqAccordion items={tool.faqs} heading={`${tool.name} — FAQs`} />

          {/* Native Banner before Related Solar Calculators */}
          <AdsterraNativeBanner />

          {/* Related Solar Tools */}
          <section className="space-y-5 pt-2">
            <h2 className="text-xl sm:text-2xl font-bold text-[#193326] dark:text-[#EFF7F1] tracking-tight">
              Related Solar Calculators
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {relatedTools.map((rel) => (
                <ToolCard
                  key={rel.slug}
                  tool={rel}
                  bookmarked={isBookmarked(rel.slug)}
                  onToggleBookmark={onToggleBookmark}
                  countryCode={activeCountry}
                />
              ))}
            </div>
          </section>
        </div>

        {/* Desktop Right Sidebar — 160x600 Skyscraper Banner (outside calculator area) */}
        <div className="hidden xl:block sticky top-24">
          <Adsterra160x600 className="!flex" />
        </div>
      </div>
    </div>
  );
}
