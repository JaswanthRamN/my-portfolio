/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [{ source: '/projects', destination: '/#projects', permanent: false }];
  },
};

module.exports = nextConfig;
