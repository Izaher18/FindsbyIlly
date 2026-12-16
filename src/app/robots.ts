import type { MetadataRoute } from "next";
import { absolute, site } from "@/config/site";

export default function robots(): MetadataRoute.Robots {
  return site.indexable
    ? { rules: { userAgent: "*", allow: "/" }, sitemap: absolute("/sitemap.xml") }
    : { rules: { userAgent: "*", disallow: "/" } };
}
