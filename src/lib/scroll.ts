import type Lenis from "lenis";

// Holder for the single Lenis instance created by <SmoothScroll />.
// Null when smooth scrolling is disabled (reduced motion, before mount).
let instance: Lenis | null = null;

export const setLenis = (lenis: Lenis | null) => {
  instance = lenis;
};

export const getLenis = () => instance;

/** Jump to the top immediately, with or without Lenis. */
export function resetScroll() {
  if (instance) instance.scrollTo(0, { immediate: true, force: true });
  else window.scrollTo(0, 0);
}

/** Pause/resume page scrolling (e.g. while the menu overlay is open). */
export function lockScroll(locked: boolean) {
  if (instance) {
    if (locked) instance.stop();
    else instance.start();
  } else {
    document.documentElement.style.overflow = locked ? "hidden" : "";
  }
}
