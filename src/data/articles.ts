import { ArticleCategory, SolarArticle } from '../types';
import { ARTICLES_PART_1, SOLAR_IMAGES } from './articlesPart1';
import { ARTICLES_PART_2 } from './articlesPart2';

export { SOLAR_IMAGES };

export const SOLAR_ARTICLES: SolarArticle[] = [...ARTICLES_PART_1, ...ARTICLES_PART_2];

export const ARTICLE_CATEGORIES: { id: ArticleCategory | 'All'; label: string }[] = [
  { id: 'All', label: 'All Articles' },
  { id: 'Solar Basics', label: 'Solar Basics' },
  { id: 'Sizing & Output', label: 'Sizing & Output' },
  { id: 'Costs & ROI', label: 'Costs & ROI' },
  { id: 'Batteries & Inverters', label: 'Batteries & Inverters' },
  { id: 'Installation & Maintenance', label: 'Installation & Maintenance' },
  { id: 'Solar in India', label: 'Solar in India' },
];

export function getArticleBySlug(slug: string): SolarArticle | undefined {
  return SOLAR_ARTICLES.find((article) => article.slug === slug);
}
