import { cache } from "react";
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { products, type Product } from "@/data/products";
import { articleSchema, productSchema } from "./schema";
import { remoteProducts } from "./supabase";
import { amazonDestination, earnsCommission } from "./affiliate";

export const preview = process.env.NODE_ENV === "development" && process.env.PREVIEW_CONTENT !== "false";

function unique(keys: string[], kind: string) {
  if (new Set(keys).size !== keys.length) throw new Error(`Duplicate ${kind} in catalog`);
}

export function publicProducts(input: unknown[]): Product[] {
  return input.flatMap((row) => {
    if (!row || typeof row !== "object" || !("published" in row) || row.published !== true) return [];
    const product = productSchema.parse(row);
    if (!amazonDestination(product)) return [];
    const images = [product.image, ...product.additionalImages, product.pinterestImage].filter(
      (s): s is string => !!s,
    );
    if (
      /^0(?:0[1-9]|[1-3]\d|40)$/.test(product.id) ||
      images.some((s) => /^\/images\/products\/0\d\d\.webp$/i.test(s))
    ) {
      throw new Error(`Replace demo ID or artwork before publishing ${product.slug}`);
    }
    for (const image of images) {
      if (image.startsWith("/") && !fs.existsSync(path.join(process.cwd(), "public", image))) {
        throw new Error(`Missing image for ${product.slug}: ${image}`);
      }
    }
    return [product];
  });
}

export const getProducts = cache(async () => {
  if (preview && process.env.PREVIEW_DEMOS === "true") {
    return (await import("@/data/demo/products")).demoProducts.map((p) =>
      productSchema.parse({ ...p, id: `find-${p.id}` }),
    );
  }
  const live = publicProducts([...products, ...(await remoteProducts())]);
  const drafts = preview
    ? products
        .filter((p) => !live.some((l) => l.id === p.id))
        .map((p) => productSchema.parse({ ...p, published: false, amazonUrl: "" }))
    : [];
  const all = [...live, ...drafts];
  unique(
    all.map((p) => p.slug),
    "product slug",
  );
  unique(
    all.map((p) => p.id),
    "product ID",
  );
  return all.sort((a, b) => b.dateAdded.localeCompare(a.dateAdded));
});

export const hasAffiliateLinks = cache(async () => (await getProducts()).some(earnsCommission));

export const getArticles = cache(() => {
  const folder = path.join(process.cwd(), "src/content/articles");
  const articles = fs
    .readdirSync(folder)
    .filter((f) => f.endsWith(".md"))
    .flatMap((file) => {
      const { data, content } = matter(fs.readFileSync(path.join(folder, file), "utf8"));
      if (!preview && data.status !== "published") return [];
      const meta = articleSchema.parse(data);
      const minutes = Math.max(1, Math.ceil(content.trim().split(/\s+/).length / 220));
      return [{ ...meta, minutes, content }];
    });
  unique(
    articles.map((a) => a.slug),
    "guide slug",
  );
  return articles.sort((a, b) => b.date.localeCompare(a.date));
});

export type Article = ReturnType<typeof getArticles>[number];
export const byCollection = (products: Product[], slug: string) =>
  products.filter((p) => p.collections.includes(slug));
