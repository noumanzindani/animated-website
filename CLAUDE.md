# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

- `npm run dev`: dev server at http://localhost:3000 (Turbopack)
- `npm run build`: production build. It also type-checks and validates Cache Components rules.
- `npm run start`: serve the production build
- `npm run lint`: ESLint 9 flat config (`eslint.config.mjs`, extends `eslint-config-next` core-web-vitals and typescript)
- `npx tsc --noEmit`: type-check only

- `npm run test:e2e`: production build, then the Playwright suite in `tests/` (chrome, webkit, firefox, phone-chrome, phone-webkit). Run one test with `npx playwright test tests/menu.spec.ts --project=phone-webkit` against an already-running `npm run start`. The first time on a machine, run `npx playwright install webkit firefox`.

Tests run against the production build on purpose: dev Strict Mode double-runs effects, which changes motion timing. Run the suite after any change to motion, scroll or layout code.

## Stack

Marketing site for **Fastrans**, a money-transfer app. Next.js 16.4 (App Router, under `src/app/`), React 19.3, TypeScript (strict), Tailwind CSS v4, GSAP 3.15 (with `@gsap/react`, ScrollTrigger and SplitText), Lenis, React Hook Form + Zod, and Lucide. Path alias `@/*` maps to `src/*`.

## Architecture

- **Content is static TS data** in `src/data/` (`services`, `projects`, `insights`, `company`, `images`, `navigation`), typed by `src/types`. Collections export `getX(slug)` lookups. Route names follow the original site map, but their labels are Fastrans-specific: `/services` is "Product" and `/projects` is "Stories".
- **Routes:** `/`, `/about`, `/contact`, `/privacy-policy`, and index plus `[slug]` pages for `services`, `projects` and `insights`. Slug pages use `generateStaticParams` from the data files. With Cache Components on, `dynamicParams` is unavailable, so unknown slugs go through `notFound()`.
- **Slug pages read `params` inside `<Suspense>`** (sync page component → async `*Detail` child). That keeps the App Shell URL-independent for `partialPrefetching`. One consequence: an unknown slug renders the 404 UI with `noindex` but returns HTTP 200, because streaming has already started.
- **Home page** (`src/app/page.tsx`) composes `src/components/sections/*`. Inner pages wrap content in `components/ui/PageShell`.
- **Smooth scroll:** `<SmoothScroll />` in the root layout renders nothing. It creates one Lenis instance (stored in `src/lib/scroll.ts`), driven by `gsap.ticker` and feeding `ScrollTrigger.update`. Native scroll is preserved (no transformed wrapper), so `fixed`, `sticky` and pinning work normally. It's skipped under reduced motion, and touch keeps native scroll. On route change it resets scroll and calls `ScrollTrigger.refresh()`. Use `resetScroll()` and `lockScroll()` from `@/lib/scroll`, not `window.scrollTo`.
- **Page transitions:** `src/app/template.tsx` wraps pages in `PageTransition`, a React `<ViewTransition enter="page-enter" exit="page-exit">`. The keyframes are CSS in `globals.css`. The nav has `viewTransitionName: site-header` so it stays anchored. Enter and exit only fire in per-navigation boundaries (template or page), never in a layout.
- **Cache Components keeps visited routes mounted but hidden** (React `<Activity>`). The DOM can contain hidden copies of earlier pages, so scope selectors to a ref, never `document`. Hidden Activities run effect cleanup, which reverts GSAP contexts.

## Design system

The build plan, phase log and decisions are in `docs/PLAN.md`. Read it before starting a phase. Brand: **Fastrans** (always spelled R-A-N-S; the supplied logo image reading "FASTARNS" was a typo). Palette: Midnight Navy, Premium Teal and Growth Lime, in premium editorial layouts. The logo lives in `components/ui/Logo.tsx` (`Emblem` is traced SVG: the top bar uses `currentColor`, teal and lime are fixed. `Wordmark` is set in type). The favicon is `src/app/icon.svg`.

