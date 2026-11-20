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

## Phases 2–9

Plans are written at the start of each phase.
