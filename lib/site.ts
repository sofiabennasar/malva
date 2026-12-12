import type { Metadata } from "next";
import { marketIds, type Market } from "./markets";
import { getDictionary } from "./i18n";

export const siteUrl = "https://estudiomalva.com";

const ogImage = {
  url: `${siteUrl}/og-image.svg`,
  width: 1200,
  height: 1200,
  alt: "Estudio Malva",
};

// The language tag search engines read for each country.
export const languageTags: Record<Market, string> = { us: "en-US", ar: "es-AR" };

// Metadata for the landing page.
export const siteMetadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Estudio Malva",
  description: "Singular, handmade objects sourced directly from artisan communities across Argentina.",
  openGraph: {
    title: "Estudio Malva",
    description: "Singular, handmade objects sourced directly from artisan communities across Argentina.",
    url: siteUrl,
    siteName: "Estudio Malva",
    type: "website",
    images: [ogImage],
  },
};

// Metadata shared by every page of a country site. Page titles read
// "Collections | Estudio Malva"; the home page is just "Estudio Malva".
export function countryMetadata(country: Market): Metadata {
  const t = getDictionary(country);
  return {
    metadataBase: new URL(siteUrl),
    title: { default: "Estudio Malva", template: "%s | Estudio Malva" },
    description: t.meta.description,
    openGraph: {
      title: "Estudio Malva",
      description: t.meta.description,
      url: `${siteUrl}/${country}`,
      siteName: "Estudio Malva",
      type: "website",
      locale: languageTags[country].replace("-", "_"),
      images: [ogImage],
    },
  };
}

// A page's own address and its counterpart in the other country, so search
// engines show each country its own language. `path` is the part after the
// country ("" for the home page). `offeredIn` lists the countries that have
// the page (Initial Edition is US only).
export function pageAlternates(
  country: Market,
  path: string,
  offeredIn: readonly Market[] = marketIds,
): Metadata["alternates"] {
  const languages: Record<string, string> = {};
  for (const id of offeredIn) languages[languageTags[id]] = `/${id}${path}`;
  if (offeredIn.length > 1) languages["x-default"] = "/";
  return { canonical: `/${country}${path}`, languages };
}

// Title and alternates for one page of a country site.
export function pageMetadata(
  country: Market,
  path: string,
  title?: string,
  offeredIn?: readonly Market[],
): Metadata {
  return {
    ...(title ? { title } : {}),
    alternates: pageAlternates(country, path, offeredIn),
  };
}

export const bodyStyle: React.CSSProperties = {
  margin: 0,
  background: '#ffffff',
  color: 'var(--ink)',
  fontFamily: 'var(--font-archivo)',
  fontSize: 16,
  lineHeight: 1.6,
  WebkitFontSmoothing: 'antialiased',
};
