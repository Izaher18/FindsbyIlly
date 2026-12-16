import { categories, categoryFor, cover } from "@/data/categories";
import type { Product } from "@/data/products";
import type { Article } from "./content";

function normalize(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}
export function matches(value: string, query: string) {
  const text = normalize(value);
  return normalize(query)
    .split(" ")
    .every((word) => text.includes(word));
}
const terms = (p: Product) =>
  [p.name, p.asin, p.slug, categoryFor(p.category)?.name, p.description, ...p.tags].join(" ");

export function filterProducts(
  products: Product[],
  query: string,
  tag: string,
  sort: string,
  category: string,
) {
  const result = products.filter(
    (p) =>
      (!tag || p.tags.includes(tag)) &&
      (!category || p.category === category) &&
      matches(terms(p), query),
  );
  return result.sort((a, b) =>
    sort === "az" ? a.name.localeCompare(b.name, "en") : b.dateAdded.localeCompare(a.dateAdded),
  );
}

export function searchIndex(products: Product[], articles: Article[]) {
  return [
    ...categories.map((c) => ({
      name: c.name,
      image: cover(c.slug),
      path: `/categories/${c.slug}`,
      kind: "Category",
      text: `${c.name} ${c.description}`,
    })),
    ...products.map((p) => ({
      name: p.name,
      image: p.image,
      path: `/products/${p.slug}`,
      kind: "Find",
      text: terms(p),
    })),
    ...articles.map((a) => ({
      name: a.title,
      image: a.image,
      path: `/guides/${a.slug}`,
      kind: "Guide",
      text: `${a.title} ${a.description} ${categoryFor(a.category)?.name}`,
    })),
  ];
}
