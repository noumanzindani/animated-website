import type { Metadata } from "next";
import { NotFoundView } from "@/views/not-found";
import { getDictionary } from "@/i18n";

export const metadata: Metadata = { title: getDictionary("en").pages.notFound.title };

// notFound() inside this language (e.g. an unknown slug).
export default function NotFound() {
  return <NotFoundView locale="en" />;
}
