import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Accent } from "@/components/ui/Accent";
import { ButtonLink } from "@/components/ui/Button";
import { getContent } from "@/data";
import { LAUNCH } from "@/data/facts";
import { StoreBadges } from "@/components/ui/StoreBadges";
import { byLaunch } from "@/lib/rich";
import { getPageCopy } from "@/i18n/pages";
import { localePath, type Locale } from "@/i18n";
import { MagneticButton } from "@/components/animations/MagneticButton";
import { Parallax } from "@/components/animations/Parallax";
import { Reveal } from "@/components/animations/Reveal";
import { TextReveal } from "@/components/animations/TextReveal";

type Secondary = "contact" | "how" | "faq";

/**
 * Closing call to action shared by every content page: a rounded navy band.
 * Before launch the primary button asks to be told when Fastrans opens
 * (Contact); after launch it links to the app.
 */
export function ClosingCTA({
  locale,
  secondary = "contact",
  /** FAQ: "Still have a question?" with Contact as the primary button. */
  question = false,
}: {
  locale: Locale;
  secondary?: Secondary;
  question?: boolean;
}) {
  const t = getPageCopy(locale).cta;
  const { images } = getContent(locale);
  const heading = question ? t.question : byLaunch(t.heading, LAUNCH);
  const primaryHref = LAUNCH.state === "open" ? LAUNCH.appUrl : localePath(locale, "/contact");
  const links: Record<Secondary, { href: string; label: string }> = {
    contact: { href: localePath(locale, "/contact"), label: t.contact },
    how: { href: localePath(locale, "/how-it-works"), label: t.how },
    faq: { href: localePath(locale, "/faq"), label: t.faq },
  };
  const second = links[secondary];
  return (
    <section aria-labelledby="begin-title" className="px-gutter pb-section pt-12">
      <div
        id="begin"
        data-theme="dark"
        className="relative isolate mx-auto max-w-site overflow-hidden rounded-media bg-background py-24 text-foreground sm:py-32"
      >
        <div aria-hidden className="absolute inset-0 -z-10">
          <Parallax className="size-full" speed={18}>
            <Image src={images.ctaDusk.src} alt="" fill sizes="100vw" className="object-cover opacity-35" />
          </Parallax>
        </div>
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-navy via-navy/40 to-navy" />
        {/* Slow brand-colour glow wandering behind the copy. */}
        <div
          aria-hidden
          className="glow-drift absolute -inset-1/4 -z-10 bg-[radial-gradient(circle_at_30%_30%,rgb(0_191_166/0.28),transparent_45%),radial-gradient(circle_at_75%_70%,rgb(166_232_91/0.18),transparent_45%)]"
        />
        <Container className="flex flex-col items-center text-center">
          <Reveal y={16}>
            <Eyebrow>{t.eyebrow}</Eyebrow>
          </Reveal>
          <TextReveal as="h2" id="begin-title" split="words" className="mt-8 font-display text-display-lg text-balance">
            <Accent parts={heading} lines />
          </TextReveal>
          <Reveal delay={0.25} className="mt-10 flex flex-col items-center">
            {!question && <p className="max-w-md text-lead text-subtle text-pretty">{byLaunch(t.text, LAUNCH)}</p>}
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <MagneticButton>
                {question ? (
                  <ButtonLink href={links.contact.href}>{t.contact}</ButtonLink>
                ) : (
                  <ButtonLink href={primaryHref}>{byLaunch(t.primary, LAUNCH)}</ButtonLink>
                )}
              </MagneticButton>
              <ButtonLink href={question ? links.how.href : second.href} variant="outline">
                {question ? t.how : second.label}
              </ButtonLink>
            </div>
            <StoreBadges locale={locale} className="mt-8 justify-center" />
          </Reveal>
        </Container>
      </div>
    </section>
  );
}
