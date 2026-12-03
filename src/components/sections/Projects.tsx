import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedLink } from "@/components/ui/AnimatedLink";
import { StoryCard } from "@/components/ui/StoryCard";
import { Section } from "@/components/ui/Section";
import { HorizontalGallery } from "@/components/animations/HorizontalGallery";
import { getContent } from "@/data";
import { getDictionary, localePath, type Locale } from "@/i18n";
import { cn } from "@/lib/utils";

/**
 * Use-case stories.
 * - Desktop: one horizontal track (intro panel, story cards, closing link)
 *   that moves sideways while the section is pinned. The section is
 *   viewport-height there and cards are sized by height as well as width,
 *   so the pinned frame always fits the window.
 * - Below desktop: heading, then a stacked / two-column grid.
 * Without JS or with reduced motion on desktop the track scrolls natively.
 */
export function Projects({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const { projects } = getContent(locale);
  return (
    <Section id="stories" aria-labelledby="stories-title" className="lg:flex lg:min-h-svh lg:flex-col lg:justify-center lg:py-12">
      <Container className="lg:max-w-none lg:px-0">
        <HorizontalGallery trackClassName="grid gap-16 sm:grid-cols-2 lg:items-start lg:gap-[4vw] lg:px-gutter">
          <div className="flex flex-col gap-8 sm:col-span-2 lg:w-[30vw] lg:self-center lg:pe-[2vw]">
            <SectionHeading eyebrow={t.stories.eyebrow} index="04" id="stories-title" title={t.stories.title} />
            <p className="max-w-sm text-subtle text-pretty">
              {t.stories.lead}
            </p>
          </div>
          {projects.map((story, i) => (
            <div
              key={story.slug}
              data-gallery-item
              data-cursor={t.common.cursor.view}
              // Sized by height too, so the pinned frame (padding + offset +
              // 4:5 image + ~200px of text) always fits the window.
              className={cn("shrink-0 lg:w-[min(26vw,calc((100svh-21rem)*0.8))]", i % 2 === 1 && "lg:mt-10")}
            >
              <StoryCard locale={locale} story={story} index={i} />
            </div>
          ))}
          <div data-gallery-item className="flex items-center sm:col-span-2 lg:w-[22vw] lg:self-center">
            <Link
              href={localePath(locale, "/projects")}
              className="group hidden size-[18vw] flex-col items-center justify-center gap-3 rounded-full border border-line font-display text-display-sm transition-colors hover:border-foreground lg:flex"
            >
              {t.stories.all}
              <ArrowRight aria-hidden className="size-6 transition-transform duration-(--duration-base) group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" />
            </Link>
            <AnimatedLink href={localePath(locale, "/projects")} className="lg:hidden">
              {t.stories.all}
            </AnimatedLink>
          </div>
        </HorizontalGallery>
      </Container>
    </Section>
  );
}
