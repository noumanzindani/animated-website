import { cn } from "@/lib/utils";

/** Small uppercase label above headings, with an optional section index ("01"). */
export function Eyebrow({
  children,
  index,
  className,
}: {
  children: React.ReactNode;
  index?: string;
  className?: string;
}) {
  return (
    <p className={cn("flex items-center gap-3 text-eyebrow uppercase text-subtle", className)}>
      {index && <span className="font-display normal-case tracking-normal text-accent">{index}</span>}
      {index && <span aria-hidden className="h-px w-8 bg-line" />}
      <span>{children}</span>
    </p>
  );
}
