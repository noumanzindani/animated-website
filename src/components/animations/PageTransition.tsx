import { ViewTransition } from "react";

/**
 * Route transition via React <ViewTransition> + the browser View Transitions
 * API. Rendered from app/template.tsx, which remounts per navigation, so
 * enter/exit fire on every route change (they never fire in a layout).
 *
 * The animation itself is pure CSS (`.page-exit` / `.page-enter` in
 * globals.css): the outgoing page dims and sinks while the incoming page
 * wipes up over it. It never delays navigation; the new route is already
 * rendered. Browsers without support swap instantly, and reduced motion
 * zeroes the durations.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="page-enter" exit="page-exit" default="none">
      {children}
    </ViewTransition>
  );
}
