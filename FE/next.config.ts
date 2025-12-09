import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "d14s8phoypchnb.cloudfront.net",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
