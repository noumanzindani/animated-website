import type { NavItem } from "@/types";

// Route paths follow the original site map; labels are Fastrans-specific.
export const mainNav: NavItem[] = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Product" },
  { href: "/projects", label: "Stories" },
  { href: "/insights", label: "Journal" },
  { href: "/contact", label: "Contact" },
];

export const legalNav: NavItem[] = [{ href: "/privacy-policy", label: "Privacy Policy" }];
