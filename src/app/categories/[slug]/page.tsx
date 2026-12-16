import { notFound } from "next/navigation";
import { categories, categoryFor, cover } from "@/data/categories";
import { getProducts } from "@/lib/content";
import { Breadcrumbs, seo } from "@/lib/seo";
import { Intro } from "@/components/editorial";
import { Shelf } from "@/components/products/shelf";
import { View } from "@/components/ui/analytics";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => categories.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: Props) {
  const c = categoryFor((await params).slug) ?? notFound();
  return seo(`/categories/${c.slug}`, c.name, c.description, cover(c.slug));
}
export default async function Category({ params }: Props) {
  const c = categoryFor((await params).slug) ?? notFound();
  const items = (await getProducts()).filter((p) => p.category === c.slug);
  return (
    <div className="wrap pb-20">
      <View event="category_visit" id={c.slug} />
      <Breadcrumbs
        items={[
          ["Categories", "/categories"],
          [c.name, `/categories/${c.slug}`],
        ]}
      />
      <Intro title={c.name} description={c.description} />
      <Shelf products={items} category={c.slug} />
    </div>
  );
}
