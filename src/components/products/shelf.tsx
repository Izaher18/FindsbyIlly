import { Suspense } from "react";
import type { Product } from "@/data/products";
import { getArticles } from "@/lib/content";
import { Catalog } from "./catalog";
import { Grid } from "./cards";
import { Guides, SectionTitle } from "../editorial";

export function Shelf({
  products,
  category,
  all = false,
}: {
  products: Product[];
  category?: string;
  all?: boolean;
}) {
  const guides = getArticles()
    .filter(
      (a) => all || a.category === category || products.some((p) => a.relatedProducts.includes(p.id)),
    )
    .slice(0, 3);
  return (
    <>
      <Suspense fallback={<Grid products={products.slice(0, 12)} />}>
        <Catalog products={products} all={all} />
      </Suspense>
      {guides.length > 0 && (
        <section className="mt-16 border-t border-line pt-12">
          <SectionTitle title={all ? "Latest Buying Guides" : "Related Guides"} href="/guides" />
          <Guides articles={guides} />
        </section>
      )}
    </>
  );
}
