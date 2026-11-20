import Link from "next/link";

export type CardItem = { href: string; title: string; summary: string; meta?: string };

export function CardGrid({ items }: { items: CardItem[] }) {
  return (
    <ul className="grid gap-6 sm:grid-cols-2">
      {items.map((item) => (
        <li key={item.href}>
          <Link
            href={item.href}
            className="block h-full rounded-2xl border border-black/10 p-8 transition-colors hover:bg-black/[.03] dark:border-white/10 dark:hover:bg-white/[.04]"
          >
            {item.meta && <p className="text-xs uppercase tracking-widest text-zinc-500">{item.meta}</p>}
            <h2 className="mt-2 text-2xl font-medium">{item.title}</h2>
            <p className="mt-3 text-zinc-600 dark:text-zinc-400">{item.summary}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
