import { Container } from "./Container";
import { Section } from "./Section";
import { SectionHeading } from "./SectionHeading";
import { Accent } from "./Accent";
import { Reveal } from "@/components/animations/Reveal";
import { cn } from "@/lib/utils";

/**
 * A titled block of long copy: heading on the start side, text on the end
 * side from `lg`. `id` is the link target (page-prefixed, e.g. "send-areas")
 * and the heading gets `${id}-title` for aria-labelledby.
 */
export function CopySection({
  id,
  title,
  eyebrow,
  index,
  tone = "light",
  children,
  className,
}: {
  id: string;
  /** Two-part headline [plain, accent], or one plain string. */
  title: readonly string[] | string;
  eyebrow?: string;
  index?: string;
  tone?: "light" | "deep" | "dark";
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Section id={id} tone={tone} aria-labelledby={`${id}-title`} className={cn("py-24 sm:py-32", className)}>
      <Container className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading
            eyebrow={eyebrow}
            index={index}
            id={`${id}-title`}
            size="sm"
            title={typeof title === "string" ? title : <Accent parts={title} />}
          />
        </div>
        <Reveal stagger className="lg:col-span-7 xl:col-span-6 xl:col-start-7">
          {children}
        </Reveal>
      </Container>
    </Section>
  );
}
