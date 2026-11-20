import { cn } from "@/lib/utils";

type Tone = "light" | "deep" | "dark";

const tones: Record<Tone, string> = {
  light: "",
  deep: "[--background:var(--color-ivory-deep)]",
  dark: "",
};

/**
 * Page section. `tone` sets the colour theme for everything inside via the
 * semantic tokens (background/foreground/subtle/accent/line).
 */
export function Section({
  id,
  tone = "light",
  className,
  children,
  "aria-labelledby": labelledBy,
}: {
  id?: string;
  tone?: Tone;
  className?: string;
  children: React.ReactNode;
  "aria-labelledby"?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      data-theme={tone === "dark" ? "dark" : undefined}
      className={cn("relative bg-background py-section text-foreground", tones[tone], className)}
    >
      {children}
    </section>
  );
}
