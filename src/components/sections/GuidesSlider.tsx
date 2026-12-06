import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedLink } from "@/components/ui/AnimatedLink";
import { Accent } from "@/components/ui/Accent";
import { Section } from "@/components/ui/Section";
import { cardClasses, cardImageClasses } from "@/components/ui/card";
import { CardSlider } from "@/components/animations/CardSlider";
import { getContent } from "@/data";
import { liveGuides } from "@/data/guides";
import { getPageCopy } from "@/i18n/pages";
import { getDictionary, localePath, type Locale } from "@/i18n";
import { cn } from "@/lib/utils";

/** Home: the Journal's guides as a card slider (same data as /insights). */
export function GuidesSlider({ locale }: { locale: Locale }) {
  const { journal, guides } = getPageCopy(locale);
  const { images } = getContent(locale);
  const t = getDictionary(locale);
  const live = liveGuides();
  if (live.length === 0) return null;
  return (
    <Section id="home-guides" tone="deep" aria-labelledby="home-guides-title">
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading eyebrow={journal.eyebrow} id="home-guides-title" title={<Accent parts={journal.heading} />} />
          <AnimatedLink href={localePath(locale, "/insights")}>{t.nav.insights}</AnimatedLink>
        </div>
        <CardSlider count={live.length} label={journal.heading.join(" ")} labels={t.common.slider} className="mt-16">
          {live.map((g) => {
            const image = images[g.image];
            return (
              <li key={g.slug} data-card data-cursor={t.common.cursor.read} className={cn(cardClasses, "bg-background")}>
                <Link href={localePath(locale, `/insights/${g.slug}`)} className="flex h-full flex-col">
                  <span className="relative block aspect-[3/2] overflow-hidden rounded-media">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes="(min-width: 1024px) 40vw, (min-width: 640px) 58vw, 82vw"
                      className={cardImageClasses}
                      style={{ objectPosition: image.position }}
                    />
                  </span>
                  <span className="flex flex-1 flex-col p-6 sm:p-7">
                    <span className="text-eyebrow uppercase text-accent">{journal.eyebrow}</span>
                    <span className="mt-3 font-display text-2xl text-balance">{guides[g.slug].heading.join(" ")}</span>
                    <span className="mt-3 line-clamp-3 text-sm text-subtle">{guides[g.slug].meta.description}</span>
                    <span className="mt-auto flex items-center gap-2 pt-6 text-sm font-medium">
                      {journal.read}
                      <ArrowUpRight
                        aria-hidden
                        className="size-4 transition-transform duration-(--duration-base) group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5"
                      />
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </CardSlider>
      </Container>
    </Section>
  );
}
