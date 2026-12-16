import { categories } from "@/data/categories";
import { seo } from "@/lib/seo";
import { CategoryCard } from "@/components/home";
import { Intro } from "@/components/editorial";

const description = "From desk details to dinnerware, find a corner of the Vault to explore.";
export const metadata = seo("/categories", "Shop by Category", description);
export default function Categories() {
  return (
    <div className="wrap pb-20">
      <Intro title="Shop by Category" description={description} />
      <div className="categories-grid">
        {categories.map((c) => (
          <CategoryCard key={c.slug} category={c} />
        ))}
      </div>
    </div>
  );
}
