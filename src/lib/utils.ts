/** Join class names, skipping falsy values. */
export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

/** Long date in the page language. Arabic uses Western digits ("nu-latn"), as agreed for the whole site. */
export function formatDate(iso: string, locale: "en" | "ar" = "en") {
  return new Date(iso).toLocaleDateString(locale === "ar" ? "ar-u-nu-latn" : "en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
