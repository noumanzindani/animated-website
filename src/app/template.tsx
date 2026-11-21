import { PageTransition } from "@/components/animations/PageTransition";

// Templates remount on every navigation, which retriggers the enter animation.
export default function Template({ children }: { children: React.ReactNode }) {
  return <PageTransition>{children}</PageTransition>;
}
