import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedLink } from "@/components/ui/AnimatedLink";
import { Accent } from "@/components/ui/Accent";
import { Section } from "@/components/ui/Section";
import { cardClasses, cardImageClasses } from "@/components/ui/card";
import { CardSlider } from "@/components/animations/CardSlider";
import { getContent } from "@/data";
import { getPageCopy } from "@/i18n/pages";
import { getDictionary, localePath, type Locale } from "@/i18n";
import { cn } from "@/lib/utils";

/**
 * Home: how it works, as a card slider. Each step is a tall photo card with
 * its number, title and body over a navy scrim; the middle step shows the
 * app screen on a brand gradient.
 */
export function HomeSteps({ locale }: { locale: Locale }) {
  const t = getPageCopy(locale).home.steps;
  const { images } = getContent(locale);
  const photos = [images.appDashboard, images.guideBankak, images.homeFamily];
  return (
    <Section id="home-steps" aria-labelledby="home-steps-title">
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading eyebrow={t.eyebrow} index="02" id="home-steps-title" title={<Accent parts={t.title} />} />
          <AnimatedLink href={localePath(locale, "/how-it-works")}>{t.link}</AnimatedLink>
        </div>
        <CardSlider count={t.items.length} label={t.title.join(" ")} labels={getDictionary(locale).common.slider} className="mt-16">
          {t.items.map((step, i) => {
            const photo = photos[i % photos.length];
            const screen = photo === images.appDashboard;
            return (
              <li key={step.title} data-card className={cn(cardClasses, "aspect-[4/5] bg-navy text-mist sm:aspect-[5/4]")}>
                {screen ? (
                  <div aria-hidden className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,var(--color-teal)_0%,transparent_55%),radial-gradient(circle_at_20%_90%,var(--color-lime)_0%,transparent_45%)] opacity-40" />
                ) : null}
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(min-width: 1024px) 40vw, (min-width: 640px) 58vw, 82vw"
                  className={cn(cardImageClasses, screen && "object-contain! p-10 pb-40")}
                  style={{ objectPosition: photo.position }}
                />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy via-navy/55 to-transparent" />
                <span
                  aria-hidden
                  className="absolute end-6 top-6 grid size-12 place-items-center rounded-full border border-white/25 font-display text-teal backdrop-blur-sm"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="absolute inset-x-0 bottom-0 p-7 sm:p-8">
                  <h3 className="font-display text-2xl sm:text-3xl">{step.title}</h3>
                  <p className="mt-3 max-w-xs text-mist/80 text-pretty">{step.body}</p>
                  <span
                    aria-hidden
                    className="mt-6 block h-0.5 w-10 origin-left rounded-full bg-lime transition-transform duration-(--duration-base) ease-(--ease-out-expo) group-hover:scale-x-[2.5] rtl:origin-right"
                  />
                </div>
              </li>
            );
          })}
        </CardSlider>
      </Container>
    </Section>
  );
}
