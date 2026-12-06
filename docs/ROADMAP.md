# Fastrans site: current state and roadmap to launch

Written 2026-11-21, after Phase 9. The original build plan and the log for each phase are in `docs/PLAN.md`. This file records **what exists now** and **what's left before launch**. Nothing here has been built yet.

## 1. Dependencies

| Package | Version | Use | Status |
|---|---|---|---|
| next | 16.4.6 | App Router, Cache Components, partial prefetching | Used |
| react / react-dom | 19.3.0 | `<ViewTransition>`, `<Activity>` | Used |
| gsap + @gsap/react | 3.15 / 2.1 | ScrollTrigger and SplitText, via `@/lib/gsap` | Used |
| lenis | 1.3 | Smooth scroll, driven by `gsap.ticker` | Used |
| react-hook-form, @hookform/resolvers, zod | 7.92 / 7.0 / 4.6 | Contact form; the same schema runs on client and server | Used |
| lucide-react | 1.76 | Icons | Used |
| tailwindcss + @tailwindcss/turbopack | 4.3.3 | Styling, wired through the Turbopack loader (no PostCSS) | Used |
| @playwright/test, axe-core | 1.65 / 4.14.1 | End-to-end and accessibility tests | Used (dev) |
| ~~three, @react-three/fiber, @react-three/drei, motion~~ | | Were never imported | Removed in R1 |

**Packages still needed:** an email or CRM SDK for the contact form (R3, once the provider is chosen). An analytics package is optional (R6). Nothing else.

## 2. Application architecture

- **Rendering:** static by default. Slug pages use `generateStaticParams` and read `params` inside `<Suspense>`, which keeps the App Shell independent of the URL. The only server mutation is the contact server action (`src/lib/contact-actions.ts`).
- **Content:** typed TypeScript data in `src/data/` (`company`, `services`, `projects`, `insights`, `images`, `navigation`), with types in `src/types`. Every record is `isSample: true`.
- **Client islands:** only the animation primitives, the navbar and menu, and the form. Sections stay server components.
- **Global runtime state:** `src/lib/scroll.ts` (the Lenis instance and a ref-counted scroll lock) and `src/lib/intro.ts` (the first-visit intro gate).

## 3. Routes and page structure

| Route | Type | Content |
|---|---|---|
| `/` | static | Hero, BrandIntro, About, Services, Projects, Approach, Statistics, Testimonials, Insights, ContactCTA |
| `/about` | static | Story, values, figures |
| `/services`, `/services/[slug]` | static and SSG | "Product" index and detail (send, receive, …) |
| `/projects`, `/projects/[slug]` | static and SSG | "Stories" index and detail |
| `/insights`, `/insights/[slug]` | static and SSG | Articles |
| `/contact` | static plus server action | Form that works without JavaScript |
| `/privacy-policy` | static | Sample outline (needs real legal text) |
| `/styleguide` | development only | Tokens and the motion lab (404 in production) |
| not found | `not-found.tsx` | Built on `PageShell` |

**Added in R5:** `sitemap.xml`, `robots.txt`, `/opengraph-image` and `/logo.png`. **Still missing:** terms or cookie pages, if legal requires them.

## 4. Component hierarchy

```
RootLayout (fonts, INTRO_SCRIPT in <head>)
├── SkipLink
├── SmoothScroll        (renders nothing; Lenis plus RouteScrollSync)
├── Preloader           (first visit only)
├── Navbar → MenuOverlay
├── template → PageTransition (<ViewTransition>)
│   └── page
│       ├── home: main#main → sections/*
│       └── inner: PageShell (main#main) → ui/* (StoryCard, InsightCard, ServiceList, StatsGrid, Prose…)
├── Footer
└── Cursor              (fine pointer only)

sections/*  (server)  ──wrap──▶  animations/*  (client primitives)  ──use──▶  hooks/useGsap
ui/*        (server)            forms/ContactForm (client) ──▶ contact/actions.ts (server)
```

## 5. Animation architecture

- **One entry point:** `@/lib/gsap` registers the plugins once. Every effect goes through `useGsap(cb, scopeRef, { entrance, desktopOnly, media })`, which wraps `useGSAP` and `gsap.matchMedia`. That gives auto-revert, nothing under reduced motion, and lazy construction one viewport ahead.
- **Server HTML is the visible state:** animations use `gsap.from`. Entrances are gated on the intro (`introPlaying` / `onIntroReveal`) and never replay over content already on screen.
- **Primitives:** TextReveal, Reveal, ImageReveal, Parallax, CountUp, MagneticButton, ScrubText, HorizontalGallery (pinned), FocusList, Cursor, HeroMotion, Preloader, PageTransition.
- **Tokens:** `src/lib/animations.ts` holds the eases (expo.out, power3.out, power4.inOut, none), durations (0.35, 0.9, 1.3, 0.8), staggers and triggers. CSS mirrors them in `@theme` (`--ease-out-expo`, `--duration-*`).
- **Guards:** pins only when the window is at least 560px tall, scroll is compensated for pin spacers, the `contextSafe` wrapper handles later animations, and `<Activity>`-hidden routes revert themselves.

