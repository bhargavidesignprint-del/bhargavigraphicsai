"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics";

/**
 * Delegated click tracking for WhatsApp, phone and email CTAs.
 * Rendered only when `NEXT_PUBLIC_GA_ID` is configured; does not alter link
 * behaviour or send form contents/PII.
 */
export default function AnalyticsEvents() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const target = event.target as Element | null;
      const link = target?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!link) return;
      const href = link.getAttribute("href") || "";
      const page = window.location.pathname;
      const label = (link.textContent || "").trim().slice(0, 100);
      if (/^https?:\/\/(?:wa\.me|api\.whatsapp\.com)\//i.test(href)) {
        trackEvent("whatsapp_click", { source_page: page, link_text: label });
      } else if (href.startsWith("tel:")) {
        trackEvent("call_click", { source_page: page, link_text: label });
      } else if (href.startsWith("mailto:")) {
        trackEvent("email_click", { source_page: page, link_text: label });
      }
    }
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return null;
}
