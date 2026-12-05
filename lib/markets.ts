// The countries the site is offered in. Each has one language.
export const markets = {
  us: { name: 'United States', language: 'en' },
  ar: { name: 'Argentina', language: 'es' },
} as const;

export type Market = keyof typeof markets;
export type Language = (typeof markets)[Market]['language'];

export const marketIds = Object.keys(markets) as Market[];

export function isMarket(value: string): value is Market {
  return value in markets;
}
