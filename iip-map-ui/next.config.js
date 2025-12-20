/** @type {import('next').NextConfig} */
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
})

const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: "https",
        hostname: "placehold.co",
      },
      {
        protocol: 'https',
        hostname: 'upload.wikimedia.org',
      },
      {
        protocol: 'https',
        hostname: 'api.iipvietnam.vn',
      },
      {
        protocol: 'http',
        hostname: 'api.iipvietnam.vn',
      },
      {
        protocol: 'https',
        hostname: 'localhost',
        port: '44304',
      },
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '44304',
      },
    ],
  },
}

module.exports = withBundleAnalyzer(nextConfig)