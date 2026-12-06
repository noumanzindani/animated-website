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
    // Run the Tailwind loader in worker threads, not a pool of child processes.
    // Hostinger's build servers cap processes, and the child process exited
    // before Turbopack could connect ("node process exited before we could
    // connect to it"), failing the build on globals.css.
    turbopackPluginRuntimeStrategy: "workerThreads",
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
