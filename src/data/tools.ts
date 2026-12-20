import { CountryCode, SolarToolDefinition, ToolCategory } from '../types';
import { NEW_SOLAR_TOOLS } from './newTools';

export interface CategoryMetadata {
  id: ToolCategory;
  slug: string;
  label: string;
  shortLabel: string;
  description: string;
  ringGradient: string;
  bgGradient: string;
  glowColor: string;
  emblemId:
    | 'system'
    | 'panel'
    | 'battery'
    | 'inverter'
    | 'controller'
    | 'generation'
    | 'consumption'
    | 'cost'
    | 'savings'
    | 'installation'
    | 'efficiency'
    | 'offgrid'
    | 'maintenance'
    | 'business'
    | 'renewable';
}

export const TOOL_CATEGORIES: CategoryMetadata[] = [
  {
    id: 'Solar System Calculators',
    slug: 'solar-system-calculators',
    label: 'Solar System Calculators',
    shortLabel: 'Solar System',
    description:
      'Estimate total solar PV system size in kW based on electricity bills, sun hours and target solar offset.',
    ringGradient: 'from-[#0878D1] via-[#06B6D4] to-[#7C3AED]',
    bgGradient: 'from-[#073B5C] via-[#0878D1] to-[#06B6D4]',
    glowColor: 'rgba(8,120,209,0.45)',
    emblemId: 'system',
  },
  {
    id: 'Solar Panel Calculators',
    slug: 'solar-panel-calculators',
    label: 'Solar Panel Calculators',
    shortLabel: 'Solar Panels',
    description:
      'Calculate panel count, rated wattage (Vmp × Imp or dimensions), module area and optimal orientation.',
    ringGradient: 'from-[#06B6D4] via-[#0878D1] to-[#16A765]',
    bgGradient: 'from-[#0B3A63] via-[#0284C7] to-[#06B6D4]',
    glowColor: 'rgba(6,182,212,0.45)',
    emblemId: 'panel',
  },
  {
    id: 'Solar Battery Calculators',
    slug: 'solar-battery-calculators',
    label: 'Solar Battery Calculators',
    shortLabel: 'Battery Bank',
    description:
      'Size lithium or lead-acid battery banks in kWh and Amp-Hours for backup runtime and multi-day autonomy.',
    ringGradient: 'from-[#16A765] via-[#34D399] to-[#06B6D4]',
    bgGradient: 'from-[#064E3B] via-[#16A765] to-[#10B981]',
    glowColor: 'rgba(22,167,101,0.45)',
    emblemId: 'battery',
  },
  {
    id: 'Solar Inverter Calculators',
    slug: 'solar-inverter-calculators',
    label: 'Solar Inverter Calculators',
    shortLabel: 'Inverters',
    description:
      'Determine inverter kVA/Watt ratings for simultaneous running loads, motor surges and power factor.',
    ringGradient: 'from-[#7C3AED] via-[#0878D1] to-[#06B6D4]',
    bgGradient: 'from-[#3B1E78] via-[#7C3AED] to-[#0878D1]',
    glowColor: 'rgba(124,58,237,0.45)',
    emblemId: 'inverter',
  },
  {
    id: 'Solar Charge Controller Calculators',
    slug: 'solar-charge-controller-calculators',
    label: 'Solar Charge Controller Calculators',
    shortLabel: 'Charge Control',
    description:
      'Calculate MPPT or PWM solar charge controller amperage ratings with safety margins for 12V, 24V and 48V banks.',
    ringGradient: 'from-[#0878D1] via-[#7C3AED] to-[#06B6D4]',
    bgGradient: 'from-[#0F3558] via-[#0878D1] to-[#7C3AED]',
    glowColor: 'rgba(8,120,209,0.42)',
    emblemId: 'controller',
  },
  {
    id: 'Solar Energy Generation Calculators',
    slug: 'solar-energy-generation-calculators',
    label: 'Solar Energy Generation Calculators',
    shortLabel: 'Generation',
    description:
      'Forecast daily, monthly, annual and 25-year solar kWh generation across peak sun hours and system losses.',
    ringGradient: 'from-[#FFC928] via-[#F97316] to-[#0878D1]',
    bgGradient: 'from-[#B45309] via-[#F59E0B] to-[#FFC928]',
    glowColor: 'rgba(255,201,40,0.48)',
    emblemId: 'generation',
  },
  {
    id: 'Solar Power Consumption Calculators',
    slug: 'solar-power-consumption-calculators',
    label: 'Solar Power Consumption Calculators',
    shortLabel: 'Power Usage',
    description:
      'Audit home or office appliances to calculate daily, monthly and yearly kWh consumption and baseline bills.',
    ringGradient: 'from-[#06B6D4] via-[#7C3AED] to-[#FFC928]',
    bgGradient: 'from-[#073B5C] via-[#0E7490] to-[#06B6D4]',
    glowColor: 'rgba(6,182,212,0.42)',
    emblemId: 'consumption',
  },
  {
    id: 'Solar Cost Calculators',
    slug: 'solar-cost-calculators',
    label: 'Solar Cost Calculators',
    shortLabel: 'Solar Costs',
    description:
      'Estimate solar panel hardware pricing and line-by-line turnkey installation budgets across 9 currencies.',
    ringGradient: 'from-[#FFC928] via-[#FB923C] to-[#F59E0B]',
    bgGradient: 'from-[#92400E] via-[#D97706] to-[#FFC928]',
    glowColor: 'rgba(249,115,22,0.45)',
    emblemId: 'cost',
  },
  {
    id: 'Solar Savings & ROI Calculators',
    slug: 'solar-savings-roi-calculators',
    label: 'Solar Savings & ROI Calculators',
    shortLabel: 'Savings & ROI',
    description:
      'Project electricity bill savings, grid-vs-solar comparisons, payback timelines and 25-year ROI.',
    ringGradient: 'from-[#16A765] via-[#FFC928] to-[#0878D1]',
    bgGradient: 'from-[#065F46] via-[#16A765] to-[#0878D1]',
    glowColor: 'rgba(22,167,101,0.45)',
    emblemId: 'savings',
  },
  {
    id: 'Solar Installation Calculators',
    slug: 'solar-installation-calculators',
    label: 'Solar Installation Calculators',
    shortLabel: 'Installation',
    description:
      'Plan optimal latitude-based panel tilt angles, compass azimuth, roof footprint and row spacing.',
    ringGradient: 'from-[#0878D1] via-[#16A765] to-[#FFC928]',
    bgGradient: 'from-[#073B5C] via-[#0878D1] to-[#16A765]',
    glowColor: 'rgba(8,120,209,0.42)',
    emblemId: 'installation',
  },
  {
    id: 'Solar Efficiency & Performance Calculators',
    slug: 'solar-efficiency-performance-calculators',
    label: 'Solar Efficiency & Performance Calculators',
    shortLabel: 'Efficiency',
    description:
      'Evaluate solar module conversion efficiency, temperature losses and real-world Performance Ratio (PR).',
    ringGradient: 'from-[#7C3AED] via-[#06B6D4] to-[#16A765]',
    bgGradient: 'from-[#4C1D95] via-[#7C3AED] to-[#06B6D4]',
    glowColor: 'rgba(124,58,237,0.45)',
    emblemId: 'efficiency',
  },
  {
    id: 'Off-Grid Solar Calculators',
    slug: 'off-grid-solar-calculators',
    label: 'Off-Grid Solar Calculators',
    shortLabel: 'Off-Grid',
    description:
      'Design standalone off-grid solar systems pairing PV arrays, battery banks, inverters and MPPT controllers.',
    ringGradient: 'from-[#16A765] via-[#0878D1] to-[#073B5C]',
    bgGradient: 'from-[#064E3B] via-[#0F766E] to-[#0878D1]',
    glowColor: 'rgba(15,118,110,0.45)',
    emblemId: 'offgrid',
  },
  {
    id: 'Solar Maintenance Calculators',
    slug: 'solar-maintenance-calculators',
    label: 'Solar Maintenance Calculators',
    shortLabel: 'Maintenance',
    description:
      'Estimate annual O&M budgets, panel cleaning visit ROI, dust loss recovery and inverter reserves.',
    ringGradient: 'from-[#06B6D4] via-[#16A765] to-[#0878D1]',
    bgGradient: 'from-[#155E75] via-[#06B6D4] to-[#16A765]',
    glowColor: 'rgba(6,182,212,0.45)',
    emblemId: 'maintenance',
  },
  {
    id: 'Solar Business & Investment Calculators',
    slug: 'solar-business-investment-calculators',
    label: 'Solar Business & Investment Calculators',
    shortLabel: 'Business & Loan',
    description:
      'Model commercial solar project revenue, CAPEX/OPEX profit, loan EMI financing and long-term net gain.',
    ringGradient: 'from-[#7C3AED] via-[#FFC928] to-[#0878D1]',
    bgGradient: 'from-[#312E81] via-[#7C3AED] to-[#2563EB]',
    glowColor: 'rgba(124,58,237,0.45)',
    emblemId: 'business',
  },
  {
    id: 'Renewable Energy Calculators',
    slug: 'renewable-energy-calculators',
    label: 'Renewable Energy Calculators',
    shortLabel: 'Renewable',
    description:
      'Compare solar vs wind output, combined hybrid renewable generation and estimated annual CO₂ offset.',
    ringGradient: 'from-[#16A765] via-[#06B6D4] to-[#FFC928]',
    bgGradient: 'from-[#073B5C] via-[#16A765] to-[#06B6D4]',
    glowColor: 'rgba(22,167,101,0.48)',
    emblemId: 'renewable',
  },
];

export const ALL_COUNTRIES: CountryCode[] = [
  'india',
  'usa',
  'uk',
  'canada',
  'australia',
  'germany',
  'france',
  'uae',
  'singapore',
  'japan',
];

export const CURRENCY_OPTIONS = [
  { label: 'INR (₹) — India', value: 'INR' },
  { label: 'USD ($) — United States', value: 'USD' },
  { label: 'GBP (£) — United Kingdom', value: 'GBP' },
  { label: 'CAD (CA$) — Canada', value: 'CAD' },
  { label: 'AUD (A$) — Australia', value: 'AUD' },
  { label: 'EUR (€) — Germany / France', value: 'EUR' },
  { label: 'AED — United Arab Emirates', value: 'AED' },
  { label: 'SGD (S$) — Singapore', value: 'SGD' },
  { label: 'JPY (¥) — Japan', value: 'JPY' },
];

