import { cn } from "@/lib/utils";

/** Consistent section spacing and optional eyebrow label for home sections. */
export function Section({
  id,
  eyebrow,
  className,
  children,
}: {
  id?: string;
  eyebrow?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={cn("mx-auto w-full max-w-6xl px-6 py-24 sm:py-32", className)}>
      {eyebrow && <p className="mb-8 text-xs uppercase tracking-widest text-zinc-500">{eyebrow}</p>}
      {children}
    </section>
  );
}
