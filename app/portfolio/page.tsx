import Link from "next/link";
import type { Metadata } from "next";
import PortfolioGallery from "@/components/PortfolioGallery";
import portfolio from "@/data/portfolio.json";
import { SITE, PRODUCTION_PARTNER_NOTE, waLink } from "@/lib/config";
import { BUSINESS_ID, WEBSITE_ID, serializeJsonLd } from "@/lib/schema";

const PORTFOLIO_TITLE = "Portfolio";
const PORTFOLIO_DESCRIPTION = `A selection of graphic design and print work by ${SITE.name} - brochures, advertisements, branding, logos and packaging.`;

export const metadata: Metadata = {
  title: PORTFOLIO_TITLE,
  description: PORTFOLIO_DESCRIPTION,
  alternates: { canonical: "/portfolio" },
  openGraph: {
    siteName: SITE.name,
    type: "website",
    locale: "en_IN",
    title: `${PORTFOLIO_TITLE} | ${SITE.name}`,
    description: PORTFOLIO_DESCRIPTION,
    url: `${SITE.url}/portfolio`,
    images: [
      {
        url: "/og-default.jpg",
        width: 1200,
        height: 630,
        alt: `${SITE.name} design and print portfolio`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${PORTFOLIO_TITLE} | ${SITE.name}`,
    description: PORTFOLIO_DESCRIPTION,
    images: ["/og-default.jpg"],
  },
};

export default function PortfolioPage() {
  type PortfolioItem = { src: string; category: string; width: number; height: number; alt?: string };
  const allItems = portfolio as PortfolioItem[];
  // Keep 1x1 placeholder entries in the source data, but do not publish blank assets
  // in the visible gallery or ImageGallery structured data until real images are supplied.
  const items = allItems.filter(
    (item): item is PortfolioItem & { alt: string } =>
      item.width > 1 && item.height > 1 && Boolean(item.alt?.trim()),
  );
  const ldGallery = {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    "@id": `${SITE.url}/portfolio#page`,
    name: `${SITE.name} design and print portfolio`,
    url: `${SITE.url}/portfolio`,
    description: `A selection of graphic design and print work by ${SITE.name} — brochures, advertisements, branding, logos and packaging.`,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": BUSINESS_ID },
    image: items.map((it) => ({
      "@type": "ImageObject",
      contentUrl: `${SITE.url}${it.src}`,
      width: it.width,
      height: it.height,
      caption: it.alt,
      creator: { "@id": BUSINESS_ID },
      copyrightHolder: { "@id": BUSINESS_ID },
    })),
  };
  return (
    <div className="sec">
      <div className="wrap">
        <p className="eyebrow">Portfolio</p>
        <h1>Our Design &amp; Print Work</h1>
        <p className="lead">
          A selection of graphic design work by {SITE.name} - brochures, advertisements, branding, logos and packaging.
          Need something similar? We can design and arrange printing for you through production partners.
        </p>
        <p className="muted small">{PRODUCTION_PARTNER_NOTE}</p>

        <PortfolioGallery items={items} />

        <p className="muted small">© {SITE.name}. All designs shown are original work. Please do not copy or reuse without permission.</p>

        <section className="section-block">
          <h2>Printing services for these designs</h2>
          <p className="muted small">
            Designs shown here can be adapted for printing arranged through production partners. Explore the
            matching services for specifications and quotation details.
          </p>
          <div className="category-links">
            <Link href="/brochure-printing" className="category-chip">Brochure &amp; Catalogue Printing</Link>
            <Link href="/flyers-pamphlets" className="category-chip">Flyers &amp; Pamphlets</Link>
            <Link href="/flex-vinyl-printing" className="category-chip">Flex &amp; Vinyl Printing</Link>
            <Link href="/packaging-cardboard-bulk-printing" className="category-chip">Packaging &amp; Cardboard Boxes</Link>
            <Link href="/labels-stickers-printing" className="category-chip">Labels &amp; Stickers</Link>
            <Link href="/visiting-card-printing" className="category-chip">Visiting Cards</Link>
            <Link href="/services" className="category-chip category-chip-all">View all services</Link>
          </div>
          <p className="muted small" style={{ marginTop: 10 }}>
            Prefer reading first? See the <Link href="/blog">printing guides</Link> or{" "}
            <Link href="/request-a-quote">request a quotation</Link>.
          </p>
        </section>

        <div className="card cta-inline" style={{ marginTop: 20 }}>
          <div>
            <h2 style={{ marginBottom: 4 }}>Like what you see?</h2>
            <p className="muted" style={{ margin: 0 }}>Tell us about your project and we&apos;ll prepare a design and printing quotation.</p>
          </div>
          <div className="row" style={{ marginTop: 0 }}>
            <Link className="btn" href="/request-a-quote">Request a Quote</Link>
            <a className="btn g" href={waLink()} target="_blank" rel="noopener noreferrer">WhatsApp Us</a>
          </div>
        </div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(ldGallery) }} />
      </div>
    </div>
  );
}
