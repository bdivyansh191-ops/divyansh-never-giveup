/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['@divyansh/shared'],
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
