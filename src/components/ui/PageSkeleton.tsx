/** Suspense fallback for detail pages while URL-dependent content streams in. */
export function PageSkeleton() {
  return (
    <main aria-busy="true" className="mx-auto w-full max-w-6xl flex-1 animate-pulse px-6 pb-24 pt-36">
      <div className="h-16 w-2/3 rounded bg-black/10 dark:bg-white/10" />
      <div className="mt-6 h-6 w-1/2 rounded bg-black/10 dark:bg-white/10" />
    </main>
  );
}
