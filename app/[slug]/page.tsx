import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import {
  products,
  faqs,
  serviceFaqs,
  relatedServices,
  serviceGallery,
  categoryName,
  serviceMoq,
  serviceTurnaround,
} from "@/lib/products";
import { findCategory } from "@/lib/categories";
import QuoteForm from "@/components/QuoteForm";
import SiteImage from "@/components/SiteImage";
import { waLink, SITE, STATEMENTS, PRODUCTION_PARTNER_NOTE } from "@/lib/config";
import { businessRef, serializeJsonLd } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { getServiceContent } from "@/lib/service-content";
import { getPost } from "@/app/blog/data";

export const dynamicParams = false;
export const generateStaticParams = () => products.map((p) => ({ slug: p.slug }));
type Props = { params: Promise<{ slug: string }> };

/** Shorter metadata titles where `${p.name} in Hyderabad` would exceed 50 characters. */
const SERVICE_META_TITLES: Record<string, string> = {
  "cloth-printing": "T-Shirt & Cloth Flag Printing in Hyderabad",
};

/** Concise metadata descriptions where the default template would exceed 180 characters. */
const SERVICE_META_DESCRIPTIONS: Record<string, string> = {
  "offset-printing-hyderabad":
    "Offset printing in Hyderabad for larger runs of brochures, catalogues and flyers. Arranged through production partners by Bhargavi Graphics. Request a quotation.",
  "digital-printing-hyderabad":
    "Digital printing in Hyderabad for short runs, smaller batches and flexible quantities. Arranged through production partners by Bhargavi Graphics. Request a quotation.",
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = products.find((x) => x.slug === slug);
  if (!p) return { title: "Page not found" };
  const title = SERVICE_META_TITLES[p.slug] || `${p.name} in Hyderabad`;
  const description =
    SERVICE_META_DESCRIPTIONS[p.slug] ||
    `${p.short} Printing arranged through production partners by ${SITE.name}, Hyderabad. Request a quotation.`;
  return pageMetadata({
    title,
    description,
    path: `/${p.slug}`,
    imageAlt: `${p.name} — ${SITE.name}`,
  });
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const p = products.find((x) => x.slug === slug);
  if (!p) notFound();
  const related = relatedServices(p.slug, 3);
  const category = findCategory(p.category);
  const gallery = serviceGallery(p);
  const content = getServiceContent(p.slug);
  const guide = content?.guideSlug ? getPost(content.guideSlug) : undefined;
  const pageFaqs = [...serviceFaqs(p), ...(content?.buyerFaqs || []), ...faqs];

  // Quote-based service: no price or Offer is published, because pricing depends
  // on quantity, material, GSM, size, printing and finishing requirements.
  const ldService = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: p.name,
    description: `${p.intro} ${PRODUCTION_PARTNER_NOTE}`,
    serviceType: categoryName(p.category),
    category: categoryName(p.category),
    url: `${SITE.url}/${p.slug}`,
    image: `${SITE.url}${p.image || `/products/${p.slug}-1.jpg`}`,
    areaServed: SITE.areaServed,
    provider: businessRef(),
  };

  const ldBreadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
      { "@type": "ListItem", position: 2, name: "Services", item: `${SITE.url}/services` },
      ...(category
        ? [{ "@type": "ListItem", position: 3, name: category.name, item: `${SITE.url}/services/${category.slug}` }]
        : []),
      {
        "@type": "ListItem",
        position: category ? 4 : 3,
        name: p.name,
        item: `${SITE.url}/${p.slug}`,
      },
    ],
  };

  const ldFAQ = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: pageFaqs.map(([q, a]) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };

  return (
    <div className="sec">
      <div className="wrap">
        <nav className="crumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href="/services">Services</Link>
          {category && (
            <>
              <span aria-hidden="true">/</span>
              <Link href={`/services/${category.slug}`}>{category.name}</Link>
            </>
          )}
          <span aria-hidden="true">/</span>
          <span aria-current="page">{p.name}</span>
        </nav>

        <div className="page-hero">
          <div>
            <p className="eyebrow">
              {category ? (
                <Link href={`/services/${category.slug}`}>{category.name}</Link>
              ) : (
                "Service"
              )}
            </p>
            <h1>{p.name} in Hyderabad</h1>
            <p className="lead">{p.intro}</p>
            <div className="row">
              <a className="btn" href="#quote-form">Request a Quote</a>
              <a className="btn g" href={waLink(p.name)} target="_blank" rel="noopener noreferrer">WhatsApp about this</a>
            </div>
            <div className="hero-points">
              <span>Custom sizes available</span>
              <span>Design support available</span>
              <span>Serving {SITE.serviceArea}</span>
            </div>
          </div>
        </div>

        <div className="grid gallery">
          {gallery.map((src, idx) => (
            <div className="card media" key={src + idx}>
              <SiteImage
                src={src}
                alt={idx === 0 && p.imageAlt ? p.imageAlt : `${p.name} example ${idx + 1}`}
                loading={idx === 0 ? "eager" : "lazy"}
                width={idx === 0 ? 800 : 1200}
                height={idx === 0 ? 533 : 900}
                sizes="(max-width: 700px) 100vw, (max-width: 1000px) 50vw, 33vw"
              />
            </div>
          ))}
        </div>
        <p className="muted small">
          Images are design samples. Share your artwork or requirements and we will confirm the final print specification.
        </p>

        <div className="split section-block">
          <div className="card content-card">
            <h2>Printing we arrange</h2>
            <p className="muted small">{PRODUCTION_PARTNER_NOTE}</p>
            <ul className="checklist">
              {p.uses.map((u) => <li key={u}>{u}</li>)}
            </ul>
            {p.bestFor && (
              <p className="muted small"><strong>Typical uses:</strong> {p.bestFor}.</p>
            )}
            <p className="muted small">Need a custom size, material, or finish? Mention it in your quotation request.</p>
          </div>
          <div className="card content-card">
            <h2>Good to know</h2>
            <ul className="detail-list">
              <li><strong>Minimum order:</strong> {serviceMoq(p)}</li>
              <li><strong>Timelines:</strong> {serviceTurnaround(p)}</li>
              <li><strong>Pricing:</strong> {STATEMENTS.pricing}</li>
              <li><strong>Design:</strong> Share your own artwork or ask for design assistance</li>
              <li><strong>Delivery:</strong> {SITE.serviceArea} (based in Hyderabad)</li>
              <li><strong>Payment:</strong> Bank Transfer / UPI</li>
              <li><strong>Printing:</strong> Arranged through production partners</li>
            </ul>
          </div>
        </div>

        {content?.sections.map((section) => (
          <section className="section-block" key={section.heading}>
            <h2>{section.heading}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {section.bullets && section.bullets.length > 0 && (
              <ul className="checklist">
                {section.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            )}
          </section>
        ))}

        {content && (
          <section className="section-block">
            <h2>What to share for an accurate quote</h2>
            <ul className="checklist">
              {content.quoteChecklist.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="muted small">
              Send these details through the <a href="#quote-form">quotation form</a> or{" "}
              <Link href="/request-a-quote">request a quote</Link>. You can also view{" "}
              <Link href="/portfolio">{content.portfolioLabel}</Link> for design inspiration.
            </p>
          </section>
        )}

        <div style={{ margin: "40px 0" }} id="quote-form">
          <QuoteForm product={p.name} />
        </div>

        <div className="section-block">
          <h2>FAQs</h2>
          <div className="faq-list">
            {pageFaqs.map(([q, a]) => (
              <details key={q} className="card faq-item">
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>

        {related.length > 0 && (
          <div className="section-block">
            <h2>Related services</h2>
            <div className="grid services-grid">
              {related.map((r) => (
                <Link className="card service-card" key={r.slug} href={`/${r.slug}`}>
                  <div className="media">
                    <SiteImage
                      src={r.image || `/products/${r.slug}-1.jpg`}
                      alt={`${r.name} sample`}
                      loading="lazy"
                      width={800}
                      height={533}
                      sizes="(max-width: 700px) 100vw, (max-width: 1000px) 50vw, 33vw"
                    />
                  </div>
                  <div className="card-body">
                    <h3 className="card-title">{r.name}</h3>
                    <p>{r.short}</p>
                    <span className="link-arrow">Explore service &rarr;</span>
                  </div>
                </Link>
              ))}
            </div>
            {category && (
              <p className="muted small" style={{ marginTop: 16 }}>
                <Link href={`/services/${category.slug}`}>View all {category.name} services</Link> or{" "}
                <Link href="/services">browse all services</Link>.
              </p>
            )}
            {guide && (
              <p className="muted small" style={{ marginTop: 8 }}>
                Related guide: <Link href={`/blog/${guide.slug}`}>{guide.title}</Link>
              </p>
            )}
          </div>
        )}

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(ldService) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(ldBreadcrumb) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(ldFAQ) }} />
      </div>
    </div>
  );
}
