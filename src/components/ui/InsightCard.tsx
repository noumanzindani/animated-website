import Image from "next/image";
import Link from "next/link";
import type { ImageAsset } from "@/types";
import { cn } from "@/lib/utils";

/** Journal guide card. `feature` renders the larger lead layout. */
export function InsightCard({
  href,
  title,
  summary,
  image,
  label,
  cursor,
  feature = false,
  eager = false,
  headingLevel: H = "h3",
  className,
}: {
  href: string;
  title: string;
  summary: string;
  image: ImageAsset;
  /** Small label above the title ("Journal"). */
  label: string;
  /** Cursor follower label ("Read"). */
  cursor: string;
  feature?: boolean;
  /** Load immediately: set on a card that is the page's largest above-the-fold image. */
  eager?: boolean;
  headingLevel?: "h2" | "h3";
  className?: string;
}) {
  return (
    <article data-reveal-item data-cursor={cursor} className={cn("group relative", className)}>
      <div className={cn("relative overflow-hidden rounded-media bg-mist-deep", feature ? "aspect-[4/3]" : "aspect-[3/2]")}>
        <Image
          src={image.src}
          alt={image.alt}
          fill
          loading={eager ? "eager" : undefined}
          sizes={feature ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"}
          className="object-cover transition-transform duration-(--duration-base) ease-(--ease-out-expo) group-hover:scale-[1.03]"
        />
      </div>
      <p className="mt-5 text-xs uppercase tracking-[0.14em] text-accent">{label}</p>
      <H className={cn("mt-3 font-display text-balance", feature ? "text-display-md" : "text-display-sm")}>
        <Link
          href={href}
          className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom rtl:bg-right-bottom bg-no-repeat transition-[background-size] duration-(--duration-base) ease-(--ease-out-expo) after:absolute after:inset-0 group-hover:bg-[length:100%_1px]"
        >
          {title}
        </Link>
      </H>
      <p className={cn("mt-4 max-w-xl text-subtle text-pretty", feature && "text-lead")}>{summary}</p>
    </article>
  );
}
