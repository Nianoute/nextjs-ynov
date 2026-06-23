import { Button } from "@/composants/ui/Button";
import Title from "@/composants/ui/Title";
import Website from "@/composants/ui/Website";
import { WebsiteType } from "@/types/website";

type WebsitesPageType = {
  websites: WebsiteType[];
};
export default async function WebsitesPage() {
  const websites: WebsiteType[] = await fetch(
    "http://localhost:3000/websites.json",
  ).then((res) => res.json());
  return (
    <main className="px-6 py-12">
      <Title tag="h1" topLine="Découvrez de nouveaux">
        Sites web
      </Title>
      <div className="grid md:grid-cols-4 gap-x-4 gap-y-8 pt-12">
        {websites.map((w, i) => (
          <Website key={`website-${i}`} website={w} />
        ))}
      </div>
    </main>
  );
}
