import type Lenis from "lenis";

// Holder for the single Lenis instance created by <SmoothScroll />.
// Null when smooth scrolling is disabled (reduced motion, before mount).
let instance: Lenis | null = null;

// Reference count of active scroll locks (preloader, menu overlay, ...).
let locks = 0;

function applyLock() {
  const locked = locks > 0;
  // Always set both: Lenis may be created or destroyed between lock and release.
  document.documentElement.style.overflow = locked ? "hidden" : "";
  if (instance) {
    if (locked) instance.stop();
    else instance.start();
  }
}

export const setLenis = (lenis: Lenis | null) => {
  instance = lenis;
  // A lock taken before Lenis existed must still hold.
  if (lenis && locks > 0) lenis.stop();
};

export const getLenis = () => instance;

/** Jump to the top immediately, with or without Lenis. */
export function resetScroll() {
  if (instance) instance.scrollTo(0, { immediate: true, force: true });
  else window.scrollTo(0, 0);
}

/**
 * Pause page scrolling until the returned release function is called.
 * Reference counted, so independent callers can't unlock each other.
 * Releasing twice is a no-op.
 */
export function lockScroll(): () => void {
  locks += 1;
  applyLock();
  let released = false;
  return () => {
    if (released) return;
    released = true;
    locks -= 1;
    applyLock();
  };
}
