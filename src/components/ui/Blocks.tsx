import { AnimatedLink } from "./AnimatedLink";
import { Inline } from "./RichText";
import { resolveBlocks, type Block } from "@/lib/rich";
import { siteCtx } from "@/lib/site-ctx";
import { localePath, type Locale } from "@/i18n";
import { cn } from "@/lib/utils";

/**
 * Long-form copy: paragraphs, lists, sub-headings and structured facts.
 * The measure is in rem, not ch (ch changes when the web font loads).
 */
export function Blocks({
  blocks,
  locale,
  heading: H = "h3",
  className,
}: {
  blocks: Block[];
  locale: Locale;
  /** Level for sub-headings inside the copy. */
  heading?: "h3" | "h4";
  className?: string;
}) {
  const out = resolveBlocks(blocks, siteCtx(locale));
  return (
    <div className={cn("max-w-[42rem] space-y-5 text-lg leading-8 text-subtle text-pretty", className)}>
      {out.map((block, i) => {
        if ("p" in block)
          return (
            <p key={i} data-reveal-item>
              <Inline out={block.p} locale={locale} />
            </p>
          );
        if ("ul" in block)
          return (
            <ul key={i} data-reveal-item className="list-disc space-y-2 ps-6 marker:text-accent">
              {block.ul.map((item, j) => (
                <li key={j}>
                  <Inline out={item} locale={locale} />
                </li>
              ))}
            </ul>
          );
        if ("ol" in block)
          return (
            <ol key={i} data-reveal-item className="list-decimal space-y-2 ps-6 marker:font-display marker:text-accent">
              {block.ol.map((item, j) => (
                <li key={j}>
                  <Inline out={item} locale={locale} />
                </li>
              ))}
            </ol>
          );
        if ("h" in block)
          return (
            <H key={i} id={block.id} data-reveal-item className="pt-6 font-display text-xl leading-snug text-foreground sm:text-2xl">
              <Inline out={block.h} locale={locale} />
            </H>
          );
        return (
          <p key={i} data-reveal-item>
            <AnimatedLink href={localePath(locale, block.link)} className="text-foreground">
              <Inline out={block.text} locale={locale} />
            </AnimatedLink>
          </p>
        );
      })}
    </div>
  );
}
