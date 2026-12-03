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
        destination: "/",
        permanent: true,
      },
      {
        source: "/company/:path*",
        destination: "/",
        permanent: true,
      },
      {
        source: "/about",
        destination: "/",
        permanent: true,
      },
      {
        source: "/about/:path*",
        destination: "/",
        permanent: true,
      },
      {
        source: "/connect",
        destination: "/contact",
        permanent: true,
      },
      {
        source: "/connect/:path*",
        destination: "/contact",
        permanent: true,
      },
      {
        source: "/media",
        destination: "/builds?category=ai-videos",
        permanent: true,
      },
      {
        source: "/media/:path*",
        destination: "/builds?category=ai-videos",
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
