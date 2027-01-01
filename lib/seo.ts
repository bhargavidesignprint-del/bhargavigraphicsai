import type { Metadata } from "next";
import { SITE } from "./config";

type PageMetadataOptions = {
  /** Page title without the site-name template suffix. */
  title: string;
  description: string;
  /** Canonical path beginning with "/". */
  path: string;
  imageAlt?: string;
};

/**
 * Shared metadata builder for static pages. Keeps canonical, Open Graph and
 * Twitter fields aligned with the rendered `<title>` (which receives the root
 * `%s | ${SITE.name}` template) so social shares never fall back to the
 * homepage's metadata.
 */
export function pageMetadata({ title, description, path, imageAlt }: PageMetadataOptions): Metadata {
  const socialTitle = `${title} | ${SITE.name}`;
  const url = path === "/" ? SITE.url : `${SITE.url}${path}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      siteName: SITE.name,
      type: "website",
      locale: "en_IN",
      title: socialTitle,
      description,
      url,
      images: [
        {
          url: "/og-default.jpg",
          width: 1200,
          height: 630,
          alt: imageAlt || `${SITE.name} — printing and packaging in Hyderabad`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: ["/og-default.jpg"],
    },
  };
}