- Tokens are in `src/app/globals.css` `@theme`. Use semantic colour utilities (`bg-background`, `text-foreground`, `text-subtle`, `text-accent`, `border-line`). Dark sections opt in with `data-theme="dark"`. Don't use `dark:` variants or raw zinc colours.
- Teal (2.15:1) and Lime (1.35:1) fail as text on light backgrounds. On light, use `text-accent` (maps to `teal-ink`, 5.3:1). Lime is for navy surfaces and decoration only. Form controls use `border-subtle`, not `border-line` (WCAG 1.4.11).
- Type: `font-display` (Sora, 600, no italic; emphasis inside headlines is colour-only via `<em className="text-accent">`) with `text-display-{xl,lg,md,sm}`, and body `font-sans` (Inter Tight) with `text-lead` and `text-eyebrow`. Spacing: `px-gutter`, `py-section`, `max-w-site`.
- `/styleguide` is a dev-only token reference plus a "motion lab" that exercises each animation primitive (404 in production).
- **Content rules:** everything in `src/data` is sample content with `isSample: true`, and sample stats, quotes and stories must render `<SampleBadge>`. Never add real-sounding fees, exchange rates, transfer times, supported countries, licences or regulators.
- Images in `public/images` are CC0 960px previews (see `CREDITS.md`). Use them at about half the viewport width or less, through the typed `images` map in `src/data/images.ts`.

## Animation conventions

- Import GSAP only from `@/lib/gsap`, which registers ScrollTrigger, SplitText and useGSAP once. Never import from `"gsap"` directly. Only client components may import it.
- Use `useGsap(callback, scopeRef, { desktopOnly })` from `@/hooks/useGsap`. It wraps `useGSAP` plus `gsap.matchMedia`: auto-cleanup, and nothing runs under `prefers-reduced-motion`. Animate with `gsap.from(...)`, so the natural (server-rendered) state is the visible one. Nothing is hidden by CSS ahead of JS. Above-the-fold entrances are gated on the intro (see below), not on CSS pre-hiding.
- Primitives in `src/components/animations/`: `TextReveal` (`split="lines|words|chars"`, masked), `Reveal` (fade and rise, `stagger` over `[data-reveal-item]` descendants), `ImageReveal` (clip-path wipe, wraps a server `<Image>`), `Parallax` (desktop only), `CountUp` (server renders the final value), `MagneticButton` (wraps any button or link, fine pointer only), `ScrubText` (words brighten on scroll), `HorizontalGallery` (desktop pin plus sideways track; items `data-gallery-item`), `FocusList` (items `data-focus-item` brighten mid-screen, desktop), `Cursor` (follower; label via `data-cursor="View"`). They take server-rendered children, so keep sections as server components.
- **Anything that starts hidden must pass `{ entrance: true }` to `useGsap`.** That gates it on the intro and never flashes server HTML that is already on screen (see `src/hooks/useGsap.ts`).
- **Accessibility of text motion:** split with SplitText's default `aria` only on headings (`TextReveal` does this automatically). Put `aria-labelledby` ids on the heading element (`SectionHeading id`), not on an inner span. Fade content with `opacity`, never `autoAlpha` or `visibility`, so it stays in the accessibility tree.
- Reuse the easing, duration, stagger and trigger tokens in `@/lib/animations`.
- Anything that creates animations *later* (signal callbacks, event handlers, timeouts) must be wrapped in the `contextSafe` that `useGsap` passes, or it won't be reverted on unmount or Activity hide.
- **First-load intro** (`src/lib/intro.ts`): an inline `<head>` script sets `html[data-intro="play"]` before paint (JS on, no reduced motion, first visit this session). Otherwise the preloader stays `display:none`. Components that should enter after it use `introPlaying()` and `onIntroReveal(cb)`. A hydrated component must **not** replay an entrance on the document's first paint when no intro ran, because the server HTML is already visible. See `HeroMotion` (`useSyncExternalStore` hydration check plus `hasNavigated()`).
- `lockScroll()` returns a release function and is reference counted. Always call the release in cleanup.
- `useGsap` options: `desktopOnly`, `media` (an extra media condition, e.g. `TALL_ENOUGH_TO_PIN` for pinned frames) and `entrance`. Entrances below the fold are built lazily, one viewport ahead. The callback also receives `firstPaint`, `mediaChange` and `disposing()`. Never act on `window.scrollY` during a client-navigation mount: it is transient until the route's scroll reset. Size pinned or sticky frames by viewport **height** too (`svh`), and validate at real browser heights (about 650–800px on laptops), not just 900.
- Don't size headings with `ch` units: `ch` changes when the web font replaces its fallback, which re-wraps and shifts layout (CLS). Use explicit lines or rem/vw.
- The skip link is `components/layout/SkipLink` (focuses the visible `main#main`). Every page's `main` needs `id="main" tabIndex={-1}`.
- **Metadata:** pages use `pageMetadata({ title, description, path })` from `@/lib/metadata`. It sets the canonical URL, Open Graph and Twitter fields, and the share image. Don't hand-write `openGraph` objects: a page's `openGraph` replaces the layout's and drops the file-based image. The origin is `SITE_URL` (`@/lib/constants`, from env). New routes also go in `src/app/sitemap.ts` and `tests/helpers.ts` `ROUTES`. The share image (`app/opengraph-image.tsx`) and `/logo.png` are rendered at build. Their fonts load at module scope, because reading files inside the handler makes the route dynamic under Cache Components.
- The contact form must keep working without JS: server-render defaults (`defaultChecked`) and refill from the action's returned `values`.
- Anything that adds layout above the visible area after hydration (pin spacers) must compensate the scroll position. See `HorizontalGallery`. Call `lenis.resize()` before `lenis.scrollTo` past the old limit.
- The reduced-motion CSS sets transitions to `0s`, not `0.01ms`, so script-shown elements are focusable in the same frame. Under reduced motion, toggle overlays directly instead of playing zero-length timelines.

