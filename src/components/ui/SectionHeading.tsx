import { Eyebrow } from "./Eyebrow";
import { cn } from "@/lib/utils";

type Size = "lg" | "md" | "sm";
const sizes: Record<Size, string> = {
  lg: "text-display-lg",
  md: "text-display-md",
  sm: "text-display-sm",
};

/**
 * Eyebrow + serif display heading (+ optional lead). Server component.
 * Animation is added by wrapping the heading in TextReveal at the call site
 * (Phase 4+), so this stays static and reusable.
 */
export function SectionHeading({
  eyebrow,
  index,
  title,
  lead,
  as: Tag = "h2",
  size = "md",
  className,
}: {
  eyebrow?: string;
  index?: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  as?: "h1" | "h2" | "h3";
  size?: Size;
  className?: string;
}) {
  return (
    <div className={cn("max-w-5xl", className)}>
      {eyebrow && <Eyebrow index={index}>{eyebrow}</Eyebrow>}
      <Tag className={cn("font-display font-light text-balance", sizes[size], eyebrow && "mt-6")}>{title}</Tag>
      {lead && <p className="mt-8 max-w-2xl text-lead text-subtle text-pretty">{lead}</p>}
    </div>
  );
}
