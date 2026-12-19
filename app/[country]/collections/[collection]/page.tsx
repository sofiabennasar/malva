import { notFound } from "next/navigation";
import { isMarket, markets, marketIds } from "@/lib/markets";
import { pageMetadata } from "@/lib/site";
import { getCollectionsForMarket } from "@/lib/collections";
import { getProductsInCollection, localizeProduct } from "@/lib/catalogue";
import CollectionGrid from "./CollectionGrid";

// Rugs, Throws, Chaguar and any later collection. A collection exists in a
// country only if it is offered there and has products; otherwise 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return marketIds.flatMap((country) =>
    getCollectionsForMarket(country)
      .filter((c) => c.id !== 'initialedition')
      .map((c) => ({ country, collection: c.id })),
  );
}

// Countries whose site shows this collection.
function shownIn(id: string) {
  return marketIds.filter((m) => getCollectionsForMarket(m).some((c) => c.id === id));
}

export async function generateMetadata({ params }: PageProps<'/[country]/collections/[collection]'>) {
  const { country, collection: id } = await params;
  if (!isMarket(country)) return {};
  const collection = getCollectionsForMarket(country).find((c) => c.id === id);
  if (!collection) return {};
  return pageMetadata(country, `/collections/${id}`, collection.name[markets[country].language], shownIn(id));
}

export default async function CollectionPage({ params }: PageProps<'/[country]/collections/[collection]'>) {
  const { country, collection: id } = await params;
  if (!isMarket(country)) notFound();
  const collection = getCollectionsForMarket(country).find((c) => c.id === id);
  if (!collection) notFound();
  const language = markets[country].language;

  return (
    <CollectionGrid
      title={collection.name[language]}
      tileAspect={'tileAspect' in collection ? collection.tileAspect : undefined}
      intro={'intro' in collection ? collection.intro[language] : undefined}
      products={getProductsInCollection(collection.id).map((p) => localizeProduct(p, language))}
    />
  );
}
