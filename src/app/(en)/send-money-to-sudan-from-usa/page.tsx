import { RegionView, regionMetadata } from "@/views/region";

export const metadata = regionMetadata("en", "us");

export default function Page() {
  return <RegionView locale="en" regionKey="us" />;
}
