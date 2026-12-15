import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // All slide images are pre-sized WebP files in /public, served as-is.
  images: { unoptimized: true },
};

export default nextConfig;