## Things that differ from older Next.js / Tailwind setups

- **Read the bundled docs first.** Per `AGENTS.md`, APIs differ from training data. The version-matched docs are in `node_modules/next/dist/docs/` (`01-app/` covers the App Router). Check them before using any Next.js API.
- **`cacheComponents: true`** is set in `next.config.ts`. Caching is opt-in through `'use cache'`. Uncached dynamic data (cookies, headers, searchParams, fetches) must sit behind `<Suspense>`, or the build/dev overlay reports errors. See `01-app/01-getting-started/08-caching.md` and `02-guides/migrating-to-cache-components.md`.
- **`partialPrefetching: true`**: `<Link>` prefetches a per-route static "App Shell". Keep URL-dependent data (params, searchParams) inside Suspense. See `02-guides/adopting-partial-prefetching.md`.
- **`experimental.agentFeedback: true`**: `next dev` rewrites the managed block in `AGENTS.md` and restores it if removed. Don't strip it from diffs. Commit it with your work.
- **Tailwind v4 is wired through Turbopack, not PostCSS.** There is no `postcss.config` or `tailwind.config`. `next.config.ts` runs every `*.css` file through the `@tailwindcss/turbopack` loader. Theme tokens are defined in CSS in `src/app/globals.css` (`@import "tailwindcss"` plus `@theme inline`). Add design tokens there, not in a JS config.
- Layouts use the global `LayoutProps<"/">` / `PageProps` route-typed helpers (generated into `.next/types`) instead of hand-written prop types.
- Fonts are Sora (display) and Inter Tight (body) via `next/font/google`, exposed as `--font-sora` and `--font-inter-tight` and mapped to `font-display` and `font-sans` in `@theme`.
