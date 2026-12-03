import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { TransferCard } from "@/components/ui/TransferCard";
import { HeroMotion } from "@/components/animations/HeroMotion";
import { MagneticButton } from "@/components/animations/MagneticButton";
import { getContent } from "@/data";
import { LAUNCH } from "@/data/facts";
import { StoreBadges } from "@/components/ui/StoreBadges";
import { byLaunch } from "@/lib/rich";
import { getPageCopy } from "@/i18n/pages";
import { localePath, type Locale } from "@/i18n";

/**
 * Full-screen dark hero.
 * - Mobile/tablet: stacked flow (headline → framed image + card → lead → CTAs).
 * - Desktop: the image frame is pulled out of flow to the right column and the
 *   headline overlaps it slightly (editorial layering).
 * - The image is the LCP element, hence `preload`. [data-intro-media] makes
 *   the preloader wait for it to decode before lifting.
 * - Motion (entrance after the preloader, desktop parallax) lives in
 *   HeroMotion and targets the data-hero-* attributes; the markup is
 *   complete and visible without it.
 */
export function Hero({ locale }: { locale: Locale }) {
  const t = getPageCopy(locale);
  const hero = t.home.hero;
  const notice = byLaunch(hero.notice, LAUNCH);
  const { images } = getContent(locale);
  return (
    <HeroMotion
      data-theme="dark"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-background text-foreground lg:min-h-svh"
    >
      <Container className="flex flex-col pb-12 pt-32 sm:pt-40 lg:min-h-svh lg:pb-10">
        <p data-hero-eyebrow className="text-eyebrow uppercase text-subtle">
          {hero.eyebrow}
        </p>

        {/* Explicit lines, not a ch-based max-width: "ch" changes with the
            font, so the headline re-wrapped (and the hero jumped) when Sora
            replaced its fallback on slow connections. Three lines, one size
            down from the old two-line headline, so it clears the photo. */}
        <h1 id="hero-title" data-hero-title className="relative z-10 mt-8 font-display text-display-lg lg:max-w-[58%]">
          {hero.title.slice(0, -1).map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}{" "}
          <em className="block text-accent">{hero.title[hero.title.length - 1]}</em>
        </h1>

        {/* Image frame: in flow on mobile, absolute right column on desktop.
            The wipe clips the inner box only, so the card (which overhangs it) is never cut. */}
        <div className="relative mt-12 mb-10 sm:mb-16 lg:absolute lg:inset-y-28 lg:end-gutter lg:m-0 lg:w-[38vw] xl:w-[34vw]">
          <div
            data-hero-frame
            data-intro-media
            className="relative aspect-[4/5] overflow-hidden rounded-sm sm:aspect-[16/10] lg:aspect-auto lg:h-full"
          >
            {/* Oversized drift layer for the parallax, so edges never show while it moves. */}
            <div data-hero-drift className="absolute inset-x-0 -top-[6%] -bottom-[6%]">
              <Image
                src={images.heroSender.src}
                alt={images.heroSender.alt}
                fill
                preload
                sizes="(min-width: 1280px) 34vw, (min-width: 1024px) 38vw, 100vw"
                className="object-cover"
                style={{ objectPosition: images.heroSender.position }}
              />
            </div>
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy/70 via-navy/10 to-transparent" />
          </div>
          <div
            data-hero-card
            // 1024–1279px: inside the photo's lower-left corner (overhanging
            // it would cover the headline on short tablet/laptop screens).
            className="absolute -bottom-10 start-4 origin-bottom-left rtl:origin-bottom-right sm:start-auto sm:end-6 lg:bottom-6 lg:start-6 lg:end-auto xl:-start-24 xl:bottom-16"
          >
            <TransferCard locale={locale} className="origin-bottom-left rtl:origin-bottom-right scale-[0.85] sm:scale-100 lg:scale-90 xl:scale-100" />
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-8 lg:mt-auto lg:max-w-[46%]">
          <p data-hero-fade className="max-w-md text-lead text-subtle text-pretty">
            {hero.lead}
          </p>
          <div data-hero-fade className="flex flex-wrap items-center gap-4">
            <MagneticButton>
              <ButtonLink href={LAUNCH.state === "open" ? LAUNCH.appUrl : localePath(locale, "/contact")}>
                {byLaunch(t.cta.primary, LAUNCH)}
              </ButtonLink>
            </MagneticButton>
            <ButtonLink href={localePath(locale, "/how-it-works")} variant="outline">
              {hero.secondary}
            </ButtonLink>
          </div>
          <StoreBadges locale={locale} />
          {notice && (
            <p data-hero-fade className="max-w-md border-s-2 border-highlight ps-4 text-sm text-subtle text-pretty">
              {notice}
            </p>
          )}
        </div>

        <a
          data-hero-fade
          href="#home-who"
          className="group mt-12 hidden items-center gap-4 self-start text-eyebrow uppercase text-subtle transition-colors hover:text-foreground lg:flex"
        >
          <span aria-hidden className="relative block h-12 w-px overflow-hidden bg-line">
            <span className="absolute inset-x-0 top-0 block h-1/3 bg-highlight motion-safe:animate-[scroll-cue_2.4s_var(--ease-in-out-quart)_infinite]" />
          </span>
          {hero.scrollCue}
        </a>
      </Container>
    </HeroMotion>
  );
}
