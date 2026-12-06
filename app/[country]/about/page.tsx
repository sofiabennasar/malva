import { redirect } from "next/navigation";

export default async function About({ params }: PageProps<'/[country]/about'>) {
  const { country } = await params;
  redirect(`/${country}/thejournal`);
}
