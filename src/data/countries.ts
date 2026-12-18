import { CountryCode, CountryProfile } from '../types';

export const HERO_SOLAR_IMAGE = '/src/assets/images/hero_solar_sunrise_1796896110656.jpg';

export const COUNTRIES: CountryProfile[] = [
  {
    code: 'india',
    slug: 'india',
    name: 'India',
    shortName: 'India',
    flag: '🇮🇳',
    currency: 'INR',
    currencySymbol: '₹',
    gridVoltage: '230V (Single) / 400V (3-Phase)',
    gridFrequency: '50 Hz',
    unitSystem: 'kW, W, kWh (Daily units)',
    typicalSunHoursHint: '4.5 – 5.8 peak sun hrs/day',
    overview:
      'Plan rooftop on-grid, hybrid and off-grid solar systems across India using INR (₹) budgeting, daily electricity unit (kWh) sizing, inverter kVA selection and battery backup calculators.',
    planningNotes: [
      'Most Indian residential grids supply 230V single-phase or 400V three-phase at 50 Hz.',
      'Electricity bills report consumption in "Units", where 1 Unit = 1 kWh.',
      'Enter your local DISCOM tariff, supplier quote and seasonal peak sun hours for customized estimates.',
    ],
    featuredSlugs: [
      'solar-panel-size-calculator',
      'solar-system-size-calculator',
      'daily-electricity-consumption-calculator',
      'solar-battery-backup-calculator',
    ],
  },
  {
    code: 'usa',
    slug: 'usa',
    name: 'United States',
    shortName: 'USA',
    flag: '🇺🇸',
    currency: 'USD',
    currencySymbol: '$',
    gridVoltage: '120V / 240V Split-Phase',
    gridFrequency: '60 Hz',
    unitSystem: 'W, kW, kWh',
    typicalSunHoursHint: '3.8 – 6.0 peak sun hrs/day',
    overview:
      'Calculate solar array capacity, installation costs in USD ($), utility bill offset, payback timelines and battery backup sizing tailored for US residential and commercial solar planning.',
    planningNotes: [
      'US residential service typically uses 120V/240V split-phase power at 60 Hz.',
      'Peak sun hours vary significantly from ~3.8 hrs in northern states to ~5.8+ hrs in the Southwest.',
      'Enter your net post-incentive outlay in ROI and payback tools after verifying current federal/state rules.',
    ],
    featuredSlugs: [
      'solar-system-size-calculator',
      'solar-savings-calculator',
      'solar-roi-calculator',
      'solar-installation-cost-calculator',
    ],
  },
  {
    code: 'uk',
    slug: 'uk',
    name: 'United Kingdom',
    shortName: 'UK',
    flag: '🇬🇧',
    currency: 'GBP',
    currencySymbol: '£',
    gridVoltage: '230V Nominal',
    gridFrequency: '50 Hz',
    unitSystem: 'kW, kWh',
    typicalSunHoursHint: '2.6 – 3.4 peak sun hrs/day',
    overview:
      'Estimate UK solar PV system kW sizing, lower-irradiance winter/annual kWh yield, GBP (£) installation costs, export savings and home battery storage sizing.',
    planningNotes: [
      'UK grid standard is 230V AC at 50 Hz; annual average peak sun hours typically sit around 2.6–3.4 hrs/day.',
      'Daytime self-consumption plus battery storage strongly impacts savings when export rates differ from import tariffs.',
      'Enter your exact £/kWh import and Smart Export Guarantee (SEG) rates inside the savings calculator.',
    ],
    featuredSlugs: [
      'solar-electricity-generation-calculator',
      'solar-savings-calculator',
      'solar-battery-backup-calculator',
      'solar-payback-period-calculator',
    ],
  },
  {
    code: 'canada',
    slug: 'canada',
    name: 'Canada',
    shortName: 'Canada',
    flag: '🇨🇦',
    currency: 'CAD',
    currencySymbol: 'CA$',
    gridVoltage: '120V / 240V Split-Phase',
    gridFrequency: '60 Hz',
    unitSystem: 'kW, kWh',
    typicalSunHoursHint: '3.2 – 4.6 peak sun hrs/day',
    overview:
      'Size rooftop and off-grid solar arrays for Canadian homes and cabins using CAD (CA$) cost modeling, seasonal tilt angles, multi-day battery autonomy and annual kWh generation.',
    planningNotes: [
      'Canadian residential electrical service operates on 120V/240V at 60 Hz.',
      'Steeper winter panel tilt angles help shed snow and capture lower winter sun angles.',
      'For off-grid cabins, enter worst-month winter peak sun hours rather than the summer average.',
    ],
    featuredSlugs: [
      'solar-panel-angle-calculator',
      'off-grid-solar-system-calculator',
      'solar-system-size-calculator',
      'solar-installation-cost-calculator',
    ],
  },
  {
    code: 'australia',
    slug: 'australia',
    name: 'Australia',
    shortName: 'Australia',
    flag: '🇦🇺',
    currency: 'AUD',
    currencySymbol: 'A$',
    gridVoltage: '230V Nominal',
    gridFrequency: '50 Hz',
    unitSystem: 'kW, kWh',
    typicalSunHoursHint: '4.2 – 5.8 peak sun hrs/day',
    overview:
      'Calculate solar system size, panel count, AUD (A$) turnkey costs, self-consumption vs feed-in tariff savings and solar battery capacity across Australian climate zones.',
    planningNotes: [
      'In the Southern Hemisphere, panels generally face True North (0° azimuth) for optimal annual output.',
      'Enter negative latitude values (e.g., -33.9° for Sydney) in the Solar Panel Angle Calculator.',
      'Adjust self-consumption and export feed-in rates in AUD to reflect local distributor tariff structures.',
    ],
    featuredSlugs: [
      'solar-savings-calculator',
      'solar-panel-angle-calculator',
      'solar-battery-capacity-calculator',
      'solar-roi-calculator',
    ],
  },
  {
    code: 'germany',
    slug: 'germany',
    name: 'Germany',
    shortName: 'Germany',
    flag: '🇩🇪',
    currency: 'EUR',
    currencySymbol: '€',
    gridVoltage: '230V / 400V',
    gridFrequency: '50 Hz',
    unitSystem: 'Metric (kW, kWh)',
    typicalSunHoursHint: '2.8 – 3.5 peak sun hrs/day',
    overview:
      'Estimate German rooftop PV capacity, annual metric kWh output, EUR (€) turnkey budgets, battery backup storage and multi-decade electricity vs solar savings.',
    planningNotes: [
      'Germany uses 230V/400V 50 Hz standard grids and metric kW/kWh energy units.',
      'High retail electricity prices make maximizing self-consumption and battery sizing central to payback modeling.',
      'Include your supplier quote and local Einspeisevergütung export rate for tailored € calculations.',
    ],
    featuredSlugs: [
      'solar-vs-electricity-bill-savings-calculator',
      'solar-battery-capacity-calculator',
      'solar-system-size-calculator',
      'solar-payback-period-calculator',
    ],
  },
  {
    code: 'france',
    slug: 'france',
    name: 'France',
    shortName: 'France',
    flag: '🇫🇷',
    currency: 'EUR',
    currencySymbol: '€',
    gridVoltage: '230V / 400V',
    gridFrequency: '50 Hz',
    unitSystem: 'Metric (kW, kWh)',
    typicalSunHoursHint: '3.2 – 4.8 peak sun hrs/day',
    overview:
      'Plan residential and commercial solar installations in France using metric kW/kWh calculations, EUR (€) project budgeting, panel angle estimates and solar ROI analysis.',
    planningNotes: [
      'Southern France receives notably higher solar irradiance (~4.5+ peak sun hrs/day) than northern departments (~3.2 hrs/day).',
      'Use metric panel dimensions and module efficiency in the Solar Panel Wattage Calculator.',
      'Compare direct daytime consumption savings against grid export tariffs in EUR (€).',
    ],
    featuredSlugs: [
      'solar-electricity-generation-calculator',
      'solar-panel-cost-calculator',
      'solar-savings-calculator',
      'solar-roi-calculator',
    ],
  },
  {
    code: 'uae',
    slug: 'uae',
    name: 'United Arab Emirates',
    shortName: 'UAE',
    flag: '🇦🇪',
    currency: 'AED',
    currencySymbol: 'AED',
    gridVoltage: '230V / 400V',
    gridFrequency: '50 Hz',
    unitSystem: 'Metric (kW, kWh)',
    typicalSunHoursHint: '5.5 – 6.2 peak sun hrs/day',
    overview:
      'Calculate high-irradiance solar generation, cooling-heavy daily kWh consumption, AED installation budgets and regular panel cleaning maintenance costs across the UAE.',
    planningNotes: [
      'High ambient summer heat and dust require realistic temperature derating and scheduled panel cleaning.',
      'Air-conditioning loads dominate daily kWh consumption—model AC duty hours in our Daily Electricity Consumption Calculator.',
      'All financial calculators support UAE Dirham (AED) formatting.',
    ],
    featuredSlugs: [
      'solar-system-maintenance-cost-calculator',
      'solar-electricity-generation-calculator',
      'daily-electricity-consumption-calculator',
      'solar-installation-cost-calculator',
    ],
  },
  {
    code: 'singapore',
    slug: 'singapore',
    name: 'Singapore',
    shortName: 'Singapore',
    flag: '🇸🇬',
    currency: 'SGD',
    currencySymbol: 'S$',
    gridVoltage: '230V / 400V',
    gridFrequency: '50 Hz',
    unitSystem: 'Metric (kW, kWh)',
    typicalSunHoursHint: '4.3 – 4.8 peak sun hrs/day',
    overview:
      'Size compact tropical rooftop solar arrays in Singapore with SGD (S$) budgeting, rainwater-runoff minimum tilt planning, high-wattage panel counts and ROI estimates.',
    planningNotes: [
      'Near the equator (~1.3° N), a minimum 10°–15° panel tilt is recommended to allow rain runoff and reduce dust pooling.',
      'Compact rooftops benefit from high-efficiency panels modeled in our Solar Panel Size Calculator.',
      'Financial tools support Singapore Dollar (SGD S$) inputs for local tariff and quote comparisons.',
    ],
    featuredSlugs: [
      'solar-panel-size-calculator',
      'solar-panel-angle-calculator',
      'solar-savings-calculator',
      'solar-roi-calculator',
    ],
  },
  {
    code: 'japan',
    slug: 'japan',
    name: 'Japan',
    shortName: 'Japan',
    flag: '🇯🇵',
    currency: 'JPY',
    currencySymbol: '¥',
    gridVoltage: '100V / 200V',
    gridFrequency: '50 Hz (East) / 60 Hz (West)',
    unitSystem: 'Metric (kW, kWh)',
    typicalSunHoursHint: '3.3 – 4.3 peak sun hrs/day',
    overview:
      'Estimate residential solar capacity, hybrid battery backup resilience, Japanese Yen (¥) project costs and electricity bill savings for homes across Japan.',
    planningNotes: [
      'Japan uses 100V/200V single-phase service with 50 Hz in Eastern Japan and 60 Hz in Western Japan—confirm inverter frequency compatibility.',
      'Disaster-resilience battery backup sizing can be calculated precisely in our Solar Battery Backup and Capacity tools.',
      'All financial calculators format Japanese Yen (¥) cleanly with your entered local ¥/kWh rates.',
    ],
    featuredSlugs: [
      'solar-battery-backup-calculator',
      'solar-inverter-size-calculator',
      'solar-installation-cost-calculator',
      'solar-payback-period-calculator',
    ],
  },
];

export function getCountryBySlug(slug: string): CountryProfile | undefined {
  return COUNTRIES.find((c) => c.slug === slug.toLowerCase());
}

export function getCountryByCode(code: CountryCode): CountryProfile | undefined {
  return COUNTRIES.find((c) => c.code === code);
}
