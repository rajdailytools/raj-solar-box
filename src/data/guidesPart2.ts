import type { SolarGuide } from './guides';

export const GUIDES_PART_2: SolarGuide[] = [
  {
    slug: 'solar-installation-cost-explained',
    title: 'Solar Installation Cost Explained',
    shortTitle: 'Installation Costs',
    category: 'Costs & Savings',
    readingTime: '6 min read',
    updatedDate: 'December 2026',
    excerpt:
      'Break down every component in a turnkey solar quote—panels, inverter, mounting structure, BOS safety hardware, labour, and permits.',
    metaTitle: 'Solar Installation Cost Explained – Quote Breakdown | RajSolarBox',
    metaDescription:
      'Understand what makes up a complete solar installation cost including modules, inverter, structure, DC/AC safety protection, labour and permitting.',
    keyTakeaways: [
      'Solar panels usually account for less than half of a complete turnkey installation budget.',
      'Compare multiple installer quotes using normalized cost per kW (and verify identical safety gear).',
      'Always verify official local tax credits or incentive rules directly with government/utility portals.',
    ],
    sections: [
      {
        heading: 'Typical Cost Breakdown Components',
        paragraphs: [
          'A transparent EPC quote separates equipment from Balance of System (BOS) hardware and soft costs so you can compare offers accurately:',
        ],
        table: {
          headers: ['Budget Component', 'Typical Share', 'What It Covers'],
          rows: [
            ['Solar Panels', '35% – 50%', 'PV modules & factory performance warranty'],
            ['Inverter', '15% – 22%', 'String, hybrid or microinverter hardware'],
            ['Mounting Structure', '8% – 15%', 'Galvanized steel or anodized aluminum rails'],
            ['BOS & Safety Gear', '8% – 12%', 'DC/AC cables, SPDs, breakers, earthing pits'],
            ['Labour & Permits', '12% – 20%', 'Installation, testing, net-metering paperwork'],
          ],
        },
      },
      {
        heading: 'Avoid Cutting Safety Corners',
        paragraphs: [
          'An unusually cheap quote often omits UV-rated DC cabling, proper surge protection devices (SPDs), dedicated earthing, or hot-dip galvanized wind-rated frames. Protecting equipment over 25 years pays back far more than small upfront savings.',
        ],
      },
    ],
    relatedToolSlugs: [
      'solar-installation-cost-calculator',
      'solar-panel-cost-calculator',
      'solar-investment-calculator',
    ],
    relatedGuideSlugs: [
      'how-to-calculate-solar-payback-period',
      'solar-electricity-savings-explained',
      'common-solar-installation-mistakes',
    ],
  },
  {
    slug: 'how-to-calculate-solar-payback-period',
    title: 'How to Calculate Solar Payback Period',
    shortTitle: 'Payback Period',
    category: 'Costs & Savings',
    readingTime: '5 min read',
    updatedDate: 'December 2026',
    excerpt:
      'Compare simple vs escalation-adjusted solar payback formulas and see how maintenance, panel aging, and rising utility tariffs shift break-even.',
    metaTitle: 'How to Calculate Solar Payback Period | RajSolarBox',
    metaDescription:
      'Learn how to estimate solar break-even payback timelines using net system cost, annual bill savings, maintenance and utility tariff growth.',
    keyTakeaways: [
      'Simple Payback (Years) = Net System Cost ÷ (Year-1 Savings − Year-1 Maintenance).',
      'Rising electricity tariffs tend to shorten payback; unbudgeted inverter replacements or shading lengthen it.',
      'Payback estimates are illustrative planning guides, never guaranteed financial returns.',
    ],
    sections: [
      {
        heading: 'Simple vs Adjusted Payback',
        paragraphs: [
          'Simple payback divides your net upfront cost by Year-1 net savings assuming electricity prices stay flat. An escalation-adjusted model factors in annual utility rate inflation, gradual ~0.5%/year panel degradation, and rising upkeep costs for a clearer long-term view.',
        ],
      },
      {
        heading: 'Variables That Change Payback Fastest',
        bullets: [
          'Higher local retail electricity tariffs accelerate annual savings.',
          'Greater daytime self-consumption maximizes avoided retail unit prices.',
          'Shading, infrequent cleaning, or undersized inverters reduce output and stretch payback.',
        ],
        paragraphs: [
          'Test both conservative (0%–2% tariff growth) and moderate scenarios before committing capital.',
        ],
      },
    ],
    relatedToolSlugs: [
      'solar-payback-period-calculator',
      'solar-roi-calculator',
      'solar-vs-electricity-bill-savings-calculator',
    ],
    relatedGuideSlugs: [
      'solar-electricity-savings-explained',
      'solar-installation-cost-explained',
      'solar-energy-for-commercial-buildings',
    ],
  },
  {
    slug: 'solar-electricity-savings-explained',
    title: 'Solar Electricity Savings Explained',
    shortTitle: 'Electricity Savings',
    category: 'Costs & Savings',
    readingTime: '5 min read',
    updatedDate: 'December 2026',
    excerpt:
      'How self-consumption, net metering, feed-in tariffs, and fixed monthly utility charges determine what you actually save after going solar.',
    metaTitle: 'Solar Electricity Savings Explained (Net Metering & Self-Use) | RajSolarBox',
    metaDescription:
      'Understand how solar reduces electricity bills through direct daytime self-consumption, net metering credits and export tariffs.',
    keyTakeaways: [
      'Direct daytime self-consumption replaces full retail electricity prices regardless of export rate changes.',
      'Even with 100% annual kWh offset, utilities typically still bill fixed monthly meter or connection charges.',
      'Shifting flexible loads (washing, water heating, EV charging) to sunny hours improves real savings.',
    ],
    sections: [
      {
        heading: 'Self-Consumption vs Grid Export',
        paragraphs: [
          'Under 1:1 net metering, exported daytime energy credits evening usage unit-for-unit. Where utilities pay lower feed-in export rates than retail import rates, using solar power directly during daylight yields much stronger bill reduction.',
        ],
      },
      {
        heading: 'Realistic Bill Expectations',
        paragraphs: [
          'Check your local utility agreement for settlement periods, rollover caps, export limits, and fixed charges. Online estimates model variable energy charges so you can stress-test assumptions transparently.',
        ],
      },
    ],
    relatedToolSlugs: [
      'solar-savings-calculator',
      'solar-vs-electricity-bill-savings-calculator',
      'solar-roi-calculator',
    ],
    relatedGuideSlugs: [
      'how-to-calculate-solar-payback-period',
      'solar-installation-cost-explained',
      'understanding-kw-kwh-and-units-of-electricity',
    ],
  },
  {
    slug: 'solar-panel-maintenance-guide',
    title: 'Solar Panel Maintenance Guide',
    shortTitle: 'Maintenance Guide',
    category: 'Installation & Safety',
    readingTime: '5 min read',
    updatedDate: 'December 2026',
    excerpt:
      'Keep your solar array performing near design output with safe cleaning routines, seasonal visual checks, and inverter reserve budgeting.',
    metaTitle: 'Solar Panel Maintenance Guide – Cleaning & Care | RajSolarBox',
    metaDescription:
      'Practical maintenance schedule for rooftop solar panels covering safe washing, dust loss prevention, inspections and inverter replacement planning.',
    keyTakeaways: [
      'Accumulated dust, pollen, and bird droppings can reduce energy output by 8%–20% in dry regions.',
      'Always rinse panels when cool (early morning or evening) using soft water and non-abrasive tools.',
      'Budget a small annual reserve for periodic professional inspections and future inverter servicing.',
    ],
    sections: [
      {
        heading: 'Safe Cleaning Best Practices',
        bullets: [
          'Turn off DC/AC isolators only if instructed by your installer manual; otherwise never touch cables or connectors.',
          'Rinse gently with soft water early morning to prevent thermal shock on hot glass.',
          'Avoid harsh detergents, pressure washers, abrasive brushes, or walking directly on panel glass.',
        ],
        paragraphs: [
          'Heavy rain removes loose dust, though sticky soot and bird droppings usually need gentle manual rinsing every few weeks during dry seasons.',
        ],
      },
      {
        heading: 'Annual Professional Inspection Checklist',
        paragraphs: [
          'A qualified technician should periodically check MC4 connector tightness, earthing continuity, surge protector status flags, fastener corrosion, string voltage balance, and inverter fault logs.',
        ],
      },
    ],
    relatedToolSlugs: [
      'solar-system-maintenance-cost-calculator',
      'solar-panel-cleaning-cost-calculator',
      'solar-performance-ratio-calculator',
    ],
    relatedGuideSlugs: [
      'solar-system-safety-and-maintenance',
      'how-weather-and-shade-affect-solar-generation',
      'understanding-solar-panel-efficiency',
    ],
  },
  {
    slug: 'common-solar-installation-mistakes',
    title: 'Common Solar Installation Mistakes',
    shortTitle: 'Installation Mistakes',
    category: 'Installation & Safety',
    readingTime: '6 min read',
    updatedDate: 'December 2026',
    excerpt:
      'Avoid the most expensive rooftop solar mistakes including ignored shade, poor tilt/wind anchoring, undersized wiring, and missing safety gear.',
    metaTitle: 'Common Solar Installation Mistakes to Avoid | RajSolarBox',
    metaDescription:
      'Learn the top planning, shading, electrical and mounting mistakes homeowners make when installing solar panels and how to avoid them.',
    keyTakeaways: [
      'Even partial shading on a single panel in a standard string can disproportionately reduce total string output.',
      'Always verify roof waterproofing, structural load limits, and wind-uplift rating before drilling mounts.',
      'Compare quotes carefully for certified DC/AC surge protection, earthing, and inverter warranty length.',
    ],
    sections: [
      {
        heading: 'Frequent Planning & Layout Errors',
        bullets: [
          'Sizing solely from one summer bill instead of a 12-month usage average.',
          'Placing panels directly behind parapet walls, tanks, trees, or neighboring structures that cast winter shadows.',
          'Leaving zero walkway access for safe future cleaning or inspection.',
          'Ignoring future load growth such as EV chargers, heat pumps, or added air conditioning.',
        ],
        paragraphs: [
          'Taking an extra hour to sketch roof shadows across both morning and late-afternoon sun protects decades of energy yield.',
        ],
      },
      {
        heading: 'Frequent Electrical & Hardware Errors',
        paragraphs: [
          'Using undersized DC cables creates unnecessary voltage drop and heat. Mixing mismatched panels on one string or ignoring cold-weather Voc voltage rise risks damaging inverter MPPT inputs.',
        ],
      },
    ],
    relatedToolSlugs: [
      'solar-panel-area-calculator',
      'solar-panel-angle-calculator',
      'solar-inverter-size-calculator',
    ],
    relatedGuideSlugs: [
      'how-many-solar-panels-does-a-home-need',
      'solar-installation-cost-explained',
      'solar-system-safety-and-maintenance',
    ],
  },
  {
    slug: 'understanding-kw-kwh-and-units-of-electricity',
    title: 'Understanding kW, kWh and Units of Electricity',
    shortTitle: 'kW vs kWh Explained',
    category: 'Solar Basics',
    readingTime: '4 min read',
    updatedDate: 'December 2026',
    excerpt:
      'Clear up the most common confusion in solar planning: instantaneous power (W, kW) versus energy consumed or generated over time (Wh, kWh, units).',
    metaTitle: 'Understanding kW, kWh and Units of Electricity | RajSolarBox',
    metaDescription:
      'Learn the simple difference between W, kW, Wh, kWh and electricity bill units so you can read bills and size solar systems accurately.',
    keyTakeaways: [
      'Watts (W) and kilowatts (kW) measure instantaneous power—the rate electricity flows at one moment.',
      'Watt-hours (Wh) and kilowatt-hours (kWh) measure total energy used or generated over time.',
      '1 unit on an electricity bill equals exactly 1 kWh (1,000 Watts running for 1 hour).',
    ],
    sections: [
      {
        heading: 'Simple Analogy: Speed vs Distance',
        paragraphs: [
          'Think of kW as the speed of a car (how fast electricity is being used or produced right now), and kWh as the distance traveled (total electricity accumulated over hours).',
        ],
        table: {
          headers: ['Unit', 'Measures', 'Conversion / Example'],
          rows: [
            ['W (Watt)', 'Power', '1 LED bulb ≈ 12 W'],
            ['kW (Kilowatt)', 'Power', '1 kW = 1,000 W'],
            ['Wh (Watt-hour)', 'Energy', '100 W running 5 hrs = 500 Wh'],
            ['kWh (Unit)', 'Energy', '1 kWh = 1,000 Wh = 1 bill unit'],
            ['Ah (Amp-hour)', 'Battery charge', 'Wh = Ah × Battery Voltage (V)'],
          ],
        },
      },
      {
        heading: 'Why This Matters for Solar Sizing',
        paragraphs: [
          'Appliance stickers show Watts; electricity bills show kWh; solar plant quotes show kW; and batteries show kWh or Ah at a specified voltage. Keeping these units distinct avoids major sizing errors.',
        ],
      },
    ],
    relatedToolSlugs: [
      'daily-electricity-consumption-calculator',
      'solar-panel-wattage-calculator',
      'solar-system-size-calculator',
    ],
    relatedGuideSlugs: [
      'how-to-calculate-solar-system-size',
      'how-to-calculate-daily-solar-power-generation',
      'solar-battery-capacity-explained',
    ],
  },
  {
    slug: 'how-weather-and-shade-affect-solar-generation',
    title: 'How Weather and Shade Affect Solar Generation',
    shortTitle: 'Weather & Shade',
    category: 'System Sizing',
    readingTime: '5 min read',
    updatedDate: 'December 2026',
    excerpt:
      'Discover how clouds, fog, ambient heat, dust, rain, and partial shadows alter real-world solar panel output throughout the year.',
    metaTitle: 'How Weather and Shade Affect Solar Generation | RajSolarBox',
    metaDescription:
      'See how heat, clouds, rain, snow, dust and partial shading impact daily and seasonal solar PV output.',
    keyTakeaways: [
      'Solar panels still produce diffused electricity on cloudy days, though typically far below clear-sky peaks.',
      'Extreme heat reduces cell voltage and power; crisp sunny spring days often show peak instantaneous kW.',
      'String-level shading impacts can be mitigated with careful layout, bypass diodes, optimizers, or microinverters.',
    ],
    sections: [
      {
        heading: 'Weather Factor Summary',
        paragraphs: [
          'Real-world solar generation responds continuously to atmospheric conditions:',
        ],
        bullets: [
          'Direct sun vs clouds: Heavy overcast skies can drop output to 10%–30% of clear-sky levels.',
          'Temperature: Panels operate more efficiently in cool sunlight than in extreme summer heat.',
          'Rain: Naturally washes away loose dust while temporarily lowering output during storms.',
          'Snow & fog: Cover blocks light; steeper winter tilt angles help shed snow faster.',
        ],
      },
      {
        heading: 'Managing Rooftop Shade',
        paragraphs: [
          'Always evaluate shadows from nearby buildings, trees, dish antennas, and chimney pipes during winter when the sun sits lower on the horizon. Where unavoidable shade exists, microinverters or DC optimizers help isolate affected panels.',
        ],
      },
    ],
    relatedToolSlugs: [
      'solar-electricity-generation-calculator',
      'solar-panel-angle-calculator',
      'solar-performance-ratio-calculator',
    ],
    relatedGuideSlugs: [
      'how-to-calculate-daily-solar-power-generation',
      'understanding-solar-panel-efficiency',
      'solar-panel-maintenance-guide',
    ],
  },
  {
    slug: 'solar-energy-for-residential-buildings',
    title: 'Solar Energy for Residential Buildings',
    shortTitle: 'Residential Solar',
    category: 'Commercial & Residential',
    readingTime: '5 min read',
    updatedDate: 'December 2026',
    excerpt:
      'Practical guide to home rooftop solar sizing, appliance load auditing, battery resilience, EV readiness, and aesthetic mounting choices.',
    metaTitle: 'Solar Energy for Residential Buildings – Home Guide | RajSolarBox',
    metaDescription:
      'Plan residential rooftop solar systems for houses and apartments covering load sizing, daytime self-use, battery backup and roof planning.',
    keyTakeaways: [
      'Home systems commonly range from 2 kW to 10 kW depending on climate, cooling loads, and roof area.',
      'Audit cycling appliances (ACs, refrigerators, heat pumps) using average active hours instead of 24 hours.',
      'Plan inverter and roof expansion room if you expect to add an electric vehicle charger in the coming years.',
    ],
    sections: [
      {
        heading: 'Aligning Solar With Household Routines',
        paragraphs: [
          'Homes often consume peak power in early morning and evening while solar peaks midday. Pairing smart load shifting—running laundry, dishwashers, or water heating around noon—with appropriate net metering or modest battery storage maximizes value.',
        ],
      },
      {
        heading: 'Roof & Structural Checklist for Homeowners',
        bullets: [
          'Confirm roof age and waterproofing condition before mounting rails.',
          'Check electrical service panel capacity and utility sanctioned load limits.',
          'Keep clear space for safe cleaning and local fire-safety setbacks.',
        ],
        paragraphs: [
          'Use our residential calculators to compare system size, panel count, and budget before requesting formal on-site quotes.',
        ],
      },
    ],
    relatedToolSlugs: [
      'solar-system-size-calculator',
      'daily-electricity-consumption-calculator',
      'solar-battery-backup-calculator',
    ],
    relatedGuideSlugs: [
      'complete-beginners-guide-to-solar-energy',
      'how-many-solar-panels-does-a-home-need',
      'solar-electricity-savings-explained',
    ],
  },
  {
    slug: 'solar-energy-for-commercial-buildings',
    title: 'Solar Energy for Commercial Buildings',
    shortTitle: 'Commercial Solar',
    category: 'Commercial & Residential',
    readingTime: '6 min read',
    updatedDate: 'December 2026',
    excerpt:
      'Evaluate rooftop and industrial solar economics including daytime load matching, CAPEX vs OPEX, PPA modeling, and long-term O&M planning.',
    metaTitle: 'Solar Energy for Commercial Buildings – Planning Guide | RajSolarBox',
    metaDescription:
      'Plan commercial and industrial solar installations covering daytime load alignment, CAPEX/OPEX cashflow, PPA tariffs and maintenance.',
    keyTakeaways: [
      'Commercial offices, factories, and warehouses naturally consume heavy daytime loads aligned with solar peaks.',
      'Include annual O&M, cleaning contracts, insurance, and monitoring inside commercial financial models.',
      'Consult qualified tax and engineering advisors for corporate depreciation, local tariffs, and interconnection rules.',
    ],
    sections: [
      {
        heading: 'Why Commercial Buildings Pair Well With Solar',
        paragraphs: [
          'Unlike homes that empty out midday, offices, cold storage, workshops, schools, and retail facilities draw substantial power between 9 AM and 5 PM—meaning a large share of generated solar energy is consumed directly on site.',
        ],
      },
      {
        heading: 'Evaluating Project Economics',
        paragraphs: [
          'Model upfront CAPEX, Year-1 generation, avoided commercial tariff or PPA rate, annual OPEX (cleaning, insurance, servicing), and gradual panel aging over a 20–25 year horizon. Compare self-funded ownership against loan financing to inspect monthly cashflow.',
        ],
      },
    ],
    relatedToolSlugs: [
      'solar-business-profit-calculator',
      'solar-investment-calculator',
      'solar-installation-cost-calculator',
    ],
    relatedGuideSlugs: [
      'how-to-calculate-solar-payback-period',
      'solar-installation-cost-explained',
      'solar-panel-maintenance-guide',
    ],
  },
  {
    slug: 'solar-system-safety-and-maintenance',
    title: 'Solar System Safety and Maintenance',
    shortTitle: 'Safety & Maintenance',
    category: 'Installation & Safety',
    readingTime: '5 min read',
    updatedDate: 'December 2026',
    excerpt:
      'Essential electrical safety rules for high-voltage DC solar arrays, earthing, rapid shutdown, battery disconnects, and safe roof servicing.',
    metaTitle: 'Solar System Safety and Maintenance Guide | RajSolarBox',
    metaDescription:
      'Important electrical and rooftop safety practices for solar PV panels, DC strings, charge controllers, inverters and battery banks.',
    keyTakeaways: [
      'Solar panels remain electrically live whenever exposed to light—never unplug MC4 connectors under load.',
      'Connect the battery bank to a charge controller BEFORE connecting solar panels, and disconnect PV first.',
      'Always use licensed electricians for high-voltage DC wiring, breakers, surge protection, and earthing.',
    ],
    sections: [
      {
        heading: 'Key Electrical Protection Components',
        bullets: [
          'DC & AC isolators/breakers: Allow safe shutdown during servicing or emergencies.',
          'Surge Protection Devices (SPDs): Shield inverters and home wiring from voltage spikes.',
          'Dedicated earthing/grounding: Protects metal frames and electrical enclosures against faults.',
          'Proper battery bus voltage & fusing: Keeps high-current DC wiring cool and protected.',
        ],
        paragraphs: [
          'Never bypass protective breakers or substitute ordinary AC switches for rated DC solar disconnects, because DC arcs are harder to extinguish than AC arcs.',
        ],
      },
      {
        heading: 'Routine Owner Safety Habits',
        paragraphs: [
          'Check inverter monitoring screens periodically for fault alerts, keep inverter vents dust-free and unobstructed, avoid storing flammable items near battery banks, and hire certified professionals whenever inspecting wiring or climbing steep roofs.',
        ],
      },
    ],
    relatedToolSlugs: [
      'solar-charge-controller-calculator',
      'solar-inverter-size-calculator',
      'solar-system-maintenance-cost-calculator',
    ],
    relatedGuideSlugs: [
      'solar-panel-maintenance-guide',
      'common-solar-installation-mistakes',
      'how-to-choose-the-right-solar-inverter',
    ],
  },
];
