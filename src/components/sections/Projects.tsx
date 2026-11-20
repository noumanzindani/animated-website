import Link from "next/link";
import { ImageReveal } from "@/components/animations/ImageReveal";
import { Section } from "@/components/ui/Section";
import { projects } from "@/data/projects";

export function Projects() {
  return (
    <Section id="projects" eyebrow="Selected work">
      <ul className="grid gap-16 md:grid-cols-2">
        {projects.map((project, i) => (
          // Offset every other card for a staggered editorial grid.
          <li key={project.slug} className={i % 2 === 1 ? "md:mt-32" : undefined}>
            <Link href={`/projects/${project.slug}`} className="group block">
              <ImageReveal src={project.image} alt={project.title} className="aspect-[4/3]" />
              <div className="mt-4 flex items-baseline justify-between">
                <h3 className="text-2xl font-medium group-hover:underline">{project.title}</h3>
                <span className="text-sm text-zinc-500">
                  {project.client} · {project.year}
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
      <Link href="/projects" className="mt-16 inline-block underline underline-offset-4">
        All projects
      </Link>
    </Section>
  );
}
