import Link from "next/link";
import { legalNav, mainNav } from "@/data/navigation";
import { CONTACT_EMAIL, SITE_NAME } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-black/10 dark:border-white/10">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-12 sm:grid-cols-3">
        <div>
          <p className="text-lg font-semibold">{SITE_NAME}</p>
          <a href={`mailto:${CONTACT_EMAIL}`} className="mt-2 block text-zinc-600 hover:underline dark:text-zinc-400">
            {CONTACT_EMAIL}
          </a>
        </div>
        <nav aria-label="Footer" className="flex flex-col gap-2 text-sm">
          {mainNav.map((item) => (
            <Link key={item.href} href={item.href} className="hover:underline">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex flex-col gap-2 text-sm text-zinc-600 dark:text-zinc-400 sm:items-end">
          {legalNav.map((item) => (
            <Link key={item.href} href={item.href} className="hover:underline">
              {item.label}
            </Link>
          ))}
          <span>© 2026 {SITE_NAME}</span>
        </div>
      </div>
    </footer>
  );
}
