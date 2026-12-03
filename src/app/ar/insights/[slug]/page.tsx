import { InsightView, insightMetadata, insightParams } from "@/views/insights";

export const generateStaticParams = insightParams;

export function generateMetadata({ params }: PageProps<"/ar/insights/[slug]">) {
  return insightMetadata("ar", params);
}

export default function Page({ params }: PageProps<"/ar/insights/[slug]">) {
  return <InsightView locale="ar" params={params} />;
}
