/** @type {import('next').NextConfig} */
const BACKEND_URL = process.env.BACKEND_URL || process.env.NEXT_PUBLIC_API_URL || "http://34.14.168.149";

const nextConfig = {
  reactCompiler: true,
  async rewrites() {
    return [
      {
        source: '/api/products',
        destination: `${BACKEND_URL}/api/products`,
      },
      {
        source: '/api/products/:path*',
        destination: `${BACKEND_URL}/api/products/:path*`,
      },
      {
        source: '/api/customers',
        destination: `${BACKEND_URL}/api/customers`,
      },
      {
        source: '/api/customers/:path*',
        destination: `${BACKEND_URL}/api/customers/:path*`,
      },
      {
        source: '/api/whatsapp',
        destination: `${BACKEND_URL}/api/whatsapp`,
      },
      {
        source: '/api/whatsapp/:path*',
        destination: `${BACKEND_URL}/api/whatsapp/:path*`,
      },
    ];
  },
};

export default nextConfig;
