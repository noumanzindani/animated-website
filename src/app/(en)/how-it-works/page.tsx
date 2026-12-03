import { HowItWorksView, howItWorksMetadata } from "@/views/how-it-works";

export const metadata = howItWorksMetadata("en");

export default function Page() {
  return <HowItWorksView locale="en" />;
}
