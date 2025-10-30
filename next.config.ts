import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'd1o3z86ogb84r5.cloudfront.net',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;