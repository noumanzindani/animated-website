import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SkipLink } from "@/components/layout/SkipLink";
import { Preloader } from "@/components/animations/Preloader";
import { SmoothScroll } from "@/components/animations/SmoothScroll";
import { Cursor } from "@/components/animations/Cursor";
import { INTRO_SCRIPT } from "@/lib/intro";
import { getDictionary, localeMeta, localePath, type Locale } from "@/i18n";
import { legalNav, mainNav } from "@/data/navigation";
import { LAUNCH } from "@/data/facts";
import { byLaunch } from "@/lib/rich";
import { supportEmail } from "@/lib/contact-details";
import { getPageCopy } from "@/i18n/pages";

/**
 * The <html> document shared by every root layout (one per language) and the
 * global 404. Fonts are passed in as next/font variable classes so each
 * language only loads its own faces.
 */
export function SiteDocument({
  locale,
  fontClassName,
  children,
}: {
  locale: Locale;
  fontClassName: string;
  children: React.ReactNode;
}) {
  const t = getDictionary(locale).common;
  const cta = getPageCopy(locale).cta;
  return (
    // suppressHydrationWarning: INTRO_SCRIPT may add data-intro to <html> before hydration.
    <html lang={locale} dir={localeMeta[locale].dir} className={`${fontClassName} antialiased`} suppressHydrationWarning>
      {/* Root-layout document (rendered by app/(en)/layout, app/ar/layout and global-not-found), so a real <head> is correct here. */}
      {/* eslint-disable-next-line @next/next/no-head-element */}
      <head>
        {/* Decides before first paint whether the preloader plays (see lib/intro.ts). */}
        <script dangerouslySetInnerHTML={{ __html: INTRO_SCRIPT }} />
      </head>
      <body className="min-h-svh">
        <SkipLink label={t.skipToContent} />
        <SmoothScroll />
        <Preloader />
        <Navbar
          locale={locale}
          nav={mainNav(locale)}
          legal={legalNav(locale)}
          email={supportEmail()}
          labels={{
            homeLabel: t.homeLabel,
            primaryNav: t.primaryNav,
            mainMenu: t.mainMenu,
            menu: t.menu,
            close: t.close,
            primary: {
              label: byLaunch(cta.primary, LAUNCH),
              href: LAUNCH.state === "open" ? LAUNCH.appUrl : localePath(locale, "/contact"),
            },
            language: { text: t.switchLanguage, label: t.switchLanguageLabel },
          }}
        />
        {children}
        <Footer locale={locale} />
        <Cursor />
      </body>
    </html>
  );
}
