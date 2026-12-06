import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Emblem, Logo, Wordmark } from "@/components/ui/Logo";
import { AnimatedLink } from "@/components/ui/AnimatedLink";
import { BackToTop } from "@/components/ui/BackToTop";
import { StoreBadges } from "@/components/ui/StoreBadges";
import { LanguageSwitch } from "@/components/layout/LanguageSwitch";
import { FooterMotion } from "@/components/animations/FooterMotion";
import { legalNav, mainNav, regionNav } from "@/data/navigation";
import { SITE_NAME } from "@/lib/constants";
import { supportEmail } from "@/lib/contact-details";
import { socialLinks } from "@/lib/social";
import { SOCIAL } from "@/data/facts";
import { anyDraft } from "@/lib/page-status";
import { getPageCopy } from "@/i18n/pages";
import { getDictionary, type Locale } from "@/i18n";

const heading = "text-eyebrow uppercase text-subtle";

/**
 * Dark footer: tagline row, a rounded brand card beside three link columns,
 * the oversized lockup and a bottom bar. Motion (tagline rise, rule draw,
 * card and columns rising in turn, the lockup assembling on scroll) lives
 * in FooterMotion and targets the data-footer-* attributes.
 */
export function Footer({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const email = supportEmail();
  const social = socialLinks(SOCIAL);
  const regions = regionNav(locale);
  const language = { text: t.common.switchLanguage, label: t.common.switchLanguageLabel };
  return (
    <FooterMotion data-theme="dark" className="relative overflow-hidden bg-background pt-24 text-foreground">
      <Container>
        <div className="flex flex-col gap-8 pb-12 md:flex-row md:items-end md:justify-between">
          <p data-footer-tagline className="max-w-2xl font-display text-display-lg text-balance">
            {t.meta.tagline}
          </p>
          <div data-footer-item className="flex items-center gap-6">
            <LanguageSwitch
              locale={locale}
              labels={language}
              className="inline-flex h-11 items-center rounded-full border border-line px-5 text-sm transition-colors hover:border-foreground"
            />
            <BackToTop label={t.common.backToTop} />
          </div>
        </div>

        <div data-footer-rule aria-hidden className="h-px bg-line" />

        <div className="grid gap-12 pt-12 lg:grid-cols-12 lg:gap-10">
          <div
            data-footer-card
            className="relative isolate overflow-hidden rounded-media border border-line bg-navy-soft p-8 sm:p-10 lg:col-span-5"
          >
            <div
              aria-hidden
              className="glow-drift absolute -inset-1/3 -z-10 bg-[radial-gradient(circle_at_25%_20%,rgb(0_191_166/0.3),transparent_45%),radial-gradient(circle_at_80%_90%,rgb(166_232_91/0.2),transparent_40%)]"
            />
            <Logo />
            <p className="mt-6 max-w-sm text-subtle text-pretty">{getPageCopy(locale).home.hero.lead}</p>
            {email && (
              <a
                href={`mailto:${email}`}
                dir="ltr"
                className="group mt-8 inline-flex items-center gap-2 text-lead text-foreground hover:text-accent"
              >
                {email}
                <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            )}
            <StoreBadges locale={locale} className="mt-8" />
            {social.length > 0 && (
              <nav aria-label={t.common.social.title} className="mt-8">
                <ul className="flex flex-wrap gap-3">
                  {social.map((link) => (
                    <li key={link.network}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-10 items-center rounded-full border border-line px-4 text-sm transition-colors hover:border-foreground hover:bg-foreground hover:text-background"
                      >
                        <span dir="ltr">{t.common.social.names[link.network]}</span>
                        <span className="sr-only"> {t.common.social.newTab}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
          </div>

          <nav data-footer-item aria-label={t.common.footerNav} className="lg:col-span-2 lg:col-start-7">
            <p className={heading}>{t.common.explore}</p>
            <ul className="mt-6 space-y-3">
              {mainNav(locale).map((item) => (
                <li key={item.href}>
                  <AnimatedLink href={item.href}>{item.label}</AnimatedLink>
                </li>
              ))}
            </ul>
          </nav>
          <nav data-footer-item aria-label={regions.title} className="lg:col-span-2">
            <p className={heading}>{regions.title}</p>
            <ul className="mt-6 space-y-3">
              {regions.items.map((item) => (
                <li key={item.href}>
                  <AnimatedLink href={item.href}>{item.label}</AnimatedLink>
                </li>
              ))}
            </ul>
          </nav>
          <div data-footer-item className="lg:col-span-2">
            <p className={heading}>{t.common.legal}</p>
            <ul className="mt-6 space-y-3">
              {legalNav(locale).map((item) => (
                <li key={item.href}>
                  <AnimatedLink href={item.href}>{item.label}</AnimatedLink>
                </li>
              ))}
            </ul>
            {anyDraft(locale) && <p className="mt-10 max-w-xs text-xs leading-relaxed text-subtle">{t.common.draft.footer}</p>}
          </div>
        </div>
      </Container>

      <div
        data-footer-lockup
        aria-hidden
        dir="ltr"
        className="mt-24 flex select-none items-center justify-center gap-[3vw] px-gutter"
      >
        <Emblem className="w-[13vw] max-w-56 text-mist" />
        <span data-footer-word className="whitespace-nowrap">
          <Wordmark className="text-[clamp(2.5rem,11.5vw,13rem)] tracking-[0.06em] text-foreground" />
        </span>
      </div>

      <Container className="mt-6 flex flex-col gap-3 border-t border-line py-6 text-xs text-subtle sm:flex-row sm:items-center sm:justify-between">
        <span>© 2026 {SITE_NAME}.</span>
        <span className="flex flex-wrap gap-x-6">
          {legalNav(locale).map((item) => (
            <Link key={item.href} href={item.href} className="inline-flex min-h-6 items-center underline-offset-4 hover:underline">
              {item.label}
            </Link>
          ))}
        </span>
      </Container>
    </FooterMotion>
  );
}
