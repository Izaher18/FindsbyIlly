import { getProducts } from "@/lib/content";
import { seo } from "@/lib/seo";
import { Shelf } from "@/components/products/shelf";
import { Intro } from "@/components/editorial";

const description =
  "Browse the latest finds across home, tech, travel, personal style and everyday life.";
export const metadata = seo("/shop", "Shop All Finds", description);
export default async function Shop() {
  return (
    <div className="wrap pb-20">
      <Intro title="Shop All Finds" description={description} />
      <Shelf products={await getProducts()} all />
    </div>
  );
}