## 6. Design tokens (`src/app/globals.css` `@theme`)

- **Colour:**
  - navy #101d36 (soft #16264a, deep #0a1426)
  - teal #00bfa6, with teal-ink #007366 for text on light
  - lime #a6e85b (on navy only)
  - mist #f4f6f5 / mist-deep #e6ecea
  - slate #5a6475 / slate-light #97a3b8
- **Semantic colours** (switched by `data-theme="dark"`): background, foreground, subtle, accent, highlight, line.
- **Type:**
  - Sora 600 for display: `display-xl/lg/md/sm`, fluid clamps from 375px to 1600px.
  - Inter Tight for body: `lead`, `eyebrow`.
- **Layout:** `gutter`, `section`, `max-w-site` (100rem).
- **Motion:** `ease-out-expo`, `ease-in-out-quart`, `duration-fast` and `duration-base`.

## 7. Roadmap to launch

Each step follows the usual pattern: plan, build, run `npm run test:e2e`, then commit.

| # | Step | Needs from owner | Size |
|---|---|---|---|
| R1 ✅ | Remove unused 3D and Motion packages; rerun the tests | none | S |
| R2 ✅ | Merge `feature/premium-redesign` into `master` | approval | S |
| R3 | Contact delivery: provider SDK, environment key, spam guard (honeypot plus rate limit), success and failure states, tests | provider choice and key | M |
| R4 ◐ | Real content. **Built:** the `content.md` pages in both languages, with every fact in `src/data/facts.ts` behind visible markers. **Still needed:** the facts themselves, legal review, Arabic review, full-resolution photography | facts, legal review, Arabic review, photos | L |
| R5 ✅ | SEO and sharing: per-page metadata review, `sitemap.ts`, `robots.ts`, Open Graph image, structured data (Organization) | domain name | S |
| R6 | Intro vs. mobile LCP decision; optional privacy-friendly analytics | decision | S |
| R7 | Hosting: production deploy, domain, HTTPS, security headers, then a final Lighthouse and test pass on the live URL | host choice and domain | M |
| R8 | Real-device and screen-reader check (iPhone Safari with VoiceOver, Android Chrome with TalkBack) | devices | S |

Order: R1 → R2 → (R3, R5 in parallel) → R4 → R6 → R7 → R8.

## 8. Content status

The sample figures, quotes, stories and articles are gone. The pages follow `content.md`; every business fact is a marked slot in `src/data/facts.ts`, and a page with an open slot is noindex and out of the sitemap. The photos are full-size: the owner's, plus Unsplash photos of Sudan.

## Log

### R1: Remove unused packages ✅ (2026-11-21)

- `npm uninstall three @react-three/fiber @react-three/drei motion`. None of them was imported anywhere in `src`. The lockfile no longer contains them or their sub-dependencies, and `npm audit` reports 0 vulnerabilities.
- Validation: `tsc --noEmit` clean, lint clean, `npm run test:e2e` **78 passed, 0 failed** (37 skipped by design), the same as Phase 9.

### R2: Merge into master ✅ (2026-11-21)

- The repository's base branch is `master` (there is no `main`, and no remote is configured). `master` was still at the create-next-app commit, so the merge was conflict-free. It used `--no-ff`, so the history keeps one commit per phase under the merge commit.
- After the merge, `master`'s file tree is identical to the tested `feature/premium-redesign` tree (same tree hash), so the R1 validation (78 passed) applies unchanged.
- Nothing was pushed. The feature branch is kept.

### R5: SEO and sharing ✅ (2026-11-21)

