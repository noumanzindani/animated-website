import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { TransferCard } from "@/components/ui/TransferCard";
import { images } from "@/data/images";

/**
 * Full-screen dark hero.
 * - Mobile/tablet: stacked flow (headline → framed image + card → lead → CTAs).
 * - Desktop: the image frame is pulled out of flow to the right column and the
 *   headline overlaps it slightly (editorial layering).
 * The image is the LCP element, hence `priority`.
 */
export function Hero() {
  return (
    <section
      data-theme="dark"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-background text-foreground lg:min-h-svh"
    >
      <Container className="flex flex-col pb-12 pt-32 sm:pt-40 lg:min-h-svh lg:pb-10">
        <p className="text-eyebrow uppercase text-subtle">Cross-border money, reconsidered</p>

        <h1 id="hero-title" className="relative z-10 mt-8 font-display text-display-xl font-light lg:max-w-[9ch]">
          Money, moved <em className="font-normal italic text-accent">with care.</em>
        </h1>

        {/* Image frame: in flow on mobile, absolute right column on desktop */}
        <div className="relative mt-12 mb-10 sm:mb-16 lg:absolute lg:inset-y-28 lg:right-gutter lg:m-0 lg:w-[38vw] xl:w-[34vw]">
          <div className="relative aspect-[4/5] overflow-hidden rounded-sm sm:aspect-[16/10] lg:aspect-auto lg:h-full">
            <Image
              src={images.heroLightTrails.src}
              alt={images.heroLightTrails.alt}
              fill
              preload
              sizes="(min-width: 1280px) 34vw, (min-width: 1024px) 38vw, 100vw"
              className="object-cover object-[60%_50%]"
            />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-obsidian/70 via-obsidian/10 to-transparent" />
          </div>
          <TransferCard className="absolute -bottom-10 left-4 origin-bottom-left scale-[0.85] sm:left-auto sm:right-6 sm:scale-100 lg:-left-24 lg:bottom-16 lg:right-auto" />
        </div>

        <div className="mt-6 flex flex-col gap-10 lg:mt-auto lg:max-w-[46%]">
          <p className="max-w-md text-lead text-subtle text-pretty">
            Fastrans is a calmer way to send, receive and hold money across borders, with every detail visible
            before you commit.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <ButtonLink href="/contact">Get early access</ButtonLink>
            <ButtonLink href="/services" variant="outline">
              Explore the product
            </ButtonLink>
          </div>
        </div>

        <a
          href="#manifesto"
          className="mt-12 hidden items-center gap-3 self-start text-eyebrow uppercase text-subtle hover:text-foreground lg:flex"
        >
          <span className="grid size-10 place-items-center rounded-full border border-line">
            <ArrowDown className="size-4" strokeWidth={1.5} aria-hidden />
          </span>
          Scroll
        </a>
      </Container>
    </section>
  );
}
