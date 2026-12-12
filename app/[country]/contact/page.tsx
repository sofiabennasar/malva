import { isMarket } from "@/lib/markets";
import { pageMetadata } from "@/lib/site";
import { getDictionary } from "@/lib/i18n";
import Contact from "./Contact";

export async function generateMetadata({ params }: PageProps<'/[country]/contact'>) {
  const { country } = await params;
  return isMarket(country) ? pageMetadata(country, "/contact", getDictionary(country).nav.contact) : {};
}

export default function Page() {
  return <Contact />;
}
