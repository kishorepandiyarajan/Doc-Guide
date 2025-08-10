import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
        port: '',
        pathname: '/**',
      },
    ],
  },
  serverExternalPackages: ['wav'],
  experimental: {
    serverActions: {
      bodySizeLimit: '4.5mb',
      // Allow up to 2 minutes for video generation
      timeout: 120,
    },
  },
};

export default nextConfig;
