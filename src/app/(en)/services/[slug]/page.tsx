import { ServiceView, serviceMetadata, serviceParams } from "@/views/services";

export const generateStaticParams = serviceParams;

export function generateMetadata({ params }: PageProps<"/services/[slug]">) {
  return serviceMetadata("en", params);
}

export default function Page({ params }: PageProps<"/services/[slug]">) {
  return <ServiceView locale="en" params={params} />;
}
