/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'altacocina.com.pe',
        pathname: '/wp-content/uploads/**',
      },
    ],
  },
};

export default nextConfig;
