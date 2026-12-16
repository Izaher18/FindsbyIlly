import Link from "next/link";
import { notFound } from "next/navigation";
import { site, absolute } from "@/config/site";
import { categoryFor } from "@/data/categories";
import { getArticles, getProducts } from "@/lib/content";
import { earnsCommission } from "@/lib/affiliate";
import { Breadcrumbs, JsonLd, seo } from "@/lib/seo";
import { ArticleBody } from "@/components/articles/body";
import { Guides, SectionTitle } from "@/components/editorial";
import { Grid } from "@/components/products/cards";
import { Photo } from "@/components/ui/photo";
import { View } from "@/components/ui/analytics";
import { Pin, CopyLink } from "@/components/ui/share";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => getArticles().map(({ slug }) => ({ slug }));
const article = (slug: string) => getArticles().find((a) => a.slug === slug) ?? notFound();
const date = (d: string) =>
  new Date(d).toLocaleDateString("en-US", { dateStyle: "long", timeZone: "UTC" });

export async function generateMetadata({ params }: Props) {
  const a = article((await params).slug);
  return seo(
    `/guides/${a.slug}`,
    a.seoTitle || a.title,
    a.seoDescription || a.description,
    a.image,
    true,
  );
}
export default async function Guide({ params }: Props) {
  const a = article((await params).slug);
  const path = `/guides/${a.slug}`;
  const category = categoryFor(a.category)!;
  const products = await getProducts();
  const embedded = products.filter((p) => a.content.includes(`[[product:${p.id}]]`));
  const related = products.filter((p) => a.relatedProducts.includes(p.id) && !embedded.includes(p));
  const others = getArticles()
    .filter((g) => g.slug !== a.slug)
    .sort((x, y) => {
      const score = (g: typeof a) =>
        a.relatedArticles.includes(g.slug) ? 2 : Number(g.category === a.category);
      return score(y) - score(x);
    })
    .slice(0, 3);
  const pin = {
    path,
    title: a.title,
    image: a.image,
    description: a.description,
    pinterestTitle: a.pinterestTitle,
    pinterestDescription: a.pinterestDescription,
    pinterestImage: a.pinterestImage,
  };
  return (
    <div className="wrap pb-20">
      <View event="article_view" id={a.slug} />
      <Breadcrumbs
        items={[
          [
            a.category === "gifts" ? "Gift Guides" : "Buying Guides",
            a.category === "gifts" ? "/gift-guides" : "/guides",
          ],
          [a.title, path],
        ]}
      />
      <article className="mx-auto max-w-4xl">
        <JsonLd
          data={{
            "@type": "Article",
            headline: a.title,
            description: a.description,
            image: absolute(a.image),
            author: { "@type": a.author === site.name ? "Organization" : "Person", name: a.author },
            publisher: { "@type": "Organization", name: site.name, url: site.url },
            mainEntityOfPage: absolute(path),
            datePublished: a.date,
            dateModified: a.updated,
            articleSection: category.name,
          }}
        />
        <div className="intro">
          <Link className="eyebrow" href={`/categories/${a.category}`}>
            {category.name}
          </Link>
          <h1 className="mt-4">{a.title}</h1>
          <p>{a.description}</p>
          <div className="mt-5 text-sm text-muted">
            {a.status === "draft" && "Draft · "}
            {a.author} · <time dateTime={a.date}>{date(a.date)}</time> · {a.minutes} min read
            {a.updated !== a.date && ` · Updated ${date(a.updated)}`}
          </div>
          <div className="mt-5 flex flex-wrap justify-center gap-6">
            <Pin data={pin} />
            <CopyLink path={path} />
          </div>
          {[...related, ...embedded].some(earnsCommission) && (
            <p className="fine-print">
              {site.disclosure}{" "}
              <Link className="underline" href="/affiliate-disclosure">
                Affiliate disclosure
              </Link>
            </p>
          )}
        </div>
        <Photo
          className="aspect-[1.9]"
          data={pin}
          alt={a.imageAlt || category.alt}
          linked={false}
          priority
          sizes="(max-width:960px) 90vw, 896px"
        />
        <ArticleBody content={a.content} products={embedded} />
      </article>
      {related.length > 0 && (
        <section className="mt-14 border-t border-line pt-12">
          <SectionTitle title="Related Finds" href={`/categories/${a.category}`} />
          <Grid products={related} />
        </section>
      )}
      {others.length > 0 && (
        <section className="mt-14 border-t border-line pt-12">
          <SectionTitle title="More Guides" href="/guides" />
          <Guides articles={others} />
        </section>
      )}
    </div>
  );
}
