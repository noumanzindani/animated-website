# Premium corporate site: build plan

Living document. Updated at the end of each phase.

## Phase 1: Audit and requirements ✅ (2026-11-20)

### Current state

A working structural scaffold. Lint and build pass, and all 21 routes prerender.

- Next 16.4.6, React 19.3, TS strict, Tailwind v4 (Turbopack loader), GSAP 3.15.1 and `@gsap/react` installed.
- `cacheComponents` and `partialPrefetching` are on. Slug pages read `params` inside `<Suspense>`.
- Routes: `/`, `/about`, `/services(/[slug])`, `/projects(/[slug])`, `/insights(/[slug])`, `/contact`, `/privacy-policy`.
- Animation layer: Preloader, PageTransition (enter only), TextReveal (GSAP SplitText), ImageReveal, MagneticButton, SmoothScroll (GSAP ScrollSmoother).
- Visual design is plain (Geist, zinc palette). No design system, images, testimonials, or contact form yet.

### Brief vs. existing code: decisions

| # | Topic | Decision | Why |
|---|-------|----------|-----|
| 1 | Smooth scroll | **Replace ScrollSmoother with Lenis**, synced to ScrollTrigger through `gsap.ticker`. Remove ScrollSmoother entirely. | The brief names Lenis and says no scroll hijacking. Lenis keeps native scroll and no transformed wrapper, so `position: fixed` and pinning just work. |
| 2 | Split text | **Keep GSAP SplitText; do not install `split-type`.** | `split-type` was last published in Oct 2023. SplitText is already installed, actively maintained and free for commercial use since GSAP 3.13. It also has line masks and `autoSplit` (re-splits after font load and on resize), which SplitType lacks. |
| 3 | Motion for React | **Install only when needed**, for one narrow job: mount/unmount UI such as the menu overlay and form states (`AnimatePresence`). GSAP stays the only scroll/timeline engine. | Two engines doing the same job wastes JS. |
| 4 | Route transitions | **React `<ViewTransition>`** (built into React 19.3, supported by Next 16 App Router) for a fullscreen overlay wipe with real exit and enter phases. | Never blocks or delays navigation, so it works with Partial Prefetching instant nav. Degrades to a plain navigation in unsupported browsers and under reduced motion. Replaces the enter-only `template.tsx` approach. |
| 5 | Preloader | **Tie to real readiness** (`document.fonts.ready` plus hero media decode) with a ~600 ms floor and ~2.5 s ceiling. Runs once per session. The hero waits on a "preloader done" signal, not a hard-coded delay. | The brief forbids artificial delays. Also fixes the current 1.6 s hero delay on revisits. |
| 6 | Sample content | All content types get `isSample: true`, and the UI shows a small visible "Sample" marker on stats, testimonials, project results and insights. | The brief forbids invented facts. The current `Expertise.tsx` stats look real. |
| 7 | Typography | **Display: Fraunces** (variable, weights 100–900, optical size axis, editorial character). **Body: Inter Tight** (variable). | Instrument Serif only ships weight 400, but the brief asks for bold headlines. Alternative pairing: Bodoni Moda + Hanken Grotesk for a more fashion-house feel. |
| 8 | Icons, forms | `lucide-react` 1.76, `react-hook-form` 7.92, `zod` 4.6, `@hookform/resolvers` 7.0. Peer deps are all compatible with React 19. Install in the phase that uses them. | |
| 9 | 3D | **None** unless a concept clearly earns it. | The performance budget and the brief both say so. |

### Requirements

The homepage needs 13 sections, in this order:
1. Preloader
2. Navigation
3. Hero
4. Brand intro
5. About
6. Services and expertise
7. Selected projects (horizontal gallery on desktop, vertical stack on mobile)
8. Approach (the single pinned storytelling section on the page)
9. Statistics
10. Testimonials
11. Insights
12. Contact CTA
13. Footer

Inner pages reuse the design system.

Motion budget:
- At most one pinned section and one horizontal gallery per page.
- Desktop gets the custom cursor and magnetic effects.
- Touch devices get simplified motion: no cursor, no pin, no horizontal scroll.
- `prefers-reduced-motion` disables all transforms and keeps opacity fades of 200 ms or less.

### Technical risks

- **Lenis + ScrollTrigger + pinning**: needs `ScrollTrigger.refresh()` after fonts and images load and after route changes. Pin spacing must be tested against the fixed nav.
- **View Transitions** run in Chromium 125+ and recent Safari/Firefox. Safari behaviour differs, so test it. Nothing should depend on the animation finishing.
- **SplitText plus server-rendered text** can cause a flash of unsplit text before hydration. Hide reveal targets with a CSS class that is removed on split, and keep a `<noscript>` and reduced-motion override so content is never hidden without JS.
- **Cache Components**: interactive pieces must stay client leaves. Sections stay server components.
- **LCP**: the hero media is the LCP element. It needs `priority`/`fetchPriority`, responsive `sizes`, and must not be hidden behind the preloader in a way that delays LCP. The preloader overlays the hero; it must not gate its render.

