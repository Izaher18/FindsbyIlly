import type { MetadataRoute } from "next";
import { absolute } from "@/config/site";
import { categories } from "@/data/categories";
import { collections } from "@/data/collections";
import { getArticles, getProducts } from "@/lib/content";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = (await getProducts()).filter((p) => p.published);
  const guides = getArticles().filter((a) => a.status === "published");
  const paths = [
    "/",
    "/shop",
    "/categories",
    "/collections",
    "/guides",
    "/gift-guides",
    "/about",
    "/contact",
    "/privacy-policy",
    "/terms",
    "/affiliate-disclosure",
    ...categories.map((c) => `/categories/${c.slug}`),
    ...collections.map((c) => `/collections/${c.slug}`),
  ];
  return [
    ...paths.map((path) => ({ url: absolute(path) })),
    ...products.map((p) => ({
      url: absolute(`/products/${p.slug}`),
      images: [p.image, ...p.additionalImages].map(absolute),
    })),
    ...guides.map((a) => ({
      url: absolute(`/guides/${a.slug}`),
      lastModified: a.updated,
      images: [absolute(a.image)],
    })),
  ];
}
