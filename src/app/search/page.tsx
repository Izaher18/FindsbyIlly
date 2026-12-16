import { getArticles, getProducts } from "@/lib/content";
import { searchIndex } from "@/lib/search";
import { seo } from "@/lib/seo";
import { SearchBox } from "@/components/search";
import { Intro } from "@/components/editorial";

export const metadata = {
  ...seo("/search", "Search", "Search The Find Vault for products, categories and guides."),
  robots: { index: false },
};
export default async function Search() {
  return (
    <div className="wrap pb-20">
      <Intro title="Search the Vault" description="Find products, categories and guides." />
      <SearchBox index={searchIndex(await getProducts(), getArticles())} />
    </div>
  );
}
