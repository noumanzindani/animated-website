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
- `npx playwright test -c playwright.unit.config.ts`: only `tests/content.spec.ts` (marker rules, launch states, draft status, image checks). No browser or server, takes seconds. Run it after touching `facts.ts`, page copy or images.

`SITE_URL` (no trailing slash) sets canonical URLs, the sitemap and robots. Without it they use `https://fastrans.example`. The site is live at https://fastransfs.com on a Hostinger Node.js Web App that builds and deploys every push to `master` (`docs/DEPLOY.md`). Security headers are set in `next.config.ts` `headers()`. `docs/ROADMAP.md` lists what's left before launch.

Tests run against the production build on purpose: dev Strict Mode double-runs effects, which changes motion timing. Run the suite after any change to motion, scroll or layout code.

## Stack

Marketing site for **Fastrans**, a money-transfer app. Next.js 16.4 (App Router, under `src/app/`), React 19.3, TypeScript (strict), Tailwind CSS v4, GSAP 3.15 (with `@gsap/react`, ScrollTrigger and SplitText), Lenis, React Hook Form + Zod, and Lucide. Path alias `@/*` maps to `src/*`.

## Architecture

- **Content is split three ways.** Business facts and gates are in `src/data/facts.ts`. Structure is in `src/data/` (`guides`: the Journal's slugs, images and gates; `regions`; `images`; `navigation`; `ar.ts`: Arabic image alts). Page copy is in `src/i18n/dictionaries/{en,ar}/*.ts`, one file per page, loaded with `getPageCopy(locale)` (`src/i18n/pages.ts`). Copy refers to facts through the `rich` template helpers in `src/lib/rich.ts` (`fact`, `confirm`, `choice`, `legal`, `counsel`, `launch`, `a`, `b`). `resolve()` turns them into text or `SlotBadge` markers, and `openSlots()` drives draft status.
- **Routes:** `/`, `/about`, `/how-it-works`, `/where-we-send`, `/faq`, `/contact`, `/privacy-policy`, `/terms`, `/insights` plus `/insights/[slug]` (the guides), and four region pages (`/send-money-to-sudan-from-{usa,uk,canada,europe}`, one template `views/region.tsx`, data `src/data/regions.ts`). Each exists in English (unprefixed) and Arabic (`/ar/...`, same English slugs). `/insights/[slug]` builds its static params from `liveGuides()`: a guide whose `requires` decision is false disappears everywhere. With Cache Components on, `dynamicParams` is unavailable, so unknown slugs go through `notFound()`.
- **Slug pages read `params` inside `<Suspense>`** (sync page component → async `*Detail` child). That keeps the App Shell URL-independent for `partialPrefetching`. One consequence: an unknown slug renders the 404 UI with `noindex` but returns HTTP 200, because streaming has already started.
- **Two root layouts, no `app/layout.tsx`:** `app/(en)/layout.tsx` (lang=en) and `app/ar/layout.tsx` (lang=ar, dir=rtl), both rendering `components/layout/SiteDocument`. Unmatched URLs use `app/global-not-found.tsx` (`experimental.globalNotFound`). Route files are thin wrappers (`<AboutView locale="ar" />`). The page content lives in `src/views/*` and is shared by both languages. A new page needs a view plus a route file in **both** trees.
- **Home page** (`src/views/home.tsx`) composes `src/components/sections/*`, each taking `locale`. Inner pages wrap content in `components/ui/PageShell`.
- **Smooth scroll:** `<SmoothScroll />` in the root layout renders nothing. It creates one Lenis instance (stored in `src/lib/scroll.ts`), driven by `gsap.ticker` and feeding `ScrollTrigger.update`. Native scroll is preserved (no transformed wrapper), so `fixed`, `sticky` and pinning work normally. It's skipped under reduced motion, and touch keeps native scroll. On route change it resets scroll and calls `ScrollTrigger.refresh()`. Use `resetScroll()` and `lockScroll()` from `@/lib/scroll`, not `window.scrollTo`.
- **Page transitions:** each tree's `template.tsx` wraps pages in `PageTransition`, a React `<ViewTransition enter="page-enter" exit="page-exit">`. The keyframes are CSS in `globals.css`. The nav has `viewTransitionName: site-header` so it stays anchored. Enter and exit only fire in per-navigation boundaries (template or page), never in a layout.
- **Cache Components keeps visited routes mounted but hidden** (React `<Activity>`). The DOM can contain hidden copies of earlier pages, so scope selectors to a ref, never `document`. Hidden Activities run effect cleanup, which reverts GSAP contexts.

## Design system

The build plan, phase log and decisions are in `docs/PLAN.md`. Read it before starting a phase. Brand: **Fastrans** (always spelled R-A-N-S; the supplied logo image reading "FASTARNS" was a typo). Palette: Midnight Navy, Premium Teal and Growth Lime, in premium editorial layouts. The logo lives in `components/ui/Logo.tsx` (`Emblem` is traced SVG: the top bar uses `currentColor`, teal and lime are fixed. `Wordmark` is set in type). The favicon is `src/app/icon.svg`.

- Tokens are in `src/app/globals.css` `@theme`. Use semantic colour utilities (`bg-background`, `text-foreground`, `text-subtle`, `text-accent`, `border-line`). Dark sections opt in with `data-theme="dark"`. Don't use `dark:` variants or raw zinc colours.
- Teal (2.15:1) and Lime (1.35:1) fail as text on light backgrounds. On light, use `text-accent` (maps to `teal-ink`, 5.3:1). Lime is for navy surfaces and decoration only. Form controls use `border-subtle`, not `border-line` (WCAG 1.4.11).
- Type: `font-display` (Sora, 600, no italic; emphasis inside headlines is colour-only via `<em className="text-accent">`) with `text-display-{xl,lg,md,sm}`, and body `font-sans` (Inter Tight) with `text-lead` and `text-eyebrow`. Spacing: `px-gutter`, `py-section`, `max-w-site`.
- `/styleguide` is a dev-only token reference plus a "motion lab" that exercises each animation primitive (404 in production).
- **Content rules:** the page copy comes from `content.md` (people abroad sending money to Sudan). Every business fact (fee, rate, transfer time, payout method, licence, regulator, company detail) lives in `src/data/facts.ts` and nowhere else. Until the owner fills a fact in, the page renders a visible "To be confirmed" marker (`SlotBadge`) in its place, and any page with an open marker is `noindex` and left out of the sitemap (`src/lib/page-status.ts`). Never write a fact into a dictionary or component, and never invent one.
- **Countries:** Sudan (the destination) and the four sending regions (United States, United Kingdom, Canada, Europe) may be named, on the owner's instruction. No other country, town, bank or partner is named unless it comes from `facts.ts`. Sudan and South Sudan are different countries.
- **Launch state:** `LAUNCH` in `src/data/facts.ts`. Copy that differs before and after launch is written once as `launch({ pre, open })`. `STORES` holds the App Store and Google Play links; `SOCIAL` holds the social profile URLs (footer "Follow" list and Organization `sameAs`, each only once set; never guess a handle). `StoreBadges` shows the official badges (`public/badges`, never altered) only when LAUNCH is open and the link is set.
- Photo frames, cards and panels use the radius tokens `rounded-media` / `rounded-card` (`@theme`). Ambient CSS motion (`.float-bob`, `.glow-drift`, `.ken-burns`) is motion-safe only.
- Images in `public/images` are full-size (long edge ≤ 2400px, under 800 KB), used through the typed `images` map in `src/data/images.ts` (with `position` as the crop focal point) and credited in `CREDITS.md`. Sources: the owner's photos and app screen, plus Unsplash License photos. No photo may present people as customers or endorsers, and none may show a partner, bank or service that isn't confirmed in `facts.ts` (blur it, as on `app-dashboard.webp`). `contact-phone.webp` is 750px: keep it at 24rem or less. The owner's `about-couple.jpg` and `guide-bankak-shop.jpg` are about 1,150px wide, the only others under the test's 1,400px minimum: don't show them larger than they are now. Wide page photos use `components/ui/PageFigure`. `tests/content.spec.ts` checks sizes, weight, credits and use.

## Animation conventions

- Import GSAP only from `@/lib/gsap`, which registers ScrollTrigger, SplitText and useGSAP once. Never import from `"gsap"` directly. Only client components may import it.
- Use `useGsap(callback, scopeRef, { desktopOnly })` from `@/hooks/useGsap`. It wraps `useGSAP` plus `gsap.matchMedia`: auto-cleanup, and nothing runs under `prefers-reduced-motion`. Animate with `gsap.from(...)`, so the natural (server-rendered) state is the visible one. Nothing is hidden by CSS ahead of JS. Above-the-fold entrances are gated on the intro (see below), not on CSS pre-hiding.
- Primitives in `src/components/animations/`: `TextReveal` (`split="lines|words|chars"`, masked), `Reveal` (fade and rise, `stagger` over `[data-reveal-item]` descendants, or the whole block if there are none; `Blocks` marks each block as an item), `ImageReveal` (clip-path wipe, wraps a server `<Image>`), `Parallax` (desktop only), `CountUp` (server renders the final value), `MagneticButton` (wraps any button or link, fine pointer only), `ScrubText` (words brighten on scroll), `HorizontalGallery` (desktop pin plus sideways track; items `data-gallery-item`), `FocusList` (items `data-focus-item` brighten mid-screen, desktop), `Cursor` (follower; label via `data-cursor="View"`), `HeroSlides` (full-screen hero slider: full-bleed photos, fixed `h1`, per-slide line, floating cards, numbered slide bar; state from `useSlider` in `@/hooks/useSlider`, which pauses for keyboard focus, off-screen, hidden tab and the Pause button (hover pause is opt-in with `pauseOnHover`), keeps running under reduced motion by the owner's decision (swaps are then instant), and follows reading direction for arrows and swipes), `CardSlider` (scroll-snap card carousel with autoplay, counter and progress; cards are `<li data-card>` using `cardClasses` from `components/ui/card.ts`), `Marquee` (CSS loop in `globals.css`, scroll-velocity boost on desktop; `.marquee-track` mirrors in RTL), `FooterMotion` (footer entrance; the lockup assembles scrubbed on desktop). They take server-rendered children, so keep sections as server components.
- **Anything that starts hidden must pass `{ entrance: true }` to `useGsap`.** That gates it on the intro and never flashes server HTML that is already on screen (see `src/hooks/useGsap.ts`).
- **Accessibility of text motion:** split with SplitText's default `aria` only on headings (`TextReveal` does this automatically). Put `aria-labelledby` ids on the heading element (`SectionHeading id`), not on an inner span. Fade content with `opacity`, never `autoAlpha` or `visibility`, so it stays in the accessibility tree.
- Reuse the easing, duration, stagger and trigger tokens in `@/lib/animations`.
- Anything that creates animations *later* (signal callbacks, event handlers, timeouts) must be wrapped in the `contextSafe` that `useGsap` passes, or it won't be reverted on unmount or Activity hide.
- **First-load intro** (`src/lib/intro.ts`): an inline `<head>` script sets `html[data-intro="play"]` before paint (JS on, no reduced motion, first visit this session). Otherwise the preloader stays `display:none`. Components that should enter after it use `introPlaying()` and `onIntroReveal(cb)`. A hydrated component must **not** replay an entrance on the document's first paint when no intro ran, because the server HTML is already visible. See `HeroMotion` (`useSyncExternalStore` hydration check plus `hasNavigated()`).
- `lockScroll()` returns a release function and is reference counted. Always call the release in cleanup.
- `useGsap` options: `desktopOnly`, `media` (an extra media condition, e.g. `TALL_ENOUGH_TO_PIN` for pinned frames) and `entrance`. Entrances below the fold are built lazily, one viewport ahead. The callback also receives `firstPaint`, `mediaChange` and `disposing()`. Never act on `window.scrollY` during a client-navigation mount: it is transient until the route's scroll reset. Size pinned or sticky frames by viewport **height** too (`svh`), and validate at real browser heights (about 650–800px on laptops), not just 900.
- Don't size headings with `ch` units: `ch` changes when the web font replaces its fallback, which re-wraps and shifts layout (CLS). Use explicit lines or rem/vw.
- The skip link is `components/layout/SkipLink` (focuses the visible `main#main`). Every page's `main` needs `id="main" tabIndex={-1}`.
- **Structured data:** JSON-LD builders live in `@/lib/structured-data` and render through `components/seo/JsonLd`. Pass `path` and `locale` for markup that repeats page copy (FAQ, Article): it then renders only once the page is out of draft. Never put an unconfirmed fact in Organization.
- **Metadata:** pages use `pageMetadata({ locale, title, description, path })` from `@/lib/metadata`, where `path` is locale-free. It sets the canonical URL, `hreflang` alternates (en, ar, x-default), Open Graph (with `og:locale`) and Twitter fields, and the share image (`/og.png`, a plain route: under route groups the `opengraph-image` file convention gets a hashed URL). Don't hand-write `openGraph` objects: a page's `openGraph` replaces the layout's. The origin is `SITE_URL` (`@/lib/constants`, from env). New routes also go in `src/app/sitemap.ts` and `tests/helpers.ts` `ROUTES`. The share image (`app/og.png/route.tsx`) and `/logo.png` are rendered at build. Their fonts load at module scope, because reading files inside the handler makes the route dynamic under Cache Components.
- The contact form must keep working without JS: server-render defaults (`defaultChecked`) and refill from the action's returned `values`. It delivers through Brevo (`src/lib/brevo.ts`, env `BREVO_*`, setup in `docs/DEPLOY.md`); waiting-list sign-ups use double opt-in, and the public form never updates existing contacts. Abuse limits: per-connection and site-wide hourly caps (`src/lib/rate-limit.ts`), and confirmation emails only after Cloudflare Turnstile passes (`src/lib/turnstile.ts`, env `TURNSTILE_*`), at most one a day per address. Without the env it only validates and says so. `/contact` is static, so the env is read at build.
- Anything that adds layout above the visible area after hydration (pin spacers) must compensate the scroll position. See `HorizontalGallery`. Call `lenis.resize()` before `lenis.scrollTo` past the old limit.
- The reduced-motion CSS sets transitions to `0s`, not `0.01ms`, so script-shown elements are focusable in the same frame. Under reduced motion, toggle overlays directly instead of playing zero-length timelines.

## Languages (English and Arabic)

- **Where text lives:** interface wording in `src/i18n/dictionaries/{en,ar}.ts` (`getDictionary`). `ar` is typed as `Dictionary`, so a missing key is a type error. Page copy is in `dictionaries/{en,ar}/<page>.ts` (`getPageCopy`). The English files use `satisfies`, so the Arabic files must match key for key. Slugs, images and gates live once in `src/data/*.ts`. Localized image alts come through `getContent(locale)` from `@/data`. **Never hardcode user-facing text in a component.**
- **The Arabic text is a draft by Claude, pending native-speaker review.** Keep the same content rules as English (sample badges; no fees, rates, times, countries, licences or regulators).
- **Locale plumbing:** server components take a `locale` prop and call `getDictionary(locale)`. Client components (Navbar, MenuOverlay, ContactForm, SkipLink) receive translated strings as props, and import only `@/i18n/config` (never the dictionaries) so no dictionary ships to the browser. Build internal links with `localePath(locale, "/about")`; a test fails if an Arabic page links to an English one.
- **Language switch** (`components/layout/LanguageSwitch`) is a plain `<a hrefLang>` to the same path in the other language, never `next/link`. Each language has its own root layout, so switching is a full document load that resets Lenis, pins and the intro in the new direction.
- **RTL rules:**
  - Use logical utilities (`ms-/me-/ps-/pe-`, `start-/end-`, `border-s/e`, `text-start/end`), never `ml-/pl-/left-/right-` for layout.
  - Transform origins and hover nudges have no logical form: add `rtl:` variants (`rtl:origin-right`, `rtl:group-hover:-translate-x-1`).
  - Mirror directional arrows with `rtl:-scale-x-100`. Never mirror the emblem or the logo lockup (`dir="ltr"`).
  - Wrap figures, emails and codes in `dir="ltr"` so "4.8/5" doesn't reorder.
  - Motion that moves sideways checks `getComputedStyle(el).direction`: `HorizontalGallery` travels with positive x in RTL, and `ImageReveal`'s left/right are reading-relative.
- **Arabic typography** (`globals.css`, `html[lang="ar"]`):
  - Readex Pro for all text; the wordmark keeps Sora (`font-brand`).
  - Letter-spacing is forced to 0, because tracking breaks letter joining.
  - Display line-heights are taller.
  - Never split Arabic into characters: `TextReveal` falls back to words.
- **Forms:** validation messages come from the dictionary on both sides: `contactSchema(t.errors)` on the client, and on the server the action reads a hidden `locale` field (allow-listed), so no-JS errors are in the page's language too.
- **Dates:** `formatDate(iso, locale)` (Arabic uses Western digits via `ar-u-nu-latn`).

## Things that differ from older Next.js / Tailwind setups

- **Read the bundled docs first.** Per `AGENTS.md`, APIs differ from training data. The version-matched docs are in `node_modules/next/dist/docs/` (`01-app/` covers the App Router). Check them before using any Next.js API.
- **`cacheComponents: true`** is set in `next.config.ts`. Caching is opt-in through `'use cache'`. Uncached dynamic data (cookies, headers, searchParams, fetches) must sit behind `<Suspense>`, or the build/dev overlay reports errors. See `01-app/01-getting-started/08-caching.md` and `02-guides/migrating-to-cache-components.md`.
- **`partialPrefetching: true`**: `<Link>` prefetches a per-route static "App Shell". Keep URL-dependent data (params, searchParams) inside Suspense. See `02-guides/adopting-partial-prefetching.md`.
- **`experimental.agentFeedback: true`**: `next dev` rewrites the managed block in `AGENTS.md` and restores it if removed. Don't strip it from diffs. Commit it with your work.
- **Tailwind v4 is wired through Turbopack, not PostCSS.** There is no `postcss.config` or `tailwind.config`. `next.config.ts` runs every `*.css` file through the `@tailwindcss/turbopack` loader. Theme tokens are defined in CSS in `src/app/globals.css` (`@import "tailwindcss"` plus `@theme inline`). Add design tokens there, not in a JS config.
- Layouts use the global `LayoutProps<"/">` / `PageProps` route-typed helpers (generated into `.next/types`) instead of hand-written prop types.
- Fonts are Sora (display) and Inter Tight (body) via `next/font/google`, exposed as `--font-sora` and `--font-inter-tight` and mapped to `font-display` and `font-sans` in `@theme`.
