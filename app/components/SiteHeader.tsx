'use client';

import Link from "next/link";
import { useParams } from "next/navigation";
import { useIsMobile } from "./useIsMobile";
import { useDictionary } from "./useDictionary";
import CountrySwitch from "./CountrySwitch";

// mobileSide: left/right padding on phones (the home page uses 20px).
export default function SiteHeader({ mobileSide = 16 }: { mobileSide?: number }) {
  const isMobile = useIsMobile();
  const t = useDictionary();
  const { country } = useParams<{ country: string }>();

  return (
    <header style={{ position: 'fixed', top: 0, left: 0, right: 0, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', padding: isMobile ? `8px ${mobileSide}px 12px ${mobileSide}px` : '8px 60px 16px 60px', background: '#ffffff', zIndex: 1000, flexDirection: isMobile ? 'column' : 'row', gap: isMobile ? 12 : 0 }}>
      <Link href={`/${country}`} style={{ width: isMobile ? '100%' : 508, fontFamily: 'var(--font-fraunces)', fontSize: isMobile ? 24 : 40, fontWeight: 300, color: 'var(--ink)', letterSpacing: '0.02em', whiteSpace: 'nowrap', lineHeight: 1, display: 'flex', alignItems: 'flex-end', justifyContent: isMobile ? 'center' : 'flex-start', textDecoration: 'none' }}>
        estudio malva<span style={{ color: 'var(--clay)', fontSize: '1.3em' }}>.</span>
      </Link>
      <nav style={{ display: 'flex', gap: isMobile ? 16 : 50, alignItems: 'flex-end', flexWrap: 'wrap', justifyContent: isMobile ? 'center' : 'flex-end', width: isMobile ? '100%' : 'auto' }}>
        <Link href={`/${country}/collections`} style={{ fontFamily: 'var(--font-archivo)', fontSize: isMobile ? 14 : 18, fontWeight: 400, color: 'var(--ink)', textDecoration: 'none', lineHeight: 1 }}>
          {t.nav.collections}
        </Link>
        <Link href={`/${country}/thejournal`} style={{ fontFamily: 'var(--font-archivo)', fontSize: isMobile ? 14 : 18, fontWeight: 400, color: 'var(--ink)', textDecoration: 'none', lineHeight: 1 }}>
          {t.nav.journal}
        </Link>
        <Link href={`/${country}/contact`} style={{ fontFamily: 'var(--font-archivo)', fontSize: isMobile ? 14 : 18, fontWeight: 400, color: 'var(--ink)', textDecoration: 'none', lineHeight: 1 }}>
          {t.nav.contact}
        </Link>
        <CountrySwitch fontSize={isMobile ? 14 : 18} />
      </nav>
    </header>
  );
}
