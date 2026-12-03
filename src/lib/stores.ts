import type { Launch, Stores } from "../data/facts";

export type StoreLink = { store: "appStore" | "googlePlay"; href: string };

/**
 * Store badges to show. Apple and Google allow their badges only as links to
 * the app's store page, and they would contradict "Tell me when it opens",
 * so nothing shows before launch or without a link.
 */
export function storeLinks(launch: Launch, stores: Stores): StoreLink[] {
  if (launch.state !== "open") return [];
  return (["appStore", "googlePlay"] as const).flatMap((store) => {
    const href = stores[store];
    return href ? [{ store, href }] : [];
  });
}
