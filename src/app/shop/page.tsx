import { getProducts } from "@/lib/content";
import { seo } from "@/lib/seo";
import { Shelf } from "@/components/products/shelf";
import { Intro } from "@/components/editorial";

const description =
  "Explore our illustrated shopping edit. Open a find for selection tips, or visit Amazon for the exact product photos and options.";
export const metadata = seo("/shop", "Shop All Finds", description);
export default async function Shop() {
  return (
    <div className="wrap pb-20">
      <Intro title="Shop All Finds" description={description} />
      <Shelf products={await getProducts()} all />
    </div>
  );
}
