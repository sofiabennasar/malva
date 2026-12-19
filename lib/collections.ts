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
    id: 'quebrada',
    name: { en: 'Quebrada: Handwoven Wool Rugs', es: 'Quebrada: Alfombras de lana tejidas a mano' },
    markets: ['us', 'ar'],
    cover: '/cover-rugs.jpg',
    intro: {
      en: 'Inspired by the colors and contours of northern Argentina’s landscapes, the Quebrada collection brings together handwoven wool rugs that pair traditional craftsmanship with a contemporary aesthetic.\n\nEach rug is woven on a loom using the traditional baetón technique and dyed with botanical and mineral pigments. Geometric patterns, bold contrasts, and natural hues bring depth, warmth, and character to any interior.\n\nSubtle variations in color and texture, inherent to the handcrafted process, make each rug one of a kind.',
      es: 'Inspirada en los colores y las formas del paisaje del norte argentino, la colección Quebrada reúne alfombras de lana de oveja que combinan técnicas tradicionales con una estética contemporánea.\n\nCada pieza se teje en telar mediante la técnica tradicional de baetón y se tiñe con pigmentos botánicos y minerales. Las formas geométricas, los contrastes y las tonalidades naturales aportan profundidad, calidez y carácter a los espacios.\n\nLas sutiles variaciones de color y textura, propias del proceso artesanal, hacen de cada alfombra una pieza única.',
    },
  },
  {
    id: 'tramas',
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
    id: 'puna',
    name: { en: 'Puna: Handwoven Throws', es: 'Puna: Tejidos A Mano' },
    markets: ['us', 'ar'],
    cover: '/c-2-1.jpg',
    intro: {
      en: 'The rich natural fibers of northern Argentina come together in a collection of throws that bring warmth, texture, and character to contemporary spaces.\n\nIn Salta, chaguar and llama wool are woven together to create distinctive textures. In Tucumán and Catamarca, a traditional brushing technique brings out the exceptional softness of llama fiber.\n\nAt Estudio Malva, we designed each piece to celebrate the materials and craftsmanship unique to each region. Custom colors and combinations are also available upon request.\n\nVersatile and timeless, these throws can be draped over a bed, layered on a sofa, spread across the floor, or simply wrapped around you for warmth.',
      es: 'La riqueza de las fibras naturales del norte argentino se traduce en una colección de mantas que aportan calidez, textura y carácter a los espacios contemporáneos.\n\nEn Salta, el chaguar y la lana de llama se combinan en tejidos de texturas únicas. En Tucumán y Catamarca, la técnica del cepillado revela una suavidad excepcional en la fibra de llama.\n\nDiseñamos cada pieza en Estudio Malva para destacar los materiales y saberes propios de cada región. Las mantas también pueden realizarse por encargo, en distintos colores y combinaciones.\n\nVersátiles y atemporales, pueden vestir una cama, acompañar un sillón, extenderse sobre el piso o simplemente envolvernos en su calidez.',
    },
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
