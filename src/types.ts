export type CountryCode =
  | 'india'
  | 'usa'
  | 'uk'
  | 'canada'
  | 'australia'
  | 'germany'
  | 'france'
  | 'uae'
  | 'singapore'
  | 'japan';

export type CurrencyCode =
  | 'INR'
  | 'USD'
  | 'GBP'
  | 'CAD'
  | 'AUD'
  | 'EUR'
  | 'AED'
  | 'SGD'
  | 'JPY';

export type ToolCategory =
  | 'Solar System Calculators'
  | 'Solar Panel Calculators'
  | 'Solar Battery Calculators'
  | 'Solar Inverter Calculators'
  | 'Solar Charge Controller Calculators'
  | 'Solar Energy Generation Calculators'
  | 'Solar Power Consumption Calculators'
  | 'Solar Cost Calculators'
  | 'Solar Savings & ROI Calculators'
  | 'Solar Installation Calculators'
  | 'Solar Efficiency & Performance Calculators'
  | 'Off-Grid Solar Calculators'
  | 'Solar Maintenance Calculators'
  | 'Solar Business & Investment Calculators'
  | 'Renewable Energy Calculators';

export type ToolSectionGroup =
  | 'sizing'
  | 'cost'
  | 'battery'
  | 'planning';

export type ToolType = 'Calculator' | 'Converter' | 'Planner' | 'Estimator';

export type PublishStatus = 'published' | 'draft';

export type SortOption = 'relevant' | 'recent' | 'alphabetical';

export interface CountryProfile {
  code: CountryCode;
  slug: string;
  name: string;
  shortName: string;
  flag: string;
  currency: CurrencyCode;
  currencySymbol: string;
  gridVoltage: string;
  gridFrequency: string;
  unitSystem: string;
  typicalSunHoursHint: string;
  overview: string;
  planningNotes: string[];
  featuredSlugs: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ToolInputField {
  key: string;
  label: string;
  type: 'number' | 'select';
  unit?: string;
  defaultValue: string | number;
  min?: number;
  max?: number;
  step?: number;
  placeholder?: string;
  helperText?: string;
  options?: { label: string; value: string }[];
}

export interface CalculationMetric {
  label: string;
  value: string;
  sublabel?: string;
  highlight?: boolean;
}

export interface CalculationTableRow {
  label: string;
  value: string;
  note?: string;
  barPct?: number;
}

export interface CalculationResult {
  headlineLabel: string;
  headlineValue: string;
  headlineSubtext: string;
  metrics: CalculationMetric[];
  breakdownTitle?: string;
  breakdownRows?: CalculationTableRow[];
  assumptions: string[];
}

export interface SolarToolDefinition {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  category: ToolCategory;
  secondaryCategories?: ToolCategory[];
  sectionGroup: ToolSectionGroup;
  categoryBadge: string;
  toolType: ToolType;
  systemTypes: string[];
  energyUnits: string[];
  keywords: string[];
  countries: CountryCode[];
  icon: string;
  featured?: boolean;
  popular?: boolean;
  recentlyAdded?: boolean;
  status: PublishStatus;
  description: string;
  metaTitle: string;
  metaDescription: string;
  canonicalPath: string;
  infoGuideUrl?: string;
  inputs: ToolInputField[];
  howToUse: string[];
  formulaTitle: string;
  formulaEquation: string;
  formulaVariables: { symbol: string; meaning: string }[];
  exampleTitle: string;
  exampleInputs: string[];
  exampleSteps: string[];
  exampleOutcome: string;
  resultExplanation: string[];
  safetyNotes: string[];
  faqs: FaqItem[];
  relatedSlugs: string[];
  isApplianceBuilder?: boolean;
}

export interface ApplianceRow {
  id: string;
  name: string;
  watts: number;
  quantity: number;
  hoursPerDay: number;
}
