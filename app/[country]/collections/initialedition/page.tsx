import { notFound } from "next/navigation";
import { isMarket } from "@/lib/markets";
import { getCollectionsForMarket } from "@/lib/collections";
import InitialEdition from "./InitialEdition";

// Initial Edition keeps its own hand-arranged layout; the other collections
// share the grid in ../[collection].
export default async function InitialEditionPage({ params }: PageProps<'/[country]/collections/initialedition'>) {
  const { country } = await params;
  if (!isMarket(country) || !getCollectionsForMarket(country).some((c) => c.id === 'initialedition')) notFound();
  return <InitialEdition />;
}
