import { TextReveal } from "@/components/animations/TextReveal";
import { Section } from "@/components/ui/Section";

// Placeholder process steps.
const steps = [
  { title: "Discover", body: "Placeholder description of the discovery phase." },
  { title: "Define", body: "Placeholder description of the definition phase." },
  { title: "Deliver", body: "Placeholder description of the delivery phase." },
];

export function Approach() {
  return (
    <Section id="approach" eyebrow="Approach">
      <ol className="grid gap-12 md:grid-cols-3">
        {steps.map((step, i) => (
          <li key={step.title}>
            <span className="font-mono text-sm text-zinc-500">{String(i + 1).padStart(2, "0")}</span>
            <TextReveal as="h3" className="mt-4 text-3xl font-medium">
              {step.title}
            </TextReveal>
            <p className="mt-4 text-zinc-600 dark:text-zinc-400">{step.body}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