- **Origin:** `SITE_URL` env (in `@/lib/constants`), with the placeholder `https://fastrans.example` until the domain is known. The root layout sets `metadataBase`.
- **`pageMetadata()` helper** (`src/lib/metadata.ts`): every page, including the slug pages, has a canonical URL, Open Graph (title, description, URL, type, site name, image) and a Twitter `summary_large_image` card. Unknown slugs return only "Not found", with no canonical.
- **`/sitemap.xml`:** all 17 pages, with no `lastModified` because sample content has no real edit dates. **`/robots.txt`:** allows everything except `/styleguide`, and links the sitemap.
- **Share image** `/opengraph-image` (1200×630, navy, emblem, wordmark and tagline in Sora). **`/logo.png`** (512², for structured data). Both are prerendered at build. Sora is embedded as woff (OFL, credited in `CREDITS.md`).
- **Organization JSON-LD** on home with name, URL and logo only (no unconfirmed facts). `<` is escaped.
- Found while building:
  - A page's own `openGraph` object drops the inherited file-based image, so the helper references `/opengraph-image` explicitly.
  - Reading font files inside the image handler made the route dynamic under Cache Components. Loading them at module scope fixed it.
- **Validation:** `tests/seo.spec.ts` (robots, sitemap coverage with every URL served, a canonical and share card on every route, JSON-LD and logo). Full suite **82 passed, 0 failed** (two workers). An earlier run at full parallelism timed out 4 scroll tests while the machine was low on memory (about 2 GB free). They passed on rerun, and R5 doesn't touch scroll code.
- **When the domain is known:** set `SITE_URL` on the host. Nothing else changes.

### R4 (part 1): Content pages from content.md ◐ (2026-12-04)

- **Routes:** Home, About, How it works, Where we send, FAQ, Contact, Privacy, Terms, the Journal and three guides, in English and Arabic. Product (`/services`) and Stories (`/projects`) are removed with their sample data, sections, views and tests. They return 404; the site was never deployed, so there are no redirects.
- **Facts:** `src/data/facts.ts` holds every fact as `null`. Copy refers to facts with `rich` templates (`src/lib/rich.ts`), and a single `resolve()` decides what renders: the value, a "To be confirmed" / "Legal review pending" / "To be written by counsel" marker, or nothing.
- **Draft status:** `src/lib/page-status.ts` uses the same `resolve()`, plus gates for the six standing promises, legal sign-off, contact delivery and Arabic review. Drafts get `noindex, follow`, a visible notice, and stay out of the sitemap; `robots.txt` drops its `Sitemap:` line while the sitemap is empty. Today every page is a draft.
- **Launch:** `LAUNCH` switches all pre-launch wording ("Tell me when it opens") to launch wording in one line.
- **Tests:** `tests/content.spec.ts` (marker rules, both launch states, draft status equals rendered markers, Arabic parity), `tests/links.spec.ts` (links, anchors, duplicate ids), and SEO, layout, scroll, menu and contact tests retargeted to the new pages.

### R4 (part 2): Photography ◐ (2026-12-04)

- The 12 stock previews (960px, airports and architecture) are replaced by 12 full-size images.
- **Owner's:**
  - the team street photo (About, team section);
  - the app home screen (How it works). The name, phone number, points and the unconfirmed services are blurred, and the background is cut out;
  - `sec4-4` (Contact; 750px, so shown at 24rem or less).
- **Unsplash License:** 9 photos, most of Sudan by Sudanese photographers (Mohammed Mojahed, Ahmed Alghali, Ahmed Babiker, ammar nassir). Rejected: Khartoum landmarks (they would imply a payout area), the Meroë pyramids, and portraits needing model releases. The hero was then swapped for a silhouette, so no recognisable face sits in the hero.
- **Code:** `ImageAsset.position` (the focal point) and `PageFigure` (a wide photo on Where we send, guide pages and About). The app's services screen is not used: 8 of its 9 tiles would need blurring.
- **Still wanted from the owner:** a clean app screenshot (demo name, no partner tiles) and a larger `sec4-4`.

### Store badges (2026-12-04)

