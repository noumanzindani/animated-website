import { InsightsView, insightsMetadata } from "@/views/insights";

export const metadata = insightsMetadata("ar");

export default function Page() {
  return <InsightsView locale="ar" />;
}
