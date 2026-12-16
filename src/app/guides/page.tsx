import { getArticles } from "@/lib/content";
import { seo } from "@/lib/seo";
import { Intro, Guides } from "@/components/editorial";

const description =
  "Practical advice on what to look for, where to save space and when to skip a purchase.";
export const metadata = seo("/guides", "Buying Guides", description, "/images/desk-setups.webp");
export default function BuyingGuides() {
  return (
    <div className="wrap pb-20">
      <Intro title="Buying Guides" description={description} />
      <Guides articles={getArticles()} />
    </div>
  );
}
