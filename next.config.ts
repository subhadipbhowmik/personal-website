import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  trailingSlash: true,
  // Emit blocking metadata in <head> for every User-Agent so OG tags on dynamic routes never stream into <body>.
  htmlLimitedBots: /.*/,
  experimental: {
    agentFeedback: true,
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "res.cloudinary.com" },
      { protocol: "https", hostname: "i.ibb.co" },
      { protocol: "https", hostname: "dev-to-uploads.s3.amazonaws.com" },
      { protocol: "https", hostname: "github-readme-activity-graph.vercel.app" },
      { protocol: "https", hostname: "media.dev.to" },
      { protocol: "https", hostname: "scaler.com" },
      { protocol: "https", hostname: "coursera.org" },
      { protocol: "https", hostname: "edx.org" },
      { protocol: "https", hostname: "udacity.com" },
      { protocol: "https", hostname: "pluralsight.com" },
      { protocol: "https", hostname: "linkedin.com" },
      { protocol: "https", hostname: "ibm.com" },
    ],
  },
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