### Answers from the user (2026-11-20)

1. **Brand: Fastrans**, a fintech app for transferring money.
2. **Imagery: free stock (Unsplash), downloaded** into `public/images` and served through `next/image`.
3. **Contact form**: React Hook Form + Zod with server-action validation. Sending is marked TODO until a provider is chosen. No fake success state.
4. **Git**: work on branch `feature/premium-redesign`, with one commit per phase. The scaffold checkpoint is `21f9291`.

### What "Fastrans" changes in the brief

The brief was written for a generic corporate firm. For a money-transfer app the 13 sections map like this:

| Brief section | Fastrans version |
|---|---|
| Brand introduction | Manifesto: money that moves at the speed of a message |
| About | Company story and mission (sample) |
| Services and expertise | Product capabilities: send, receive, multi-currency wallet, business payouts |
| Selected projects | "How it works" product showcase / transfer corridors (horizontal gallery). A fintech has no client portfolio. `/projects` becomes product and use-case stories. |
| Approach / methodology | Security and trust: encryption, compliance, fraud monitoring (pinned storytelling) |
| Statistics | Sample metrics, clearly marked "Sample" |
| Testimonials | Sample customer quotes, clearly marked "Sample" |
| Insights | Editorial: money, remittance, product updates (sample articles) |
| Contact CTA | Download the app / talk to sales |

**Compliance guardrail:** no real fees, exchange rates, transfer times, licences, regulators, supported countries or security certifications. Every such claim stays labelled sample until the user provides real ones. Financial claims carry legal weight.

**Updated 2026-12-03 (content pages build):** on the owner's instruction the site now names Sudan as the destination and the United States, the United Kingdom, Canada and Europe as sending regions. Everything else in the guardrail stands: facts come only from `src/data/facts.ts`, and an unfilled fact renders a visible marker and keeps its page out of search. The build plan for these pages is summarised in `docs/ROADMAP.md`.

**Design direction:** minimal luxury stays, in the "private banking" register, using Obsidian, Ivory and Champagne from the brief. Fraunces + Inter Tight still fits. Imagery is cinematic, human and architectural (cities, hands, light) rather than stock "phone with app" shots. A device frame showing a styled UI mock can appear in the hero and the product showcase.

## Phase 2: Design system and architecture ✅ (2026-11-20)

### Done

- **Tokens** (`src/app/globals.css` `@theme`): palette, fluid display scale (`text-display-xl|lg|md|sm`, `text-lead`, `text-eyebrow`), `px-gutter`, `py-section`, `max-w-site`, CSS easing/duration vars.
- **Theming:** semantic tokens `background`, `foreground`, `subtle`, `accent` and `line` switch per section with `data-theme="dark"`. Components never hard-code light or dark colours.
- **Contrast fixes:** the brief's Muted Grey (4.01:1 on Ivory) and Champagne (2.85:1) fail AA as text. They are kept for decoration only. Text uses `muted-ink` (#65645e, 5.2:1) and `champagne-ink` (#786244, 5.1:1), and dark sections use `muted-light` and `champagne-light`. The focus ring uses `accent`.
- **Fonts:** Fraunces (variable, `opsz` and `SOFT` axes) as `font-display`, and Inter Tight as `font-sans`, both through `next/font`.
- **Motion tokens** (`src/lib/animations.ts`): eases, durations, staggers, trigger positions, and media queries (`REDUCED_MOTION`, `FINE_POINTER`, `DESKTOP`).
- **Content model** (`src/types`): every type has `isSample`. `ImageAsset` requires alt text and intrinsic size. Data rewritten for Fastrans in `src/data/` (`services`, `projects`, `insights`, `company` (stats, testimonials, principles), `images`, `navigation`). No fees, rates, speeds, countries or licences.
- **UI primitives** (`src/components/ui`): `Container`, `Eyebrow`, `SectionHeading`, `SampleBadge`, `AnimatedLink` (CSS-only underline), `Button`/`ButtonLink`.
- **Accessibility groundwork:** skip link, `id="main"` landmark, focus-visible ring, and `.js [data-reveal]` hiding gated behind both JS and `prefers-reduced-motion: no-preference`.
- **Images:** 12 CC0 StockSnap photos in `public/images`, credited in `CREDITS.md`. They are only 960px: the full-resolution downloads on StockSnap and Unsplash sit behind bot challenges, which I did not bypass. Layouts must use them at about half the viewport width or less until full-resolution originals replace them under the same file names.
- **`/styleguide`**: dev-only design system reference. Returns 404 in production.

