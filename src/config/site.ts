const url = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const site = {
  name: "The Find Vault",
  tagline: "Discover Things Worth Buying.",
  description: "Thoughtfully curated finds for your home, your lifestyle, and everything in between.",
  url: new URL(url).origin,
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@thefindvault.com",
  trackingId: process.env.NEXT_PUBLIC_AMAZON_ASSOCIATES_ID || "",
  disclosure: "As an Amazon Associate I earn from qualifying purchases.",
  independentNotice: "Our Amazon links are not affiliate links. We earn no commission on purchases.",
  socials: { pinterest: process.env.NEXT_PUBLIC_PINTEREST_URL || "" },
  pinterestVerification: process.env.NEXT_PUBLIC_PINTEREST_VERIFICATION,
  googleVerification: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION,
  analytics: { googleId: process.env.NEXT_PUBLIC_GA_ID || "" },
  // Product IDs and percentage coordinates on the original 16:9 hero image.
  heroFinds: [
    { id: "find-005", x: 76, y: 43 },
    { id: "find-034", x: 55, y: 51 },
    { id: "find-009", x: 65, y: 72 },
    { id: "find-014", x: 80, y: 73 },
  ],
  indexable:
    process.env.NODE_ENV === "production" &&
    url.startsWith("https://") &&
    process.env.NEXT_PUBLIC_NOINDEX !== "true",
};

export const absolute = (path: string) => new URL(path, site.url).href;
