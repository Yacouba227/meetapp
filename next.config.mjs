/** @type {import('next').NextConfig} */
const nextConfig = {
  // 1. Configuration des images (correctement fermée)
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'i.pravatar.cc',
        port: '',
        pathname: '/**',
      },
    ],
  },

  // 2. Options ESLint (à la racine, pas dans images)
  eslint: {
    ignoreDuringBuilds: true,
  },

  // 3. Options TypeScript (à la racine)
  typescript: {
    ignoreBuildErrors: true,
  },
};

export default nextConfig;