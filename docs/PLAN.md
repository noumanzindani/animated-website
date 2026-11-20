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
- **Contact form:** RHF + Zod (`src/lib/validation/contact.ts`, shared by client and server), with a `useActionState` server action in `src/app/contact/actions.ts`. Works without JS. Includes a honeypot field. Success says "checked but **not sent**", and focus moves to it. Delivery is a marked TODO.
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

## Phases 4–9

Plans are written at the start of each phase.
