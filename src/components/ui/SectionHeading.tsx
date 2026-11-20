import { Eyebrow } from "./Eyebrow";
import { Reveal } from "@/components/animations/Reveal";
import { TextReveal } from "@/components/animations/TextReveal";
import { cn } from "@/lib/utils";

type Size = "lg" | "md" | "sm";
const sizes: Record<Size, string> = {
  lg: "text-display-lg",
  md: "text-display-md",
  sm: "text-display-sm",
};

/**
 * Eyebrow + display heading (+ optional lead). Server component; the client
 * motion wrappers take its server-rendered children. On scroll: the eyebrow
 * fades up, the heading rises line by line through masks, then the lead.
 * Give the section's aria-labelledby target as `id`: it goes on the heading
 * element itself, which keeps its accessible name after the split.
 */
export function SectionHeading({
  eyebrow,
  index,
  id,
  title,
  lead,
  as: Tag = "h2",
  size = "md",
  className,
}: {
  eyebrow?: string;
  index?: string;
  /** Heading id (the section's aria-labelledby target). */
  id?: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  as?: "h1" | "h2" | "h3";
  size?: Size;
  className?: string;
}) {
  return (
    <div className={cn("max-w-5xl", className)}>
      {eyebrow && (
        <Reveal y={16}>
          <Eyebrow index={index}>{eyebrow}</Eyebrow>
        </Reveal>
      )}
      <TextReveal as={Tag} id={id} className={cn("font-display text-balance", sizes[size], eyebrow && "mt-6")}>
        {title}
      </TextReveal>
      {lead && (
        <Reveal delay={0.2}>
          <p className="mt-8 max-w-2xl text-lead text-subtle text-pretty">{lead}</p>
        </Reveal>
      )}
    </div>
  );
}
