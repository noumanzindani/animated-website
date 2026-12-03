import { Container } from "./Container";
import { Eyebrow } from "./Eyebrow";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/animations/Reveal";
import { TextReveal } from "@/components/animations/TextReveal";

/**
 * Inner-page frame: editorial header (eyebrow, display title, lead) plus content.
 * Renders the page's <main id="main"> landmark.
 */
export function PageShell({
  eyebrow,
  title,
  lead,
  aside,
  notice,
  children,
  className,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  /** Small content beside the lead on desktop (meta, badges). */
  aside?: React.ReactNode;
  /** Draft notice (DraftNotice), above the eyebrow. */
  notice?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <main id="main" tabIndex={-1} className={cn("outline-none flex-1 pb-section", className)}>
      <Container as="header" className="pt-40 sm:pt-48">
        {notice}
        {eyebrow && (
          <Reveal y={16}>
            <Eyebrow>{eyebrow}</Eyebrow>
          </Reveal>
        )}
        <TextReveal as="h1" split="words" onScroll={false} className="mt-8 max-w-[14ch] font-display text-display-lg text-balance">
          {title}
        </TextReveal>
        {(lead || aside) && (
          <Reveal delay={0.35} className="mt-12 grid gap-8 border-t border-line pt-8 lg:grid-cols-12">
            {lead && <p className="text-lead text-subtle text-pretty lg:col-span-7">{lead}</p>}
            {aside && <div className="lg:col-span-4 lg:col-start-9">{aside}</div>}
          </Reveal>
        )}
      </Container>
      {children && <div className="mt-24 sm:mt-32">{children}</div>}
    </main>
  );
}
