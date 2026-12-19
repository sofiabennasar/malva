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
    name: { en: 'Tramas: Chaguar & Alpaca', es: 'Tramas: Chaguar & Alpaca' },
    markets: ['us', 'ar'],
    cover: '/cover-chaguar.jpg',
    // Shown under the title. Paragraphs are separated by a blank line.
    intro: {
      en: 'The natural texture of chaguar meets the subtle sheen of alpaca silver in a collection of timeless handbags.\n\nWe created this collection in collaboration with Luisa and Sayani, two artisans from Salta, Argentina. Luisa handweaves the chaguar, while Sayani shapes the alpaca silver by hand. Each design is developed together and brought to life in Buenos Aires, where the two materials come together.\n\nMade in small batches, each handbag carries the subtle variations of handcraftsmanship that make it truly one of a kind.',
      es: 'La textura natural del chaguar y el brillo de la alpaca se encuentran en una colección de carteras de diseño atemporal.\n\nCreamos esta colección junto a Luisa y Sayani, dos artesanas salteñas que aportan su oficio y saber a cada diseño. Luisa teje el chaguar y Sayani da forma a la alpaca. En Buenos Aires, unimos ambos materiales para dar vida a cada cartera.\n\nProducidas en pequeñas series, las carteras conservan las sutiles variaciones del trabajo hecho a mano, que hacen de cada una una pieza única.',
    },
    // Product tiles are landscape here (the purse photos), portrait elsewhere.
    tileAspect: '428 / 330',
  },
  {
    id: 'throws',
    name: { en: 'Puna: Handwoven Throws', es: 'Puna: Tejidos A Mano' },
    markets: ['us', 'ar'],
    cover: '/c-2-1.jpg',
  },
] as const satisfies readonly {
  id: string;
  name: Record<Language, string>;
  markets: readonly Market[];
  cover: string | undefined;
  tileAspect?: string;
  intro?: Record<Language, string>;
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
