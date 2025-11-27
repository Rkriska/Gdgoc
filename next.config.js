/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ["bukuacak-9bdcb4ef2605.herokuapp.com", "gpu.id"],
  },
  env: {
    CUSTOM_KEY: process.env.CUSTOM_KEY,
  },
  swcMinify: true,
};

module.exports = nextConfig;
