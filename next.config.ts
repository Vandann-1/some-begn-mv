import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  distDir: ".next-site",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