- The official App Store and Google Play badges are in `public/badges` (English, plus Google's Arabic; Apple has no Arabic version). They appear in the hero, the closing band, How it works and the footer.
- They show only once `LAUNCH` is open and `STORES` has the store link. Apple and Google allow the badges only as links to the app's store page.
- The owner's Arabic outline badges were not used: they aren't official artwork.

### Region pages (2026-12-04)

- Four pages, one per sending region, in English and Arabic: `/send-money-to-sudan-from-{usa,uk,canada,europe}`. The keyword-exact addresses were the owner's choice. The layout follows a competitor's per-country pages: the region's sending fact, three steps, payout, cost, a few FAQ answers, links to the other regions.
- Template `src/views/region.tsx`; data `src/data/regions.ts`; copy `dictionaries/{en,ar}/regions.ts`. The copy is not from content.md: Claude drafted it for the owner's sign-off. Payout, cost and FAQ answers are reused, not rewritten, so a fact filled once appears on every page.
- Linked from Where we send and from a "Send from" list in the footer. Drafts (noindex, out of the sitemap) until the `sending.*` fact, promises P1 and P2 and `sending.regions` are confirmed.

### Search-result markup (2026-12-04)

- schema.org JSON-LD, built in `src/lib/structured-data.ts` and rendered by `components/seo/JsonLd`: Organization (home), BreadcrumbList (region pages and guides), FAQPage (FAQ and region pages), Article (guides).
- Markup that repeats page copy (FAQ answers, article headlines) renders only once the page is out of draft, so a search result never shows a "To be confirmed" marker. Breadcrumbs and Organization hold no facts and render now.
- Next step once pages leave draft: check a few URLs in Google's Rich Results Test.

### Support email and social links (2026-12-04)

- `support.email` is filled (owner's address). It links in the footer and on Contact; an email fact inside copy now renders as a mailto link.
- `SOCIAL` in facts.ts holds the profile URLs. The footer shows a "Follow" list and the Organization markup lists them as `sameAs`, only for networks with a URL. All empty for now: the owner will send the real links.

### Hero slider, ticker and animated footer (2026-12-04)

- **Hero slider** (`HeroSlides`, `useSlider`): the hero frame walks through the three steps from the home copy, each on its own photo (`heroSender`, `homeFamily`, `sendNileDusk`). The headline stays fixed. Autoplay every 6s after the intro, with a Pause/Play button, Previous/Next, segment indicators that fill over time, swipe and arrow keys. In Arabic the wipe, arrows, swipes and keys follow the reading direction. Slide 1 is still the preloaded LCP image and the only one the preloader waits for. Reduced motion: no autoplay, instant changes. No JS: slide 1 shows.
- **Ticker** under the hero: the tagline and the three Trust titles on a loop, faster while scrolling and reversing on scroll up (desktop). Decorative repetition, so `aria-hidden`.
- **Footer**: the rule draws in, the tagline rises, the columns stagger, and the emblem and wordmark assemble as the page ends (scrubbed on desktop). New: a primary call to action at the top and "Back to top" (focuses `main`).
- New dictionary keys: `common.slider`, `common.backToTop` (Arabic drafted, pending native review like the rest).
- Not ported from the earlier master-based work: the testimonials slider. This branch has no quotes (content rules), so there is nothing to show.
- Tests: `tests/slider.spec.ts` (English and RTL), `tests/footer.spec.ts`; the reduced-motion intro check ignores inactive slides.

### Finance-style redesign: full-screen hero, card sliders, rounded media (2026-12-04)

- **Hero** is now a full-screen slider: full-bleed photos under a navy scrim, each slowly zooming; the `h1` stays while the line under it changes per slide (existing copy: hero lead, Who it is for, Trust); the transfer card and the app screen float on the end side and lean toward the pointer; a numbered slide bar fills over 7s. It does not pause on mouse hover (the pointer is always over a full-screen hero), only on focus, Pause, off-screen and reduced motion.
- **Card sliders** (`CardSlider`): How it works (three photo cards) and the Journal guides. Native scroll-snap, autoplay every 5s, counter, progress, Previous/Next, mirrored in Arabic; the track is focusable for keyboard users.
- A regions slider was tried and removed: the footer's "Send from" list (already on `feature/content-pages`) covers it.
- **Every section animated:** copy blocks stagger in one by one, About gets a floating label chip, Questions rows get a hover accent bar, the closing CTA and footer brand card get a drifting brand glow.
- **Rounded media everywhere:** `rounded-media` / `rounded-card` tokens on every photo frame, card and panel.
- **Footer:** tagline with language switch and Back to top, a rounded brand card (logo, description, email, store badges, social), Explore / Send from / Legal columns, the assembling lockup.
- **Photos still needed:** finance/business stock photos could not be downloaded from this machine (blocked), so the sliders reuse the owner's and existing Unsplash photos. New photos drop in through `src/data/images.ts` (plus `ar.ts` alts and `CREDITS.md`).
- **Reduced motion:** with Windows "Animation effects" off, browsers ask sites to reduce motion and every animation here stands still by design.

### Sliders keep running (2026-12-04)

- **Owner's decision:** the hero slider, the card sliders and the band under the hero keep running even when the visitor's system asks for reduced motion (Windows "Show animations" off). Slides then change without transition animations; reveals, zooms and glows still stand still. The Pause buttons stop any slider (WCAG 2.2.2). The exemptions are marked in `globals.css` and `useSlider`.
- **Autoplay no longer stops by accident:** it used to pause whenever focus was inside a slider, so one mouse click on Next or a slide number stopped it until you clicked elsewhere. It now pauses only for keyboard focus. Hover pause is off by default.
- Band under the hero: twice as fast (18s per loop), larger logos.
