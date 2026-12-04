import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Emblem, Wordmark } from "@/components/ui/Logo";
import { AnimatedLink } from "@/components/ui/AnimatedLink";
import { StoreBadges } from "@/components/ui/StoreBadges";
import { legalNav, mainNav, regionNav } from "@/data/navigation";
import { SITE_NAME } from "@/lib/constants";
import { supportEmail } from "@/lib/contact-details";
import { socialLinks } from "@/lib/social";
import { SOCIAL } from "@/data/facts";
import { anyDraft } from "@/lib/page-status";
import { getDictionary, type Locale } from "@/i18n";

/** Dark editorial footer ending in an oversized wordmark. */
export function Footer({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const email = supportEmail();
  const social = socialLinks(SOCIAL);
  return (
    <footer data-theme="dark" className="relative overflow-hidden bg-background pt-24 text-foreground">
      <Container>
        <div className="grid gap-16 border-t border-line pt-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="max-w-xs font-display text-display-sm">{t.meta.tagline}</p>
            <StoreBadges locale={locale} className="mt-8" />
            {email && (
              <a href={`mailto:${email}`} dir="ltr" className="group mt-8 inline-flex items-center gap-2 text-subtle hover:text-foreground">
                {email}
                <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5" />
              </a>
            )}
            {social.length > 0 && (
              <nav aria-label={t.common.social.title} className="mt-10">
                <p className="text-eyebrow uppercase text-subtle">{t.common.social.title}</p>
                <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
                  {social.map((link) => (
                    <li key={link.network}>
                      <AnimatedLink href={link.href} external>
                        <span dir="ltr">{t.common.social.names[link.network]}</span>
                        <span className="sr-only"> {t.common.social.newTab}</span>
                      </AnimatedLink>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
          </div>
          <nav aria-label={t.common.footerNav} className="md:col-span-3 md:col-start-7">
            <p className="text-eyebrow uppercase text-subtle">{t.common.explore}</p>
            <ul className="mt-6 space-y-3">
              {mainNav(locale).map((item) => (
                <li key={item.href}>
                  <AnimatedLink href={item.href}>{item.label}</AnimatedLink>
                </li>
              ))}
            </ul>
            <p className="mt-10 text-eyebrow uppercase text-subtle">{regionNav(locale).title}</p>
            <ul className="mt-6 space-y-3">
              {regionNav(locale).items.map((item) => (
                <li key={item.href}>
                  <AnimatedLink href={item.href}>{item.label}</AnimatedLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="md:col-span-3">
            <p className="text-eyebrow uppercase text-subtle">{t.common.legal}</p>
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

      <div aria-hidden dir="ltr" className="mt-24 flex select-none items-center justify-center gap-[3vw] px-gutter">
        <Emblem className="w-[13vw] max-w-56 text-mist" />
        <Wordmark className="text-[clamp(2.5rem,11.5vw,13rem)] tracking-[0.06em] text-foreground" />
      </div>

      <Container className="flex flex-col gap-2 border-t border-line py-6 text-xs text-subtle sm:flex-row sm:justify-between">
        <span>
          © 2026 {SITE_NAME}.
        </span>
        <span className="flex flex-wrap gap-x-6">
          {legalNav(locale).map((item) => (
            <Link key={item.href} href={item.href} className="inline-flex min-h-6 items-center underline-offset-4 hover:underline">
              {item.label}
            </Link>
          ))}
        </span>
      </Container>
    </footer>
  );
}
