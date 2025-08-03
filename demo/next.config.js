/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  transpilePackages: ["../src"],
  webpack: (config) => {
    // Handle TypeScript files outside of the demo directory
    config.resolve.extensions = [
      ".ts",
      ".tsx",
      ".js",
      ".jsx",
      ...config.resolve.extensions,
    ];
    return config;
  },
};

module.exports = nextConfig;