export const SOLAR_TOOLS: SolarToolDefinition[] = [
  {
    id: 'solar-panel-size',
    slug: 'solar-panel-size-calculator',
    name: 'Solar Panel Size Calculator',
    shortName: 'Panel Size',
    category: 'Solar Panel Calculators',
    sectionGroup: 'sizing',
    categoryBadge: 'PANELS',
    toolType: 'Calculator',
    systemTypes: ['On-Grid', 'Hybrid', 'Off-Grid', 'Rooftop'],
    energyUnits: ['kW', 'W', 'kWh', 'sq ft', 'sq m'],
    keywords: ['panel count', 'how many solar panels', 'roof area', '540w', '400w'],
    countries: ALL_COUNTRIES,
    icon: 'Grid2x2',
    featured: true,
    popular: true,
    status: 'published',
    description:
      'Calculate the estimated solar panel capacity and panel count required using your daily electricity consumption, sunlight hours and system efficiency.',
    metaTitle: 'Solar Panel Size Calculator – Estimate Panels Needed | RajSolarBox',
    metaDescription:
      'Free online Solar Panel Size Calculator to estimate required solar panel wattage, number of panels and roof area based on daily kWh usage and sunlight hours.',
    canonicalPath: '/tools/solar-panel-size-calculator',
    infoGuideUrl: 'https://rajsolarbox.info/',
    inputs: [
      {
        key: 'dailyKwh',
        label: 'Daily Electricity Consumption',
        type: 'number',
        unit: 'kWh/day',
        defaultValue: 12,
        min: 0.1,
        max: 10000,
        step: 0.5,
        helperText: 'Divide your monthly electricity units (kWh) by 30.',
      },
      {
        key: 'peakSunHours',
        label: 'Average Peak Sun Hours',
        type: 'number',
        unit: 'hrs/day',
        defaultValue: 5.0,
        min: 1,
        max: 12,
        step: 0.1,
        helperText: 'Typically 4.5–5.5 hrs across sunny regions; 2.8–4.5 hrs in temperate zones.',
      },
      {
        key: 'efficiency',
        label: 'System Efficiency (Performance Ratio)',
        type: 'number',
        unit: '%',
        defaultValue: 78,
        min: 40,
        max: 98,
        step: 1,
        helperText: 'Accounts for inverter, wiring, dust and heat losses (typical: 75%–82%).',
      },
      {
        key: 'panelWatts',
        label: 'Individual Panel Wattage',
        type: 'number',
        unit: 'W',
        defaultValue: 540,
        min: 50,
        max: 1000,
        step: 5,
        helperText: 'Common modern rooftop modules range from 400W to 580W.',
      },
    ],
    howToUse: [
      'Enter your average daily electricity consumption in kWh (divide your monthly bill kWh by 30).',
      'Input your local annual average Peak Sun Hours and realistic overall system efficiency (75%–82%).',
      'Select or type the rated wattage of the solar panels you plan to install (e.g., 400W, 540W, or 580W).',
      'Click Calculate Estimate to review required kW capacity, whole panel count, and approximate shade-free roof space.',
    ],
    formulaTitle: 'Solar Panel Capacity & Count Formula',
    formulaEquation:
      'Required Capacity (kW) = Daily Consumption (kWh) ÷ (Peak Sun Hours × System Efficiency)\nNumber of Panels = ⌈ (Required Capacity × 1,000) ÷ Individual Panel Wattage ⌉',
    formulaVariables: [
      { symbol: 'Daily Consumption', meaning: 'Average daily household or commercial electrical load in kWh' },
      { symbol: 'Peak Sun Hours', meaning: 'Equivalent hours per day of 1,000 W/m² solar irradiance at your location' },
      { symbol: 'System Efficiency', meaning: 'Real-world performance ratio expressed as a decimal (e.g., 0.78)' },
    ],
    exampleTitle: 'Example Home Panel Sizing',
    exampleInputs: [
      'Daily Electricity Usage: 12 kWh/day (~360 units/month)',
      'Peak Sun Hours: 5.0 hours/day',
      'System Efficiency: 78% (0.78)',
      'Panel Wattage: 540 W monocrystalline',
    ],
    exampleSteps: [
      'Required Capacity = 12 ÷ (5.0 × 0.78) = 12 ÷ 3.9 = 3.08 kW (3,077 W)',
      'Number of Panels = 3,077 ÷ 540 = 5.70 → rounded up to 6 panels',
      'Installed Array = 6 × 540 W = 3.24 kW',
    ],
    exampleOutcome:
      'A home using 12 kWh/day in a 5 peak-sun-hour region needs an estimated 6 panels of 540 W (~3.24 kW) and roughly 144 sq ft of shade-free roof space.',
    resultExplanation: [
      'The Required Capacity value represents the DC solar rating needed to cover your entered daily energy consumption after typical real-world losses.',
      'Because solar modules are sold in fixed wattage ratings, the panel count is rounded up to the next whole number so your system meets or slightly exceeds your daily target.',
      'Always verify shade-free roof area and structural orientation with a certified installer before purchasing panels.',
    ],
    safetyNotes: [
      'Confirm roof structural load capacity and wind-uplift anchoring before mounting panels on older roofs.',
      'Keep clear walkways around panel rows for safe cleaning, inspection, and emergency access.',
      'Electrical string voltage and DC isolation must comply with local building and utility codes.',
    ],
    faqs: [
      {
        question: 'What are Peak Sun Hours and how do they differ from daylight hours?',
        answer:
          'Peak Sun Hours measure how many hours of full 1,000 W/m² sunlight intensity your location receives in an average day. Even if daylight lasts 12 hours, peak sun hours typically average between 3 and 6 hours because morning and late-afternoon sun is weaker.',
      },
      {
        question: 'Why do we include a 75%–82% system efficiency factor?',
        answer:
          'Solar panels are rated under cool laboratory conditions (25°C). On a real rooftop, heat, inverter DC-to-AC conversion, wire resistance, and light dust typically reduce net AC output by 18%–25%.',
      },
      {
        question: 'Should I choose higher-wattage panels like 540W or 580W?',
        answer:
          'Higher-wattage panels (such as 540W–580W Mono PERC or N-type TOPCon) require fewer panels and less mounting hardware for the same kW capacity, which is especially helpful on compact rooftops.',
      },
    ],
    relatedSlugs: [
      'solar-system-size-calculator',
      'solar-panel-wattage-calculator',
      'solar-panel-cost-calculator',
      'solar-electricity-generation-calculator',
    ],
  },
  {
    id: 'solar-system-size',
    slug: 'solar-system-size-calculator',
    name: 'Solar System Size Calculator',
    shortName: 'System Size',
    category: 'Solar System Calculators',
    sectionGroup: 'sizing',
    categoryBadge: 'SIZING',
    toolType: 'Calculator',
    systemTypes: ['On-Grid', 'Hybrid', 'Residential', 'Commercial'],
    energyUnits: ['kW', 'kWh'],
    keywords: ['kw size', 'solar plant capacity', 'monthly bill kwh', 'rooftop sizing'],
    countries: ALL_COUNTRIES,
    icon: 'Sun',
    featured: true,
    popular: true,
    status: 'published',
    description:
      'Estimate the required solar system capacity in kW using your monthly or daily electricity consumption, peak sun hours and target solar offset.',
    metaTitle: 'Solar System Size Calculator (kW) – Free Estimator | RajSolarBox',
    metaDescription:
      'Estimate how many kW of solar power your home or business needs using monthly kWh bills, local peak sun hours and system loss assumptions.',
    canonicalPath: '/tools/solar-system-size-calculator',
    infoGuideUrl: 'https://rajsolarbox.info/',
    inputs: [
      {
        key: 'period',
        label: 'Consumption Input Period',
        type: 'select',
        defaultValue: 'monthly',
        options: [
          { label: 'Monthly Usage (kWh / month)', value: 'monthly' },
          { label: 'Daily Usage (kWh / day)', value: 'daily' },
        ],
      },
      {
        key: 'consumption',
        label: 'Electricity Consumption',
        type: 'number',
        unit: 'kWh',
        defaultValue: 450,
        min: 1,
        max: 500000,
        step: 10,
        helperText: 'Check the average monthly units (kWh) from the past 12 electricity bills.',
      },
      {
        key: 'peakSunHours',
        label: 'Peak Sun Hours (Location Average)',
        type: 'number',
        unit: 'hrs/day',
        defaultValue: 5.0,
        min: 1,
        max: 12,
        step: 0.1,
        helperText: 'Sunny regions: 5.0–5.8 hrs | Moderate: 4.0–4.9 hrs | Cloudy: 2.8–3.9 hrs.',
      },
      {
        key: 'losses',
        label: 'Estimated System Losses',
        type: 'number',
        unit: '%',
        defaultValue: 20,
        min: 5,
        max: 50,
        step: 1,
        helperText: 'Standard rooftop loss allowance is 18%–22%.',
      },
      {
        key: 'offset',
        label: 'Target Bill Offset',
        type: 'number',
        unit: '%',
        defaultValue: 100,
        min: 10,
        max: 120,
        step: 5,
        helperText: 'Enter 100% to offset full consumption, or lower if roof space is limited.',
      },
    ],
    howToUse: [
      'Choose whether you want to enter monthly electricity consumption (e.g., from your utility bill) or daily kWh.',
      'Enter your location’s average Peak Sun Hours and standard rooftop loss percentage (typically 20%).',
      'Set your target offset percentage (100% aims to cover full electricity usage).',
      'Review the calculated kW capacity and nearest practical 0.5 kW standard tier.',
    ],
    formulaTitle: 'Solar System Capacity (kW) Formula',
    formulaEquation:
      'System Size (kW) = [ Daily Usage (kWh) × Target Offset ] ÷ [ Peak Sun Hours × (1 − System Losses) ]',
    formulaVariables: [
      { symbol: 'Daily Usage', meaning: 'Monthly kWh ÷ 30 (or direct daily kWh entered)' },
      { symbol: 'Target Offset', meaning: 'Desired percentage of usage covered by solar (e.g., 1.00 for 100%)' },
      { symbol: 'System Losses', meaning: 'Combined thermal, inverter, wiring, and soiling losses (e.g., 0.20)' },
    ],
    exampleTitle: 'Example 450 kWh/Month Home System Sizing',
    exampleInputs: [
      'Monthly Consumption: 450 kWh (15 kWh/day)',
      'Peak Sun Hours: 5.0 hrs/day',
      'System Losses: 20% (0.80 efficiency factor)',
      'Target Solar Offset: 100%',
    ],
    exampleSteps: [
      'Daily Energy Target = 450 ÷ 30 = 15 kWh/day',
      'Effective Daily Yield per kW = 5.0 × (1 − 0.20) = 4.0 kWh/kW/day',
      'System Size = 15 ÷ 4.0 = 3.75 kW → practical tier ~4.0 kW',
    ],
    exampleOutcome:
      'A household averaging 450 units per month typically requires an estimated 3.75 kW to 4.0 kW solar plant.',
    resultExplanation: [
      'The calculated kW value is the estimated DC solar array capacity needed to match your target offset on an annualized average.',
      'Remember that utility rules in many regions limit grid-tied solar capacity to your sanctioned electrical load; check your electricity bill for your sanctioned kW.',
      'If you plan to add an electric vehicle or air conditioner soon, consider factoring that expected usage into your consumption input.',
    ],
    safetyNotes: [
      'Verify utility interconnection limits and sanctioned load caps before finalizing system capacity.',
      'Grid-tied installations require certified anti-islanding inverters, AC/DC surge protection, and proper earthing.',
    ],
    faqs: [
      {
        question: 'How many units does a 1 kW solar system generate per day?',
        answer:
          'In sunny regions with around 5 peak sun hours and 20% system losses, a 1 kW solar system generates roughly 4 kWh (units) per day on average, or about 120 units per month.',
      },
      {
        question: 'Should I size my system based on summer bills or annual average bills?',
        answer:
          'Use the 12-month average from your electricity bills. Sizing strictly to your highest summer month may oversize the system during cooler months unless your utility rolls over net-metering credits across the full year.',
      },
      {
        question: 'Can I install a system slightly larger than my calculated kW?',
        answer:
          'Installers often round to the nearest practical panel configuration (for example, 3.8 kW or 4.0 kW) to accommodate future appliance growth and gradual 0.5%/year panel aging.',
      },
    ],
    relatedSlugs: [
      'solar-panel-size-calculator',
      'solar-electricity-generation-calculator',
      'solar-installation-cost-calculator',
      'solar-savings-calculator',
    ],
  },
  {
    id: 'solar-panel-wattage',
    slug: 'solar-panel-wattage-calculator',
    name: 'Solar Panel Wattage Calculator',
    shortName: 'Panel Wattage',
    category: 'Solar Panel Calculators',
    sectionGroup: 'sizing',
    categoryBadge: 'PANELS',
    toolType: 'Converter',
    systemTypes: ['PV Module', 'DC Array', 'Rooftop'],
    energyUnits: ['W', 'kW', 'V', 'A', 'm²', 'sq ft'],
    keywords: ['vmp imp', 'watts to kw', 'panel dimensions', 'stc vs ptc'],
    countries: ALL_COUNTRIES,
    icon: 'Zap',
    status: 'published',
    description:
      'Convert voltage (Vmp) and current (Imp) or panel dimensions and efficiency into rated solar panel wattage (W) and total array capacity (kW).',
    metaTitle: 'Solar Panel Wattage Calculator (Vmp × Imp & Area) | RajSolarBox',
    metaDescription:
      'Compute single solar panel wattage and total array kW from Vmp & Imp specifications or panel surface area and module efficiency.',
    canonicalPath: '/tools/solar-panel-wattage-calculator',
    infoGuideUrl: 'https://rajsolarbox.info/',
    inputs: [
      {
        key: 'mode',
        label: 'Calculation Method',
        type: 'select',
        defaultValue: 'vi',
        options: [
          { label: 'From Voltage (Vmp) & Current (Imp)', value: 'vi' },
          { label: 'From Panel Dimensions & Efficiency', value: 'area' },
        ],
      },
      {
        key: 'vmp',
        label: 'Voltage at Max Power (Vmp)',
        type: 'number',
        unit: 'V',
        defaultValue: 41.6,
        min: 1,
        max: 150,
        step: 0.1,
        helperText: 'Found on the back label of the panel (used in Vmp × Imp mode).',
      },
      {
        key: 'imp',
        label: 'Current at Max Power (Imp)',
        type: 'number',
        unit: 'A',
        defaultValue: 13.0,
        min: 0.1,
        max: 50,
        step: 0.1,
        helperText: 'Maximum power point current in Amps (used in Vmp × Imp mode).',
      },
      {
        key: 'length',
        label: 'Panel Length',
        type: 'number',
        unit: 'm',
        defaultValue: 2.27,
        min: 0.2,
        max: 5,
        step: 0.01,
        helperText: 'Used in Dimensions & Efficiency mode.',
      },
      {
        key: 'width',
        label: 'Panel Width',
        type: 'number',
        unit: 'm',
        defaultValue: 1.13,
        min: 0.2,
        max: 5,
        step: 0.01,
        helperText: 'Used in Dimensions & Efficiency mode.',
      },
      {
        key: 'panelEfficiency',
        label: 'Panel Module Efficiency',
        type: 'number',
        unit: '%',
        defaultValue: 21.1,
        min: 5,
        max: 35,
        step: 0.1,
        helperText: 'Typical modern panels range from 19% to 23% efficiency.',
      },
      {
        key: 'panelCount',
        label: 'Number of Panels',
        type: 'number',
        unit: 'panels',
        defaultValue: 6,
        min: 1,
        max: 10000,
        step: 1,
      },
    ],
    howToUse: [
      'Select whether to calculate from electrical label values (Vmp × Imp) or physical panel dimensions and efficiency.',
      'Enter the specifications from your panel datasheet along with the total panel count.',
      'Click Calculate Estimate to see both STC laboratory rating and estimated real-world PTC output.',
    ],
    formulaTitle: 'Solar Panel Power Formulas',
    formulaEquation:
      'Electrical Method:  P (W) = Vmp (V) × Imp (A)\nDimension Method:  P (W) = Length (m) × Width (m) × 1,000 W/m² × Efficiency',
    formulaVariables: [
      { symbol: 'Vmp', meaning: 'Voltage at Maximum Power Point under STC (Volts)' },
      { symbol: 'Imp', meaning: 'Current at Maximum Power Point under STC (Amps)' },
      { symbol: '1,000 W/m²', meaning: 'Standard Test Conditions (STC) solar irradiance benchmark' },
    ],
    exampleTitle: 'Example 540W Panel Verification',
    exampleInputs: ['Vmp: 41.6 V', 'Imp: 13.0 A', 'Panel Quantity: 6 panels'],
    exampleSteps: [
      'Single Panel Power = 41.6 V × 13.0 A = 540.8 W',
      'Total Array Capacity = 540.8 W × 6 = 3,244.8 W (3.24 kW)',
      'Estimated Real-World PTC Output (~87%) ≈ 470.5 W per panel',
    ],
    exampleOutcome:
      'Each panel is rated at approximately 541 W under STC, giving a 6-panel array capacity of 3.24 kW DC.',
    resultExplanation: [
      'STC (Standard Test Conditions) wattage tells you the peak laboratory power rating printed on a manufacturer datasheet.',
      'We also display an estimated PTC (real-world field) output at ~87% of STC because rooftop panels run hotter than 25°C in direct sunlight.',
    ],
    safetyNotes: [
      'Solar panels generate live DC voltage whenever exposed to light—never disconnect MC4 connectors under load.',
      'Always verify Open-Circuit Voltage (Voc) temperature rise in cold climates before wiring strings.',
    ],
    faqs: [
      {
        question: 'Why should I use Vmp and Imp instead of Voc and Isc for wattage?',
        answer:
          'Voc (Open-Circuit Voltage) occurs at zero current and Isc (Short-Circuit Current) occurs at zero voltage. Multiplying Voc × Isc overstates power; true rated wattage is always Vmp × Imp.',
      },
      {
        question: 'Why does my panel produce less than its rated wattage on a sunny afternoon?',
        answer:
          'Solar cells lose roughly 0.30% to 0.40% power for every 1°C rise above 25°C. On a hot summer roof where cell temperatures reach 60°C, a 540W panel typically delivers ~460–480W DC.',
      },
    ],
    relatedSlugs: [
      'solar-panel-size-calculator',
      'solar-charge-controller-calculator',
      'solar-electricity-generation-calculator',
      'solar-panel-cost-calculator',
    ],
  },
  {
    id: 'solar-electricity-generation',
    slug: 'solar-electricity-generation-calculator',
    name: 'Solar Electricity Generation Calculator',
    shortName: 'Electricity Generation',
    category: 'Solar Energy Generation Calculators',
    secondaryCategories: ['Solar System Calculators'],
    sectionGroup: 'planning',
    categoryBadge: 'GENERATION',
    toolType: 'Estimator',
    systemTypes: ['On-Grid', 'Hybrid', 'Off-Grid'],
    energyUnits: ['kW', 'kWh'],
    keywords: ['solar yield', 'kwh production', 'annual output', 'daily generation'],
    countries: ALL_COUNTRIES,
    icon: 'Activity',
    popular: true,
    status: 'published',
    description:
      'Estimate daily, monthly, yearly and 25-year electricity generation in kWh using system capacity, peak sun hours, tilt factor and system losses.',
    metaTitle: 'Solar Electricity Generation Calculator (kWh Output) | RajSolarBox',
    metaDescription:
      'Estimate daily, monthly and annual kWh electricity output from any solar system size using local peak sun hours and realistic system loss factors.',
    canonicalPath: '/tools/solar-electricity-generation-calculator',
    infoGuideUrl: 'https://rajsolarbox.info/',
    inputs: [
      {
        key: 'capacityKw',
        label: 'Solar System Capacity',
        type: 'number',
        unit: 'kW',
        defaultValue: 5,
        min: 0.1,
        max: 10000,
        step: 0.1,
        helperText: 'Total DC capacity of your solar panel array in kilowatts.',
      },
      {
        key: 'peakSunHours',
        label: 'Average Peak Sun Hours',
        type: 'number',
        unit: 'hrs/day',
        defaultValue: 5.0,
        min: 1,
        max: 12,
        step: 0.1,
        helperText: 'Location daily average equivalent full sun hours.',
      },
      {
        key: 'losses',
        label: 'System Efficiency Losses',
        type: 'number',
        unit: '%',
        defaultValue: 18,
        min: 5,
        max: 50,
        step: 1,
        helperText: 'Includes inverter losses, heat derating, wiring, and dust (typical 16%–22%).',
      },
      {
        key: 'orientationFactor',
        label: 'Tilt & Orientation Factor',
        type: 'number',
        unit: '%',
        defaultValue: 100,
        min: 50,
        max: 105,
        step: 1,
        helperText: '100% for optimal south/north facing tilt; 85%–93% for East/West roofs.',
      },
    ],
    howToUse: [
      'Enter your planned or existing solar system DC capacity in kW.',
      'Provide your location’s average Peak Sun Hours and realistic loss/orientation factors.',
      'Inspect estimated daily, monthly, Year-1, and 25-year cumulative kWh production.',
    ],
    formulaTitle: 'Solar Generation Formula',
    formulaEquation:
      'Daily Output (kWh) = System Capacity (kW) × Peak Sun Hours × (1 − Losses) × Orientation Factor\nAnnual Output (kWh) = Daily Output × 365',
    formulaVariables: [
      { symbol: 'System Capacity', meaning: 'Total installed solar array rating in kW DC' },
      { symbol: 'Peak Sun Hours', meaning: 'Daily average solar irradiation expressed in kWh/m²/day' },
      { symbol: '1 − Losses', meaning: 'System Performance Ratio after electrical and thermal losses' },
    ],
    exampleTitle: 'Example 5 kW Rooftop Solar Output',
    exampleInputs: [
      'System Capacity: 5 kW',
      'Peak Sun Hours: 5.0 hrs/day',
      'System Losses: 18%',
      'Orientation Factor: 100%',
    ],
    exampleSteps: [
      'Effective Performance Factor = (1 − 0.18) × 1.00 = 0.82',
      'Daily Generation = 5 × 5.0 × 0.82 = 20.5 kWh/day',
      'Monthly Generation ≈ 615 kWh | Yearly Generation ≈ 7,483 kWh',
    ],
    exampleOutcome:
      'A well-oriented 5 kW rooftop array in a 5 sun-hour zone generates an estimated 20.5 kWh per day or ~7,483 kWh in Year 1.',
    resultExplanation: [
      'Daily and monthly values are annual averages; expect higher output during clear sunny months and lower production during rainy, foggy, or short winter days.',
      'The 25-year total accounts for gradual 0.5% annual photovoltaic cell degradation typical of quality Tier-1 panels.',
    ],
    safetyNotes: [
      'If actual generation drops unexpectedly, inspect inverter error logs and circuit breakers rather than climbing onto wet or energized roofs.',
    ],
    faqs: [
      {
        question: 'Why does solar generation vary so much between summer and monsoon or winter?',
        answer:
          'Cloud cover, shorter winter daylight, and lower solar angles significantly change daily irradiance. Monitoring annual total kWh gives a more accurate benchmark than a single month.',
      },
      {
        question: 'How much does regular panel cleaning improve electricity generation?',
        answer:
          'In dusty urban or agricultural areas, accumulated dust can reduce output by 8%–20%. Gentle water rinsing every 2–4 weeks helps keep real generation close to your estimate.',
      },
    ],
    relatedSlugs: [
      'solar-system-size-calculator',
      'solar-savings-calculator',
      'solar-panel-angle-calculator',
      'daily-electricity-consumption-calculator',
    ],
  },
  {
    id: 'solar-panel-cost',
    slug: 'solar-panel-cost-calculator',
    name: 'Solar Panel Cost Calculator',
    shortName: 'Panel Cost',
    category: 'Solar Cost Calculators',
    secondaryCategories: ['Solar Panel Calculators'],
    sectionGroup: 'cost',
    categoryBadge: 'COSTS',
    toolType: 'Estimator',
    systemTypes: ['Equipment Only', 'Rooftop', 'Commercial'],
    energyUnits: ['W', 'kW'],
    keywords: ['panel price', 'cost per watt', 'module cost', 'tax', 'gst', 'vat'],
    countries: ALL_COUNTRIES,
    icon: 'Tag',
    status: 'published',
    description:
      'Estimate solar panel equipment costs using panel quantity, panel wattage, user-entered per-watt or per-panel pricing and applicable tax rates.',
    metaTitle: 'Solar Panel Cost Calculator – Estimate Module Pricing | RajSolarBox',
    metaDescription:
      'Calculate estimated solar panel purchase costs by panel count, wattage, local price per watt or per panel, and tax rate in 9 currencies.',
    canonicalPath: '/tools/solar-panel-cost-calculator',
    infoGuideUrl: 'https://rajsolarbox.info/',
    inputs: [
      { key: 'currency', label: 'Currency', type: 'select', defaultValue: 'INR', options: CURRENCY_OPTIONS },
      {
        key: 'panelQuantity',
        label: 'Number of Solar Panels',
        type: 'number',
        unit: 'panels',
        defaultValue: 8,
        min: 1,
        max: 10000,
        step: 1,
      },
      {
        key: 'panelWattage',
        label: 'Wattage per Panel',
        type: 'number',
        unit: 'W',
        defaultValue: 540,
        min: 50,
        max: 1000,
        step: 5,
      },
      {
        key: 'pricingMode',
        label: 'Price Input Mode',
        type: 'select',
        defaultValue: 'perWatt',
        options: [
          { label: 'Price per Watt', value: 'perWatt' },
          { label: 'Price per Panel', value: 'perPanel' },
        ],
      },
      {
        key: 'unitPrice',
        label: 'Entered Unit Price',
        type: 'number',
        defaultValue: 26,
        min: 0.01,
        max: 10000000,
        step: 0.5,
        helperText: 'Enter your local supplier quote per Watt or per Panel in your selected currency.',
      },
      {
        key: 'taxRate',
        label: 'Applicable Tax / GST / VAT',
        type: 'number',
        unit: '%',
        defaultValue: 12,
        min: 0,
        max: 40,
        step: 0.5,
        helperText: 'Enter local solar module tax rate (enter 0% if quote is tax-inclusive or zero-rated).',
      },
    ],
    howToUse: [
      'Select your local currency from the 9 supported international currencies.',
      'Enter the number of panels, wattage per panel, and whether your quote is per Watt or per Panel.',
      'Add any applicable GST, VAT, or sales tax rate and calculate the total module hardware estimate.',
    ],
    formulaTitle: 'Solar Panel Cost Formula',
    formulaEquation:
      'Subtotal = (Panel Quantity × Wattage × Price per Watt)  OR  (Panel Quantity × Price per Panel)\nTotal Estimated Cost = Subtotal × (1 + Tax Rate)',
    formulaVariables: [
      { symbol: 'Subtotal', meaning: 'Pre-tax cost of photovoltaic panels based on supplier rate' },
      { symbol: 'Tax Rate', meaning: 'Local GST, VAT, or sales tax rate expressed as a decimal' },
    ],
    exampleTitle: 'Example 8-Panel Array Equipment Estimate',
    exampleInputs: ['8 Panels × 540 W (4.32 kW)', 'Price: ₹26 per Watt', 'GST: 12%'],
    exampleSteps: [
      'Total Wattage = 8 × 540 W = 4,320 W',
      'Subtotal = 4,320 × ₹26 = ₹1,12,320',
      'Tax (12%) = ₹13,478 → Total Estimated Panel Cost = ₹1,25,798',
    ],
    exampleOutcome:
      'Eight 540W solar panels at ₹26/W plus 12% tax cost an estimated ₹1,25,798 (₹29.12/W inclusive).',
    resultExplanation: [
      'This estimate covers solar panels only. For a complete turnkey budget including inverter, structure, wiring and labour, use our Solar Installation Cost Calculator.',
      'Compare quotes across panel technologies (Mono PERC, Bifacial, N-Type TOPCon) and check both product and 25-year performance warranties.',
    ],
    safetyNotes: [
      'Always purchase certified photovoltaic modules with intact serial barcodes and factory datasheets for safe string compatibility.',
    ],
    faqs: [
      {
        question: 'Does this calculator include inverter and mounting structure prices?',
        answer:
          'No. This calculator isolates solar panel module costs so you can compare module brands and per-watt pricing. Use the Solar Installation Cost Calculator for the full turnkey budget.',
      },
      {
        question: 'Why do solar panel prices per watt vary between brands?',
        answer:
          'Pricing depends on cell efficiency (TOPCon/HJT vs Mono PERC), glass-to-glass bifacial construction, Tier-1 warranty backing, import duties, and order volume.',
      },
    ],
    relatedSlugs: [
      'solar-installation-cost-calculator',
      'solar-panel-size-calculator',
      'solar-roi-calculator',
      'solar-payback-period-calculator',
    ],
  },
  {
    id: 'solar-installation-cost',
    slug: 'solar-installation-cost-calculator',
    name: 'Solar Installation Cost Calculator',
    shortName: 'Installation Cost',
    category: 'Solar Cost Calculators',
    secondaryCategories: ['Solar Installation Calculators'],
    sectionGroup: 'cost',
    categoryBadge: 'COSTS',
    toolType: 'Estimator',
    systemTypes: ['On-Grid', 'Hybrid', 'Turnkey EPC'],
    energyUnits: ['kW', 'W'],
    keywords: ['turnkey cost', 'installation budget', 'inverter cost', 'mounting cost', 'epc quote'],
    countries: ALL_COUNTRIES,
    icon: 'Wrench',
    popular: true,
    status: 'published',
    description:
      'Calculate estimated total turnkey solar installation costs including panels, inverter, mounting structure, wiring, labour and permit expenses.',
    metaTitle: 'Solar Installation Cost Calculator – Turnkey Budget | RajSolarBox',
    metaDescription:
      'Build a transparent line-by-line solar installation cost estimate covering panels, inverter, structure, wiring, labour and permits.',
    canonicalPath: '/tools/solar-installation-cost-calculator',
    infoGuideUrl: 'https://rajsolarbox.info/',
    inputs: [
      { key: 'currency', label: 'Currency', type: 'select', defaultValue: 'INR', options: CURRENCY_OPTIONS },
      {
        key: 'systemKw',
        label: 'System Capacity',
        type: 'number',
        unit: 'kW',
        defaultValue: 5,
        min: 0.2,
        max: 5000,
        step: 0.5,
      },
      { key: 'panelsCost', label: 'Solar Panels Cost', type: 'number', defaultValue: 135000, min: 0, step: 1000 },
      { key: 'inverterCost', label: 'Solar Inverter Cost', type: 'number', defaultValue: 55000, min: 0, step: 1000 },
      { key: 'mountingCost', label: 'Mounting Structure Cost', type: 'number', defaultValue: 25000, min: 0, step: 500 },
      {
        key: 'wiringCost',
        label: 'Wiring, ACDB/DCDB & Earthing',
        type: 'number',
        defaultValue: 22000,
        min: 0,
        step: 500,
      },
      { key: 'labourCost', label: 'Installation & Commissioning Labour', type: 'number', defaultValue: 25000, min: 0, step: 500 },
      {
        key: 'otherCost',
        label: 'Permits, Net Metering & Misc',
        type: 'number',
        defaultValue: 13000,
        min: 0,
        step: 500,
      },
    ],
    howToUse: [
      'Choose your currency and enter the planned solar plant capacity in kW.',
      'Fill in each hardware, electrical protection, labour, and permitting line item from your local installer quotes.',
      'Review the normalized cost per kW and percentage share of every budget component.',
    ],
    formulaTitle: 'Total Turnkey Installation Cost Formula',
    formulaEquation:
      'Total Cost = Panels + Inverter + Mounting + Wiring & Protection + Labour + Permits\nCost per kW = Total Cost ÷ System Capacity (kW)',
    formulaVariables: [
      { symbol: 'BOS (Balance of System)', meaning: 'Mounting structure, DC/AC cables, earthing, lightning arrestor, and junction boxes' },
      { symbol: 'Cost per kW', meaning: 'Normalized turnkey benchmark for comparing multiple installer quotations' },
    ],
    exampleTitle: 'Example 5 kW On-Grid Turnkey Estimate',
    exampleInputs: [
      'System Size: 5 kW',
      'Panels: ₹1,35,000 | Inverter: ₹55,000 | Mounting: ₹25,000',
      'Wiring & Protection: ₹22,000 | Labour: ₹25,000 | Permits: ₹13,000',
    ],
    exampleSteps: [
      'Total Turnkey Cost = 1,35,000 + 55,000 + 25,000 + 22,000 + 25,000 + 13,000 = ₹2,75,000',
      'Cost per kW = ₹2,75,000 ÷ 5 kW = ₹55,000/kW (₹55.00/W)',
    ],
    exampleOutcome:
      'The estimated turnkey project cost is ₹2,75,000, with panels representing ~49% of total budget.',
    resultExplanation: [
      'Breaking down an EPC quote by component makes it easier to spot unusually high margins or missing safety items like proper earthing and surge protection.',
      'This calculator does not automatically deduct any government subsidy; verify current official scheme terms in your state/country before adjusting your net outlay.',
    ],
    safetyNotes: [
      'Never cut budget on DC/AC surge protection devices (SPDs), dedicated earthing pits, or UV-rated solar DC cabling.',
      'Ensure electrical commissioning is performed by a licensed solar electrician or certified EPC contractor.',
    ],
    faqs: [
      {
        question: 'Why are elevated mounting structures more expensive than standard rooftop mounts?',
        answer:
          'High-rise or pergola structures require heavier galvanized steel columns, deeper concrete ballasts or chemical anchoring, and additional wind-load engineering.',
      },
      {
        question: 'Should I include earthing and lightning protection in my installation budget?',
        answer:
          'Yes. Proper AC earthing, DC earthing, lightning arrestors, and surge protection devices (SPDs) are critical for equipment longevity and electrical safety.',
      },
    ],
    relatedSlugs: [
      'solar-panel-cost-calculator',
      'solar-payback-period-calculator',
      'solar-roi-calculator',
      'solar-system-maintenance-cost-calculator',
    ],
  },
  {
    id: 'solar-savings',
    slug: 'solar-savings-calculator',
    name: 'Solar Savings Calculator',
    shortName: 'Solar Savings',
    category: 'Solar Savings & ROI Calculators',
    sectionGroup: 'cost',
    categoryBadge: 'SAVINGS',
    toolType: 'Calculator',
    systemTypes: ['On-Grid', 'Hybrid', 'Net Metering'],
    energyUnits: ['kWh'],
    keywords: ['electricity bill savings', 'net metering', 'self consumption', 'tariff'],
    countries: ALL_COUNTRIES,
    icon: 'PiggyBank',
    featured: true,
    popular: true,
    status: 'published',
    description:
      'Estimate potential monthly, annual and 25-year electricity bill savings using your local utility tariff, solar generation and self-consumption assumptions.',
    metaTitle: 'Solar Savings Calculator – Estimate Electricity Bill Savings | RajSolarBox',
    metaDescription:
      'Calculate potential monthly, yearly and 25-year electricity bill savings with solar using your local power tariff and self-consumption ratio.',
    canonicalPath: '/tools/solar-savings-calculator',
    infoGuideUrl: 'https://rajsolarbox.info/',
    inputs: [
      { key: 'currency', label: 'Currency', type: 'select', defaultValue: 'INR', options: CURRENCY_OPTIONS },
      {
        key: 'monthlyUsage',
        label: 'Current Monthly Electricity Usage',
        type: 'number',
        unit: 'kWh',
        defaultValue: 500,
        min: 10,
        max: 500000,
        step: 10,
      },
      {
        key: 'tariff',
        label: 'Local Electricity Tariff',
        type: 'number',
        unit: 'per kWh',
        defaultValue: 8.5,
        min: 0.01,
        max: 1000,
        step: 0.1,
        helperText: 'Enter your average per-unit grid electricity rate.',
      },
      {
        key: 'monthlySolarGen',
        label: 'Estimated Monthly Solar Generation',
        type: 'number',
        unit: 'kWh',
        defaultValue: 480,
        min: 1,
        max: 500000,
        step: 10,
        helperText: 'Typical 1 kW solar produces ~80–135 kWh/month depending on country irradiance.',
      },
      {
        key: 'selfConsumption',
        label: 'Direct Self-Consumption Ratio',
        type: 'number',
        unit: '%',
        defaultValue: 60,
        min: 0,
        max: 100,
        step: 5,
        helperText: 'Share of solar power consumed directly during daytime hours.',
      },
      {
        key: 'exportRate',
        label: 'Grid Export / Net-Metering Credit Rate',
        type: 'number',
        unit: 'per kWh',
        defaultValue: 8.5,
        min: 0,
        max: 1000,
        step: 0.1,
        helperText: 'Set equal to retail tariff for 1:1 net metering, or lower for feed-in tariffs.',
      },
      {
        key: 'escalation',
        label: 'Expected Annual Tariff Escalation',
        type: 'number',
        unit: '% / yr',
        defaultValue: 4,
        min: 0,
        max: 20,
        step: 0.5,
      },
    ],
    howToUse: [
      'Select your currency and enter your monthly electricity usage (kWh) plus your local utility tariff per kWh.',
      'Input your estimated monthly solar output, daytime self-consumption share, and grid export credit rate.',
      'Review estimated Year-1, 10-year, and 25-year electricity savings.',
    ],
    formulaTitle: 'Monthly Solar Bill Savings Formula',
    formulaEquation:
      'Self-Consumed Savings = min(Usage, Solar Gen × Self-Consumption %) × Retail Tariff\nExport Credit = (Solar Gen − Self-Consumed kWh) × Export Rate\nEstimated Monthly Savings = min(Current Bill, Self-Consumed Savings + Export Credit)',
    formulaVariables: [
      { symbol: 'Self-Consumption %', meaning: 'Fraction of daytime solar output used immediately inside the building' },
      { symbol: 'Export Rate', meaning: 'Utility credit per kWh for surplus solar sent to the grid' },
    ],
    exampleTitle: 'Example Home Monthly Bill Savings',
    exampleInputs: [
      'Monthly Usage: 500 kWh at ₹8.50/kWh (Current Bill: ₹4,250)',
      'Monthly Solar Output: 480 kWh (60% self-consumed, 40% exported at ₹8.50/kWh)',
    ],
    exampleSteps: [
      'Self-Consumed = 480 × 0.60 = 288 kWh × ₹8.50 = ₹2,448',
      'Exported = 192 kWh × ₹8.50 = ₹1,632',
      'Estimated Monthly Savings = ₹4,080/mo (₹48,960/year in Year 1)',
    ],
    exampleOutcome:
      'The estimated variable electricity bill falls from ₹4,250 to roughly ₹170/month, saving ~₹48,960 in Year 1 (excluding fixed meter charges).',
    resultExplanation: [
      'Direct daytime self-consumption always delivers maximum value because it avoids buying power at full retail rates regardless of utility export tariff changes.',
      'Even with 100% solar offset, utilities typically continue charging fixed monthly connection/sanctioned-load fees.',
    ],
    safetyNotes: [
      'Verify official utility net-metering or feed-in tariff agreements before signing installation contracts.',
    ],
    faqs: [
      {
        question: 'Are solar electricity savings guaranteed?',
        answer:
          'No. Savings depend on weather, seasonal sun hours, system uptime, panel cleanliness, your actual electricity consumption profile, and local utility net-metering rules.',
      },
      {
        question: 'How does net metering affect my solar savings?',
        answer:
          'Under 1:1 net metering, exported daytime units offset evening grid consumption unit-for-unit. If your utility uses a lower feed-in tariff, shifting appliance usage (washing machine, water heater, EV charging) into daytime hours increases savings.',
      },
    ],
    relatedSlugs: [
      'solar-vs-electricity-bill-savings-calculator',
      'solar-payback-period-calculator',
      'solar-roi-calculator',
      'solar-electricity-generation-calculator',
    ],
  },
  {
    id: 'solar-roi',
    slug: 'solar-roi-calculator',
    name: 'Solar ROI Calculator',
    shortName: 'Solar ROI',
    category: 'Solar Savings & ROI Calculators',
    secondaryCategories: ['Solar Business & Investment Calculators'],
    sectionGroup: 'cost',
    categoryBadge: 'ROI',
    toolType: 'Calculator',
    systemTypes: ['Residential', 'Commercial', 'On-Grid'],
    energyUnits: ['%', 'Years'],
    keywords: ['return on investment', 'solar profit', '25 year return'],
    countries: ALL_COUNTRIES,
    icon: 'TrendingUp',
    status: 'published',
    description:
      'Estimate total and annualized solar return on investment (ROI) using initial capital cost, annual electricity savings, maintenance and tariff escalation.',
    metaTitle: 'Solar ROI Calculator – Estimate Return on Investment | RajSolarBox',
    metaDescription:
      'Calculate estimated lifetime solar return on investment (ROI), net profit and annualized return using your system cost, savings and maintenance inputs.',
    canonicalPath: '/tools/solar-roi-calculator',
    infoGuideUrl: 'https://rajsolarbox.info/',
    inputs: [
      { key: 'currency', label: 'Currency', type: 'select', defaultValue: 'INR', options: CURRENCY_OPTIONS },
      { key: 'initialCost', label: 'Initial Net Solar Investment', type: 'number', defaultValue: 240000, min: 100, step: 1000 },
      { key: 'annualSavings', label: 'Estimated Year-1 Annual Savings', type: 'number', defaultValue: 48000, min: 1, step: 500 },
      { key: 'annualMaint', label: 'Estimated Annual Maintenance', type: 'number', defaultValue: 3500, min: 0, step: 250 },
      { key: 'years', label: 'Analysis Horizon', type: 'number', unit: 'years', defaultValue: 25, min: 1, max: 35, step: 1 },
      {
        key: 'inflation',
        label: 'Expected Annual Tariff Growth',
        type: 'number',
        unit: '% / yr',
        defaultValue: 4,
        min: 0,
        max: 20,
        step: 0.5,
      },
    ],
    howToUse: [
      'Select your currency and enter your net upfront solar cost (minus any confirmed tax credits or grants if applicable).',
      'Enter estimated Year-1 electricity savings, annual maintenance reserve, and analysis timeframe (typically 20–25 years).',
      'Review cumulative savings, net financial profit, and annualized simple ROI percentage.',
    ],
    formulaTitle: 'Solar Return on Investment Formula',
    formulaEquation:
      'Net Lifetime Gain = Cumulative Electricity Savings − Cumulative Maintenance − Initial Investment\nTotal ROI (%) = (Net Lifetime Gain ÷ Initial Investment) × 100',
    formulaVariables: [
      { symbol: 'Cumulative Savings', meaning: 'Sum of annual savings adjusted for 0.5%/yr panel aging and tariff inflation' },
      { symbol: 'Annualized Return', meaning: 'Total ROI (%) divided by the number of years in the analysis period' },
    ],
    exampleTitle: 'Example 25-Year Solar ROI Estimate',
    exampleInputs: [
      'Initial Investment: ₹2,40,000',
      'Year-1 Savings: ₹48,000 | Maintenance: ₹3,500/yr',
      'Tariff Escalation: 4%/yr | Period: 25 years',
    ],
    exampleSteps: [
      'Year-by-year gross savings accumulate across 25 years with 0.5%/yr degradation and 4%/yr utility rate growth',
      'Cumulative maintenance (3%/yr inflation) and initial ₹2,40,000 investment are deducted',
      'Net profit is divided by initial investment to compute estimated ROI %',
    ],
    exampleOutcome:
      'Over 25 years, the system shows a strong multi-fold estimated ROI once the upfront cost is recovered in the early years.',
    resultExplanation: [
      'Solar ROI represents avoided electricity bills rather than cash dividends. Because utility savings are generally not taxed like interest income, effective after-tax value can be compelling.',
      'Remember to include realistic inverter replacement reserves inside your annual maintenance estimate for conservative planning.',
    ],
    safetyNotes: [
      'Long-term ROI projections are illustrative financial models, not guaranteed returns—include conservative tariff growth assumptions.',
    ],
    faqs: [
      {
        question: 'What is a typical payback and ROI timeframe for rooftop solar?',
        answer:
          'Depending on local electricity tariffs and installation costs, residential grid-tied solar systems often recover their cost in 4 to 8 years, with the remaining 17–21 years generating net savings.',
      },
      {
        question: 'Does solar ROI depend on whether I pay cash or take a loan?',
        answer:
          'Yes. Loan interest increases your total capital outlay and slightly reduces net ROI. You can enter total financed payments (principal + interest) in the Initial Investment field to model a financed purchase.',
      },
    ],
    relatedSlugs: [
      'solar-payback-period-calculator',
      'solar-savings-calculator',
      'solar-vs-electricity-bill-savings-calculator',
      'solar-installation-cost-calculator',
    ],
  },
  {
    id: 'solar-payback-period',
    slug: 'solar-payback-period-calculator',
    name: 'Solar Payback Period Calculator',
    shortName: 'Payback Period',
    category: 'Solar Savings & ROI Calculators',
    sectionGroup: 'cost',
    categoryBadge: 'ROI',
    toolType: 'Calculator',
    systemTypes: ['On-Grid', 'Commercial', 'Residential'],
    energyUnits: ['Years', 'Months'],
    keywords: ['break even', 'payback years', 'cost recovery'],
    countries: ALL_COUNTRIES,
    icon: 'Clock',
    status: 'published',
    description:
      'Estimate how many years and months it may take to recover your solar installation investment under both flat and escalating electricity tariffs.',
    metaTitle: 'Solar Payback Period Calculator – Break-Even Estimator | RajSolarBox',
    metaDescription:
      'Estimate how long it takes to break even on a solar panel installation using net system cost, annual savings, maintenance and tariff inflation.',
    canonicalPath: '/tools/solar-payback-period-calculator',
    infoGuideUrl: 'https://rajsolarbox.info/',
    inputs: [
      { key: 'currency', label: 'Currency', type: 'select', defaultValue: 'INR', options: CURRENCY_OPTIONS },
      { key: 'netCost', label: 'Total Net Solar Investment', type: 'number', defaultValue: 220000, min: 100, step: 1000 },
      { key: 'annualSavings', label: 'Estimated Annual Electricity Savings', type: 'number', defaultValue: 46000, min: 1, step: 500 },
      { key: 'annualMaint', label: 'Estimated Annual Maintenance Cost', type: 'number', defaultValue: 3000, min: 0, step: 250 },
      {
        key: 'tariffGrowth',
        label: 'Expected Annual Electricity Rate Increase',
        type: 'number',
        unit: '% / yr',
        defaultValue: 4,
        min: 0,
        max: 20,
        step: 0.5,
      },
    ],
    howToUse: [
      'Select your currency and enter your net installation outlay.',
      'Enter expected Year-1 electricity savings, annual upkeep cost, and utility rate inflation.',
      'Compare flat-tariff simple payback against tariff-adjusted break-even years and months.',
    ],
    formulaTitle: 'Solar Payback Formula',
    formulaEquation:
      'Simple Payback (Years) = Net System Investment ÷ (Annual Savings − Annual Maintenance)\nAdjusted Payback = Year when Cumulative Net Cash Flow ≥ Net System Investment',
    formulaVariables: [
      { symbol: 'Net System Investment', meaning: 'Total out-of-pocket installation cost' },
      { symbol: 'Annual Net Cash Flow', meaning: 'Estimated annual bill savings minus upkeep costs' },
    ],
    exampleTitle: 'Example Break-Even Calculation',
    exampleInputs: [
      'Net System Cost: ₹2,20,000',
      'Annual Savings: ₹46,000 | Maintenance: ₹3,000/yr',
      'Utility Rate Growth: 4%/yr',
    ],
    exampleSteps: [
      'Year 1 Net Benefit = ₹46,000 − ₹3,000 = ₹43,000',
      'Simple Payback = ₹2,20,000 ÷ ₹43,000 = 5.12 years (~5 yrs 1 mo)',
      'With 4%/yr electricity rate growth, adjusted break-even arrives slightly faster (~4 yrs 10 mos)',
    ],
    exampleOutcome:
      'An estimated break-even period of around 4.8 to 5.1 years leaves roughly 20 years of low-cost solar generation.',
    resultExplanation: [
      'Simple payback assumes electricity prices never rise, making it a conservative baseline. Escalation-adjusted payback shows how rising grid tariffs shorten recovery time.',
      'Higher local electricity tariffs and higher daytime self-consumption generally shorten payback periods.',
    ],
    safetyNotes: [
      'Do not omit surge protection or structural reinforcement to artificially shorten payback—safe equipment protects long-term uptime.',
    ],
    faqs: [
      {
        question: 'Why do commercial solar installations often have faster payback than homes?',
        answer:
          'Commercial and industrial consumers frequently pay higher electricity tariffs per kWh and use most of their power during daytime operating hours, maximizing direct solar self-consumption.',
      },
      {
        question: 'Does adding a battery extend the payback period?',
        answer:
          'Usually yes. Batteries add upfront cost and require replacement after 5–12 years, so they are primarily chosen for outage resilience or where net metering is unavailable.',
      },
    ],
    relatedSlugs: [
      'solar-roi-calculator',
      'solar-savings-calculator',
      'solar-installation-cost-calculator',
      'solar-system-maintenance-cost-calculator',
    ],
  },
  {
    id: 'solar-battery-backup',
    slug: 'solar-battery-backup-calculator',
    name: 'Solar Battery Backup Calculator',
    shortName: 'Battery Backup',
    category: 'Solar Battery Calculators',
    sectionGroup: 'battery',
    categoryBadge: 'BATTERY',
    toolType: 'Calculator',
    systemTypes: ['Hybrid', 'Off-Grid', 'Backup Storage'],
    energyUnits: ['W', 'kWh', 'Ah', 'V'],
    keywords: ['backup runtime', 'power outage', 'lifepo4', 'lead acid', 'dod'],
    countries: ALL_COUNTRIES,
    icon: 'BatteryCharging',
    featured: true,
    popular: true,
    status: 'published',
    description:
      'Estimate the battery storage size (kWh & Ah) required to keep your essential appliances running during power outages based on load, backup hours and efficiency.',
    metaTitle: 'Solar Battery Backup Calculator – Backup Storage Size | RajSolarBox',
    metaDescription:
      'Calculate solar battery backup requirements in kWh and Ah from connected appliance wattage, desired backup hours, inverter efficiency and DoD.',
    canonicalPath: '/tools/solar-battery-backup-calculator',
    infoGuideUrl: 'https://rajsolarbox.info/',
    inputs: [
      {
        key: 'loadWatts',
        label: 'Total Connected Backup Load',
        type: 'number',
        unit: 'W',
        defaultValue: 600,
        min: 10,
        max: 500000,
        step: 10,
        helperText: 'Sum of appliances running during outage (e.g., fans, lights, Wi-Fi, fridge).',
      },
      {
        key: 'backupHours',
        label: 'Desired Backup Duration',
        type: 'number',
        unit: 'hours',
        defaultValue: 6,
        min: 0.5,
        max: 168,
        step: 0.5,
      },
      {
        key: 'inverterEfficiency',
        label: 'Inverter & Wiring Efficiency',
        type: 'number',
        unit: '%',
        defaultValue: 88,
        min: 60,
        max: 98,
        step: 1,
      },
      {
        key: 'batteryVoltage',
        label: 'Battery Bank Voltage',
        type: 'select',
        defaultValue: '24',
        options: [
          { label: '12V System', value: '12' },
          { label: '24V System', value: '24' },
          { label: '48V System', value: '48' },
        ],
      },
      {
        key: 'dod',
        label: 'Usable Depth of Discharge (DoD)',
        type: 'number',
        unit: '%',
        defaultValue: 80,
        min: 30,
        max: 95,
        step: 5,
        helperText: 'Use 50% for Lead-Acid/Tubular batteries; 80%–90% for LiFePO4 Lithium.',
      },
    ],
    howToUse: [
      'Add up the wattage of essential appliances you want powered during an outage.',
      'Enter desired backup hours, inverter efficiency (~88%), battery voltage (12V/24V/48V), and safe DoD%.',
      'Review gross storage in kWh and Amp-Hours (Ah) plus example 150Ah unit counts.',
    ],
    formulaTitle: 'Battery Backup Sizing Formula',
    formulaEquation:
      'Gross Storage (Wh) = (Load Watts × Backup Hours) ÷ (Inverter Efficiency × Depth of Discharge)\nRequired Bank Capacity (Ah) = Gross Storage (Wh) ÷ Battery Voltage (V)',
    formulaVariables: [
      { symbol: 'Load Watts × Hours', meaning: 'Net AC electrical energy consumed during the outage' },
      { symbol: 'Depth of Discharge (DoD)', meaning: 'Safe maximum fraction of battery capacity that can be discharged without premature wear' },
    ],
    exampleTitle: 'Example 600 W Home Backup for 6 Hours',
    exampleInputs: [
      'Connected Load: 600 W | Backup Time: 6 hours (3.6 kWh net)',
      'Inverter Efficiency: 88% | Battery: 24V LiFePO4 (80% DoD)',
    ],
    exampleSteps: [
      'Net AC Energy = 600 W × 6 h = 3,600 Wh (3.6 kWh)',
      'Gross Storage = 3,600 ÷ (0.88 × 0.80) = 5,114 Wh (5.11 kWh)',
      'Amp-Hours at 24V = 5,114 ÷ 24 = 213 Ah',
    ],
    exampleOutcome:
      'You need an estimated 5.11 kWh (~213 Ah at 24V) lithium battery bank to reliably supply 600 W for 6 hours.',
    resultExplanation: [
      'Never size a battery using net load alone—discharging batteries to 0% drastically shortens lifespan, especially for tubular lead-acid banks.',
      'Higher system voltages (24V or 48V) reduce DC cable current, improve efficiency, and are recommended for loads above 1,000 W.',
    ],
    safetyNotes: [
      'Install appropriately rated DC fuses or MCCBs between the battery bank and inverter.',
      'Lead-acid batteries require ventilated enclosures away from sparks; lithium banks must include an integrated BMS.',
    ],
    faqs: [
      {
        question: 'What is the difference between Lead-Acid and LiFePO4 Depth of Discharge?',
        answer:
          'Tubular lead-acid batteries should generally be kept above 50% state of charge (50% DoD) to preserve cycle life, whereas LiFePO4 lithium batteries comfortably support 80%–90% usable DoD.',
      },
      {
        question: 'Can I run an air conditioner on a solar battery backup?',
        answer:
          'Yes, provided your inverter is sized for the AC load and starting surge (typically 3 kVA–5 kVA+) and your battery bank has enough kWh capacity (a 1.5-ton inverter AC typically draws 1.0–1.5 kWh per hour).',
      },
    ],
    relatedSlugs: [
      'solar-battery-capacity-calculator',
      'solar-inverter-size-calculator',
      'off-grid-solar-system-calculator',
      'daily-electricity-consumption-calculator',
    ],
  },
  {
    id: 'solar-battery-capacity',
    slug: 'solar-battery-capacity-calculator',
    name: 'Solar Battery Capacity Calculator',
    shortName: 'Battery Capacity',
    category: 'Solar Battery Calculators',
    secondaryCategories: ['Off-Grid Solar Calculators'],
    sectionGroup: 'battery',
    categoryBadge: 'BATTERY',
    toolType: 'Calculator',
    systemTypes: ['Hybrid', 'Off-Grid', 'Energy Storage'],
    energyUnits: ['Wh', 'kWh', 'Ah', 'V'],
    keywords: ['battery ah', 'kwh bank', 'autonomy days', 'series parallel'],
    countries: ALL_COUNTRIES,
    icon: 'BatteryFull',
    status: 'published',
    description:
      'Calculate required solar battery capacity in Wh, kWh and Amp-Hours (Ah) using daily backup load, days of autonomy, battery voltage and usable DoD.',
    metaTitle: 'Solar Battery Capacity Calculator (Wh, kWh & Ah) | RajSolarBox',
    metaDescription:
      'Calculate exact solar battery bank capacity in Wh, kWh and Ah for multi-day autonomy, voltage configuration and usable depth of discharge.',
    canonicalPath: '/tools/solar-battery-capacity-calculator',
    infoGuideUrl: 'https://rajsolarbox.info/',
    inputs: [
      {
        key: 'dailyLoadKwh',
        label: 'Daily Backup Energy Load',
        type: 'number',
        unit: 'kWh/day',
        defaultValue: 5.0,
        min: 0.1,
        max: 1000,
        step: 0.2,
      },
      {
        key: 'autonomyDays',
        label: 'Days of Autonomy (Cloudy Days)',
        type: 'number',
        unit: 'days',
        defaultValue: 1.5,
        min: 0.5,
        max: 14,
        step: 0.5,
        helperText: 'How many days the battery must power the load without solar recharge.',
      },
      {
        key: 'batteryVoltage',
        label: 'Battery Bank Voltage',
        type: 'select',
        defaultValue: '48',
        options: [
          { label: '12V', value: '12' },
          { label: '24V', value: '24' },
          { label: '48V', value: '48' },
        ],
      },
      {
        key: 'dod',
        label: 'Usable Depth of Discharge (DoD)',
        type: 'number',
        unit: '%',
        defaultValue: 80,
        min: 30,
        max: 95,
        step: 5,
      },
      {
        key: 'efficiency',
        label: 'Inverter & Cabling Efficiency',
        type: 'number',
        unit: '%',
        defaultValue: 88,
        min: 65,
        max: 98,
        step: 1,
      },
      {
        key: 'unitBatteryAh',
        label: 'Single Battery Unit Rating (for count)',
        type: 'number',
        unit: 'Ah',
        defaultValue: 150,
        min: 20,
        max: 1000,
        step: 10,
      },
    ],
    howToUse: [
      'Enter your daily backup energy target in kWh and desired cloudy-day autonomy reserve.',
      'Select your system DC voltage (12V, 24V, or 48V), battery DoD%, and system efficiency.',
      'Review total Wh, kWh, Amp-Hours, and suggested series-parallel battery layout.',
    ],
    formulaTitle: 'Battery Capacity Formula',
    formulaEquation:
      'Required Nominal Wh = (Daily Load Wh × Autonomy Days) ÷ (DoD × Efficiency)\nRequired Capacity (Ah) = Required Nominal Wh ÷ Battery Bank Voltage (V)',
    formulaVariables: [
      { symbol: 'Autonomy Days', meaning: 'Number of consecutive overcast/outage days the bank should cover' },
      { symbol: 'DoD', meaning: 'Allowable discharge fraction (0.50 for lead-acid, 0.80–0.90 for LiFePO4)' },
    ],
    exampleTitle: 'Example 48V Multi-Day Storage Bank',
    exampleInputs: [
      'Daily Backup Load: 5 kWh/day | Autonomy: 1.5 days',
      'Voltage: 48V | DoD: 80% | Efficiency: 88%',
    ],
    exampleSteps: [
      'Usable Target = 5,000 Wh × 1.5 = 7,500 Wh',
      'Nominal Storage = 7,500 ÷ (0.80 × 0.88) = 10,653 Wh (10.65 kWh)',
      'Bank Amp-Hours = 10,653 ÷ 48V = 222 Ah',
    ],
    exampleOutcome:
      'A 48V battery bank rated at roughly 10.65 kWh (~222 Ah) is estimated to cover 1.5 days of 5 kWh/day essential usage.',
    resultExplanation: [
      'Compare batteries using kWh (Total Energy = V × Ah ÷ 1,000) rather than Ah alone, because a 48V 100Ah battery holds four times the energy of a 12V 100Ah battery.',
    ],
    safetyNotes: [
      'Never mix old and new batteries or different chemistries in the same series/parallel bank.',
      'Use equal-length heavy-gauge DC copper busbars/cables to keep parallel strings balanced.',
    ],
    faqs: [
      {
        question: 'How do I convert Amp-Hours (Ah) into kilowatt-hours (kWh)?',
        answer:
          'Multiply Amp-Hours by Battery Voltage and divide by 1,000. For example, a 48V × 100Ah battery equals 4,800 Wh or 4.8 kWh nominal.',
      },
      {
        question: 'How many days of autonomy should I choose?',
        answer:
          'Grid-backed hybrid homes typically choose 0.5 to 1 day of autonomy. Remote off-grid cabins with no backup generator often design for 2 to 3 days of autonomy.',
      },
    ],
    relatedSlugs: [
      'solar-battery-backup-calculator',
      'off-grid-solar-system-calculator',
      'solar-charge-controller-calculator',
      'solar-inverter-size-calculator',
    ],
  },
  {
    id: 'solar-inverter-size',
    slug: 'solar-inverter-size-calculator',
    name: 'Solar Inverter Size Calculator',
    shortName: 'Inverter Size',
    category: 'Solar Inverter Calculators',
    sectionGroup: 'battery',
    categoryBadge: 'INVERTER',
    toolType: 'Calculator',
    systemTypes: ['Hybrid', 'Off-Grid', 'On-Grid'],
    energyUnits: ['W', 'VA', 'kVA'],
    keywords: ['inverter kva', 'surge load', 'power factor', 'pure sine wave'],
    countries: ALL_COUNTRIES,
    icon: 'Cpu',
    status: 'published',
    description:
      'Estimate the right solar inverter capacity in Watts and kVA based on simultaneous running loads, motor starting surges, power factor and safety margin.',
    metaTitle: 'Solar Inverter Size Calculator (W & kVA) | RajSolarBox',
    metaDescription:
      'Calculate recommended solar inverter size in kVA and Watts accounting for continuous load, appliance startup surges, power factor and headroom.',
    canonicalPath: '/tools/solar-inverter-size-calculator',
    infoGuideUrl: 'https://rajsolarbox.info/',
    inputs: [
      {
        key: 'runningLoad',
        label: 'Simultaneous Running Load',
        type: 'number',
        unit: 'W',
        defaultValue: 2200,
        min: 50,
        max: 500000,
        step: 50,
        helperText: 'Combined wattage of appliances that may run at the exact same time.',
      },
      {
        key: 'surgeLoad',
        label: 'Additional Motor / Compressor Surge',
        type: 'number',
        unit: 'W',
        defaultValue: 1200,
        min: 0,
        max: 500000,
        step: 50,
        helperText: 'Extra startup spike from largest pump, refrigerator or non-inverter AC.',
      },
      {
        key: 'powerFactor',
        label: 'Inverter Power Factor',
        type: 'number',
        defaultValue: 0.8,
        min: 0.6,
        max: 1.0,
        step: 0.05,
        helperText: 'Most residential inverters use 0.8 PF; modern unity-PF models use 1.0.',
      },
      {
        key: 'safetyMargin',
        label: 'Safety Headroom Margin',
        type: 'number',
        unit: '%',
        defaultValue: 25,
        min: 10,
        max: 50,
        step: 5,
        helperText: '20%–25% recommended to avoid running the inverter at constant 100% thermal load.',
      },
    ],
    howToUse: [
      'Sum the wattage of appliances likely to operate simultaneously.',
      'Add any inductive startup surge from pumps, compressors, or older refrigerators.',
      'Enter inverter power factor (typically 0.8 or 1.0) and a 20%–25% safety margin.',
    ],
    formulaTitle: 'Inverter Rating Formula',
    formulaEquation:
      'Continuous Rating (W) = Running Load × (1 + Safety Margin)\nApparent Power Rating (VA) = Continuous Rating (W) ÷ Power Factor\nPeak Surge Requirement (W) = Running Load + Starting Surge',
    formulaVariables: [
      { symbol: 'Power Factor (PF)', meaning: 'Ratio of real power (W) to apparent power (VA), commonly 0.8' },
      { symbol: 'Safety Margin', meaning: 'Buffer that reduces heat stress and allows minor future load additions' },
    ],
    exampleTitle: 'Example Home Solar Inverter Sizing',
    exampleInputs: [
      'Simultaneous Running Load: 2,200 W | Surge: 1,200 W',
      'Power Factor: 0.8 | Safety Margin: 25%',
    ],
    exampleSteps: [
      'Continuous Rating = 2,200 × 1.25 = 2,750 W',
      'VA Rating = 2,750 ÷ 0.8 = 3,438 VA (3.44 kVA)',
      'Peak Surge = 2,200 + 1,200 = 3,400 W → Suggested standard tier: 3.5 kVA or 5 kVA',
    ],
    exampleOutcome:
      'A 3.5 kVA or 5 kVA pure sine wave solar inverter provides clean headroom for 2,200 W continuous load and 3,400 W startup spikes.',
    resultExplanation: [
      'Inverter continuous kVA covers steady operation, while peak surge capability ensures motors and compressors start cleanly without tripping overload protection.',
      'For grid-tied systems without battery backup, inverter kW is typically sized between 80% and 100% of the solar DC array capacity.',
    ],
    safetyNotes: [
      'Always match inverter AC output voltage (120V/230V/240V) and frequency (50Hz or 60Hz) to your country’s electrical standard.',
      'Install dedicated AC/DC isolation switches and double-pole breakers as specified in the inverter manual.',
    ],
    faqs: [
      {
        question: 'Why are inverters rated in VA or kVA instead of Watts?',
        answer:
          'AC circuits with inductive motors experience phase shift between voltage and current. VA measures total apparent power while Watts measure real power (Watts = VA × Power Factor).',
      },
      {
        question: 'What happens if I undersize a solar inverter?',
        answer:
          'An undersized off-grid/hybrid inverter will frequently trip on overload during appliance startup. An undersized on-grid inverter will clip excess midday solar production.',
      },
    ],
    relatedSlugs: [
      'solar-battery-backup-calculator',
      'off-grid-solar-system-calculator',
      'daily-electricity-consumption-calculator',
      'solar-charge-controller-calculator',
    ],
  },
  {
    id: 'solar-charge-controller',
    slug: 'solar-charge-controller-calculator',
    name: 'Solar Charge Controller Calculator',
    shortName: 'Charge Controller',
    category: 'Solar Charge Controller Calculators',
    secondaryCategories: ['Off-Grid Solar Calculators'],
    sectionGroup: 'battery',
    categoryBadge: 'CONTROLLER',
    toolType: 'Calculator',
    systemTypes: ['Off-Grid', 'Hybrid DC', 'RV / Cabin'],
    energyUnits: ['A', 'W', 'V'],
    keywords: ['mppt amps', 'pwm controller', 'battery charging current'],
    countries: ALL_COUNTRIES,
    icon: 'Sliders',
    status: 'published',
    description:
      'Estimate the required MPPT or PWM solar charge controller current rating (Amps) from solar array wattage, battery voltage and safety margin.',
    metaTitle: 'Solar Charge Controller Calculator (MPPT / PWM Amps) | RajSolarBox',
    metaDescription:
      'Calculate required MPPT or PWM solar charge controller amperage from solar panel wattage, battery bank voltage and 25% safety factor.',
    canonicalPath: '/tools/solar-charge-controller-calculator',
    infoGuideUrl: 'https://rajsolarbox.info/',
    inputs: [
      {
        key: 'arrayWatts',
        label: 'Total Solar Array Wattage',
        type: 'number',
        unit: 'W',
        defaultValue: 1620,
        min: 10,
        max: 200000,
        step: 10,
      },
      {
        key: 'batteryVoltage',
        label: 'Battery Bank Voltage',
        type: 'select',
        defaultValue: '24',
        options: [
          { label: '12V Battery Bank', value: '12' },
          { label: '24V Battery Bank', value: '24' },
          { label: '48V Battery Bank', value: '48' },
        ],
      },
      {
        key: 'controllerType',
        label: 'Controller Type',
        type: 'select',
        defaultValue: 'MPPT',
        options: [
          { label: 'MPPT (Maximum Power Point Tracking)', value: 'MPPT' },
          { label: 'PWM (Pulse Width Modulation)', value: 'PWM' },
        ],
      },
      {
        key: 'safetyFactor',
        label: 'Safety Oversizing Factor',
        type: 'number',
        unit: '%',
        defaultValue: 25,
        min: 10,
        max: 50,
        step: 5,
        helperText: 'Industry standard recommends at least 25% margin above nominal charging current.',
      },
    ],
    howToUse: [
      'Enter total solar panel array wattage connected to the charge controller.',
      'Select your battery bus voltage (12V, 24V, or 48V) and controller technology (MPPT or PWM).',
      'Apply a 25% safety margin and review the suggested standard Amperage controller size.',
    ],
    formulaTitle: 'Charge Controller Current Formula',
    formulaEquation:
      'Nominal Current (A) = Solar Array Wattage (W) ÷ Battery Bank Voltage (V)\nRecommended Controller Rating (A) = Nominal Current × (1 + Safety Factor)',
    formulaVariables: [
      { symbol: 'Array Wattage', meaning: 'Combined STC wattage of all solar panels connected to the controller' },
      { symbol: 'Safety Factor', meaning: '25% margin for cold-sky irradiance spikes and thermal durability' },
    ],
    exampleTitle: 'Example 1,620 W Array on a 24V Battery Bank',
    exampleInputs: ['Array: 1,620 W (3 × 540W)', 'Battery Bank: 24V', 'Safety Factor: 25%'],
    exampleSteps: [
      'Nominal Current = 1,620 W ÷ 24 V = 67.5 A',
      'Recommended Rating = 67.5 A × 1.25 = 84.4 A',
      'Suggested Standard MPPT Controller: 100 A (or upgrade bank to 48V to use a 50A controller)',
    ],
    exampleOutcome:
      'An 85A minimum (100A standard) MPPT charge controller is estimated for a 1,620W array on 24V.',
    resultExplanation: [
      'Notice how doubling battery bank voltage from 24V to 48V halves the charging current, allowing smaller cables and a lower-amp charge controller.',
      'Besides Amps, always verify that the total open-circuit voltage (Voc) of panels wired in series stays safely below the controller Max PV Voltage limit.',
    ],
    safetyNotes: [
      'Always connect the battery bank to the charge controller BEFORE connecting solar panels, and disconnect solar panels first when servicing.',
      'Never exceed the MPPT controller’s Maximum PV Input Voltage (Voc) rating, especially in freezing temperatures.',
    ],
    faqs: [
      {
        question: 'Should I choose an MPPT or PWM solar charge controller?',
        answer:
          'MPPT controllers are typically 15%–30% more efficient because they convert excess solar panel voltage into extra charging current. PWM is mainly suitable for small, low-cost 12V systems where panel voltage closely matches battery voltage.',
      },
      {
        question: 'Can I connect a larger solar array to a smaller MPPT controller?',
        answer:
          'Some MPPT controllers permit slight current clipping (over-paneling) within manufacturer limits, but you must NEVER exceed the maximum PV input voltage rating, which permanently damages the controller.',
      },
    ],
    relatedSlugs: [
      'off-grid-solar-system-calculator',
      'solar-panel-wattage-calculator',
      'solar-battery-capacity-calculator',
      'solar-inverter-size-calculator',
    ],
  },
  {
    id: 'solar-panel-angle',
    slug: 'solar-panel-angle-calculator',
    name: 'Solar Panel Angle Calculator',
    shortName: 'Panel Angle',
    category: 'Solar Installation Calculators',
    secondaryCategories: ['Solar Panel Calculators'],
    sectionGroup: 'planning',
    categoryBadge: 'PLANNING',
    toolType: 'Planner',
    systemTypes: ['Fixed Tilt', 'Ground Mount', 'Rooftop'],
    energyUnits: ['Degrees (°)'],
    keywords: ['tilt angle', 'azimuth', 'latitude', 'south facing', 'north facing'],
    countries: ALL_COUNTRIES,
    icon: 'Compass',
    status: 'published',
    description:
      'Get a preliminary solar panel tilt angle and compass orientation estimate from your location latitude for year-round, summer or winter optimization.',
    metaTitle: 'Solar Panel Angle & Tilt Calculator by Latitude | RajSolarBox',
    metaDescription:
      'Estimate preliminary solar panel tilt angle and optimal compass facing direction from your location latitude for fixed, summer or winter output.',
    canonicalPath: '/tools/solar-panel-angle-calculator',
    infoGuideUrl: 'https://rajsolarbox.info/',
    inputs: [
      {
        key: 'latitude',
        label: 'Location Latitude (Negative for Southern Hemisphere)',
        type: 'number',
        unit: '°',
        defaultValue: 28.6,
        min: -66,
        max: 66,
        step: 0.1,
        helperText: 'Examples: New Delhi 28.6°, London 51.5°, New York 40.7°, Tokyo 35.7°, Sydney -33.9°.',
      },
      {
        key: 'preference',
        label: 'Seasonal Optimization Goal',
        type: 'select',
        defaultValue: 'annual',
        options: [
          { label: 'Year-Round Fixed Mount (Balanced)', value: 'annual' },
          { label: 'Summer Peak Output (Flatter)', value: 'summer' },
          { label: 'Winter Peak Output (Steeper)', value: 'winter' },
        ],
      },
    ],
    howToUse: [
      'Click one of the global city presets or enter your exact location latitude (use negative numbers for Southern Hemisphere locations like Australia).',
      'Select Year-Round Fixed Mount, Summer Peak, or Winter Peak optimization.',
      'Review recommended tilt degrees and True South / True North compass azimuth.',
    ],
    formulaTitle: 'Preliminary Solar Tilt Geometry Rules',
    formulaEquation:
      'Fixed Annual Tilt ≈ |Lat| × 0.87 (for |Lat| < 25°)  or  |Lat| × 0.76 + 3.1° (for |Lat| ≥ 25°)\nSummer Tilt ≈ max(5°, |Lat| − 15°)   |   Winter Tilt ≈ min(65°, |Lat| + 15°)',
    formulaVariables: [
      { symbol: '|Lat|', meaning: 'Absolute latitude in degrees from the equator' },
      { symbol: 'Azimuth', meaning: 'True South (180°) in Northern Hemisphere; True North (0°) in Southern Hemisphere' },
    ],
    exampleTitle: 'Example New Delhi Rooftop Tilt (28.6° N)',
    exampleInputs: ['Latitude: 28.6° North', 'Mode: Year-Round Fixed Mount'],
    exampleSteps: [
      'Year-Round Tilt = (28.6 × 0.76) + 3.1 = 24.8°',
      'Summer Tilt = 28.6 − 15 = 13.6° | Winter Tilt = 28.6 + 15 = 43.6°',
      'Recommended Direction = True South (180° azimuth)',
    ],
    exampleOutcome:
      'A preliminary fixed tilt of ~25° facing True South works well year-round in New Delhi, subject to roof wind-load and shading checks.',
    resultExplanation: [
      'Optimum real-world panel tilt depends not only on latitude, but also on seasonal weather, structural wind loads, row-to-row shading, and existing roof pitch.',
      'Even in low-latitude cities, installers usually keep a minimum 10°–15° tilt so rain naturally washes away dust.',
    ],
    safetyNotes: [
      'Steeper tilt frames catch significantly stronger wind uplift—ensure mounting racks are engineered for local wind speeds.',
    ],
    faqs: [
      {
        question: 'Does a slightly off-optimal roof angle ruin solar performance?',
        answer:
          'Not at all. Being within ±10° of the ideal tilt angle typically reduces annual generation by only 1%–3%, so matching an existing pitched roof is often more economical than building tall tilt frames.',
      },
      {
        question: 'Which direction should solar panels face in Northern vs Southern Hemisphere?',
        answer:
          'In Northern Hemisphere countries (India, USA, UK, Canada, Germany, France, UAE, Singapore, Japan), True South maximizes annual output. In Southern Hemisphere countries like Australia, True North is optimal.',
      },
    ],
    relatedSlugs: [
      'solar-electricity-generation-calculator',
      'solar-panel-size-calculator',
      'solar-system-size-calculator',
      'solar-panel-wattage-calculator',
    ],
  },
  {
    id: 'daily-electricity-consumption',
    slug: 'daily-electricity-consumption-calculator',
    name: 'Daily Electricity Consumption Calculator',
    shortName: 'Daily Usage',
    category: 'Solar Power Consumption Calculators',
    sectionGroup: 'planning',
    categoryBadge: 'USAGE',
    toolType: 'Calculator',
    systemTypes: ['Residential', 'Office', 'Load Audit'],
    energyUnits: ['Wh', 'kWh', 'W'],
    keywords: ['appliance wattage', 'kwh audit', 'daily units', 'electricity bill estimator'],
    countries: ALL_COUNTRIES,
    icon: 'BarChart3',
    isApplianceBuilder: true,
    popular: true,
    status: 'published',
    description:
      'Build your home or office appliance list to calculate daily, monthly and yearly electricity consumption (kWh) plus estimated electricity bills.',
    metaTitle: 'Daily Electricity Consumption Calculator (Appliance kWh) | RajSolarBox',
    metaDescription:
      'Calculate daily, monthly and yearly kWh electricity usage from household appliance wattage, quantity and operating hours.',
    canonicalPath: '/tools/daily-electricity-consumption-calculator',
    infoGuideUrl: 'https://rajsolarbox.info/',
    inputs: [
      { key: 'currency', label: 'Currency', type: 'select', defaultValue: 'INR', options: CURRENCY_OPTIONS },
      {
        key: 'tariff',
        label: 'Local Electricity Tariff (Optional)',
        type: 'number',
        unit: 'per kWh',
        defaultValue: 8.0,
        min: 0,
        max: 1000,
        step: 0.1,
        helperText: 'Used to estimate daily, monthly and annual energy costs in your selected currency.',
      },
    ],
    howToUse: [
      'Select your currency and enter your local electricity rate per kWh.',
      'Edit, add, or remove appliances in the interactive load table with rated Watts, quantity, and daily operating hours.',
      'Review daily, monthly, and yearly kWh usage plus each appliance’s percentage share.',
    ],
    formulaTitle: 'Appliance Energy Consumption Formula',
    formulaEquation:
      'Daily Energy (kWh) = Σ [ (Appliance Watts × Quantity × Hours/Day) ÷ 1,000 ]\nMonthly kWh = Daily kWh × 30   |   Yearly kWh = Daily kWh × 365',
    formulaVariables: [
      { symbol: 'Watts', meaning: 'Average running electrical power of the appliance' },
      { symbol: 'Hours/Day', meaning: 'Average active operating hours per day' },
    ],
    exampleTitle: 'Example Household Appliance Audit',
    exampleInputs: [
      '5 LED Bulbs (12W × 6h) = 0.36 kWh',
      '3 Ceiling Fans (70W × 10h) = 2.10 kWh',
      '1 Refrigerator (150W avg × 12h duty) = 1.80 kWh',
      '1 Inverter AC (1,100W avg × 6h) = 6.60 kWh',
    ],
    exampleSteps: [
      'Total Daily Consumption = 0.36 + 2.10 + 1.80 + 6.60 = 10.86 kWh/day',
      'Estimated Monthly Usage = 10.86 × 30 = 325.8 kWh/month',
    ],
    exampleOutcome:
      'This sample household uses roughly 10.9 kWh/day (~326 units/month), providing a clear input for solar system sizing.',
    resultExplanation: [
      'Use this total daily kWh directly inside our Solar System Size Calculator or Off-Grid Solar System Calculator to size your panels and battery bank.',
      'For thermostat-controlled appliances like refrigerators and air conditioners, enter average active compressor hours rather than full 24-hour plug-in time.',
    ],
    safetyNotes: [
      'Never overload household wall sockets or extension strips when operating multiple high-wattage heating/cooling appliances simultaneously.',
    ],
    faqs: [
      {
        question: 'Where do I find the wattage of my home appliances?',
        answer:
          'Check the specification sticker on the back or bottom of the appliance, its user manual, or use a plug-in watt meter for the most accurate real-world reading.',
      },
      {
        question: 'How is 1 unit of electricity defined on my power bill?',
        answer:
          '1 unit on an electricity bill equals exactly 1 kilowatt-hour (1 kWh), which is 1,000 Watts running continuously for 1 hour.',
      },
    ],
    relatedSlugs: [
      'solar-system-size-calculator',
      'solar-panel-size-calculator',
      'solar-battery-backup-calculator',
      'solar-inverter-size-calculator',
    ],
  },
  {
    id: 'solar-vs-electricity-bill-savings',
    slug: 'solar-vs-electricity-bill-savings-calculator',
    name: 'Solar vs Electricity Bill Savings Calculator',
    shortName: 'Solar vs Grid Bill',
    category: 'Solar Savings & ROI Calculators',
    sectionGroup: 'cost',
    categoryBadge: 'SAVINGS',
    toolType: 'Planner',
    systemTypes: ['On-Grid', 'Utility Comparison'],
    energyUnits: ['Years'],
    keywords: ['grid vs solar', 'utility inflation', 'long term savings'],
    countries: ALL_COUNTRIES,
    icon: 'Scale',
    recentlyAdded: true,
    status: 'published',
    description:
      'Compare projected cumulative utility electricity bills against total solar ownership expenses across 5 to 30 years with tariff inflation.',
    metaTitle: 'Solar vs Electricity Bill Savings Calculator | RajSolarBox',
    metaDescription:
      'Compare staying on 100% grid power vs installing solar over 20+ years with annual utility rate inflation, solar offset and maintenance costs.',
    canonicalPath: '/tools/solar-vs-electricity-bill-savings-calculator',
    infoGuideUrl: 'https://rajsolarbox.info/',
    inputs: [
      { key: 'currency', label: 'Currency', type: 'select', defaultValue: 'INR', options: CURRENCY_OPTIONS },
      { key: 'monthlyBill', label: 'Current Monthly Electricity Bill', type: 'number', defaultValue: 4500, min: 1, step: 100 },
      {
        key: 'rateIncrease',
        label: 'Annual Utility Rate Increase',
        type: 'number',
        unit: '% / yr',
        defaultValue: 5,
        min: 0,
        max: 20,
        step: 0.5,
      },
      { key: 'solarCost', label: 'Estimated Solar System Net Cost', type: 'number', defaultValue: 230000, min: 100, step: 1000 },
      {
        key: 'offsetPct',
        label: 'Expected Solar Bill Offset',
        type: 'number',
        unit: '%',
        defaultValue: 85,
        min: 10,
        max: 100,
        step: 5,
      },
      { key: 'annualMaint', label: 'Annual Solar Maintenance Cost', type: 'number', defaultValue: 3500, min: 0, step: 250 },
      { key: 'years', label: 'Comparison Period', type: 'number', unit: 'years', defaultValue: 20, min: 5, max: 30, step: 1 },
    ],
    howToUse: [
      'Select your currency and enter your current monthly electricity bill plus expected annual rate escalation.',
      'Enter your net upfront solar cost, expected bill offset %, and annual maintenance reserve.',
      'Compare 5, 10, 15, and 20+ year cumulative grid spend vs total solar ownership cost.',
    ],
    formulaTitle: 'Grid vs. Solar Cumulative Spend Formula',
    formulaEquation:
      'Cumulative Grid Spend = Σ [ Annual Bill × (1 + Rate Growth)^(t−1) ]\nCumulative Solar Spend = Upfront Cost + Σ [ Residual Grid Bill + Maintenance ]',
    formulaVariables: [
      { symbol: 'Rate Growth', meaning: 'Estimated annual percentage rise in utility electricity tariffs' },
      { symbol: 'Residual Grid Bill', meaning: 'Remaining grid power bill not offset by solar production' },
    ],
    exampleTitle: 'Example 20-Year Utility vs. Solar Comparison',
    exampleInputs: [
      'Current Monthly Bill: ₹4,500 | Utility Inflation: 5%/yr',
      'Solar System Cost: ₹2,30,000 | Offset: 85% | Maintenance: ₹3,500/yr',
    ],
    exampleSteps: [
      '20-Year Grid-Only Cost compounds at 5%/yr to ~₹17.85 Lakh',
      '20-Year With-Solar Total (Upfront + 15% residual grid + maint) ≈ ₹6.12 Lakh',
      'Estimated Net 20-Year Savings ≈ ₹11.73 Lakh',
    ],
    exampleOutcome:
      'Even accounting for residual grid charges and maintenance, solar acts as a long-term hedge against rising electricity tariffs.',
    resultExplanation: [
      'Because grid tariffs compound over decades while solar upfront cost is locked in on Day 1, the financial gap typically widens sharply after Year 5.',
      'Adjust the Utility Rate Increase input to test conservative (0%–2%) vs. higher-inflation (5%–7%) scenarios.',
    ],
    safetyNotes: [
      'Utility tariff structures and fixed meter charges change over time; keep an 80%–90% offset expectation rather than assuming 100% bill elimination.',
    ],
    faqs: [
      {
        question: 'Why does the comparison keep a residual grid bill even with solar?',
        answer:
          'Most households still incur fixed utility charges and occasionally draw net power during multi-day cloudy spells or peak seasonal air-conditioning months.',
      },
      {
        question: 'Does this comparison include battery replacement costs?',
        answer:
          'For grid-tied systems without batteries, no battery replacement is required. If evaluating a hybrid system with batteries, add an annualized battery reserve to Annual Solar Maintenance.',
      },
    ],
    relatedSlugs: [
      'solar-savings-calculator',
      'solar-roi-calculator',
      'solar-payback-period-calculator',
      'solar-installation-cost-calculator',
    ],
  },
  {
    id: 'off-grid-solar-system',
    slug: 'off-grid-solar-system-calculator',
    name: 'Off-Grid Solar System Calculator',
    shortName: 'Off-Grid System',
    category: 'Off-Grid Solar Calculators',
    secondaryCategories: ['Solar System Calculators'],
    sectionGroup: 'battery',
    categoryBadge: 'OFF-GRID',
    toolType: 'Planner',
    systemTypes: ['Off-Grid', 'Cabin / Farm', 'Standalone'],
    energyUnits: ['kW', 'kWh', 'Ah', 'kVA', 'A'],
    keywords: ['standalone solar', 'off grid blueprint', 'remote cabin solar'],
    countries: ALL_COUNTRIES,
    icon: 'Compass',
    popular: true,
    recentlyAdded: true,
    status: 'published',
    description:
      'Estimate complete standalone off-grid solar panel capacity, battery bank storage, pure sine inverter rating and MPPT charge controller size.',
    metaTitle: 'Off-Grid Solar System Calculator – Complete Sizing | RajSolarBox',
    metaDescription:
      'Size a complete off-grid solar system including solar panels, battery storage (kWh/Ah), inverter kVA and MPPT charge controller.',
    canonicalPath: '/tools/off-grid-solar-system-calculator',
    infoGuideUrl: 'https://rajsolarbox.info/',
    inputs: [
      {
        key: 'dailyKwh',
        label: 'Daily Energy Consumption',
        type: 'number',
        unit: 'kWh/day',
        defaultValue: 8.0,
        min: 0.2,
        max: 500,
        step: 0.5,
      },
      {
        key: 'peakLoadW',
        label: 'Peak Simultaneous Load',
        type: 'number',
        unit: 'W',
        defaultValue: 2000,
        min: 50,
        max: 100000,
        step: 50,
      },
      {
        key: 'peakSunHours',
        label: 'Worst-Season Peak Sun Hours',
        type: 'number',
        unit: 'hrs/day',
        defaultValue: 4.5,
        min: 1.5,
        max: 10,
        step: 0.1,
        helperText: 'For off-grid reliability, use winter/monsoon sun hours rather than summer peak.',
      },
      {
        key: 'autonomyDays',
        label: 'Days of Battery Autonomy',
        type: 'number',
        unit: 'days',
        defaultValue: 2,
        min: 1,
        max: 10,
        step: 0.5,
      },
      {
        key: 'batteryVoltage',
        label: 'Battery Bank Voltage',
        type: 'select',
        defaultValue: '48',
        options: [
          { label: '12V', value: '12' },
          { label: '24V', value: '24' },
          { label: '48V', value: '48' },
        ],
      },
      {
        key: 'dod',
        label: 'Battery Depth of Discharge (DoD)',
        type: 'number',
        unit: '%',
        defaultValue: 80,
        min: 40,
        max: 95,
        step: 5,
      },
      {
        key: 'sysEff',
        label: 'Overall Off-Grid Efficiency',
        type: 'number',
        unit: '%',
        defaultValue: 70,
        min: 55,
        max: 90,
        step: 1,
        helperText: 'Lower than grid-tied (~68%–75%) because energy passes through battery charging/discharging.',
      },
    ],
    howToUse: [
      'Enter your total daily kWh consumption and peak simultaneous load in Watts.',
      'Use worst-season Peak Sun Hours and select desired days of cloudy-day battery autonomy.',
      'Review the complete off-grid blueprint covering solar array kW, battery kWh/Ah, inverter kVA, and MPPT amps.',
    ],
    formulaTitle: 'Complete Off-Grid Sizing Equations',
    formulaEquation:
      'Solar Array (kW) = Daily kWh ÷ (Peak Sun Hours × Off-Grid Efficiency)\nBattery Bank (kWh) = (Daily kWh × Autonomy Days) ÷ (DoD × 0.88)\nInverter (kVA) = (Peak Load × 1.25) ÷ 800   |   MPPT (A) = (Array W ÷ V) × 1.25',
    formulaVariables: [
      { symbol: 'Off-Grid Efficiency', meaning: 'Combined panel, MPPT, battery round-trip, and inverter efficiency (~70%)' },
      { symbol: 'Autonomy Days', meaning: 'Cloudy-day backup reserve built into the battery bank' },
    ],
    exampleTitle: 'Example Off-Grid Cabin / Farmhouse Blueprint',
    exampleInputs: [
      'Daily Load: 8 kWh | Peak Load: 2,000 W | Sun Hours: 4.5 hrs',
      'Autonomy: 2 days | 48V LiFePO4 (80% DoD) | Efficiency: 70%',
    ],
    exampleSteps: [
      'Solar Array = 8 ÷ (4.5 × 0.70) = 2.54 kW (~5 panels of 540W)',
      'Battery Bank = (8 × 2) ÷ (0.80 × 0.88) = 22.7 kWh (~474 Ah at 48V)',
      'Inverter ≈ 3.1 kVA | MPPT Controller ≈ 66A → 80A unit',
    ],
    exampleOutcome:
      'A standalone 2.54 kW array with ~22.7 kWh lithium storage and a 3.5–5 kVA off-grid inverter covers 8 kWh/day with 2-day autonomy.',
    resultExplanation: [
      'Off-grid systems require larger solar arrays and batteries per kWh than on-grid systems because there is no utility grid to act as a backup during extended cloudy weather.',
      'For heavy loads (>2 kW), always use a 48V battery bus to keep DC wiring safe and efficient.',
    ],
    safetyNotes: [
      'Off-grid systems must include proper DC battery disconnects, PV isolators, lightning arrestors, and AC earthing.',
      'Use a 48V DC bus for arrays above 2 kW to prevent dangerously high DC cable currents.',
    ],
    faqs: [
      {
        question: 'Why is off-grid efficiency lower than on-grid solar efficiency?',
        answer:
          'In an off-grid setup, electricity goes through battery charging and discharging (round-trip efficiency of ~80%–92%) in addition to inverter and temperature losses.',
      },
      {
        question: 'Should an off-grid system include a backup generator?',
        answer:
          'In regions with extended multi-day storms or winter fog, pairing a moderate 1.5–2 day battery bank with a small backup generator is often far more cost-effective than sizing batteries for 5–7 days.',
      },
    ],
    relatedSlugs: [
      'solar-battery-capacity-calculator',
      'solar-inverter-size-calculator',
      'solar-charge-controller-calculator',
      'daily-electricity-consumption-calculator',
    ],
  },
  {
    id: 'solar-system-maintenance-cost',
    slug: 'solar-system-maintenance-cost-calculator',
    name: 'Solar System Maintenance Cost Calculator',
    shortName: 'Maintenance Cost',
    category: 'Solar Maintenance Calculators',
    secondaryCategories: ['Solar Cost Calculators'],
    sectionGroup: 'cost',
    categoryBadge: 'MAINTENANCE',
    toolType: 'Estimator',
    systemTypes: ['On-Grid', 'Hybrid', 'O&M Budget'],
    energyUnits: ['kW', 'Years'],
    keywords: ['panel cleaning', 'amc fee', 'inverter replacement', 'upkeep budget'],
    countries: ALL_COUNTRIES,
    icon: 'ShieldCheck',
    recentlyAdded: true,
    status: 'published',
    description:
      'Estimate annual and 25-year solar maintenance budgets using your cleaning schedule, annual inspection fees, minor repairs and inverter replacement reserve.',
    metaTitle: 'Solar System Maintenance Cost Calculator | RajSolarBox',
    metaDescription:
      'Calculate annual and lifetime solar panel maintenance costs including cleaning visits, professional inspections, minor repairs and inverter replacement reserves.',
    canonicalPath: '/tools/solar-system-maintenance-cost-calculator',
    infoGuideUrl: 'https://rajsolarbox.info/',
    inputs: [
      { key: 'currency', label: 'Currency', type: 'select', defaultValue: 'INR', options: CURRENCY_OPTIONS },
      { key: 'systemKw', label: 'Solar System Capacity', type: 'number', unit: 'kW', defaultValue: 5, min: 0.2, max: 5000, step: 0.5 },
      { key: 'cleaningCost', label: 'Cost per Cleaning Visit', type: 'number', defaultValue: 500, min: 0, step: 50 },
      {
        key: 'cleaningsPerYear',
        label: 'Paid Cleaning Visits per Year',
        type: 'number',
        unit: 'visits/yr',
        defaultValue: 6,
        min: 0,
        max: 52,
        step: 1,
        helperText: 'Set to 0 if you rinse panels yourself.',
      },
      { key: 'inspectionCost', label: 'Annual Inspection / AMC Fee', type: 'number', defaultValue: 2000, min: 0, step: 250 },
      { key: 'repairReserve', label: 'Annual Minor Repair Reserve', type: 'number', defaultValue: 1000, min: 0, step: 250 },
      {
        key: 'inverterReplaceCost',
        label: 'Expected Future Inverter Replacement',
        type: 'number',
        defaultValue: 45000,
        min: 0,
        step: 1000,
      },
      {
        key: 'inverterCycle',
        label: 'Expected Inverter Lifespan',
        type: 'number',
        unit: 'years',
        defaultValue: 10,
        min: 5,
        max: 25,
        step: 1,
      },
    ],
    howToUse: [
      'Select your currency and enter your installed solar capacity in kW.',
      'Input your paid cleaning frequency, annual AMC/inspection fee, and expected future inverter replacement budget.',
      'Review routine annual upkeep, amortized inverter reserve, and 25-year total O&M cost.',
    ],
    formulaTitle: 'Annual Solar Maintenance Formula',
    formulaEquation:
      'Routine Annual Cost = (Cleaning Cost × Visits) + Inspection Fee + Minor Repairs\nEffective Annual Budget = Routine Annual Cost + (Inverter Replacement ÷ Inverter Lifespan)',
    formulaVariables: [
      { symbol: 'Routine Annual Cost', meaning: 'Recurring yearly cleaning, checkups, and minor hardware upkeep' },
      { symbol: 'Amortized Reserve', meaning: 'Annual sinking fund set aside for mid-life inverter replacement' },
    ],
    exampleTitle: 'Example 5 kW System Maintenance Budget',
    exampleInputs: [
      '6 Cleanings × ₹500 = ₹3,000 | Inspection: ₹2,000 | Repairs: ₹1,000',
      'Future Inverter Replacement: ₹45,000 every 10 years',
    ],
    exampleSteps: [
      'Routine Annual Maintenance = ₹3,000 + ₹2,000 + ₹1,000 = ₹6,000/yr',
      'Amortized Inverter Reserve = ₹45,000 ÷ 10 = ₹4,500/yr',
      'Effective Annual Budget = ₹10,500/yr (~₹2,100 per kW/year)',
    ],
    exampleOutcome:
      'Budgeting ~₹6,000/yr for routine upkeep plus a ₹4,500/yr inverter reserve keeps long-term ROI projections realistic.',
    resultExplanation: [
      'Solar panels have no moving parts and generally need very little maintenance beyond periodic cleaning and visual electrical checks.',
      'Setting aside a small amortized inverter reserve ensures you are never caught off-guard around Year 10–12 when a string inverter typically needs servicing or replacement.',
    ],
    safetyNotes: [
      'Rinse panels early morning or late evening when glass is cool to avoid thermal shock and use soft water without abrasive brushes.',
      'Never step directly onto solar panel glass or touch damaged cables—call a certified technician for electrical inspections.',
    ],
    faqs: [
      {
        question: 'How often should rooftop solar panels be cleaned?',
        answer:
          'In dusty areas, gently rinsing panels with clean soft water every 2 to 4 weeks during dry months helps prevent 10%–15% dust losses. Avoid harsh detergents or abrasive brushes that scratch anti-reflective glass.',
      },
      {
        question: 'What does an annual solar inspection check?',
        answer:
          'A technician checks MC4 connector tightness, earthing continuity, surge protection device indicators, mounting fastener corrosion, inverter error logs, and string voltage balance.',
      },
    ],
    relatedSlugs: [
      'solar-roi-calculator',
      'solar-payback-period-calculator',
      'solar-installation-cost-calculator',
      'solar-vs-electricity-bill-savings-calculator',
    ],
  },
  ...NEW_SOLAR_TOOLS,
];

export function getPublishedTools(): SolarToolDefinition[] {
  return SOLAR_TOOLS.filter((tool) => tool.status === 'published');
}

export function getToolBySlug(slug: string): SolarToolDefinition | undefined {
  return getPublishedTools().find((tool) => tool.slug === slug);
}

export function getToolsByCountry(country: CountryCode): SolarToolDefinition[] {
  return getPublishedTools().filter((tool) => tool.countries.includes(country));
}

export function getToolsByCategory(category: ToolCategory): SolarToolDefinition[] {
  return getPublishedTools().filter(
    (tool) => tool.category === category || (tool.secondaryCategories?.includes(category) ?? false)
  );
}

export function getCategoryBySlug(slug: string): CategoryMetadata | undefined {
  return TOOL_CATEGORIES.find((cat) => cat.slug === slug.toLowerCase());
}

export function getCategoryById(id: ToolCategory): CategoryMetadata | undefined {
  return TOOL_CATEGORIES.find((cat) => cat.id === id);
}
