import Link from "next/link";
import { notFound } from "next/navigation";
import SiteHeader from "@/app/components/SiteHeader";
import SiteFooter from "@/app/components/SiteFooter";
import { isMarket, markets } from "@/lib/markets";
import { getCollectionsForMarket } from "@/lib/collections";
import { getDictionary } from "@/lib/i18n";
import { pageMetadata } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<'/[country]/collections'>) {
  const { country } = await params;
  return isMarket(country) ? pageMetadata(country, "/collections", getDictionary(country).nav.collections) : {};
}

// Lists the country's collections: a cover image and name for each, linking
// to the collection. Collections without products are left out.
export default async function CollectionsPage({ params }: PageProps<'/[country]/collections'>) {
  const { country } = await params;
  if (!isMarket(country)) notFound();
  const language = markets[country].language;
  const collections = getCollectionsForMarket(country);
  const t = getDictionary(country);

  return (
    <div style={{ background: '#ffffff', minHeight: '100vh' }}>
      <style>{`
        .collections-intro { padding: 60px 60px; margin-top: 50px; }
        .collections-grid { padding: 40px 60px; }
        .collections-grid-inner { display: flex; flex-wrap: wrap; gap: 40px 20px; max-width: 1400px; margin: 0 auto; }
        .collection-tile { width: 330px; text-decoration: none; color: var(--ink); display: flex; flex-direction: column; gap: 16px; }
        .collection-tile-image { width: 100%; height: 428px; overflow: hidden; background: #ddd; }
        .collection-tile-image img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform 0.6s ease; }
        .collection-tile:hover .collection-tile-image img { transform: scale(1.03); }
        .collection-tile-name { font-family: var(--font-archivo); font-size: 18px; font-weight: 400; letter-spacing: 0.02em; line-height: 1; }
        @media (max-width: 767px) {
          .collections-intro { padding: 20px 16px; margin-top: 100px; text-align: center; }
          .collections-intro h1 { font-size: 32px !important; }
          .collections-grid { padding: 20px 16px; gap: 32px; }
          .collection-tile { width: 100%; text-align: center; }
          .collection-tile-image { height: auto; aspect-ratio: 330 / 428; }
        }
      `}</style>

      <SiteHeader />

      <section className="collections-intro">
        <div style={{ maxWidth: 1400, margin: '0 auto' }}>
          <h1 style={{ fontFamily: 'var(--font-dm-sans)', fontSize: 40, fontWeight: 300, color: 'var(--ink)', lineHeight: 1.2, margin: 0, letterSpacing: '0.02em' }}>
            {t.collections.title}
          </h1>
        </div>
      </section>

      <section className="collections-grid">
        <div className="collections-grid-inner">
        {collections.map((c) => (
          <Link key={c.id} href={`/${country}/collections/${c.id}`} className="collection-tile">
            <div className="collection-tile-image">
              {c.cover && <img src={c.cover} alt={c.name[language]} />}
            </div>
            <span className="collection-tile-name">{c.name[language]}</span>
          </Link>
        ))}
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
