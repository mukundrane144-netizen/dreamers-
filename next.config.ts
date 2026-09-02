import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: false,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "logo.clearbit.com",
      },
    ],
  },

  trailingSlash: true,

  transpilePackages: ["three", "@react-three/fiber", "@react-three/drei"],
};

export default nextConfig;
