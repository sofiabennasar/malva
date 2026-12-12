'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useCountry, useDictionary } from './useDictionary';
import CountrySwitch from './CountrySwitch';
import { useIsMobile } from './useIsMobile';

export default function StickyHeader() {
  const country = useCountry();
  const t = useDictionary();
  const isMobile = useIsMobile();
  const links = [
    [`/${country}`, t.nav.home],
    [`/${country}/collections`, t.nav.collections],
    [`/${country}/thejournal`, t.nav.theJournal],
    [`/${country}/contact`, t.nav.contact],
  ];
  const [visible, setVisible] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 80);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Sticky header */}
      <header style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1100, // above the page header (1000)
        background: 'var(--linen)', padding: isMobile ? '18px 16px' : '18px 48px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        borderBottom: '1px solid var(--bone)',
        transform: visible ? 'translateY(0)' : 'translateY(-100%)',
        transition: 'transform 0.35s ease',
      }}>
        <Link href={`/${country}`} style={{ fontFamily: 'var(--font-fraunces)', fontWeight: 300, fontSize: 22, letterSpacing: '0.02em', color: 'var(--ink)', lineHeight: 1 }}>
          estudio malva<span style={{ color: 'var(--clay)', fontSize: '1.4em', lineHeight: 1 }}>.</span>
        </Link>
        <button
          onClick={() => setMenuOpen(true)}
          aria-label={t.nav.openMenu}
          style={{ width: 28, height: 28, borderRadius: '50%', background: 'var(--clay)', border: 'none', cursor: 'pointer', padding: 0, flexShrink: 0 }}
        />
      </header>

      {/* Fullscreen menu overlay */}
      <div style={{
        position: 'fixed', top: 0, left: 0, right: 0, height: '50vh', zIndex: 1200,
        background: 'var(--ink)',
        display: 'flex', flexDirection: 'column',
        padding: isMobile ? '28px 16px 40px' : '28px 48px 40px',
        opacity: menuOpen ? 1 : 0,
        pointerEvents: menuOpen ? 'all' : 'none',
        transition: 'opacity 0.3s ease',
      }}>
        {/* Menu header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 72 }}>
          <Link href={`/${country}`} onClick={() => setMenuOpen(false)} style={{ fontFamily: 'var(--font-fraunces)', fontWeight: 300, fontSize: 22, color: 'var(--linen)', letterSpacing: '0.02em', lineHeight: 1 }}>
            estudio malva<span style={{ color: 'var(--clay)', fontSize: '1.4em', lineHeight: 1 }}>.</span>
          </Link>
          <button
            onClick={() => setMenuOpen(false)}
            aria-label={t.nav.closeMenu}
            style={{ width: 28, height: 28, borderRadius: '50%', background: 'var(--clay)', border: 'none', cursor: 'pointer', padding: 0, flexShrink: 0 }}
          />
        </div>

        {/* Nav links */}
        <nav style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {links.map(([href, label]) => (
            <Link
              key={href}
              href={href}
              onClick={() => setMenuOpen(false)}
              style={{ fontFamily: 'var(--font-dm-sans)', fontStyle: 'italic', fontSize: 'clamp(17px, 1.8vw, 26px)', fontWeight: 300, color: 'var(--linen)', textDecoration: 'none', lineHeight: 1.15 }}
            >
              {label}
            </Link>
          ))}
        </nav>

        <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'rgba(247,244,238,0.3)' }}>
            {t.footer.madeIn}
          </span>
          <CountrySwitch color="var(--linen)" fontSize={14} />
        </div>
      </div>
    </>
  );
}
