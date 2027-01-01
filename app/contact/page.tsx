import Link from "next/link";
import { SITE, PRODUCTION_PARTNER_NOTE, waLink } from "@/lib/config";
import { BUSINESS_ID, WEBSITE_ID, serializeJsonLd } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact Us",
  description: `Contact ${SITE.name} in Hyderabad for printing and packaging enquiries - phone, WhatsApp, email and business hours. Serving Andhra Pradesh and Telangana.`,
  path: "/contact",
  imageAlt: `Contact ${SITE.name} in Hyderabad for printing and packaging enquiries`,
});

export default function ContactPage() {
  const ldContact = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": `${SITE.url}/contact#page`,
    name: `Contact ${SITE.name}`,
    url: `${SITE.url}/contact`,
    description: `Contact ${SITE.name} in Hyderabad for printing and packaging enquiries — phone, WhatsApp, email and business hours. Serving Andhra Pradesh and Telangana.`,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": BUSINESS_ID },
    mainEntity: { "@id": BUSINESS_ID },
  };
  return (
    <div className="sec">
      <div className="wrap narrow">
        <p className="eyebrow">Contact</p>
        <h1>Contact Bhargavi Graphics</h1>
        <p className="lead">Call, WhatsApp or email us in Hyderabad for printing, packaging and design enquiries.</p>
        <p className="muted small">{PRODUCTION_PARTNER_NOTE}</p>

        <div className="contact-inline card">
          <span><strong>Phone/WhatsApp:</strong> <a href={`tel:${SITE.phone}`}>{SITE.phoneDisplay}</a></span>
          <span><strong>Email:</strong> <a href={`mailto:${SITE.email}`}>{SITE.email}</a></span>
          <span><strong>Hours:</strong> {SITE.hours}</span>
          <span><strong>Office/Shop address:</strong> <a href={SITE.mapLink} target="_blank" rel="noopener noreferrer">{SITE.address} (View map)</a></span>
        </div>

        <div className="section-block">
          <h2>Send an enquiry</h2>
          <p>
            Share your printing or graphic design requirements and we will get back with a quotation. The quickest
            options are the quotation form or WhatsApp.
          </p>
          <div className="row">
            <Link className="btn" href="/request-a-quote">Request a Quote</Link>
            <a className="btn g" href={waLink()} target="_blank" rel="noopener noreferrer">WhatsApp Enquiry</a>
            <a className="btn o" href={`mailto:${SITE.email}`}>Email Us</a>
          </div>
        </div>

        <div className="section-block">
          <h2>Service area</h2>
          <p>We serve customers across Andhra Pradesh and Telangana, with our base in Hyderabad.</p>
        </div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(ldContact) }} />
      </div>
    </div>
  );
}
