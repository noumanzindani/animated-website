import { ProjectsView, projectsMetadata } from "@/views/projects";

export const metadata = projectsMetadata("ar");

export default function Page() {
  return <ProjectsView locale="ar" />;
}
