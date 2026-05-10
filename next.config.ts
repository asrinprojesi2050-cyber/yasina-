
import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  // TypeScript ve ESLint hatalarının build sırasında yoksayılması kaldırıldı.
  // Bu sayede canlı ortamda kod kalitesi ve tip güvenliği garanti altına alınır.
  output: 'standalone',
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'www.isparta.bel.tr',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
