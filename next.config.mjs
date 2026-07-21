/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'storage.cdneu.syrve.com',
      },
      {
        protocol: 'https',
        hostname: '16a9564f-f8ec-42ba-a998-3027aa809e50.cdneu.syrve.com',
      },
    ],
  },
};

export default nextConfig;
