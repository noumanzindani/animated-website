import { Emblem } from "@/components/ui/Logo";
import { Marquee } from "@/components/animations/Marquee";
import { getDictionary, type Locale } from "@/i18n";
import { getPageCopy } from "@/i18n/pages";
import { cn } from "@/lib/utils";

/**
 * Navy band under the hero: the brand line and the three trust promises on
 * an endless loop. It repeats copy that the page already presents (tagline,
 * Trust section titles), so it is decorative and hidden from assistive tech.
 */
export function Ticker({ locale }: { locale: Locale }) {
  const phrases = [getDictionary(locale).meta.tagline, ...getPageCopy(locale).home.trust.items.map((item) => item.title)];
  return (
    <div aria-hidden data-theme="dark" className="border-y border-line bg-background py-6 text-foreground sm:py-8">
      <Marquee seconds={18}>
        {phrases.map((phrase, i) => (
          <span key={phrase} className="flex items-center">
            <span className={cn("font-display text-display-sm whitespace-nowrap", i % 2 === 1 && "text-subtle")}>{phrase}</span>
            <Emblem className="mx-8 w-12 shrink-0 text-mist sm:mx-14 sm:w-16" />
          </span>
        ))}
      </Marquee>
    </div>
  );
}
