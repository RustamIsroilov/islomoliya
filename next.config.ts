import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  output: 'standalone',
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: '*.supabase.co', pathname: '/storage/v1/object/public/**' },
      { protocol: 'https', hostname: 'ipakyulibank.uz' },
      { protocol: 'https', hostname: 'agrobank.uz' },
      { protocol: 'https', hostname: 'hamkorbank.uz' },
    ],
  },
  async headers() {
    return [
      {
        source: '/api/v1/:path*',
        headers: [
          { key: 'Access-Control-Allow-Origin', value: '*' },
          { key: 'Access-Control-Allow-Methods', value: 'GET, OPTIONS' },
          { key: 'Access-Control-Allow-Headers', value: 'x-api-key, Content-Type' },
        ],
      },
    ]
  },
}

export default nextConfig
