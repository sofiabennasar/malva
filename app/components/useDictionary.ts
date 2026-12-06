'use client';

import { useParams } from 'next/navigation';
import { getDictionary } from '@/lib/i18n';
import { isMarket, type Market } from '@/lib/markets';

// The current country (from the address) and its text.
export function useCountry(): Market {
  const { country } = useParams<{ country: string }>();
  return isMarket(country) ? country : 'us';
}

export function useDictionary() {
  return getDictionary(useCountry());
}
