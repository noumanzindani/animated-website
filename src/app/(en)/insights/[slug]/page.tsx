import { InsightView, insightMetadata, insightParams } from "@/views/insights";

export const generateStaticParams = insightParams;

export function generateMetadata({ params }: PageProps<"/insights/[slug]">) {
  return insightMetadata("en", params);
}

export default function Page({ params }: PageProps<"/insights/[slug]">) {
  return <InsightView locale="en" params={params} />;
}
