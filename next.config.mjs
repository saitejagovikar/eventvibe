/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  // Compress output for faster delivery
  compress: true,
  // Remove X-Powered-By header for security
  poweredByHeader: false,
};

export default nextConfig;
