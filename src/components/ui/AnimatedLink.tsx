import Link from "next/link";
import { cn } from "@/lib/utils";

/**
 * Text link with an underline that draws in from the left on hover/focus
 * and retracts to the right on leave. CSS only, no JS. Respects reduced
 * motion via the global transition override.
 */
export function AnimatedLink({
  href,
  children,
  className,
  external = false,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  external?: boolean;
}) {
  const classes = cn(
    "group relative inline-flex items-center gap-2 pb-1",
    // underline: scaleX 0 → 1, origin swaps so it exits the way it entered
    "after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-right rtl:after:origin-left after:scale-x-0 after:bg-current",
    "after:transition-transform after:duration-(--duration-base) after:ease-(--ease-out-expo)",
    "hover:after:origin-left rtl:hover:after:origin-right hover:after:scale-x-100 focus-visible:after:origin-left rtl:focus-visible:after:origin-right focus-visible:after:scale-x-100",
    className,
  );

  if (external) {
    return (
      <a href={href} className={classes} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