### Validation

- `tsc`, lint and `next build` (24 pages) pass.
- `/styleguide` checked in a browser at 1440px: fonts load, the dark theme flips the tokens, and the skip link stays hidden until focused.

### Known gaps, handled later

- Navbar, Footer, sections and inner pages still use scaffold styling (Phase 3).
- ScrollSmoother is still in place, and the switch to Lenis happens in Phase 4. It also breaks full-page screenshots, so use viewport screenshots for now.

## Phase 3: Static website ✅ (2026-11-20)

### Done

- **Home**, in order: Hero (dark), BrandIntro (manifesto with inline image chips), About (deep), Services/Product (dark), Projects/Stories, Approach/Security (dark), Statistics (deep), Testimonials, Insights/Journal, ContactCTA (dark silk), Footer (dark, oversized wordmark). Light, deep and dark tones alternate for rhythm.
- **Layout:** Navbar (`mix-blend-difference`, legible over any tone, animated underlines), MenuOverlay (numbered serif links, Escape closes, `inert` when closed).
- **New UI:** `Section` (tone), `PageShell` (editorial page header), `TransferCard` (illustrative product UI with no fees, rates or timings), `InlineImage`, `StoryCard`, `InsightCard`, `StatsGrid`, `ServiceList`, `NextLink`, `Prose`.
- **Inner pages:**
  - About: story plus reused Security, Numbers and CTA sections.
  - Product: index and detail with a features list.
  - Stories: index and detail.
  - Journal: index and article.
  - Contact: form and details.
  - Privacy: a clearly labelled sample outline that needs legal review.
- **Contact form:** RHF + Zod (`src/lib/validation/contact.ts`, shared by client and server), with a `useActionState` server action in `src/lib/contact-actions.ts`. Works without JS. Includes a honeypot field. Success says "checked but **not sent**", and focus moves to it. Delivery is a marked TODO.
- Removed `Expertise.tsx` (became `Statistics`) and `CardGrid`. Installed RHF 7.92, Zod 4.6, `@hookform/resolvers` 7.0 and Lucide 1.76.

### Validation and fixes

- `tsc`, lint and `next build` (24 pages) pass.
- Checked in a browser at 1440 and 390px with reduced-motion emulation (which disables ScrollSmoother, so full-page screenshots work). Fixed:
  - Mobile hero overlap: the image now flows in the layout below `lg`.
  - A stranded full stop after an inline image.
  - The form success message scrolling out of view.
  - Detail-page LCP images not loaded eagerly. Uses Next 16 `preload` (`priority` is deprecated) and `loading="eager"`.
  - Form control borders at 1.29:1, below WCAG 1.4.11's 3:1. They now use `border-subtle` at 5.2:1.
- No horizontal overflow at 390px. Mobile menu, client validation (errors linked with `aria-describedby`, focus on the first invalid field) and server action round trip all verified.

### Not yet verified

- Server-side validation with JS disabled. It uses the same schema, but hasn't been exercised separately.

## Phase 4: Brand integration and animation infrastructure ✅ (2026-11-20)

### 4a: Brand identity (client supplied the logo and palette)

- **Name:** Fastrans. The supplied wordmark image reads "FASTARNS", which the client confirmed is a typo. The wordmark is set in type (Sora, bold, tracked uppercase) instead of using the image.
- **Palette:** Midnight Navy `#101d36` (dark sections), Premium Teal `#00bfa6`, Growth Lime `#a6e85b`, plus Mist neutrals. AA text variants: `teal-ink` `#007366` (5.3:1 on mist), `slate` `#5a6475` (5.5:1), `slate-light` `#97a3b8` (6.6:1 on navy). Teal and Lime are decoration-only on light surfaces.
- **Typography:** the client chose a geometric sans over the brief's editorial serif. Display is Sora 600 (no italic, so emphasis is colour-only). Display scale reduced about 15% for Sora's width.
- **Logo:** emblem traced to SVG paths from the supplied PNG and verified by overlay (`components/ui/Logo.tsx`). The top bar uses `currentColor` so it works on navy. Favicon is `src/app/icon.svg`; the old `favicon.ico` was removed.
- **Nav:** floating mist pill with the full-colour logo, which keeps brand colours intact over any section (replaces `mix-blend-difference`), plus a "Get early access" CTA. Footer ends in an emblem and wordmark lockup.

### 4b: Animation infrastructure

