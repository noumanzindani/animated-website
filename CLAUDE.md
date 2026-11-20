# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

- `npm run dev`: dev server at http://localhost:3000 (Turbopack)
- `npm run build`: production build. It also type-checks and validates Cache Components rules.
- `npm run start`: serve the production build
- `npm run lint`: ESLint 9 flat config (`eslint.config.mjs`, extends `eslint-config-next` core-web-vitals and typescript)
- `npx tsc --noEmit`: type-check only

There is no test framework configured yet.

## Stack

Corporate marketing site. Next.js 16.4 (App Router, under `src/app/`), React 19.3, TypeScript (strict), Tailwind CSS v4, GSAP 3.15 (with `@gsap/react`). Path alias `@/*` maps to `src/*`.

## Architecture

- **Content is static TS data** in `src/data/` (`services`, `projects`, `insights`, `navigation`), typed by `src/types`. Each collection exports a `getX(slug)` lookup. Copy is placeholder. Images go in `public/images` (set `Project.image`).
- **Routes:** `/`, `/about`, `/contact`, `/privacy-policy`, and index plus `[slug]` pages for `services`, `projects` and `insights`. Slug pages use `generateStaticParams` from the data files. With Cache Components on, `dynamicParams` is unavailable, so unknown slugs go through `notFound()`.
- **Slug pages read `params` inside `<Suspense>`** (sync page component → async `*Detail` child). That keeps the App Shell URL-independent for `partialPrefetching`. One consequence: an unknown slug renders the 404 UI with `noindex` but returns HTTP 200, because streaming has already started.
- **Home page** (`src/app/page.tsx`) composes `src/components/sections/*`. Inner pages wrap content in `components/ui/PageShell`.
- **Layout order matters** (`src/app/layout.tsx`): `Preloader` and `Navbar` (which owns `MenuOverlay`) are fixed-position and must render *outside* `SmoothScroll`, because ScrollSmoother transforms its content and breaks `position: fixed` inside it.
- **Page transitions:** `src/app/template.tsx` remounts on every navigation and renders `PageTransition`. That plays the enter animation, resets ScrollSmoother to the top and calls `ScrollTrigger.refresh()`. Without that reset, ScrollSmoother keeps the previous page's scroll position.

## Design system

The build plan, phase log and decisions are in `docs/PLAN.md`. Read it before starting a phase. Brand: **Fastrans**, a money-transfer app, in a minimal-luxury "private banking" style.

- Tokens are in `src/app/globals.css` `@theme`. Use semantic colour utilities (`bg-background`, `text-foreground`, `text-subtle`, `text-accent`, `border-line`). Dark sections opt in with `data-theme="dark"`. Don't use `dark:` variants or raw zinc colours.
- The brief's `muted` and `champagne` fail WCAG AA as text. They're for decoration only; text uses the `*-ink` and `*-light` variants, which the `subtle` and `accent` tokens already map to.
- Type: `font-display` (Fraunces) with `text-display-{xl,lg,md,sm}`, and body `font-sans` (Inter Tight) with `text-lead` and `text-eyebrow`. Spacing: `px-gutter`, `py-section`, `max-w-site`.
- `/styleguide` is a dev-only token reference (404 in production).
- **Content rules:** everything in `src/data` is sample content with `isSample: true`, and sample stats, quotes and stories must render `<SampleBadge>`. Never add real-sounding fees, exchange rates, transfer times, supported countries, licences or regulators.
- Images in `public/images` are CC0 960px previews (see `CREDITS.md`). Use them at about half the viewport width or less, through the typed `images` map in `src/data/images.ts`.

## Animation conventions

- Import GSAP only from `@/lib/gsap`, which registers ScrollTrigger, ScrollSmoother, SplitText and useGSAP once. Never import from `"gsap"` directly. Only client components may import it.
- Use `useGsap(callback, scopeRef)` from `@/hooks/useGsap`. It wraps `useGSAP` (auto-cleanup on unmount) and skips the animation entirely under `prefers-reduced-motion`. Animate with `gsap.from(...)` so content stays visible when motion is off.
- Reuse the shared easing, duration and stagger tokens in `@/lib/animations`.
- Server components can use the client animation components (`TextReveal`, `ImageReveal`, `MagneticButton`) directly. Keep sections as server components.
- `ImageReveal` renders a gradient placeholder when `src` is omitted.
- Hero text delays (~1.6s) are timed to finish after the Preloader.

## Things that differ from older Next.js / Tailwind setups

- **Read the bundled docs first.** Per `AGENTS.md`, APIs differ from training data. The version-matched docs are in `node_modules/next/dist/docs/` (`01-app/` covers the App Router). Check them before using any Next.js API.
- **`cacheComponents: true`** is set in `next.config.ts`. Caching is opt-in through `'use cache'`. Uncached dynamic data (cookies, headers, searchParams, fetches) must sit behind `<Suspense>`, or the build/dev overlay reports errors. See `01-app/01-getting-started/08-caching.md` and `02-guides/migrating-to-cache-components.md`.
- **`partialPrefetching: true`**: `<Link>` prefetches a per-route static "App Shell". Keep URL-dependent data (params, searchParams) inside Suspense. See `02-guides/adopting-partial-prefetching.md`.
- **`experimental.agentFeedback: true`**: `next dev` rewrites the managed block in `AGENTS.md` and restores it if removed. Don't strip it from diffs. Commit it with your work.
- **Tailwind v4 is wired through Turbopack, not PostCSS.** There is no `postcss.config` or `tailwind.config`. `next.config.ts` runs every `*.css` file through the `@tailwindcss/turbopack` loader. Theme tokens are defined in CSS in `src/app/globals.css` (`@import "tailwindcss"` plus `@theme inline`). Add design tokens there, not in a JS config.
- Layouts use the global `LayoutProps<"/">` / `PageProps` route-typed helpers (generated into `.next/types`) instead of hand-written prop types.
- Fonts are Geist / Geist Mono via `next/font/google`, exposed as CSS variables `--font-geist-sans` / `--font-geist-mono` and mapped to Tailwind `font-sans` / `font-mono`.
