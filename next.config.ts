/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['static.ghost.org', 'localhost'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'static.ghost.org',
        port: '',
        pathname: '/**'
      },
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '2368',
        pathname: '/**'
      }
    ]
  }
};

export default nextConfig;
