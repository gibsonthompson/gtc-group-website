/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      // Retired case study pages
      { source: '/results', destination: '/', permanent: true },
      { source: '/results/:path*', destination: '/', permanent: true },
      // Author profile moved to the team profile page
      { source: '/author/jacob-brewer', destination: '/team/jacob-brewer', permanent: true },
    ]
  },
}

module.exports = nextConfig
