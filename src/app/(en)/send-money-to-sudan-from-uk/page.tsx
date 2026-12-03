import { RegionView, regionMetadata } from "@/views/region";

export const metadata = regionMetadata("en", "uk");

export default function Page() {
  return <RegionView locale="en" regionKey="uk" />;
}
