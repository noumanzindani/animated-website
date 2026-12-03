import { InsightsView, insightsMetadata } from "@/views/insights";

export const metadata = insightsMetadata("en");

export default function Page() {
  return <InsightsView locale="en" />;
}