- **Lenis** replaces ScrollSmoother (removed entirely). One instance (`src/lib/scroll.ts`), driven by `gsap.ticker`, feeding `ScrollTrigger.update`, with anchor offset for the nav. Skipped under reduced motion; touch keeps native scroll. The route-change sync (inside Suspense, because `usePathname` is URL data) resets scroll and refreshes triggers. The menu overlay locks scroll.
- **`useGsap`** wraps `useGSAP` and `gsap.matchMedia`: reduced motion means nothing runs, and `desktopOnly` is available for pin, parallax and horizontal effects.
- **Primitives:** `TextReveal` (masked lines, words or chars via SplitText with `autoSplit`; SplitText keeps an `aria-label`), `Reveal` (fade and rise with item stagger), `ImageReveal` (clip-path wipe plus settle), `Parallax`, `CountUp` (server renders the final value), `MagneticButton` (wrapper, fine pointer only).
- **Removed the CSS pre-hide** (`.js [data-reveal]`) and the inline `js` script. Content can never be stranded invisible: GSAP hides it in a layout effect only when it is about to animate, and the preloader covers above-the-fold content on first load.
- **Page transitions:** React `<ViewTransition>` in `template.tsx`. The old page sinks and dims while the new page wipes up (CSS). The nav is anchored through `viewTransitionName`. Pointer events pass through. Reduced motion gives an instant swap.
- **`/styleguide` motion lab** exercises every primitive.

### Validation

- `tsc`, lint and `next build` (24 pages) pass.
- **Motion on (Chromium):** Lenis active; chars split with `aria-label` intact; CountUp ends exactly on 4.8; navigation home → /services → /services/wallet fires a view transition, resets scroll to 0, and produces no console errors or instant-navigation warnings.
- **Reduced motion:** Lenis off, no split, CountUp shows the real value, zero hidden elements.
- Console errors seen mid-session were from HMR while files were being edited (stale `ScrollSmoother` import) and are gone on a fresh load.
- **Unreproduced:** one browser-automation evaluate stalled for about 5 minutes under reduced motion. Re-running it found normal timer latency (505ms for a 500ms timer) and a 55ms longest task. Most likely an automation-bridge stall. Watch for it in Phase 9 QA.

### Note for later phases

Primitives exist but are not yet applied to sections. Phases 5 and 6 apply them. The Preloader is still the Phase 1 counter: Phase 5 rebuilds it around the emblem, with real readiness instead of a fixed delay.

## Phase 5: Preloader, hero and navigation motion ✅ (2026-11-20)

### Done

- **Intro gate (`src/lib/intro.ts`):** a tiny inline script in `<head>` (pattern from the bundled "preventing flash before hydration" guide) decides before first paint whether the preloader plays. It plays only when JS runs, there is no reduced-motion preference, and it hasn't played this browser session (`sessionStorage`). Otherwise the preloader markup is `display:none` from the first byte, so no-JS, reduced-motion and repeat visits never see it and nothing flashes. `<html>` has `suppressHydrationWarning`; the preloader re-applies the attribute after Strict Mode's dev remount resets it.
- **Preloader:** the emblem's three bars sweep in, then the wordmark rises and a teal progress hairline fills. This intro is CSS, so it animates from first paint even before hydration. JS then waits for the CSS intro to finish, plus fonts and the hero image decode (`[data-intro-media]`), with a 1.25s floor and a 2.5s ceiling on assets. The bars then shoot forward and the curtain lifts. It signals `revealIntro()` as the curtain starts, so the hero and nav animate in underneath it. A CSS failsafe hides it after about 4.5s if the bundle never hydrates. JS scroll lock (not CSS) holds during the intro, so a failed bundle can't leave the page unscrollable.
- **Hero (`HeroMotion` client wrapper; content stays server-rendered):** eyebrow rises, headline words rise through line masks (SplitText created at play time, reverted on completion), the image box wipes up while the photo settles from a zoom, the transfer card lifts in with a slight rotation, then copy, CTAs and scroll cue stagger in. Desktop scroll parallax: the image drifts in an oversized layer and the headline rises slightly. New scroll cue: a hairline track with a travelling teal segment (CSS, motion-safe only).
  - **When the entrance plays:** after the preloader, on any client-side navigation to home, and on Activity re-show after navigating back. **Never** on a hydrated first paint without a preloader (a reload in the same session), because the server HTML is already on screen. Hydration is detected with `useSyncExternalStore`'s server snapshot, and "first paint" with `hasNavigated()` from the route listener, which is deterministic under Strict Mode.
