import { z } from "zod";
import { categoryFor } from "@/data/categories";
import { collections } from "@/data/collections";

const text = z.string().trim().min(1);
const slug = text.regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const image = text.refine((path) => {
  if (/^\/[^/\\]/.test(path)) return true;
  if (!process.env.SUPABASE_URL) return false;
  const prefix = new URL("/storage/v1/object/public/product-images/", process.env.SUPABASE_URL);
  return URL.canParse(path) && new URL(path).href.startsWith(prefix.href);
}, "Use a local image path or an image from your configured storage bucket");

const shared = {
  slug,
  image,
  description: text,
  category: slug.refine(categoryFor, "Unknown category"),
  pinterestTitle: z.string().optional(),
  pinterestDescription: z.string().optional(),
  pinterestImage: image.optional(),
};

export const productSchema = z.object({
  ...shared,
  id: text,
  name: text,
  longDescription: text,
  additionalImages: z.array(image),
  listingUrl: z.string().optional(),
  illustration: z.boolean().optional(),
  amazonUrl: z.string(),
  asin: z.string(),
  tags: z.array(text),
  featured: z.boolean(),
  published: z.boolean(),
  dateAdded: z.iso.date(),
  highlights: z.array(text).min(1),
  considerations: z.array(text).min(1),
  bestFor: text,
  collections: z.array(slug.refine((s) => collections.some((c) => c.slug === s), "Unknown collection")),
});

export const articleSchema = z.object({
  ...shared,
  title: text,
  author: text,
  date: z.iso.date(),
  updated: z.iso.date(),
  seoTitle: text.optional(),
  seoDescription: text.optional(),
  status: z.enum(["published", "draft"]),
  relatedArticles: z.array(slug).default([]),
  relatedProducts: z.array(text).default([]),
  giftGuide: z.boolean().default(false),
  imageAlt: text.optional(),
});
