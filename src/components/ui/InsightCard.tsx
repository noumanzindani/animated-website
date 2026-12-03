import Image from "next/image";
import Link from "next/link";
import type { Insight } from "@/types";
import { SampleBadge } from "./SampleBadge";
import { cn, formatDate } from "@/lib/utils";
import { fill, getDictionary, localePath, type Locale } from "@/i18n";

/** Journal article card. `feature` renders the larger lead-story layout. */
export function InsightCard({
  locale,
  article,
  feature = false,
  eager = false,
  headingLevel: H = "h3",
  className,
}: {
  locale: Locale;
  article: Insight;
  feature?: boolean;
  /** Load immediately: set on a card that is the page's largest above-the-fold image. */
  eager?: boolean;
  headingLevel?: "h2" | "h3";
  className?: string;
}) {
  const t = getDictionary(locale);
  return (
    <article data-reveal-item data-cursor={t.common.cursor.read} className={cn("group relative", className)}>
      <div className={cn("relative overflow-hidden rounded-sm bg-mist-deep", feature ? "aspect-[4/3]" : "aspect-[3/2]")}>
        <Image
          src={article.image.src}
          alt={article.image.alt}
          fill
          loading={eager ? "eager" : undefined}
          sizes={feature ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"}
          className="object-cover transition-transform duration-(--duration-base) ease-(--ease-out-expo) group-hover:scale-[1.03]"
        />
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-subtle">
        <span className="uppercase tracking-[0.14em] text-accent">{article.category}</span>
        <time dateTime={article.date}>{formatDate(article.date, locale)}</time>
        <span>{fill(t.journal.minRead, { n: article.readingMinutes })}</span>
        <SampleBadge locale={locale} show={article.isSample} />
      </div>
      <H className={cn("mt-3 font-display text-balance", feature ? "text-display-md" : "text-display-sm")}>
        <Link
          href={localePath(locale, `/insights/${article.slug}`)}
          className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom rtl:bg-right-bottom bg-no-repeat transition-[background-size] duration-(--duration-base) ease-(--ease-out-expo) after:absolute after:inset-0 group-hover:bg-[length:100%_1px]"
        >
          {article.title}
        </Link>
      </H>
      {feature && <p className="mt-4 max-w-xl text-lead text-subtle text-pretty">{article.summary}</p>}
    </article>
  );
}
