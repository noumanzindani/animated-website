import { ProjectView, projectMetadata, projectParams } from "@/views/projects";

export const generateStaticParams = projectParams;

export function generateMetadata({ params }: PageProps<"/ar/projects/[slug]">) {
  return projectMetadata("ar", params);
}

export default function Page({ params }: PageProps<"/ar/projects/[slug]">) {
  return <ProjectView locale="ar" params={params} />;
}
