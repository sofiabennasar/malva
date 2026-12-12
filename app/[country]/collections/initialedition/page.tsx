import { notFound } from "next/navigation";
import { isMarket, marketIds, markets } from "@/lib/markets";
import { pageMetadata } from "@/lib/site";
import { getCollection, getCollectionsForMarket } from "@/lib/collections";
import InitialEdition from "./InitialEdition";

// Countries whose site shows this collection.
function shownIn(id: string) {
  return marketIds.filter((m) => getCollectionsForMarket(m).some((c) => c.id === id));
}

export async function generateMetadata({ params }: PageProps<'/[country]/collections/initialedition'>) {
  const { country } = await params;
  if (!isMarket(country)) return {};
  const name = getCollection('initialedition')!.name[markets[country].language];
  return pageMetadata(country, "/collections/initialedition", name, shownIn('initialedition'));
}

// Initial Edition keeps its own hand-arranged layout; the other collections
// share the grid in ../[collection].
export default async function InitialEditionPage({ params }: PageProps<'/[country]/collections/initialedition'>) {
  const { country } = await params;
  if (!isMarket(country) || !getCollectionsForMarket(country).some((c) => c.id === 'initialedition')) notFound();
  return <InitialEdition />;
}
