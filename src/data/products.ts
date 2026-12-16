import type { z } from "zod";
import type { productSchema } from "@/lib/schema";
import { isPublicListing } from "@/lib/affiliate";
import { home } from "./catalog/home";
import { tech } from "./catalog/tech";
import { travel } from "./catalog/travel";
import { campus } from "./catalog/campus";
import { gifts } from "./catalog/gifts";
import { placement } from "./catalog/placement";
import { pinLines } from "./catalog/pins";
import type { Find } from "./catalog/types";

export type Product = z.infer<typeof productSchema>;

// Keep the indexed source URL with each entry. Only manually supplied affiliate links
// go in amazonUrl; an ASIN alone never opts an item into the Associates program.
export const launchFinds: Find[] = [...home, ...tech, ...travel, ...campus, ...gifts];

function toProduct({
  slot,
  source,
  image,
  amazonUrl = "",
  published = true,
  ...details
}: Find): Product {
  if (!placement[slot] || !isPublicListing(source, details.asin)) {
    throw new Error(`Check catalog position and Amazon source for ${details.name}`);
  }
  const [slug, category, collections, featured = false] = placement[slot];
  return {
    ...details,
    id: `find-${slot}`,
    slug,
    category,
    collections,
    featured,
    published,
    image: image || `/images/illustrations/${slug}.webp`,
    illustration: !image,
    ...(!image &&
      pinLines[slot] && {
        pinterestImage: `/images/pins/${slug}.jpg`,
        pinterestTitle: pinLines[slot].join(" "),
        pinterestDescription: `${details.name}: ${details.description} Editorial illustration.`,
      }),
    additionalImages: [],
    dateAdded: "2026-12-15",
    listingUrl: `https://www.amazon.com/dp/${details.asin}`,
    amazonUrl,
  };
}

// New entries can be added directly after the launch catalog; see README.md.
export const products: Product[] = [...launchFinds.map(toProduct)];
