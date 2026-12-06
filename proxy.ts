import { NextResponse, type NextRequest } from 'next/server';
import { isMarket } from './lib/markets';

// Remembers which country site a visitor chose, and sends addresses without a
// country (old links, bookmarks) to the right one.

const COOKIE = 'market';
const ONE_YEAR = 60 * 60 * 24 * 365;

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const first = pathname.split('/')[1];

  // /us/... or /ar/...: serve it and remember the choice.
  if (isMarket(first)) {
    const response = NextResponse.next();
    if (request.cookies.get(COOKIE)?.value !== first) {
      response.cookies.set(COOKIE, first, { path: '/', maxAge: ONE_YEAR, sameSite: 'lax' });
    }
    return response;
  }

  const saved = request.cookies.get(COOKIE)?.value;
  const country = saved && isMarket(saved) ? saved : undefined;

  // The landing page: show it on a first visit, skip it afterwards.
  if (pathname === '/') {
    return country ? redirect(request, `/${country}`) : NextResponse.next();
  }

  // The old Products pages were replaced by Collections.
  const path = pathname === '/products' || pathname.startsWith('/products/') ? '/collections' : pathname;

  if (country) return redirect(request, `/${country}${path}${search}`);

  // No country chosen yet: ask, then continue to the page they asked for.
  return redirect(request, `/?next=${encodeURIComponent(path + search)}`);
}

function redirect(request: NextRequest, to: string) {
  return NextResponse.redirect(new URL(to, request.url));
}

export const config = {
  // Skip the API, Next.js internals and files such as images (anything with a dot).
  matcher: ['/((?!api|_next/static|_next/image|.*\\..*).*)'],
};
