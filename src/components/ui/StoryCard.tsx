import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/types";
import { SampleBadge } from "./SampleBadge";
import { cn } from "@/lib/utils";
import { localePath, type Locale } from "@/i18n";

/** Use-case story card: tall image, audience, title, summary. */
export function StoryCard({
  locale,
  story,
  index,
  eager = false,
  headingLevel: H = "h3",
  className,
}: {
  locale: Locale;
  story: Project;
  index: number;
  /** Load immediately: set on a card that is the page's largest above-the-fold image. */
  eager?: boolean;
  /** h2 when the cards sit directly under the page h1 (the /projects index). */
  headingLevel?: "h2" | "h3";
  className?: string;
}) {
  return (
    <article className={cn("group relative", className)}>
      <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-mist-deep">
        <Image
          src={story.image.src}
          alt={story.image.alt}
          fill
          loading={eager ? "eager" : undefined}
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-(--duration-base) ease-(--ease-out-expo) group-hover:scale-[1.03]"
        />
      </div>
      <div className="mt-6 flex items-center justify-between gap-4 text-eyebrow uppercase text-subtle">
        <span>
          <span className="font-display normal-case tracking-normal text-accent">{String(index + 1).padStart(2, "0")}</span>
          <span className="ms-3">{story.audience}</span>
        </span>
        <SampleBadge locale={locale} show={story.isSample} />
      </div>
      <H className="mt-4 font-display text-display-sm">
        <Link href={localePath(locale, `/projects/${story.slug}`)} className="after:absolute after:inset-0">
          {story.title}
        </Link>
      </H>
      <p className="mt-3 max-w-sm text-subtle text-pretty">{story.summary}</p>
      <ArrowUpRight
        aria-hidden
        className="absolute end-4 top-4 size-6 text-mist opacity-0 rtl:-scale-x-100 transition-opacity duration-(--duration-fast) group-hover:opacity-100"
      />
    </article>
  );
}
