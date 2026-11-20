import { TextReveal } from "@/components/animations/TextReveal";
import { MagneticButton } from "@/components/animations/MagneticButton";

export function Hero() {
  return (
    <section className="mx-auto flex min-h-svh w-full max-w-6xl flex-col justify-end px-6 pb-20 pt-36">
      <TextReveal
        as="h1"
        onScroll={false}
        delay={1.6 /* after the preloader */}
        className="max-w-5xl text-6xl font-semibold leading-[0.95] tracking-tight sm:text-8xl"
      >
        Placeholder headline for the company.
      </TextReveal>
      <div className="mt-12 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
        <TextReveal onScroll={false} delay={1.9} className="max-w-md text-lg text-zinc-600 dark:text-zinc-400">
          Placeholder supporting line describing what the company does and who it serves.
        </TextReveal>
        <MagneticButton href="/contact">Start a project</MagneticButton>
      </div>
    </section>
  );
}
