import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  async redirects() {
    return [
      {
        source: "/projects",
        destination: "/builds",
        permanent: true,
      },
      {
        source: "/projects/:path((?!.*\\.).*)",
        destination: "/builds",
        permanent: true,
      },
      {
        source: "/our-work",
        destination: "/builds",
        permanent: true,
      },
      {
        source: "/our-work/:path*",
        destination: "/builds",
        permanent: true,
      },
      {
        source: "/company",
        destination: "/about",
        permanent: true,
      },
      {
        source: "/company/:path*",
        destination: "/about",
        permanent: true,
      },
      {
        source: "/connect",
        destination: "/media",
        permanent: true,
      },
      {
        source: "/connect/:path*",
        destination: "/media",
        permanent: true,
      },
    ];
  },
  experimental: {
    agentUpgrade: "security",
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
