import Link from "next/link";
import { notFound } from "next/navigation";
import { site, absolute } from "@/config/site";
import { categoryFor } from "@/data/categories";
import { collections } from "@/data/collections";
import { getArticles, getProducts } from "@/lib/content";
import { earnsCommission } from "@/lib/affiliate";
import { Breadcrumbs, JsonLd, seo } from "@/lib/seo";
import { Guides, SectionTitle } from "@/components/editorial";
import { Grid, Amazon } from "@/components/products/cards";
import { Favorite } from "@/components/products/favorites";
import { Gallery } from "@/components/products/gallery";
import { View } from "@/components/ui/analytics";
import { Pin, CopyLink } from "@/components/ui/share";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = async () => (await getProducts()).map(({ slug }) => ({ slug }));
async function findProduct(slug: string) {
  return (await getProducts()).find((p) => p.slug === slug) ?? notFound();
}
export async function generateMetadata({ params }: Props) {
  const p = await findProduct((await params).slug);
  return seo(`/products/${p.slug}`, p.name, p.description, p.image);
}
export default async function Product({ params }: Props) {
  const p = await findProduct((await params).slug);
  const category = categoryFor(p.category)!;
  const path = `/products/${p.slug}`;
  const related = (await getProducts())
    .filter(
      (item) =>
        item.id !== p.id &&
        (item.category === p.category || item.collections.some((slug) => p.collections.includes(slug))),
    )
    .sort((a, b) => Number(b.category === p.category) - Number(a.category === p.category))
    .slice(0, 4);
  const guides = getArticles()
    .filter((a) => a.relatedProducts.includes(p.id) || a.category === p.category)
    .slice(0, 3);
  return (
    <div className="wrap">
      <View event="product_view" id={p.id} />
      <Breadcrumbs
        items={[
          [category.name, `/categories/${category.slug}`],
          [p.name, path],
        ]}
      />
      {p.published && /^[A-Z0-9]{10}$/.test(p.asin) && (
        <JsonLd
          data={{
            "@type": "Product",
            name: p.name,
            description: p.description,
            image: p.illustration ? undefined : [p.image, ...p.additionalImages].map(absolute),
            url: absolute(path),
            category: category.name,
            identifier: { "@type": "PropertyValue", propertyID: "ASIN", value: p.asin },
          }}
        />
      )}
      <div className="detail section">
        <Gallery product={p} />
        <div>
          <Link className="eyebrow" href={`/categories/${p.category}`}>
            {category.name}
          </Link>
          <h1 className="mt-3 mb-5 text-[clamp(2.2rem,3.5vw,4rem)]">{p.name}</h1>
          <p>{p.description}</p>
          <p className="mt-4 text-muted">{p.longDescription}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Amazon product={p} />
            <Favorite name={p.name} id={p.id} full />
          </div>
          {!p.published && <p className="fine-print">Private preview. Purchasing is disabled.</p>}
          {earnsCommission(p) && (
            <p className="fine-print">
              {site.disclosure}{" "}
              <Link href="/affiliate-disclosure" className="underline">
                Learn more
              </Link>
            </p>
          )}
          <div className="my-6 flex flex-wrap gap-6">
            <Pin data={{ ...p, title: p.name, path }} />
            <CopyLink path={path} />
          </div>
          <div className="detail-copy">
            <h2>Key features</h2>
            <ul>
              {p.highlights.map((text) => (
                <li key={text}>{text}</li>
              ))}
            </ul>
            <h2>Best for</h2>
            <p>{p.bestFor}</p>
            <h2>Things to consider</h2>
            <ul>
              {p.considerations.map((text) => (
                <li key={text}>{text}</li>
              ))}
            </ul>
          </div>
          <div className="mt-7 flex flex-wrap gap-4 text-sm underline underline-offset-4">
            {collections
              .filter((c) => p.collections.includes(c.slug))
              .map((c) => (
                <Link key={c.slug} href={`/collections/${c.slug}`}>
                  {c.name}
                </Link>
              ))}
          </div>
        </div>
      </div>
      {related.length > 0 && (
        <section className="section border-t border-line">
          <SectionTitle title="Related Finds" href={`/categories/${p.category}`} />
          <Grid products={related} />
        </section>
      )}
      {guides.length > 0 && (
        <section className="section border-t border-line">
          <SectionTitle title="Further Reading" href="/guides" />
          <Guides articles={guides} />
        </section>
      )}
    </div>
  );
}
