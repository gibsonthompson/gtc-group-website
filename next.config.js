/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      // Retired case study pages
      { source: '/results', destination: '/', permanent: true },
      { source: '/results/:path*', destination: '/', permanent: true },
    ]
  },
}

module.exports = nextConfig
