import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    unoptimized: true,
    // For Next.js 13+ (recommended)
    remotePatterns: [
      {
        protocol: 'http',
        hostname: 'd1o3z86ogb84r5.cloudfront.net',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'd1o3z86ogb84r5.cloudfront.net',
        port: '',
        pathname: '/**',
      },
    ],
    // Legacy approach (still works but deprecated)
    domains: ['d1o3z86ogb84r5.cloudfront.net', 'maps.googleapis.com'],
  },
};

export default nextConfig;
