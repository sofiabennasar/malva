import Link from "next/link";
import { marketIds } from "@/lib/markets";

// Shown on a first visit. Choosing a country takes the visitor to that site;
// the proxy remembers the choice so later visits skip this page.

const choices: Record<(typeof marketIds)[number], { label: string; language: string }> = {
  us: { label: 'United States', language: 'English' },
  ar: { label: 'Argentina', language: 'Español' },
};

// Where to continue after choosing, e.g. an old link to /contact.
// Only same-site paths are accepted.
function safeNext(next: string | string[] | undefined): string {
  if (typeof next !== 'string' || !next.startsWith('/') || next.startsWith('//')) return '';
  return next === '/' ? '' : next;
}

export default async function Landing({ searchParams }: PageProps<'/'>) {
  const next = safeNext((await searchParams).next);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 56, padding: 24, boxSizing: 'border-box' }}>
      <h1 style={{ margin: 0, fontFamily: 'var(--font-fraunces)', fontWeight: 300, fontSize: 'clamp(32px, 5vw, 48px)', letterSpacing: '0.02em', color: 'var(--ink)', lineHeight: 1 }}>
        estudio malva<span style={{ color: 'var(--clay)', fontSize: '1.3em' }}>.</span>
      </h1>

      <nav aria-label="Choose your country" style={{ display: 'flex', gap: 'clamp(32px, 8vw, 96px)', flexWrap: 'wrap', justifyContent: 'center' }}>
        {marketIds.map((id) => (
          <Link
            key={id}
            href={`/${id}${next}`}
            prefetch={false}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, textDecoration: 'none', color: 'var(--ink)' }}
          >
            <span style={{ fontFamily: 'var(--font-dm-sans)', fontWeight: 300, fontSize: 'clamp(18px, 2vw, 22px)', borderBottom: '1px solid var(--ink)', paddingBottom: 2 }}>
              {choices[id].label}
            </span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--slate)' }}>
              {choices[id].language}
            </span>
          </Link>
        ))}
      </nav>
    </div>
  );
}
