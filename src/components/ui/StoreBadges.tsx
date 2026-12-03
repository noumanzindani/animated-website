import Image from "next/image";
import { LAUNCH, STORES } from "@/data/facts";
import { storeLinks } from "@/lib/stores";
import { cn } from "@/lib/utils";
import { getDictionary, type Locale } from "@/i18n";

// Official, unmodified badges (public/badges, see CREDITS.md). Apple's badge
// service has no Arabic version, and Apple allows the English badge on pages
// in any language. Google's Arabic badge is used on Arabic pages.
const BADGE = {
  appStore: { en: "/badges/app-store.svg", ar: "/badges/app-store.svg", width: 120, height: 40 },
  googlePlay: { en: "/badges/google-play-en.png", ar: "/badges/google-play-ar.png", width: 134, height: 40 },
} as const;

/** App Store and Google Play badges; renders nothing until launch (src/lib/stores.ts). */
export function StoreBadges({ locale, className }: { locale: Locale; className?: string }) {
  const links = storeLinks(LAUNCH, STORES);
  if (!links.length) return null;
  const t = getDictionary(locale).common.stores;
  return (
    <ul className={cn("flex flex-wrap items-center gap-3", className)}>
      {links.map(({ store, href }) => {
        const badge = BADGE[store];
        return (
          <li key={store}>
            <a href={href} className="block rounded-[0.6rem] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
              <Image src={badge[locale]} alt={t[store]} width={badge.width} height={badge.height} unoptimized className="h-10 w-auto" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
