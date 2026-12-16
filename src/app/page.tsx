import Image from "next/image";
import { site } from "@/config/site";
import { seo, JsonLd } from "@/lib/seo";
import { getArticles, getProducts } from "@/lib/content";
import { Hero, CategoryRail } from "@/components/home";
import { Grid } from "@/components/products/cards";
import { CollectionGrid, Guides, SectionTitle } from "@/components/editorial";
import { PinterestLink } from "@/components/layout/footer";

export const metadata = seo("/", `${site.name} — ${site.tagline}`, site.description);

export default async function Home() {
  const products = await getProducts();
  const guides = getArticles().slice(0, 3);
  const featured = products.filter((p) => p.featured).slice(0, 8);
  const look = site.heroFinds.flatMap((point) => {
    const p = products.find((p) => p.id === point.id);
    return p ? [{ ...point, name: p.name, image: p.image, slug: p.slug }] : [];
  });
  return (
    <>
      <JsonLd
        data={{ "@type": "WebSite", name: site.name, url: site.url, description: site.description }}
      />
      <Hero items={look} />
      <CategoryRail />
      {featured.length > 0 && (
        <section className="wrap section">
          <SectionTitle title="Featured Finds" href="/shop" label="Shop all" />
          <Grid products={featured} />
        </section>
      )}
      <section className="band">
        <div className="wrap section">
          <SectionTitle title="Curated Collections" href="/collections" />
          <CollectionGrid />
        </div>
      </section>
      {guides.length > 0 && (
        <section className="wrap section">
          <SectionTitle title="Latest Buying Guides" href="/guides" />
          <Guides articles={guides} />
        </section>
      )}
      <section className="pin-promo">
        <Image
          src="/images/bedroom.webp"
          width={420}
          height={360}
          alt="Soft linen and a sage blanket on a bed"
        />
        <div>
          <div className="eyebrow mb-4">The Find Vault on Pinterest</div>
          <h2>Save a little inspiration.</h2>
          <p className="my-5">
            {site.socials.pinterest
              ? "Follow along for new finds, room ideas and gift guides."
              : "Keep the everyday edit close by on your next Pinterest board."}
          </p>
          <PinterestLink />
        </div>
        <Image
          src="/images/kitchen-dining.webp"
          width={420}
          height={360}
          alt="Natural wood boards and stoneware on a kitchen counter"
        />
      </section>
    </>
  );
}
