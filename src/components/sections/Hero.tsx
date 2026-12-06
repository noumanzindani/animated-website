import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { TransferCard } from "@/components/ui/TransferCard";
import { HeroMotion } from "@/components/animations/HeroMotion";
import { HeroSlides, type HeroSlide } from "@/components/animations/HeroSlides";
import { MagneticButton } from "@/components/animations/MagneticButton";
import { getContent } from "@/data";
import { LAUNCH } from "@/data/facts";
import { StoreBadges } from "@/components/ui/StoreBadges";
import { byLaunch } from "@/lib/rich";
import { getPageCopy } from "@/i18n/pages";
import { getDictionary, localePath, type Locale } from "@/i18n";

/**
 * Full-screen hero slider (HeroSlides): full-bleed photos under a navy
 * scrim, the headline and buttons on the start side, floating product cards
 * on the end side (desktop), and a numbered slide bar at the bottom.
 * - The headline stays; each slide changes the line under it. Slide lines
 *   and their short names reuse existing home copy (lead, Who it is for,
 *   Trust), so the slides add no new claims and exist in both languages.
 * - Slide 1's photo is the LCP element and the only one the preloader waits for.
 * - Motion (entrance after the preloader, desktop parallax) lives in
 *   HeroMotion and targets the data-hero-* attributes; the markup is
 *   complete and visible without it.
 */
export function Hero({ locale }: { locale: Locale }) {
  const t = getPageCopy(locale);
  const hero = t.home.hero;
  const notice = byLaunch(hero.notice, LAUNCH);
  const { images } = getContent(locale);
  const slides: HeroSlide[] = [
    { image: images.heroSender, title: hero.eyebrow, kicker: hero.lead },
    { image: images.sendNileDusk, title: t.home.who.eyebrow, kicker: t.home.who.title },
    { image: images.aboutNileBoat, title: t.home.trust.eyebrow, kicker: `${t.home.trust.title} ${t.home.trust.items[0].title}` },
  ];
  return (
    <HeroMotion
      data-theme="dark"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-background text-foreground"
    >
      <HeroSlides
        slides={slides}
        labels={getDictionary(locale).common.slider}
        before={
          <>
            <p data-hero-eyebrow className="flex items-center gap-3 text-eyebrow uppercase text-mist/70">
              <span aria-hidden className="h-px w-8 bg-lime" />
              {hero.eyebrow}
            </p>
            {/* Explicit lines, not a ch-based max-width: "ch" changes with the
                font, so the headline re-wrapped (and the hero jumped) when
                Sora replaced its fallback on slow connections. */}
            <h1 id="hero-title" data-hero-title className="mt-6 font-display text-display-lg">
              {hero.title.slice(0, -1).map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}{" "}
              <em className="block text-accent">{hero.title[hero.title.length - 1]}</em>
            </h1>
          </>
        }
        after={
          <div className="mt-8 flex flex-col gap-6">
            <div data-hero-fade className="flex flex-wrap items-center gap-4">
              <MagneticButton>
                <ButtonLink href={LAUNCH.state === "open" ? LAUNCH.appUrl : localePath(locale, "/contact")}>
                  {byLaunch(t.cta.primary, LAUNCH)}
                </ButtonLink>
              </MagneticButton>
              <ButtonLink href={localePath(locale, "/how-it-works")} variant="outline" className="backdrop-blur-sm">
                {hero.secondary}
              </ButtonLink>
            </div>
            <StoreBadges locale={locale} />
            {notice && (
              <p data-hero-fade className="max-w-md border-s-2 border-highlight ps-4 text-sm text-mist/75 text-pretty">
                {notice}
              </p>
            )}
          </div>
        }
        cards={
          <>
            <div data-hero-card data-depth="28" className="relative z-10">
              <div className="float-bob">
                <TransferCard locale={locale} />
              </div>
            </div>
            <div
              data-hero-card
              data-depth="14"
              className="absolute -top-32 -end-16 hidden w-44 xl:block"
            >
              <div className="float-bob overflow-hidden rounded-[2rem] border border-white/15 bg-navy-soft/80 p-2 shadow-2xl shadow-black/40 backdrop-blur-md [animation-delay:-3s]">
                <Image
                  src={images.appDashboard.src}
                  alt=""
                  width={images.appDashboard.width}
                  height={images.appDashboard.height}
                  sizes="12rem"
                  className="h-auto w-full rounded-[1.6rem]"
                />
              </div>
            </div>
          </>
        }
      />
    </HeroMotion>
  );
}