- **Navigation:** active section keeps its underline and gets `aria-current="page"` (`usePathname` inside Suspense, with a fallback without the active state). Magnetic "Get early access". Drops in as the preloader lifts. Tucks away when scrolling down past 160px and returns on any scroll up; always shown near the top, while the menu is open, and whenever keyboard focus (`:focus-visible`) is inside it.
- **Menu overlay:** focus moves to the first link on open and returns to the toggle on close. Everything except the header and overlay is `inert` while open. Ref-counted scroll lock. Closes faster than it opens. Closes itself when the viewport crosses into the desktop layout. A rule under the links draws in.
- **Infrastructure:** `useGsap` now passes `contextSafe` for anything created later (signal callbacks, handlers), so it is still reverted with the component. `lockScroll()` is ref-counted and returns a release function (it previously let the menu's mount unlock other locks, and could strand `overflow:hidden` if Lenis appeared between lock and unlock). `html { scrollbar-gutter: stable }` so locking never shifts the layout; the gutter is painted navy while a navy overlay covers the page.

### Validation (Chromium, dev; 1440px and 390px)

| Scenario | Result |
|---|---|
| First visit (session cleared) | Preloader lifts at about 2.4s (dev); the hero entrance and nav drop-in start under the lifting curtain. Scroll locked during, released after |
| Reload, same session | No preloader, hero untouched (no split, no inline styles) |
| Land on /about, then home | Entrance plays on client mount |
| Home → Product → home (Activity re-show) | Entrance plays once: 8 split fragments, not doubled; reverted after |
| Reduced motion | No `data-intro`, no preloader, no hero or nav transforms, native scroll |
| JS disabled | No overlay; full page visible |
| Inline script ran but JS chunks blocked | Overlay hidden by the failsafe at about 4.5s; page scrolls |
| Hide-on-scroll | Hides on scroll down, returns on scroll up and on keyboard Tab into the header |
| Menu at 390px | Focus to first link, background inert, scroll locked; Escape closes and returns focus; resize to desktop closes; link navigation lands at top with everything restored |

- `tsc`, lint and `next build` (24 pages) pass. The production HTML has the intro script inside `<head>` and `aria-current` on inner pages.
- Console clean across all runs.

### Fixed during validation

- The hero played under the preloader in dev: a timeout-based "first pass" guard lost the race with Strict Mode's re-run. Replaced it with the deterministic `hasNavigated()`.
- The nav never hid after a mouse click on a nav link, because the click leaves focus in the header. The visibility rule now checks `:focus-visible` only.
- With a CSS scroll lock, a failed bundle left the page unscrollable. A delayed keyframe meant to release it never took effect: its `animation` declaration and the whole `@keyframes` block were missing from the served CSS (cause not isolated). Scroll locking moved to JS.
- The reserved scrollbar gutter showed as a light strip beside the open menu (desktop-style scrollbars). Fixed with `html:has(#menu-overlay:not([inert]))`.

### Not yet verified

- Production-build timing in a real browser. Browser automation dropped at the end of the session (all Node processes were force-stopped, including the browser tool's). Re-check, including on throttled CPU and network.
- Hero at 390px after the markup change (card wrapper, oversized parallax layer). No screenshot was taken.
- Menu under reduced motion (open now forces an immediate render before moving focus).
- First visit landing on an inner page (preloader with no hero image to wait for).
- Safari and Firefox.

### Risk carried into Phase 6

`TextReveal`, `Reveal` and `ImageReveal` create their `gsap.from` and ScrollTrigger at mount. Anything already in view at load fires immediately on hydration: on a reload, visible server HTML flashes out and back; on a first visit, it plays unseen under the preloader. This is the bug fixed in the hero. Extract the hero's gate (hydration check, `hasNavigated()`, `introPlaying()` and `onIntroReveal`) into a shared hook before adding above-the-fold reveals.

## Phase 6: Scroll animations and section interactions ✅ (2026-11-20)

### Done

- **Shared entrance gate:** `useGsap(cb, ref, { entrance: true })`. This is the Phase 5 hero rule, generalised: run on client mount and after any navigation; on a first paint with the preloader, run as it lifts; on a first paint without it, run only for elements entirely below the fold. `HeroMotion`, `TextReveal`, `Reveal`, `ImageReveal`, `CountUp`, `ScrubText` and `FocusList` all use it.
- **Accessibility rules for text motion:**
  - `TextReveal` keeps SplitText's `aria-label` only on headings. Paragraphs and quotes use `aria: "none"`, so the fragments stay readable to assistive tech.
  - Section `aria-labelledby` ids now sit on the heading element itself (`SectionHeading` has an `id` prop), so names survive the split.
  - `Reveal` and the hero fade with `opacity`, not `autoAlpha`. `visibility: hidden` would remove not-yet-revealed content from the accessibility tree.
- **Home sections:**
  - Section headings: the eyebrow fades up, the title rises line by line, then the lead.
  - Manifesto: words brighten as you read (`ScrubText`, scrubbed).
  - About: the image wipes in from the side, with desktop parallax.
  - Product: rows rise in sequence.
  - Stories: horizontal gallery on desktop (`HorizontalGallery`). The section pins at viewport height and the track moves sideways (761px at 1440). Keyboard focus on a card scrolls the page to it. Below desktop, under reduced motion or without JS, it is a stacked grid or a native horizontal scroller (`overflow-x: auto`; JS switches it to `clip`).
  - Security: the image stays in place with **CSS `sticky`** (not JS pinning) while the principles scroll past, each brightening near the middle of the screen (`FocusList`, desktop only).
  - Numbers: cells rise in sequence and figures count up from the moment they enter. "24/7" is not counted (`count: false` in data).
  - Voices: lead quote by lines; supporting quotes in sequence.
  - Journal: cards in sequence.
  - Closing CTA: headline by words, background parallax, magnetic primary button.
- **Inner pages:** the `PageShell` header (eyebrow, h1 by words, lead) animates on client navigation and after the preloader. On a reload it is left as rendered.
- **Cursor follower (`Cursor`):** a teal ring that trails the pointer, grows over links and buttons, and shows a label over `[data-cursor]` ("View" on stories, "Open" on product rows, "Read" on articles). The native cursor stays visible. It is mouse-only, skipped under reduced motion, `pointer-events: none`, `aria-hidden`, and kept out of view-transition snapshots.

### Validation

Headless Chrome via a local Playwright script (the browser MCP stayed disconnected), at 1440px and 390px, in dev plus a production run.

| Check | Result |
|---|---|
| Reload, same session (home and /about) | Hero and inner h1 untouched: no split, no inline styles |
| Below-fold heading on reload | Held in its start state until scrolled to, then animates |
| 3450px down /about → home | Scroll at 0. Mid-page reveals not fired early; they play on arrival |
| Gallery | Pins, translates 0 → -761px. Next section's reveal waits for its own entry. Keyboard focus on card 3 puts it fully in view |
| Home → Product → home (Activity) | One pin spacer, gallery works again |
| Security sticky | Image holds at 112px for about 600px of scroll while items brighten 0.35 → 1 |
| Count-up | Ends on 120k, 38, 4.8/5. 24/7 static. Mobile counts as each figure enters |
| Reduced motion | No splits, no pin, gallery natively scrollable, cursor hidden. Only hover-only arrow icons are at opacity 0 |
| 390px | No pin, no horizontal overflow (scrollWidth 390), cursor hidden, stacked stories. Hero card layout checked |
| Accessibility tree | Every section is named by its heading; manifesto reads as one paragraph |
| Production | Preloader gone at about 3.3s with the hero entrance under way; reload leaves the hero untouched; console clean |

- `tsc`, lint and `next build` (24 pages) pass.

### Fixed during validation

- The security image only held for about 350px: more list spacing on desktop and a shorter image.
- A mobile figure sat on screen at "0.0/5" before counting. Counting now starts on entry.
- Not-yet-revealed content was hidden from screen readers (`autoAlpha`). Changed to opacity.

### Notes

- Dev-only LCP warnings appeared during tests for mid-page images. They are an artefact of programmatic scrolling with no user input. Real scrolling ends LCP measurement.
- Still unverified from Phase 5: menu under reduced motion, first visit landing on an inner page, Safari and Firefox.

## Phase 7: Responsive refinement ✅ (2026-11-20)

### Done

- **Real window heights.** Phase 6 was validated in a full 1440×900 headless window, but a browser on a 1440×900 laptop leaves about 790px. Measured at 1440×790, 1536×730 and 1366×650, the pinned Stories cards ran 80–110px off the bottom of the screen, and the sticky Security image was cut off.
  - Gallery cards are now sized by height as well as width: `min(26vw, (100svh − 21rem) × 0.8)`. Section padding and stagger offset are reduced.
  - The gallery pins only at `(min-height: 560px)` (`TALL_ENOUGH_TO_PIN`, via the new `useGsap` `media` option). Shorter windows keep the native scroller.
  - The Security image is capped at `100svh − 9rem`.
- **Pin spacing vs restored scroll.** Pinning adds the travel distance as spacing below the gallery. A reload or `/#hash` landing below it put content 761px off (worse in dev). `HorizontalGallery` now shifts the scroll by the same amount when the pin is added or removed while the section is above the viewport, calling `lenis.resize()` first so Lenis doesn't clamp to the old page height. Crossing the desktop breakpoint uses the same path.
- **Reload keeps its position.** `RouteScrollSync` reset scroll to the top on its first mount, so every reload jumped back to the top (since Phase 4). It now resets only on actual route changes.
- **Reduced-motion menu.** The menu never opened: a zero-length timeline doesn't render when played. Under reduced motion it now has no timeline and toggles visibility directly. Focus moves on the next frame, because a touch tap can refocus the toggle afterwards.
- **Global reduced-motion rule.** Transitions are now `0s`, not `0.01ms`. The near-zero transition made every property transition, including visibility, so an element shown by script was still "hidden" in that frame and couldn't take focus.
- **Hero 1024–1279px.** On short tablet and laptop screens the overhanging transfer card covered the headline. In that range it now sits inside the photo's lower-left corner at 90%.
- **Statistics:** 2 columns up to 1280px, then 4. At 1024 the 4-column labels wrapped tightly beside their badges.
- **Tap targets:** footer "Privacy" link given a 24px hit area; consent checkbox 24px (WCAG 2.5.8).
- **LCP:** the first Stories card on `/projects` and the feature card on `/insights` load eagerly (they were the LCP elements).

### Validation (headless Chrome via local Playwright; production build unless noted)

| Check | Result |
|---|---|
| Gallery fit (card bottom / viewport) | 1440×790 718/790 · 1536×730 663/730 · 1366×650 583/650 · 1920×950 879/950 · 1024×700 615/700 · 1440×900 780/900 · 1366×540 not pinned (native) |
| Sticky Security image bottom | Within the viewport at all sizes above |
| 10 routes × 320/390/768/1024/1280/1920 | No horizontal overflow; nothing outside the viewport except the deliberately off-screen honeypot |
| Mid-page reload at #numbers | Position kept, heading unsplit, figures stay at their values (no flash, no 0s) |
| Direct `/#numbers` | Same |
| Resize 900 → 1366 | Pin created; the section below still reveals on its own entry |
| Menu, reduced motion, touch, 390 | Opens instantly, focus on first link, scroll locked; Escape hides it, returns focus, unlocks |
| Menu, motion, touch, 390 | Same, animated |
| First visit landing on /about | Preloader clears at about 3.2s; h1 animates after, label intact |
| Accessibility tree, unrevealed About | Paragraphs and link exposed (opacity-only reveals confirmed) |
| Hero 1366×650, 1024×700, 1180×820 | No collisions; card clear of the headline |
| Console | Clean |

- `tsc`, lint and `next build` (24 pages) pass.

### Still unverified

- Real touch devices, iOS Safari (address-bar `svh` behaviour with the pin), Firefox.
- In dev, a mid-page reload is still off by one pin distance, because Strict Mode's mount, unmount, mount sequence fights the compensation. Production is exact.
- Reveal burst on first visit under CPU throttling (Phase 8).

## Phase 8: Performance and accessibility ✅ (2026-11-21)

Measured with headless Chrome through local Playwright and CDP. Lighthouse isn't installed and wasn't downloaded, so Core Web Vitals were collected with `PerformanceObserver` (LCP, CLS, long tasks as a TBT stand-in). Throttled runs used 4× CPU and about 1.6 Mbps with 150ms latency. axe-core 4.14 came from `node_modules`.

### Performance

- **Diagnosis.** The animation layer was about 15% of main-thread time; the rest is Next and React startup and hydration, which every page pays. Route splitting works: the form, zod and RHF chunk only arrives through idle Link prefetch, never in a page's own HTML. Per-page JS is about 265KB gz including prefetch. CSS 11KB, fonts 77KB.
- **Lazy entrance building** (`useGsap` `entrance`): below-the-fold entrances are built when within one viewport of view (IntersectionObserver, `rootMargin` bottom 100%), not all at load or at the preloader reveal. If one reaches the screen before it could be prepared (an instant jump), it stays as rendered. Forced layouts fell from 133 to 53 and style recalcs from 438 to 265 on home load.
- **Client-navigation correctness.** Mid-commit, the scroll position is transient: it sat at the new page's very bottom. After a navigation the lazy build judges "below the fold" by document position, and starts observing two frames later, after the reset. `HorizontalGallery` compensates scroll only on first paint and on media changes, never after a navigation (that compensation had pushed scroll to the bottom and fired reveals early). `useGsap` now passes `firstPaint`, `mediaChange` and `disposing()`.
- **CLS fix.** The hero headline used `max-w-[9ch]`. `ch` depends on the font, so when Sora replaced its fallback on slow connections the headline re-wrapped and the hero shifted (CLS 0.102 in about half the throttled runs). It now uses two explicit lines. CLS has been 0 on every run since.
- **Results** (production, home / about / contact):
  - Full speed: LCP 1.5s / 0.9s / 0.8s. TBT 328 / 181 / 166ms (home was 771). Longest task 228ms (was 458). CLS 0.
  - 4× CPU plus slow network:
    - Home: first visit LCP 2.6s, TBT 4.7s, CLS 0. Reload LCP 4.1s, TBT 3.6s, CLS 0. Before Phase 8: TBT about 8.3s, CLS up to 0.102.
    - Contact: first visit LCP 3.7s, TBT 5.5s. Reload LCP 2.1s, TBT 4.4s, CLS 0. One run hit TBT 10s from machine load, which full-speed runs rule out as a regression.
  - Throttled numbers on this machine vary by ±40% between runs.

### Accessibility

- **axe** (WCAG 2.0/2.1/2.2 A and AA plus best practice) on 11 routes at 1440 and 390 under reduced motion, and on home, about and contact with motion after scrolling every entrance in: **0 violations** after fixes. Fixed:
  - Heading order on /projects: cards were h3 under the h1; `StoryCard` now takes `headingLevel`.
  - The article metadata `<dl>` contained a non-dt/dd child; the badge moved outside it.
  - The 404 had no `main` landmark or skip-link target; added `app/not-found.tsx` using `PageShell`.
- **Keyboard** walk of 10 routes at both widths: order follows the layout; nothing invisible, off-screen or zero-size takes focus; every stop shows a ring. Fixed:
  - The skip link left focus on `<body>`, because Lenis intercepts anchors and `main` wasn't focusable. Now a `SkipLink` client component focuses the *visible* `main#main` (Activity keeps hidden copies), and `main` has `tabIndex={-1}`. It still works as a plain link without JS.
  - Contact fields' only focus cue was a 1px slate-to-navy underline. Now a 2px accent line.
- **Contact form.** With JS: errors are linked through `aria-describedby`, `aria-invalid` is set, focus goes to the first invalid field, and success focuses the confirmation. Without JS it now fully works:
  - The default topic is server-rendered (`defaultChecked`); it was RHF-only, so every no-JS submission failed with "choose a topic".
  - The server returns the submitted values on error, so the form is refilled instead of cleared.

### Still unverified

- Lighthouse itself, real devices, Safari and Firefox, and a screen reader by ear (axe and the accessibility tree only).

## Phase 9: Testing and polish ✅ (2026-11-21)

### Done

- **Permanent Playwright suite** (`tests/`, `playwright.config.ts`, `npm run test:e2e`). It runs against the production build in five profiles: chrome (installed Chrome), webkit, firefox, phone-chrome (Pixel 7) and phone-webkit (iPhone 14). Dev dependencies added: `@playwright/test` 1.65 and `axe-core` 4.14.1 (pinned to the version already present). WebKit and Firefox browsers installed via `npx playwright install` (with the owner's approval). **Result: 78 passed, 0 failed.** The 37 skips are deliberate: device-specific tests, Safari's default of not tabbing to links, and engine-independent axe runs on Chrome only.
- Fixed **while running the suite**, test-side only: selector collisions, a radio clicked directly instead of through its label, Firefox's shorter transform serialisation, phone figures checked before they'd scrolled into view, and a slow WebKit scroll loop.
- **Lighthouse 12** (`npx`, not added to the project) on the production build:

  | Page | Mobile perf | Desktop perf | A11y | Best practices | SEO |
  |---|---|---|---|---|---|
  | Home | 55–58 | 79–91 | 100 (was 96) | 100 | 100 |
  | About | 63 | 93 | 100 | 100 | 100 |
  | Contact | 70 | 86 | 100 | 100 | 100 |

  CLS 0 everywhere. Mobile LCP on home (3.9–4.2s) is almost all *render delay*: the hero image has loaded by about 0.7s, but the first-visit preloader and the frame's wipe hold its paint. Lighthouse always measures a first visit. This is a design trade-off for the owner (README "Open decisions").
- **Lighthouse fixes:**
  - The manifesto's unread words started at opacity 0.18 (1.4:1). The floor is now 0.5 for navy (3.2:1) and 0.72 for the teal accent (3.1:1), both above the 3:1 large-text minimum. A new test checks contrast with motion on.
  - Inline manifesto chips requested 384w images for a roughly 72px slot; `sizes` corrected.
- **Cross-engine visual check:** WebKit desktop, Firefox desktop and iPhone WebKit render the hero, manifesto, gallery, figures and form the same as Chrome, with no console or page errors.
- **Credits:** all 12 images in `public/images` are listed in `CREDITS.md`.
- **README** replaced with a handover: what the site is, how to run and test it, and the open decisions.

### Open decisions (owner)

1. Contact delivery provider (email or CRM) for `src/lib/contact-actions.ts`.
2. Real content, brand photography at full resolution, and reviewed legal text.
3. First-visit intro vs. mobile LCP: keep it, shorten it, or skip it on slow connections.
4. ~~Remove the unused `three`, `@react-three/*` and `motion` dependencies.~~ Done in roadmap step R1 (see `docs/ROADMAP.md`).

### Not verified

- Real devices (the iOS and Android profiles are emulated), and listening with a screen reader.
