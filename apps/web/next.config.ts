import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@tntt/core", "@tntt/video", "@tntt/db", "@tntt/ui"],
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "i.ytimg.com",
      },
    ],
  },
};

export default nextConfig;
