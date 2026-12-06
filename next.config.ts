import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Self-contained server in .next/standalone (server.js + only the runtime
  // node_modules it needs). Hosting: Hostinger Node.js Web App, see docs/DEPLOY.md.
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
  poweredByHeader: false,
  // Security headers on every response (pages, assets, sitemap, images).
  // No script-src CSP: the intro script and JSON-LD are inline, and a nonce
  // would make every page dynamic. These directives don't restrict scripts.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          // HTTPS only for two years. Not includeSubDomains or preload: those
          // would bind every future subdomain and are hard to undo.
          { key: "Strict-Transport-Security", value: "max-age=63072000" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()",
          },
          {
            key: "Content-Security-Policy",
            value: "frame-ancestors 'self'; base-uri 'self'; form-action 'self'; object-src 'none'",
          },
        ],
      },
    ];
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
