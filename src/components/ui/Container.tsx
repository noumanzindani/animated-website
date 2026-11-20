import { cn } from "@/lib/utils";

/** Site-width container with fluid gutters. */
export function Container({
  as: Tag = "div",
  className,
  children,
}: {
  as?: React.ElementType;
  className?: string;
  children: React.ReactNode;
}) {
  return <Tag className={cn("mx-auto w-full max-w-site px-gutter", className)}>{children}</Tag>;
}
