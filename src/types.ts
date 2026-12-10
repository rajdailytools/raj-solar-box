export type ToolCategory =
  | 'Sizing'
  | 'Generation'
  | 'Cost & ROI'
  | 'Battery & Off-Grid'
  | 'Technical';

export type ArticleCategory =
  | 'Solar Basics'
  | 'Sizing & Output'
  | 'Costs & ROI'
  | 'Batteries & Inverters'
  | 'Installation & Maintenance'
  | 'Solar in India';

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
  categoryBadge: string;
  icon: string;
  featured?: boolean;
  description: string;
  metaTitle: string;
  metaDescription: string;
  inputs: ToolInputField[];
  formulaTitle: string;
  formulaEquation: string;
  formulaVariables: { symbol: string; meaning: string }[];
  exampleTitle: string;
  exampleInputs: string[];
  exampleSteps: string[];
  exampleOutcome: string;
  resultExplanation: string[];
  faqs: FaqItem[];
  relatedSlugs: string[];
  isApplianceBuilder?: boolean;
}

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  subheadings?: {
    title: string;
    paragraphs: string[];
  }[];
  bullets?: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export interface SolarArticle {
  id: number;
  slug: string;
  title: string;
  category: ArticleCategory;
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  readTime: string;
  reviewedDate: string;
  heroImage: string;
  heroAlt: string;
  intro: string;
  sections: ArticleSection[];
  practicalExample: {
    title: string;
    details: string[];
  };
  relatedToolSlugs: string[];
  faqs: FaqItem[];
}

export interface ApplianceRow {
  id: string;
  name: string;
  watts: number;
  quantity: number;
  hoursPerDay: number;
}
