# Fastrans: marketing site

An editorial, motion-rich marketing site for **Fastrans**, a money-transfer app. It's built with Next.js 16 (App Router, Cache Components), React 19, TypeScript, Tailwind CSS v4, GSAP (ScrollTrigger, SplitText) and Lenis.

> **This is a draft site, not ready to publish.** The pages follow `content.md` (people abroad sending money to Sudan), in English and a draft Arabic translation. Every business fact (fees, licences, payout methods, company details) lives in **`src/data/facts.ts`** and is still empty, so the pages show visible **"To be confirmed"** markers and every page is hidden from search engines. The contact form validates input but **doesn't send anything**. Image sources and licences are in `public/images/CREDITS.md`.

## Filling in the facts

Open `src/data/facts.ts`. The comment at the top explains every kind of entry:

- **`fill`**: a value (`"support@…"`), wording per language (`{ en, ar }`), or a longer answer as paragraphs and lists.
- **`confirm`**: `true`, `false` or `null` for promises and decisions (the six standing promises, Bankak, cash pickup, business payments, and so on).
- **`drafted` / `counsel`**: legal sign-off. `true` approves drafted wording; `{ en, ar }` is counsel's own text.
- **`LAUNCH`**: switch to `{ state: "open", appUrl: "https://…" }` when the app opens. Every "Tell me when it opens" becomes "Get the app".

A page leaves "draft" (loses its markers, becomes indexable and enters the sitemap) by itself once its last fact and gate are answered. Arabic pages also wait for `confirm["arabic.reviewed"]`. `npx playwright test -c playwright.unit.config.ts` checks the marker rules in a few seconds, without a browser.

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
- **content:** every marker rule, both launch states, draft status matching what renders, and the Arabic copy using the same facts, links and anchors as the English (no browser needed).
- **seo / links:** drafts are noindex and out of the sitemap; every internal link and `#anchor` resolves; no duplicate ids.
- **scroll:** route changes reset scroll; scroll animations never fire early; reloads keep their position; the nav hides and shows on scroll.
- **layout:** no horizontal overflow on any page; the hero's buttons stay in view at laptop sizes, in both languages.
- **a11y:** axe (WCAG 2.2 AA plus best practice) on every page, including contrast with motion on; the skip link; section names.
- **menu:** the phone menu's focus handling, inert background, Escape and scroll lock, with and without reduced motion.
- **contact:** form errors with JavaScript, the full no-JavaScript server path, and the topic list before launch.

## Where things live

- `src/app/`: routes. `src/views/`: page content shared by both languages. `src/components/sections/`: home page sections. `src/components/animations/`: motion primitives.
- `src/i18n/dictionaries/{en,ar}/*.ts`: page copy, one file per page per language. `src/i18n/dictionaries/{en,ar}.ts`: interface wording.
- `src/data/facts.ts`: every business fact. `src/lib/rich.ts`: how copy refers to facts. `src/lib/page-status.ts`: draft status, noindex and sitemap.
- `docs/PLAN.md`: the phase-by-phase build log, decisions and validation results.
- `CLAUDE.md`: conventions for working on the code (motion rules, accessibility rules, Next.js 16 specifics).

## Open decisions for the owner

1. **Contact delivery.** `src/lib/contact-actions.ts` validates on the server and has a marked spot for sending (email or CRM). Choose a provider and add its API key as an environment variable.
2. **Facts.** Fill `src/data/facts.ts` (the checklist in `content.md` section 14 lists them in plain words).
3. **Legal review.** Privacy, Terms, the sanctions guide and every "Legal review pending" marker need a lawyer.
4. **Arabic review.** The Arabic is a draft by Claude and needs a native speaker before `arabic.reviewed` is set.
5. **Imagery.** Done (2026-12-04): your team photo and app screen, plus Unsplash photos of Sudan, mostly by Sudanese photographers (`public/images/CREDITS.md`). A clean app screenshot (demo name, no partner tiles) would replace the blurred one, and a larger original of `sec4-4` would let it go wider.
6. **First-visit intro vs. mobile LCP.** The preloader adds about 2–3 seconds to Lighthouse's mobile LCP on a first visit. Lighthouse always measures a first visit; later visits skip the intro. Options: keep it, shorten it, or skip it on slow connections.
