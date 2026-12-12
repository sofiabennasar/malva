import { isMarket } from "@/lib/markets";
import { pageMetadata } from "@/lib/site";
import Home from "./Home";

export async function generateMetadata({ params }: PageProps<'/[country]'>) {
  const { country } = await params;
  return isMarket(country) ? pageMetadata(country, "") : {};
}

export default function Page() {
  return <Home />;
}
