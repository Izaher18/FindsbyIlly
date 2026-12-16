import type { Product } from "@/data/products";

// Validate destinations only. Never rebuild or append a tracking ID to the link.
export function isAmazonLink(input: string) {
  if (!URL.canParse(input) || /[\s\\]/.test(input)) return false;
  const url = new URL(input);
  if (url.protocol !== "https:" || url.username || url.password || url.port) return false;
  if (url.hostname === "amzn.to" || url.hostname === "a.co") {
    return /^\/(?:d\/)?[\w-]+\/?$/.test(url.pathname);
  }
  return (
    /^(?:www\.)?amazon\.(?:com|ca|com\.au|co\.uk|de|fr|it|es|in|co\.jp|com\.mx|com\.br|nl|sg|ae|sa|pl|se|com\.tr|com\.be|ie)$/.test(
      url.hostname,
    ) &&
    url.pathname.length > 1 &&
    Boolean(url.searchParams.get("tag")?.trim())
  );
}

type LinkFields = Pick<Product, "published" | "asin" | "listingUrl" | "amazonUrl">;

// Ordinary listings must be clean Amazon US item URLs for the exact sourced variant.
// No redirectors, search results, campaign parameters or unknown tracking IDs.
export function isPublicListing(input: string, asin: string) {
  if (!/^[A-Z0-9]{10}$/.test(asin)) return false;
  const match = /^https:\/\/www\.amazon\.com\/(?:[\w-]+\/)?(?:dp|gp\/product)\/([A-Z0-9]{10})\/?$/.exec(
    input,
  );
  return match?.[1] === asin;
}

export function amazonDestination(product: LinkFields) {
  if (!product.published) return null;
  const { amazonUrl, listingUrl, asin } = product;
  if (amazonUrl && isAmazonLink(amazonUrl)) {
    return { href: amazonUrl, affiliate: true };
  }
  if (listingUrl && isPublicListing(listingUrl, asin)) {
    return { href: listingUrl, affiliate: false };
  }
  return null;
}

export const earnsCommission = (product: LinkFields) => amazonDestination(product)?.affiliate === true;
