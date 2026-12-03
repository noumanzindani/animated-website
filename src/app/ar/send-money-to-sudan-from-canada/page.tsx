import { RegionView, regionMetadata } from "@/views/region";

export const metadata = regionMetadata("ar", "canada");

export default function Page() {
  return <RegionView locale="ar" regionKey="canada" />;
}
