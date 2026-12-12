import { isMarket } from "@/lib/markets";
import { pageMetadata } from "@/lib/site";
import { getDictionary } from "@/lib/i18n";
import Journal from "./Journal";

export async function generateMetadata({ params }: PageProps<'/[country]/thejournal'>) {
  const { country } = await params;
  return isMarket(country) ? pageMetadata(country, "/thejournal", getDictionary(country).nav.theJournal) : {};
}

export default function Page() {
  return <Journal />;
}
