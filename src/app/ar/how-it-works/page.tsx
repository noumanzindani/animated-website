import { HowItWorksView, howItWorksMetadata } from "@/views/how-it-works";

export const metadata = howItWorksMetadata("ar");

export default function Page() {
  return <HowItWorksView locale="ar" />;
}
