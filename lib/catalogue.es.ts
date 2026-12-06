import type { Product } from './catalogue';

// Spanish text for products on the Argentina site, by product slug.
// Any field left out shows the English text from lib/catalogue.ts.
export type ProductText = Partial<Pick<Product, 'name' | 'material' | 'size' | 'description' | 'madeIn' | 'care'>>;

export const productTextEs: Record<string, ProductText> = {};
