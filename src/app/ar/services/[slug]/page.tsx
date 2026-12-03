import { ServiceView, serviceMetadata, serviceParams } from "@/views/services";

export const generateStaticParams = serviceParams;

export function generateMetadata({ params }: PageProps<"/ar/services/[slug]">) {
  return serviceMetadata("ar", params);
}

export default function Page({ params }: PageProps<"/ar/services/[slug]">) {
  return <ServiceView locale="ar" params={params} />;
}
