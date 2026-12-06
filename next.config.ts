import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Self-contained server in .next/standalone (server.js + only the runtime
  // node_modules it needs), for cPanel "Setup Node.js App". See docs/DEPLOY.md.
  output: "standalone",
  experimental: {
    agentFeedback: true,
    // Two root layouts (English, Arabic) and no app/layout.tsx: unmatched URLs
    // need a 404 that renders its own document (app/global-not-found.tsx).
    globalNotFound: true,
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
