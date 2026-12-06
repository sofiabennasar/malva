import type { Metadata } from "next";

// Metadata shared by the landing page and both country sites.
export const siteMetadata: Metadata = {
  title: "Estudio Malva",
  description: "Singular, handmade objects sourced directly from artisan communities across Argentina.",
  openGraph: {
    title: "Estudio Malva",
    description: "Singular, handmade objects sourced directly from artisan communities across Argentina.",
    url: "https://estudiomalva.com",
    siteName: "Estudio Malva",
    type: "website",
    images: [
      {
        url: "https://estudiomalva.com/og-image.svg",
        width: 1200,
        height: 1200,
        alt: "Estudio Malva",
      },
    ],
  },
};

export const bodyStyle: React.CSSProperties = {
  margin: 0,
  background: '#ffffff',
  color: 'var(--ink)',
  fontFamily: 'var(--font-archivo)',
  fontSize: 16,
  lineHeight: 1.6,
  WebkitFontSmoothing: 'antialiased',
};
