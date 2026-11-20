import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedLink } from "@/components/ui/AnimatedLink";
import { StoryCard } from "@/components/ui/StoryCard";
import { Section } from "@/components/ui/Section";
import { projects } from "@/data/projects";

/** Use-case stories. Phase 6 turns this into a horizontal gallery on desktop. */
export function Projects() {
  return (
    <Section id="stories" aria-labelledby="stories-title">
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading eyebrow="Stories" index="04" title={<span id="stories-title">Where Fastrans fits.</span>} />
          <AnimatedLink href="/projects">All stories</AnimatedLink>
        </div>
        <div className="mt-20 grid gap-16 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
          {projects.map((story, i) => (
            <StoryCard key={story.slug} story={story} index={i} className={i === 1 ? "lg:mt-32" : i === 2 ? "lg:mt-16" : undefined} />
          ))}
        </div>
      </Container>
    </Section>
  );
}
