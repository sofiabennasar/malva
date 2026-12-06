import { en, type Dictionary } from './en';
import { es } from './es';
import { markets, type Language, type Market } from '../markets';

export type { Dictionary };

const dictionaries: Record<Language, Dictionary> = { en, es };

export function getDictionary(market: Market): Dictionary {
  return dictionaries[markets[market].language];
}
