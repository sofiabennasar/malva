import type { Language, Market } from './markets';
import { catalogue } from './catalogue';

// The collections, in the order they are listed. A product joins a collection
// through its `collections` field in lib/catalogue.ts.
// Spanish names are drafts, to be reviewed with the rest of the Spanish copy.
export const collections = [
  {
    id: 'initialedition',
    name: { en: 'Initial Edition', es: 'Edición Inicial' },
    markets: ['us'],
    cover: '/c-1-1.jpg',
  },
  {
    id: 'rugs',
    name: { en: 'Rugs', es: 'Alfombras' },
    markets: ['us', 'ar'],
    cover: undefined,
  },
  {
    id: 'chaguar',
    name: { en: 'Chaguar', es: 'Chaguar' },
    markets: ['us', 'ar'],
    cover: '/cover-chaguar.jpg',
    // Product tiles are landscape here (the purse photos), portrait elsewhere.
    tileAspect: '428 / 330',
  },
  {
    id: 'throws',
    name: { en: 'Throws', es: 'Mantas' },
    markets: ['us', 'ar'],
    cover: '/c-2-1.jpg',
  },
] as const satisfies readonly {
  id: string;
  name: Record<Language, string>;
  markets: readonly Market[];
  cover: string | undefined;
  tileAspect?: string;
}[];

export type Collection = (typeof collections)[number];
export type CollectionId = Collection['id'];

// Collections shown in a country: those offered there that have at least one
// product. An empty collection appears automatically once a product joins it.
export function getCollectionsForMarket(market: Market): Collection[] {
  return collections.filter(
    (c) =>
      (c.markets as readonly Market[]).includes(market) &&
      catalogue.some((p) => p.collections.includes(c.id)),
  );
}

export function getCollection(id: string): Collection | undefined {
  return collections.find((c) => c.id === id);
}
