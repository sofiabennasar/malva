import { notFound } from "next/navigation";
import StickyHeader from "../components/StickyHeader";
import { fontVariables } from "@/lib/fonts";
import { bodyStyle, siteMetadata } from "@/lib/site";
import { isMarket, marketIds, markets } from "@/lib/markets";
import "../globals.css";

export const metadata = siteMetadata;

// Only /us and /ar exist; any other first segment is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return marketIds.map((country) => ({ country }));
}

export default async function CountryLayout({ children, params }: LayoutProps<'/[country]'>) {
  const { country } = await params;
  if (!isMarket(country)) notFound();

  return (
    <html lang={markets[country].language} className={fontVariables}>
      <body style={bodyStyle}>
        <StickyHeader />
        <main>{children}</main>
      </body>
    </html>
  );
}
