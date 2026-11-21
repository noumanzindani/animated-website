// First-load intro signal, shared by the preloader, hero and navigation.
//
// The decision whether to play the preloader is made before first paint by
// INTRO_SCRIPT (inlined in <head> by the root layout). It plays only when JS
// runs, the visitor has no reduced-motion preference, and it hasn't already
// played this browser session. Otherwise the preloader markup stays
// display:none (CSS in globals.css) and the page is visible immediately.

export const INTRO_ATTR = "data-intro";
export const INTRO_STORAGE_KEY = "fastrans:intro";

/** Runs synchronously during HTML parsing. Keep it tiny and dependency-free. */
export const INTRO_SCRIPT = `(function(){try{if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&!sessionStorage.getItem("${INTRO_STORAGE_KEY}")){window.__fastransIntro=true;document.documentElement.setAttribute("${INTRO_ATTR}","play")}}catch(e){}})()`;

declare global {
  interface Window {
    __fastransIntro?: boolean;
  }
}

type Listener = (animated: boolean) => void;

let revealed = false;
const listeners = new Set<Listener>();

/** True while the preloader is (or is about to be) covering the page. */
export function introPlaying() {
  return typeof window !== "undefined" && window.__fastransIntro === true && !revealed;
}

/**
 * Subscribe to the moment the preloader starts lifting. `animated` is false
 * when the intro was cut short (e.g. hydration arrived after the CSS
 * failsafe had already hidden it), in which case content is already on
 * screen and entrances should not replay. Returns an unsubscribe function.
 */
export function onIntroReveal(listener: Listener) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** Called once by the preloader. */
export function revealIntro(animated: boolean) {
  if (revealed) return;
  revealed = true;
  listeners.forEach((listener) => listener(animated));
  listeners.clear();
}

// Client-side navigation tracking. Lets components tell the document's first
// paint (server HTML already on screen) apart from later mounts and re-shows.
let initialPath: string | null = null;
let navigated = false;

/** Called by the route listener on every pathname (initial one included). */
export function trackPathname(pathname: string) {
  if (initialPath === null) initialPath = pathname;
  else if (pathname !== initialPath) navigated = true;
}

/** True once the visitor has navigated client-side at least once. */
export function hasNavigated() {
  return navigated;
}
