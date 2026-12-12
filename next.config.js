/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: '/projects', destination: '/#projects', permanent: false },
      { source: '/about', destination: '/', permanent: false },
      { source: '/contact', destination: '/#contact', permanent: false },
    ];
  },
};

module.exports = nextConfig;
