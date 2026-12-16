import { getProducts } from "@/lib/content";
import { seo } from "@/lib/seo";
import { Saved } from "@/components/products/catalog";
import { Intro } from "@/components/editorial";

export const metadata = {
  ...seo("/saved", "Saved Finds", "Revisit products saved on this device."),
  robots: { index: false },
};
export default async function SavedPage() {
  return (
    <div className="wrap pb-20">
      <Intro
        title="Saved Finds"
        description="Your favorites live in this browser. Tap a heart again to remove a find."
      />
      <Saved products={await getProducts()} />
    </div>
  );
}
