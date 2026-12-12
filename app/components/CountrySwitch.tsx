'use client';

import { usePathname } from 'next/navigation';
import { getCollection } from '@/lib/collections';
import { marketIds, type Market } from '@/lib/markets';
import { useCountry } from './useDictionary';

// The same page in the other country. A collection the other country does not
// offer (such as Initial Edition in Argentina) falls back to its Collections page.
export function pathInCountry(pathname: string, target: Market): string {
  const rest = pathname.replace(/^\/(us|ar)(?=\/|$)/, '');
  const match = rest.match(/^\/collections\/([^/]+)/);
  if (match) {
    const collection = getCollection(match[1]);
    if (!collection || !(collection.markets as readonly Market[]).includes(target)) {
      return `/${target}/collections`;
    }
  }
  return `/${target}${rest}`;
}

// "US · AR": the current country in ink, the other one a link.
// A plain <a> (not next/link) so nothing is prefetched: following it saves the
// new country choice, and the whole page reloads in the other language.
export default function CountrySwitch({ color = 'var(--ink)', fontSize = 14 }: { color?: string; fontSize?: number }) {
  const country = useCountry();
  const pathname = usePathname();

  return (
    <span style={{ fontFamily: 'var(--font-archivo)', fontSize, lineHeight: 1, color, whiteSpace: 'nowrap', display: 'inline-flex', gap: 6 }}>
      {marketIds.map((id, i) => (
        <span key={id} style={{ display: 'inline-flex', gap: 6 }}>
          {i > 0 && <span aria-hidden style={{ opacity: 0.4 }}>·</span>}
          {id === country ? (
            <span aria-current="true">{id.toUpperCase()}</span>
          ) : (
            <a href={pathInCountry(pathname, id)} hrefLang={id === 'us' ? 'en-US' : 'es-AR'} style={{ color, opacity: 0.45, textDecoration: 'none' }}>
              {id.toUpperCase()}
            </a>
          )}
        </span>
      ))}
    </span>
  );
}
