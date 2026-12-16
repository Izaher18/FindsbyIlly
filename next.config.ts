import type { NextConfig } from "next";

const storage = process.env.SUPABASE_URL;
const productionDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const config: NextConfig = {
  env: {
    NEXT_PUBLIC_SITE_URL:
      process.env.NEXT_PUBLIC_SITE_URL ||
      (productionDomain ? `https://${productionDomain}` : "http://localhost:3000"),
    NEXT_PUBLIC_NOINDEX:
      process.env.VERCEL_ENV === "preview" ? "true" : process.env.NEXT_PUBLIC_NOINDEX || "false",
  },
  turbopack: { root: process.cwd() },
  outputFileTracingRoot: process.cwd(),
  devIndicators: false,
  poweredByHeader: false,
  images: {
    remotePatterns: storage ? [new URL("/storage/v1/object/public/product-images/**", storage)] : [],
    qualities: [75, 85, 90],
  },
};
export default config;
