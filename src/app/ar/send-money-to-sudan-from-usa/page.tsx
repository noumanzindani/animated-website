import { RegionView, regionMetadata } from "@/views/region";

export const metadata = regionMetadata("ar", "us");

export default function Page() {
  return <RegionView locale="ar" regionKey="us" />;
}
