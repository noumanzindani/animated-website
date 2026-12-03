import { ProjectView, projectMetadata, projectParams } from "@/views/projects";

export const generateStaticParams = projectParams;

export function generateMetadata({ params }: PageProps<"/projects/[slug]">) {
  return projectMetadata("en", params);
}

export default function Page({ params }: PageProps<"/projects/[slug]">) {
  return <ProjectView locale="en" params={params} />;
}
