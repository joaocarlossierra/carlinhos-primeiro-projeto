/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        remotePatterns: [
          {
            protocol: 'http',
            hostname: 'spce-facts.com',
            port: '',
            pathname: '/**',
          },
        ],
      }
}

module.exports = nextConfig
