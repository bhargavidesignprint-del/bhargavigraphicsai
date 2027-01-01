/**
 * Lightweight GA4 event helper. Safe no-op when no GA4 measurement ID/script
 * is loaded, so forms and links work identically without analytics configured.
 */

type GtagFn = (...args: unknown[]) => void;

export function trackEvent(name: string, params?: Record<string, string | number | boolean | undefined>) {
  if (typeof window === "undefined") return;
  const gtag = (window as Window & { gtag?: GtagFn }).gtag;
  if (typeof gtag !== "function") return;
  gtag("event", name, params || {});
}
