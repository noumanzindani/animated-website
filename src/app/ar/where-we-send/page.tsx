import { WhereWeSendView, whereWeSendMetadata } from "@/views/where-we-send";

export const metadata = whereWeSendMetadata("ar");

export default function Page() {
  return <WhereWeSendView locale="ar" />;
}
