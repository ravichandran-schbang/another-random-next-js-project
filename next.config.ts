import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'd1o3z86ogb84r5.cloudfront.net',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'maps.googleapis.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'cashierattachment.blob.core.windows.net',
        pathname: '/**',
      },
    ],
    // Legacy approach (still works but deprecated)
    // domains: ['d1o3z86ogb84r5.cloudfront.net', ''],
  },
};

export default nextConfig;