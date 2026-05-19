import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "projectahimsa.lovable.app" },
    ],
  },
};

export default nextConfig;
