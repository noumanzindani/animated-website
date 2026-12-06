import { Container } from "./Container";

/** Suspense fallback for detail pages while URL-dependent content streams in. */
export function PageSkeleton() {
  return (
    <main id="main" tabIndex={-1} aria-busy="true" className="outline-none flex-1 pb-section">
      <Container className="animate-pulse pt-40 sm:pt-48">
        <div className="h-3 w-32 rounded-full bg-line" />
        <div className="mt-8 h-24 w-3/4 max-w-3xl rounded-card bg-line" />
        <div className="mt-12 h-px w-full bg-line" />
        <div className="mt-8 h-5 w-1/2 max-w-xl rounded-full bg-line" />
      </Container>
    </main>
  );
}
