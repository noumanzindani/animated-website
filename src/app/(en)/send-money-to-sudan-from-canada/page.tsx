import { RegionView, regionMetadata } from "@/views/region";

export const metadata = regionMetadata("en", "canada");

export default function Page() {
  return <RegionView locale="en" regionKey="canada" />;
}
