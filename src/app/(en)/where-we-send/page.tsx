import { WhereWeSendView, whereWeSendMetadata } from "@/views/where-we-send";

export const metadata = whereWeSendMetadata("en");

export default function Page() {
  return <WhereWeSendView locale="en" />;
}
