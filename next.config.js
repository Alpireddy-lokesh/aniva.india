/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'ui-avatars.com',
      },
    ],
    // Optimize image loading for instant display
    minimumCacheTTL: 31536000,
  },
  // Optimize for better performance
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
  // Reduce build time and improve runtime performance
  swcMinify: true,
  reactStrictMode: true,
  // Disable ESLint during production build (already checked)
  eslint: {
    ignoreDuringBuilds: false,
  },
};

module.exports = nextConfig;
