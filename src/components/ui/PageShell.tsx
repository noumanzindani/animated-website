import { TextReveal } from "@/components/animations/TextReveal";

/** Standard inner-page wrapper: animated title, optional intro, content. */
export function PageShell({
  title,
  intro,
  children,
}: {
  title: string;
  intro?: string;
  children?: React.ReactNode;
}) {
  return (
    <main id="main" className="mx-auto w-full max-w-6xl flex-1 px-6 pb-24 pt-36">
      <TextReveal as="h1" onScroll={false} className="text-5xl font-semibold tracking-tight sm:text-7xl">
        {title}
      </TextReveal>
      {intro && (
        <TextReveal onScroll={false} delay={0.2} className="mt-6 max-w-2xl text-lg text-zinc-600 dark:text-zinc-400">
          {intro}
        </TextReveal>
      )}
      {children && <div className="mt-16">{children}</div>}
    </main>
  );
}
