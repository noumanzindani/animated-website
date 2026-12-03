import { RegionView, regionMetadata } from "@/views/region";

export const metadata = regionMetadata("en", "europe");

export default function Page() {
  return <RegionView locale="en" regionKey="europe" />;
}
