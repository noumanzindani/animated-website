# Deploying to Hostinger (Node.js Web App, GitHub auto-deploy)

The live site is https://fastransfs.com, hosted as a **Node.js Web App** on Hostinger's
Business Web Hosting plan. Hostinger pulls the GitHub repository, builds it on its own
servers and runs the Next.js server. Every push to `master` deploys automatically.

## How it is set up

hPanel → **Websites** → **Add website** → **Node.js Web App** → import from GitHub, with
these build settings:

| Setting | Value |
|---|---|
| Repository | `noumanzindani/animated-website` |
| Branch | `master` |
| Framework | Next.js |
| Node.js version | **22.x** (Next.js 16 needs 20.9 or newer) |
| Domain | `fastransfs.com` |
| Environment variable | `SITE_URL` = `https://fastransfs.com` (no trailing slash) |

`SITE_URL` is read **at build time**: it is baked into canonical URLs, language alternates,
share cards, the sitemap and robots.txt. If it is missing, they point at
`https://fastrans.example`. After changing it, redeploy.

SSL comes from Hostinger and is on for both `fastransfs.com` and `www.fastransfs.com`.

## Update the site

1. Work on a branch, run `npm run build` and the tests locally (`npm run test:e2e`).
2. Merge into `master` and push. Hostinger runs `npm install` and `npm run build`, then
   restarts the app. It takes a few minutes. The build log is in hPanel, on the
   website's deployment page; read it there if a deploy fails.
3. Open https://fastransfs.com, `/ar` and `/contact` to check.

## Roll back

Revert the bad commit on `master` and push (`git revert <commit>` then `git push`).
Hostinger deploys the reverted code like any other push. Don't force-push `master`.

## Things specific to this host

- **Process limit during the build.** The shared plan caps how many processes an account
  may run. Turbopack's default runs the Tailwind CSS loader in a pool of child processes,
  which failed there with "node process exited before we could connect to it".
  `next.config.ts` sets `experimental.turbopackPluginRuntimeStrategy: "workerThreads"`
  to run it in threads instead. Keep it.
- **Bot protection.** Hostinger's CDN answers automated browsers (Lighthouse, Playwright,
  headless Chrome) with HTTP 403, so performance audits can't run against the live URL
  from a script. Run Lighthouse against a local production build
  (`npm run build && npm run start`) or use the browser's own DevTools on the live site.
- **Security headers** (HSTS, nosniff, frame protection, referrer and permissions policy,
  a CSP without script rules) are set in `next.config.ts` `headers()`, so they ship with
  the app rather than the host. The CDN adds its own `upgrade-insecure-requests` CSP;
  browsers apply both.
- **Memory.** The server needs roughly 150–300 MB; the plan's limits are shared across
  all sites on the account.

## Known limits

- **The contact form does not send messages yet.** It validates and shows a confirmation,
  but no email or CRM provider is connected (`src/lib/contact-actions.ts`). Connect one
  before relying on it. Its API key will go in the same environment variables panel.
- Every page is still a draft ("To be confirmed" markers), so all pages are `noindex` and
  the sitemap is empty until the facts in `src/data/facts.ts` are filled in.
