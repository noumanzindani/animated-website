import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "solid" | "outline";

const base =
  "group inline-flex h-14 items-center justify-center gap-3 rounded-full px-8 text-sm font-medium tracking-wide " +
  "transition-colors duration-(--duration-fast) ease-(--ease-out-expo)";

const variants: Record<Variant, string> = {
  solid: "bg-foreground text-background hover:bg-accent",
  outline: "border border-line text-foreground hover:border-foreground",
};

/** Static button styles. Use MagneticButton for the interactive variant. */
export function buttonClasses(variant: Variant = "solid", className?: string) {
  return cn(base, variants[variant], className);
}

export function ButtonLink({
  href,
  variant = "solid",
  className,
  children,
}: {
  href: string;
  variant?: Variant;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Link href={href} className={buttonClasses(variant, className)}>
      {children}
    </Link>
  );
}
