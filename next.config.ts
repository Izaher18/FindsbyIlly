import type { NextConfig } from "next";

const storage = process.env.SUPABASE_URL;
const config: NextConfig = {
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
