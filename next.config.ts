import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Use static export for Cloudflare Workers/Pages (NEXT_EXPORT=true), standalone for Docker/Render
  output: process.env.NEXT_EXPORT === "true" ? "export" : "standalone",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
