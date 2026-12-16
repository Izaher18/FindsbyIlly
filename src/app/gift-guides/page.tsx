import { getArticles, getProducts } from "@/lib/content";
import { seo } from "@/lib/seo";
import { Intro, Guides, SectionTitle } from "@/components/editorial";
import { Grid } from "@/components/products/cards";

const description =
  "Gift ideas shaped by the people you’re shopping for, the spaces they live in and the little things they do every day.";
export const metadata = seo("/gift-guides", "Gift Guides", description, "/images/gifts.webp");
export default async function GiftGuides() {
  const gifts = (await getProducts())
    .filter((p) => p.category === "gifts" || p.tags.includes("gift"))
    .slice(0, 8);
  const guides = getArticles().filter((a) => a.category === "gifts" || a.giftGuide);
  return (
    <div className="wrap pb-20">
      <Intro title="Gift Guides" description={description} />
      <Guides articles={guides} />
      {gifts.length > 0 && (
        <section className="mt-14">
          <SectionTitle title="Gifts to Consider" href="/categories/gifts" />
          <Grid products={gifts} />
        </section>
      )}
    </div>
  );
}
