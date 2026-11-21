import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { PageShell } from "@/components/ui/PageShell";
import { Container } from "@/components/ui/Container";
import { StoryCard } from "@/components/ui/StoryCard";
import { SampleBadge } from "@/components/ui/SampleBadge";
import { projects } from "@/data/projects";

export const metadata: Metadata = pageMetadata({
  title: "Stories",
  description: "Illustrative stories of how people and businesses could use Fastrans. Sample content.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <PageShell
      eyebrow="Stories"
      title={
        <>
          Where Fastrans <em className="text-accent">fits.</em>
        </>
      }
      lead="Three sample stories about families, independent professionals and growing businesses moving money across borders."
      aside={
        <p className="flex items-start gap-3 text-sm text-subtle">
          <SampleBadge /> Illustrative scenarios, not real customers or results.
        </p>
      }
    >
      <Container className="grid gap-16 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
        {projects.map((story, i) => (
          <StoryCard key={story.slug} story={story} index={i} eager={i === 0} headingLevel="h2" className={i === 1 ? "lg:mt-24" : undefined} />
        ))}
      </Container>
    </PageShell>
  );
}
