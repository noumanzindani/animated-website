# Fastrans: marketing site

An editorial, motion-rich marketing site for **Fastrans**, a money-transfer app. It's built with Next.js 16 (App Router, Cache Components), React 19, TypeScript, Tailwind CSS v4, GSAP (ScrollTrigger, SplitText) and Lenis.

> **This is a sample site.** All statistics, quotes, stories and articles are illustrative placeholders (`isSample: true` in `src/data`, shown with a "Sample" badge). The contact form validates input but **doesn't send anything**. The images are CC0 stock (see `public/images/CREDITS.md`).

## Running it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (also type-checks)
npm run start      # serve the production build
npm run lint
```

Set `SITE_URL` (for example `https://fastrans.com`, with no trailing slash) in the hosting environment. It's used for canonical links, share cards, `sitemap.xml` and `robots.txt`. Until it's set, those point to the placeholder `https://fastrans.example`.

## Tests

End-to-end tests (Playwright) run against the **production build** in five profiles: desktop Chrome (uses your installed Chrome), desktop WebKit (Safari's engine), desktop Firefox, an Android phone and an iPhone.

```bash
npx playwright install webkit firefox   # once
npm run test:e2e                          # builds, starts the server, runs everything
npx playwright test --project=chrome     # one profile against an already-running server
```

What's covered (`tests/`):

- **intro:** the first-visit preloader plays once per session, never with reduced motion or without JavaScript.
- **scroll:** route changes reset scroll; scroll animations never fire early; count-up figures are correct; reloads keep their position; the nav hides and shows on scroll.
- **layout:** no horizontal overflow on any page; the pinned Stories gallery fits laptop-height windows; keyboard focus reaches every card.
- **a11y:** axe (WCAG 2.2 AA plus best practice) on every page, including contrast with motion on; the skip link; section names.
- **menu:** the phone menu's focus handling, inert background, Escape and scroll lock, with and without reduced motion.
- **contact:** form errors with JavaScript, and the full no-JavaScript server path.

## Where things live

- `src/app/`: routes. `src/components/sections/`: home page sections. `src/components/animations/`: motion primitives. `src/data/`: all content.
- `docs/PLAN.md`: the phase-by-phase build log, decisions and validation results.
- `CLAUDE.md`: conventions for working on the code (motion rules, accessibility rules, Next.js 16 specifics).

## Open decisions for the owner

1. **Contact delivery.** `src/app/contact/actions.ts` validates on the server and has a marked spot for sending (email or CRM). Choose a provider and add its API key as an environment variable.
2. **Real content and imagery.** Replace the sample data in `src/data/` and the 960px stock previews. Full-resolution brand photography will look sharper on large screens.
3. **Legal pages.** The privacy policy is a sample outline. It needs real, reviewed text before launch.
4. **First-visit intro vs. mobile LCP.** The preloader adds about 2–3 seconds to Lighthouse's mobile LCP on a first visit. Lighthouse always measures a first visit; later visits skip the intro. Options: keep it, shorten it, or skip it on slow connections.
