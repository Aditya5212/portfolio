import type { NextConfig } from "next";

const isStaticExport =
  process.env.NEXT_EXPORT === "true" ||
  process.env.WORKERS_CI === "1" ||
  process.env.CF_PAGES === "1";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Static export on Cloudflare Workers/Pages; standalone server for Docker/Render
  output: isStaticExport ? "export" : "standalone",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
