import { facts } from "@/data/facts";

/** The support email once it is a confirmed fact; null hides every link to it. */
export function supportEmail(): string | null {
  const v = facts.fill["support.email"];
  return typeof v === "string" ? v : null;
}
