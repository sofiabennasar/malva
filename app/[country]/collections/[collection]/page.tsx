import { notFound } from "next/navigation";
import { isMarket, markets, marketIds } from "@/lib/markets";
import { getCollectionsForMarket } from "@/lib/collections";
import { getProductsInCollection } from "@/lib/catalogue";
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

export default async function CollectionPage({ params }: PageProps<'/[country]/collections/[collection]'>) {
  const { country, collection: id } = await params;
  if (!isMarket(country)) notFound();
  const collection = getCollectionsForMarket(country).find((c) => c.id === id);
  if (!collection) notFound();

  return (
    <CollectionGrid
      title={collection.name[markets[country].language]}
      products={getProductsInCollection(collection.id)}
    />
  );
}
