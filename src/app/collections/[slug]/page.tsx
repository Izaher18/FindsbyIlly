import { notFound } from "next/navigation";
import { cover } from "@/data/categories";
import { collections } from "@/data/collections";
import { byCollection, getProducts } from "@/lib/content";
import { Breadcrumbs, seo } from "@/lib/seo";
import { Intro } from "@/components/editorial";
import { Shelf } from "@/components/products/shelf";

type Props = { params: Promise<{ slug: string }> };
const collection = (slug: string) => collections.find((c) => c.slug === slug) ?? notFound();
export const dynamicParams = false;
export const generateStaticParams = () => collections.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: Props) {
  const c = collection((await params).slug);
  return seo(`/collections/${c.slug}`, c.name, c.description, cover(c.cover));
}
export default async function Collection({ params }: Props) {
  const c = collection((await params).slug);
  return (
    <div className="wrap pb-20">
      <Breadcrumbs
        items={[
          ["Collections", "/collections"],
          [c.name, `/collections/${c.slug}`],
        ]}
      />
      <Intro kicker="The collection" title={c.name} description={c.description} />
      <Shelf products={byCollection(await getProducts(), c.slug)} />
    </div>
  );
}
