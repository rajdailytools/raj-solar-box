import { GUIDES_PART_2 } from './guidesPart2';

export interface GuideTable {
  headers: string[];
  rows: string[][];
}

export interface GuideSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: GuideTable;
}

export interface SolarGuide {
  slug: string;
  title: string;
  shortTitle: string;
  category:
    | 'Solar Basics'
    | 'System Sizing'
    | 'Equipment'
    | 'Costs & Savings'
    | 'Installation & Safety'
    | 'Commercial & Residential';
  readingTime: string;
  updatedDate: string;
  excerpt: string;
  metaTitle: string;
  metaDescription: string;
  keyTakeaways: string[];
  sections: GuideSection[];
  relatedToolSlugs: string[];
  relatedGuideSlugs: string[];
}

export const GUIDE_CATEGORIES = [
  'All',
  'Solar Basics',
  'System Sizing',
  'Equipment',
  'Costs & Savings',
  'Installation & Safety',
  'Commercial & Residential',
] as const;

const GUIDES_PART_1: SolarGuide[] = [
  {
    slug: 'complete-beginners-guide-to-solar-energy',
    title: "Complete Beginner's Guide to Solar Energy",
    shortTitle: "Beginner's Guide",
    category: 'Solar Basics',
    readingTime: '6 min read',
    updatedDate: 'December 2026',
    excerpt:
      'Learn the core building blocks of solar power, how home PV systems reduce electricity bills, and how to plan your first installation step by step.',
    metaTitle: "Complete Beginner's Guide to Solar Energy | RajSolarBox",
    metaDescription:
      'A clear, beginner-friendly guide to solar energy covering PV panels, inverters, batteries, system types, sizing basics and planning steps.',
    keyTakeaways: [
      'Solar photovoltaic (PV) panels convert sunlight directly into DC electricity, which an inverter turns into usable AC power.',
      'Start every solar plan by checking your 12-month average electricity consumption in kWh.',
      'Actual solar generation and financial savings vary by location, shading, system losses, and local utility tariffs.',
    ],
    sections: [
      {
        heading: 'What Is Solar Energy?',
        paragraphs: [
          'Solar energy captures radiation from the sun and converts it into usable electricity or heat. For homes and businesses, the most common technology is solar photovoltaics (PV), which uses semiconductor cells mounted inside weatherproof rooftop or ground panels.',
          'Because solar panels have no moving parts, they operate quietly and typically deliver decades of service with periodic rinsing and routine electrical checks.',
        ],
      },
      {
        heading: 'Core Components of a Solar System',
        paragraphs: [
          'Every complete solar installation combines a few essential components working together safely:',
        ],
        bullets: [
          'Solar panels (PV modules): Generate direct current (DC) electricity from daylight.',
          'Solar inverter: Converts DC power into alternating current (AC) power matching your building voltage and frequency.',
          'Mounting structure: Secures panels at a safe tilt angle engineered for local wind loads.',
          'Wiring, breakers, and earthing: Protects circuits against surges, short circuits, and lightning.',
          'Battery storage (optional): Stores surplus daytime electricity for nighttime use or grid outages.',
        ],
      },
      {
        heading: 'First Steps to Plan Your Solar System',
        paragraphs: [
          'Before contacting installers, gather your past 12 electricity bills to estimate average monthly and daily kWh consumption. Next, assess shade-free roof space and decide whether you want an on-grid system (lowest upfront cost), hybrid system (backup + grid export), or standalone off-grid setup.',
          'Remember that online calculator outputs are educational planning estimates. Final system design, net-metering eligibility, and local permits must always be confirmed with a licensed solar installer.',
        ],
      },
    ],
    relatedToolSlugs: [
      'solar-system-size-calculator',
      'solar-panel-size-calculator',
      'solar-savings-calculator',
    ],
    relatedGuideSlugs: [
      'how-solar-panels-work',
      'how-to-calculate-solar-system-size',
      'on-grid-vs-off-grid-vs-hybrid-solar-systems',
    ],
  },
  {
    slug: 'how-solar-panels-work',
    title: 'How Solar Panels Work',
    shortTitle: 'How Panels Work',
    category: 'Solar Basics',
    readingTime: '5 min read',
    updatedDate: 'December 2026',
    excerpt:
      'A plain-English physics breakdown of the photovoltaic effect, silicon solar cells, DC-to-AC inversion, and why heat affects output.',
    metaTitle: 'How Solar Panels Work – Photovoltaic Effect Explained | RajSolarBox',
    metaDescription:
      'Understand how silicon solar panels convert sunlight into electricity through the photovoltaic effect, inverter conversion and real-world efficiency factors.',
    keyTakeaways: [
      'Sunlight photons knock electrons loose inside doped silicon layers, creating DC electrical current.',
      'Series wiring raises voltage; parallel wiring raises current to match your inverter or charge controller.',
      'Solar panels produce slightly less power on very hot days even under bright sunshine.',
    ],
    sections: [
      {
        heading: 'The Photovoltaic Effect',
        paragraphs: [
          'Inside every crystalline silicon solar cell sit two thin layers: an n-type layer with extra electrons and a p-type layer with electron vacancies called holes. Where they meet forms a p-n junction with a built-in electric field.',
          'When photons from sunlight strike the cell with enough energy, they release electrons. The electric field pushes those electrons in one direction, generating direct current (DC) electricity through metal contacts printed across the wafer.',
        ],
      },
      {
        heading: 'From Panel to Wall Socket',
        paragraphs: [
          'Household appliances run on alternating current (AC), not DC. A solar inverter synchronizes voltage and frequency so solar electricity seamlessly powers lights, fans, refrigerators, and air conditioners—or exports surplus units to the grid where permitted.',
        ],
        bullets: [
          'Cells are wired inside glass-and-frame panels rated under Standard Test Conditions (1,000 W/m², 25°C).',
          'Panels are grouped into strings to match inverter MPPT operating voltage windows.',
          'Because rooftop glass gets hotter than 25°C in summer, field power is usually 10%–15% below lab STC ratings.',
        ],
      },
    ],
    relatedToolSlugs: [
      'solar-panel-wattage-calculator',
      'solar-panel-efficiency-calculator',
      'solar-electricity-generation-calculator',
    ],
    relatedGuideSlugs: [
      'solar-panel-wattage-explained',
      'understanding-solar-panel-efficiency',
      'how-weather-and-shade-affect-solar-generation',
    ],
  },
  {
    slug: 'how-to-calculate-solar-system-size',
    title: 'How to Calculate Your Solar System Size',
    shortTitle: 'System Sizing Guide',
    category: 'System Sizing',
    readingTime: '6 min read',
    updatedDate: 'December 2026',
    excerpt:
      'Step-by-step formula for converting monthly electricity bills (kWh) and local peak sun hours into an estimated solar plant size in kW.',
    metaTitle: 'How to Calculate Your Solar System Size (kW) | RajSolarBox',
    metaDescription:
      'Learn the exact solar sizing formula using daily kWh usage, peak sun hours, target offset and realistic system losses.',
    keyTakeaways: [
      'Divide monthly electricity usage (kWh) by 30 to find your average daily energy need.',
      'Always include a realistic system loss factor (typically 18%–22%) for inverter, heat, dust, and wiring losses.',
      'Round up to a practical panel configuration that fits available shade-free roof space.',
    ],
    sections: [
      {
        heading: 'The Core Solar Sizing Formula',
        paragraphs: [
          'Estimating system size starts with balancing your daily electricity demand against the equivalent full-sun hours your location receives each day.',
          'System Size (kW) = [ Daily Usage (kWh) × Target Offset ] ÷ [ Peak Sun Hours × (1 − System Losses) ].',
        ],
        table: {
          headers: ['Input Parameter', 'Typical Range', 'How to Find It'],
          rows: [
            ['Monthly Usage', '200 – 1,500 kWh', '12-month average from utility electricity bills'],
            ['Peak Sun Hours', '2.8 – 6.0 hrs/day', 'Regional solar irradiation atlas or installer report'],
            ['System Losses', '18% – 22%', 'Allowance for inverter, heat, wiring, and dust'],
            ['Target Offset', '70% – 100%', 'Share of annual usage you aim to cover with solar'],
          ],
        },
      },
      {
        heading: 'Worked Sizing Example',
        paragraphs: [
          'Suppose a home averages 450 kWh per month (15 kWh/day), receives 5.0 peak sun hours/day, and assumes 20% system losses (0.80 efficiency factor).',
          'Effective yield per kW is 5.0 × 0.80 = 4.0 kWh/kW/day. Dividing 15 kWh by 4.0 yields an estimated 3.75 kW DC solar array—typically configured as ~4.0 kW using modern panels.',
        ],
      },
    ],
    relatedToolSlugs: [
      'solar-system-size-calculator',
      'solar-panel-size-calculator',
      'daily-electricity-consumption-calculator',
    ],
    relatedGuideSlugs: [
      'how-many-solar-panels-does-a-home-need',
      'understanding-kw-kwh-and-units-of-electricity',
      'how-to-calculate-daily-solar-power-generation',
    ],
  },
  {
    slug: 'how-many-solar-panels-does-a-home-need',
    title: 'How Many Solar Panels Does a Home Need?',
    shortTitle: 'Panels Needed',
    category: 'System Sizing',
    readingTime: '5 min read',
    updatedDate: 'December 2026',
    excerpt:
      'Convert your target kW system capacity into an exact panel count and shade-free roof footprint using common 400W, 450W, and 540W modules.',
    metaTitle: 'How Many Solar Panels Does a Home Need? | RajSolarBox',
    metaDescription:
      'Find out how many solar panels your house needs based on daily kWh usage, module wattage (400W–580W) and roof area.',
    keyTakeaways: [
      'Panel count equals total required Watts divided by the wattage rating of a single solar module, rounded up.',
      'Higher-wattage panels (540W–580W) achieve the same kW rating with fewer panels and mounting rails.',
      'Confirm roof obstacles like water tanks, chimneys, skylights, and parapet shadows before ordering.',
    ],
    sections: [
      {
        heading: 'Comparing Panel Counts by Module Wattage',
        paragraphs: [
          'The number of solar panels depends heavily on which module wattage you select. The table below illustrates approximate panel counts for common residential DC capacities:',
        ],
        table: {
          headers: ['Target System Size', '400W Panels', '450W Panels', '540W Panels'],
          rows: [
            ['3 kW', '8 panels', '7 panels', '6 panels'],
            ['5 kW', '13 panels', '12 panels', '10 panels'],
            ['8 kW', '20 panels', '18 panels', '15 panels'],
            ['10 kW', '25 panels', '23 panels', '19 panels'],
          ],
        },
      },
      {
        heading: 'Checking Roof Space Fit',
        paragraphs: [
          'Allow roughly 7 to 9 square meters (75–95 sq ft) of shade-free roof space per kW installed, including gaps for airflow, row tilt spacing, and safe maintenance walkways.',
        ],
      },
    ],
    relatedToolSlugs: [
      'solar-panel-size-calculator',
      'solar-panel-area-calculator',
      'solar-system-size-calculator',
    ],
    relatedGuideSlugs: [
      'solar-panel-wattage-explained',
      'how-to-calculate-solar-system-size',
      'common-solar-installation-mistakes',
    ],
  },
  {
    slug: 'solar-panel-wattage-explained',
    title: 'Solar Panel Wattage Explained',
    shortTitle: 'Panel Wattage',
    category: 'Equipment',
    readingTime: '5 min read',
    updatedDate: 'December 2026',
    excerpt:
      'Understand what 400W, 540W, and 580W panel ratings mean, how Vmp × Imp works, and why STC differs from real rooftop PTC power.',
    metaTitle: 'Solar Panel Wattage Explained (Vmp, Imp, STC & PTC) | RajSolarBox',
    metaDescription:
      'Learn how solar panel wattage is calculated from Vmp × Imp, how STC lab ratings compare to real-world output, and how to match modules to your roof.',
    keyTakeaways: [
      'Rated panel wattage (STC) equals Maximum Power Voltage (Vmp) multiplied by Maximum Power Current (Imp).',
      'Do not multiply Open-Circuit Voltage (Voc) by Short-Circuit Current (Isc)—that overstates real power.',
      'Real rooftop output is typically lower than STC due to elevated cell temperature and light dust.',
    ],
    sections: [
      {
        heading: 'Reading the Back Label of a Solar Panel',
        paragraphs: [
          'Every certified solar module lists electrical specifications measured under Standard Test Conditions (1,000 W/m² irradiance, 25°C cell temperature, AM 1.5 spectrum).',
        ],
        bullets: [
          'Pmax (W): Peak rated power output = Vmp × Imp.',
          'Vmp (V) & Imp (A): Operating voltage and current at maximum power point.',
          'Voc (V): Maximum open-circuit voltage (critical for inverter max voltage safety in cold weather).',
          'Isc (A): Maximum short-circuit current (critical for cable and fuse sizing).',
        ],
      },
      {
        heading: 'Why Real Output Differs from STC Wattage',
        paragraphs: [
          'On a sunny summer afternoon, roof-mounted solar glass can reach 50°C–65°C. Because silicon cells lose roughly 0.30%–0.38% power per degree Celsius above 25°C, a 540W panel frequently delivers around 460–495W DC in warm field conditions.',
        ],
      },
    ],
    relatedToolSlugs: [
      'solar-panel-wattage-calculator',
      'solar-panel-efficiency-calculator',
      'solar-charge-controller-calculator',
    ],
    relatedGuideSlugs: [
      'understanding-solar-panel-efficiency',
      'how-solar-panels-work',
      'understanding-kw-kwh-and-units-of-electricity',
    ],
  },
  {
    slug: 'how-to-calculate-daily-solar-power-generation',
    title: 'How to Calculate Daily Solar Power Generation',
    shortTitle: 'Daily Generation',
    category: 'System Sizing',
    readingTime: '5 min read',
    updatedDate: 'December 2026',
    excerpt:
      'Forecast how many kWh (units) a solar array generates per day, month, and year using peak sun hours, tilt alignment, and Performance Ratio.',
    metaTitle: 'How to Calculate Daily Solar Power Generation (kWh) | RajSolarBox',
    metaDescription:
      'Step-by-step guide to calculating daily, monthly and annual kWh output from any solar system capacity with loss factors.',
    keyTakeaways: [
      'Daily Output (kWh) = System Capacity (kW) × Peak Sun Hours × Performance Ratio.',
      'A 1 kW system typically averages 2.5 to 5.0 kWh/day depending on regional sunshine.',
      'Track annual output rather than judging performance from a single cloudy winter or monsoon week.',
    ],
    sections: [
      {
        heading: 'Simple Generation Formula',
        paragraphs: [
          'To estimate average daily AC electricity output, multiply your DC array capacity (kW) by your site’s peak sun hours and your realistic system efficiency (Performance Ratio, commonly 0.78–0.82).',
          'For example, a 5 kW array in a 5.0 peak-sun-hour region with an 80% PR yields: 5 × 5.0 × 0.80 = 20 kWh/day on annual average (~600 kWh/month, ~7,300 kWh/year).',
        ],
      },
      {
        heading: 'Seasonal Variation Matters',
        paragraphs: [
          'Clear summer days can produce 15%–30% more energy than the annual average, while foggy winter or rainy monsoon days can fall sharply lower. Planning around 12-month totals produces far more realistic expectations.',
        ],
      },
    ],
    relatedToolSlugs: [
      'solar-electricity-generation-calculator',
      'solar-performance-ratio-calculator',
      'solar-panel-angle-calculator',
    ],
    relatedGuideSlugs: [
      'how-weather-and-shade-affect-solar-generation',
      'understanding-solar-panel-efficiency',
      'understanding-kw-kwh-and-units-of-electricity',
    ],
  },
  {
    slug: 'solar-battery-capacity-explained',
    title: 'Solar Battery Capacity Explained',
    shortTitle: 'Battery Capacity',
    category: 'Equipment',
    readingTime: '6 min read',
    updatedDate: 'December 2026',
    excerpt:
      'Learn how to read battery ratings in kWh vs Amp-Hours (Ah), Depth of Discharge (DoD), inverter efficiency, and lithium vs lead-acid sizing.',
    metaTitle: 'Solar Battery Capacity Explained (kWh, Ah & DoD) | RajSolarBox',
    metaDescription:
      'Understand how to size solar battery storage in kWh and Ah using backup hours, Depth of Discharge, battery voltage and chemistry differences.',
    keyTakeaways: [
      'Usable battery energy is always lower than nameplate capacity due to Depth of Discharge (DoD) limits.',
      'LiFePO4 lithium batteries commonly allow 80%–90% usable DoD versus ~50% for lead-acid tubular batteries.',
      'Converting between Amp-Hours and Watt-Hours uses: Wh = Ah × Voltage (V).',
    ],
    sections: [
      {
        heading: 'kWh vs Amp-Hours (Ah)',
        paragraphs: [
          'Amp-Hours (Ah) alone do not tell you total stored energy unless you also know battery voltage. A 100Ah 48V battery stores 4.8 kWh, which is four times as much energy as a 100Ah 12V battery (1.2 kWh).',
        ],
        table: {
          headers: ['Battery Chemistry', 'Typical Usable DoD', 'Round-Trip Efficiency'],
          rows: [
            ['Lead-Acid / Tubular', '~50%', '75% – 82%'],
            ['AGM / Gel', '50% – 60%', '80% – 85%'],
            ['LiFePO4 Lithium', '80% – 90%', '90% – 95%'],
          ],
        },
      },
      {
        heading: 'Sizing for Backup Hours',
        paragraphs: [
          'Gross Battery Wh = (Appliance Watts × Hours) ÷ (Inverter Efficiency × DoD). Always focus on essential outage loads—such as lighting, fans, Wi-Fi, and refrigeration—to keep battery bank costs practical.',
        ],
      },
    ],
    relatedToolSlugs: [
      'solar-battery-backup-calculator',
      'solar-battery-capacity-calculator',
      'off-grid-solar-system-calculator',
    ],
    relatedGuideSlugs: [
      'how-to-choose-the-right-solar-inverter',
      'on-grid-vs-off-grid-vs-hybrid-solar-systems',
      'solar-system-safety-and-maintenance',
    ],
  },
  {
    slug: 'how-to-choose-the-right-solar-inverter',
    title: 'How to Choose the Right Solar Inverter',
    shortTitle: 'Choosing an Inverter',
    category: 'Equipment',
    readingTime: '6 min read',
    updatedDate: 'December 2026',
    excerpt:
      'Compare string, microinverter, and hybrid solar inverters plus how to size kVA ratings for running loads, power factor, and motor surge.',
    metaTitle: 'How to Choose the Right Solar Inverter (kW / kVA) | RajSolarBox',
    metaDescription:
      'Learn how to choose between string, hybrid and microinverters and size kVA capacity safely for home appliances and startup surges.',
    keyTakeaways: [
      'Inverter continuous rating must comfortably handle simultaneous running loads plus a 20%–25% headroom margin.',
      'Motors, pumps, and compressors create short startup surges 2×–3× higher than their running wattage.',
      'Always match AC voltage (e.g., 120V/230V/240V) and frequency (50 Hz or 60 Hz) to local electrical standards.',
    ],
    sections: [
      {
        heading: 'Main Solar Inverter Types',
        bullets: [
          'String Inverter: Most cost-effective for unshaded roofs with panels facing one direction.',
          'Microinverters: Mounted under individual panels; ideal for complex multi-angle or partially shaded roofs.',
          'Hybrid Inverter: Manages solar PV, battery storage, and utility grid together in one unit.',
          'Off-Grid Inverter: Powers standalone sites without grid interconnection (requires batteries).',
        ],
        paragraphs: [
          'Choosing the right topology depends on roof shading, whether you need outage backup, and your local utility anti-islanding rules.',
        ],
      },
      {
        heading: 'Understanding kW vs kVA',
        paragraphs: [
          'Many inverters are rated in apparent power (VA or kVA). Dividing real running Watts by power factor (often 0.8) converts Watts to VA. Adding a 25% safety margin reduces thermal stress and improves inverter lifespan.',
        ],
      },
    ],
    relatedToolSlugs: [
      'solar-inverter-size-calculator',
      'solar-charge-controller-calculator',
      'off-grid-solar-system-calculator',
    ],
    relatedGuideSlugs: [
      'on-grid-vs-off-grid-vs-hybrid-solar-systems',
      'solar-battery-capacity-explained',
      'solar-system-safety-and-maintenance',
    ],
  },
  {
    slug: 'on-grid-vs-off-grid-vs-hybrid-solar-systems',
    title: 'On-Grid vs Off-Grid vs Hybrid Solar Systems',
    shortTitle: 'On-Grid vs Off-Grid',
    category: 'Solar Basics',
    readingTime: '6 min read',
    updatedDate: 'December 2026',
    excerpt:
      'Compare cost, grid outage backup, battery needs, and ideal use cases for grid-tied, standalone off-grid, and hybrid solar installations.',
    metaTitle: 'On-Grid vs Off-Grid vs Hybrid Solar Systems | RajSolarBox',
    metaDescription:
      'Side-by-side comparison of on-grid, off-grid and hybrid solar systems covering backup power, batteries, costs and net metering.',
    keyTakeaways: [
      'On-grid systems offer the lowest cost and fastest payback when grid power is reliable, but shut off during outages.',
      'Off-grid systems give full energy independence for remote sites, requiring oversized arrays and batteries.',
      'Hybrid systems combine grid savings with battery backup during power cuts.',
    ],
    sections: [
      {
        heading: 'Quick Side-by-Side Comparison',
        paragraphs: [
          'Selecting the right architecture before buying hardware prevents costly redesigns later:',
        ],
        table: {
          headers: ['Feature', 'On-Grid', 'Hybrid', 'Off-Grid'],
          rows: [
            ['Utility Grid Connection', 'Required', 'Required', 'None'],
            ['Battery Bank', 'Not required', 'Yes (optional size)', 'Required (larger)'],
            ['Works During Outages', 'No (anti-islanding)', 'Yes', 'Yes'],
            ['Upfront Cost', 'Lowest', 'Medium – High', 'Highest'],
            ['Best For', 'Bill reduction', 'Savings + backup', 'Remote locations'],
          ],
        },
      },
      {
        heading: 'How to Decide',
        paragraphs: [
          'If your utility grid rarely fails and offers reasonable net-metering or export credits, on-grid solar usually delivers the strongest financial return. If blackouts are frequent, a hybrid inverter lets you start with modest storage and expand later.',
        ],
      },
    ],
    relatedToolSlugs: [
      'off-grid-solar-system-calculator',
      'solar-system-size-calculator',
      'solar-battery-backup-calculator',
    ],
    relatedGuideSlugs: [
      'complete-beginners-guide-to-solar-energy',
      'solar-battery-capacity-explained',
      'how-to-choose-the-right-solar-inverter',
    ],
  },
  {
    slug: 'understanding-solar-panel-efficiency',
    title: 'Understanding Solar Panel Efficiency',
    shortTitle: 'Panel Efficiency',
    category: 'Equipment',
    readingTime: '5 min read',
    updatedDate: 'December 2026',
    excerpt:
      'What module efficiency really means, how Mono PERC compares to N-type TOPCon and HJT panels, and why Performance Ratio tracks real plant health.',
    metaTitle: 'Understanding Solar Panel Efficiency & Performance Ratio | RajSolarBox',
    metaDescription:
      'Learn what solar panel efficiency percentages mean, compare cell technologies, and understand how Performance Ratio measures real-world output.',
    keyTakeaways: [
      'Module efficiency measures the percentage of incoming sunlight converted to DC electricity per square meter.',
      'Higher-efficiency panels mainly save roof space; a 5 kW array produces similar energy regardless of panel efficiency.',
      'Performance Ratio (PR) benchmarks actual AC output against ideal STC yield (typical healthy range: 75%–85%).',
    ],
    sections: [
      {
        heading: 'Efficiency Formula Explained',
        paragraphs: [
          'Solar panel efficiency equals Rated Power (W) divided by (Module Area in m² × 1,000 W/m²), multiplied by 100. Modern rooftop panels typically sit between 19.5% and 23% under Standard Test Conditions.',
        ],
      },
      {
        heading: 'Cell Technologies Overview',
        bullets: [
          'Mono PERC: Mature, cost-effective technology typically offering 19.5%–21.5% efficiency.',
          'N-Type TOPCon: Lower light-induced degradation and better high-temperature coefficient (21.5%–23%).',
          'HJT (Heterojunction): Premium low temperature losses and strong bifacial yield potential.',
        ],
        paragraphs: [
          'When comparing quotes, weigh cost per watt, temperature coefficient, degradation warranty, and roof space together rather than choosing purely on efficiency percentage.',
        ],
      },
    ],
    relatedToolSlugs: [
      'solar-panel-efficiency-calculator',
      'solar-performance-ratio-calculator',
      'solar-panel-area-calculator',
    ],
    relatedGuideSlugs: [
      'solar-panel-wattage-explained',
      'how-weather-and-shade-affect-solar-generation',
      'solar-panel-maintenance-guide',
    ],
  },
];

export const SOLAR_GUIDES: SolarGuide[] = [...GUIDES_PART_1, ...GUIDES_PART_2];

export function getGuideBySlug(slug: string): SolarGuide | undefined {
  return SOLAR_GUIDES.find((g) => g.slug === slug);
}
