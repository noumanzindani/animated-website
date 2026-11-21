import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Emblem, Wordmark } from "@/components/ui/Logo";
import { AnimatedLink } from "@/components/ui/AnimatedLink";
import { legalNav, mainNav } from "@/data/navigation";
import { CONTACT_EMAIL, SAMPLE_NOTICE, SITE_NAME, SITE_TAGLINE } from "@/lib/constants";

/** Dark editorial footer ending in an oversized wordmark. */
export function Footer() {
  return (
    <footer data-theme="dark" className="relative overflow-hidden bg-background pt-24 text-foreground">
      <Container>
        <div className="grid gap-16 border-t border-line pt-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="max-w-xs font-display text-display-sm">{SITE_TAGLINE}</p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="group mt-8 inline-flex items-center gap-2 text-subtle hover:text-foreground"
            >
              {CONTACT_EMAIL}
              <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
          <nav aria-label="Footer" className="md:col-span-3 md:col-start-7">
            <p className="text-eyebrow uppercase text-subtle">Explore</p>
            <ul className="mt-6 space-y-3">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <AnimatedLink href={item.href}>{item.label}</AnimatedLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="md:col-span-3">
            <p className="text-eyebrow uppercase text-subtle">Legal</p>
            <ul className="mt-6 space-y-3">
              {legalNav.map((item) => (
                <li key={item.href}>
                  <AnimatedLink href={item.href}>{item.label}</AnimatedLink>
                </li>
              ))}
            </ul>
            <p className="mt-10 max-w-xs text-xs leading-relaxed text-subtle">{SAMPLE_NOTICE}</p>
          </div>
        </div>
      </Container>

      <div aria-hidden className="mt-24 flex select-none items-center justify-center gap-[3vw] px-gutter">
        <Emblem className="w-[13vw] max-w-56 text-mist" />
        <Wordmark className="text-[clamp(2.5rem,11.5vw,13rem)] tracking-[0.06em] text-foreground" />
      </div>

      <Container className="flex flex-col gap-2 border-t border-line py-6 text-xs text-subtle sm:flex-row sm:justify-between">
        <span>
          © 2026 {SITE_NAME}. <Link href="/privacy-policy" className="inline-flex min-h-6 items-center underline-offset-4 hover:underline">Privacy</Link>
        </span>
        <span>Sample site. Not a financial service.</span>
      </Container>
    </footer>
  );
}
