import { getArticles, getProducts } from "@/lib/content";
import { seo } from "@/lib/seo";
import { Intro, Guides, SectionTitle } from "@/components/editorial";
import { Grid } from "@/components/products/cards";
import Link from "next/link";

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
      {guides.length > 0 && <Guides articles={guides} />}
      <section className="editorial-grid mt-12 border-y border-line py-8">
        <div>
          <h2 className="text-2xl">For a first apartment</h2>
          <p className="my-4 text-sm text-muted">
            A mug filled with their usual coffee beans takes up less space than a matching set. If they
            already have plenty of mugs, bring breakfast on a tray they can keep for keys and mail.
          </p>
          <Link href="/collections/small-apartment" className="text-link">
            Small apartment ideas
          </Link>
        </div>
        <div>
          <h2 className="text-2xl">For a new student</h2>
          <p className="my-4 text-sm text-muted">
            Slip a handwritten note inside a notebook, along with a map of a favorite walk near campus.
            For shared rooms, skip scented candles and bulky décor unless you know the housing rules.
          </p>
          <Link href="/collections/dorm-room" className="text-link">
            Dorm room ideas
          </Link>
        </div>
        <div>
          <h2 className="text-2xl">For a frequent traveler</h2>
          <p className="my-4 text-sm text-muted">
            Choose a small pouch in a color they can spot inside a dark bag. Tuck a favorite snack or a
            printed photo inside. Leave luggage, headphones and other fit-specific gear to them.
          </p>
          <Link href="/collections/smart-travel" className="text-link">
            Travel ideas
          </Link>
        </div>
      </section>
      {gifts.length > 0 && (
        <section className="mt-14">
          <SectionTitle title="Gifts to Consider" href="/categories/gifts" />
          <Grid products={gifts} />
        </section>
      )}
    </div>
  );
}
