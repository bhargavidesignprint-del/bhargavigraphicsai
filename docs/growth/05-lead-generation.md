# Lead Generation & Conversion Playbook

Goal: turn organic search, GBP and social visibility into qualified quotation requests and WhatsApp conversations, then respond consistently and track what actually produces orders.

## 1. Current website funnel (verify after changes; no code change required now)

- **Quote form** (`/request-a-quote`, also embedded on service pages): asks name, company, mobile, WhatsApp, email, products, quantity, size, material, colour, finishing, delivery location, notes, optional file (up to 4 MB: PDF/JPG/JPEG/PNG/AI/CDR).
- **Attribution already captured server-side:** `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, `referrer`, `landing_page`, `channel`, plus lead quality scoring (`high`/`medium`/`low`). The form also reads URL UTM parameters and `document.referrer` in the browser.
- **WhatsApp CTAs:** present on service pages (prefilled with the product name), home, portfolio, contact, services, mobile nav, quote fallback, and as a floating button except where the quote form is present. `wa.me/919441230700`.
- **Phone/email:** `+91 94412 30700` (click-to-call), `rakesh@wedobulkprinting.in`, business hours Mon–Sat 10:00–20:00.
- **Other channels:** Print Assistant widget on site (if enabled in layout), `/api/mcp` for AI assistants with `submit_enquiry`, blog CTAs, and direct walk-ins/referrals.
- **Admin workflow:** `/admin` pipeline states `new → contacted → quoted → converted` or `lost`; follow-ups, quotations, orders, artwork approvals under `/admin/operations` when the ops schema is installed.

**Analytics events (code ready, 1 Jan 2027):** when `NEXT_PUBLIC_GA_ID` is configured, the site now sends GA4 events `generate_lead` (quote form success, with channel/UTM params), `whatsapp_click`, `call_click` and `email_click` (no message text or form PII). Until a GA4 measurement ID is added in Vercel Production, these events are safe no-ops; keep standardising prefilled WhatsApp text and landing-page UTMs on quote links, and ask new leads "How did you find us?" when relevant.

## 2. Source naming convention

Use consistent lowercase `utm_source` values and record WhatsApp source in the first message where possible:

| Source | utm_source | utm_medium | Example |
| --- | --- | --- | --- |
| Google Business Profile | `google_business_profile` | `organic_local` | `.../request-a-quote?utm_source=google_business_profile&utm_medium=organic_local&utm_campaign=gbp_services` |
| Google organic | `google` | `organic` | usually automatic via referrer; no UTM needed on own site links |
| Bing organic | `bing` | `organic` | usually automatic via referrer |
| Instagram | `instagram` | `social` | `.../request-a-quote?utm_source=instagram&utm_medium=social&utm_campaign=portfolio-week1` |
| Facebook | `facebook` | `social` | `...utm_source=facebook&utm_medium=social&utm_campaign=gbp_post_week2` |
| LinkedIn | `linkedin` | `social` | `...utm_source=linkedin&utm_medium=social&utm_campaign=service_packaging` |
| WhatsApp broadcast/status | `whatsapp_status` | `social` | never unsolicited bulk; only opted-in contacts |
| Print collateral / QR | `qr_<item>` | `offline` | `qr_visiting_card`, `qr_brochure` |
| Referral / partner | `referral` | `referral` | `...utm_source=referral&utm_campaign=partner_name` |
| Email signature / newsletter | `email` | `email` | `...utm_source=email&utm_medium=email&utm_campaign=signature` |
| MCP / ChatGPT | `mcp` | `ai_assistant` | server channel normally `mcp`/`chatgpt` via submit_enquiry |

Campaign naming: `<channel>_<theme>_<week-or-month>` (lowercase, hyphens or underscores, no spaces).

### Link templates

- Service page link: `https://www.wedobulkprinting.in/<service-slug>?utm_source=<source>&utm_medium=<medium>&utm_campaign=<campaign>`
- Quote link: `https://www.wedobulkprinting.in/request-a-quote?utm_source=<source>&utm_medium=<medium>&utm_campaign=<campaign>&utm_content=<post-or-service>`
- GBP website button: set to the homepage or `/request-a-quote`; use the UTM quote link in posts/call-to-action where clickable.

## 3. WhatsApp CTA conventions

The site's default prefilled message for a service is helpful; for social/GBP posts include source in the prefilled message and ask the first question upfront:

- **Packaging:** `Hello Bhargavi Graphics, I need packaging/cardboard box printing. Product: ___ | Size: ___ | Quantity: ___ | Delivery city: ___`
- **Brochures/Flyers:** `Hello Bhargavi Graphics, I need brochure/flyer printing. Size: ___ | Pages: ___ | Quantity: ___ | Delivery city: ___`
- **Visiting cards/Stationery:** `Hello Bhargavi Graphics, I need visiting card/letterhead/bill book printing. Quantity: ___ | Design ready: yes/no | Delivery city: ___`
- **Stickers/Labels:** `Hello Bhargavi Graphics, I need label/sticker printing. Shape/size: ___ | Quantity: ___ | Material/finish: ___`
- **Flex/Hoarding/Standee:** `Hello Bhargavi Graphics, I need flex/vinyl/standee printing. Size: ___ | Quantity: ___ | Delivery city: ___`
- **Promotional:** `Hello Bhargavi Graphics, I need T-shirt/jute bag/gift item printing. Item: ___ | Quantity: ___ | Delivery city: ___`
- **General (from GBP/social):** `Hello Bhargavi Graphics, I found you via <source>. I need ___ printing. Quantity: ___ | Delivery city: ___`

Quick replies to save on phone (WhatsApp Business labels/quick replies):
- `Thanks for reaching out! Please share product, quantity, size, finishing (if any), delivery city and artwork/brief (PDF/AI/CDR if ready). We'll review and share a quotation.`
- `Thanks! Is this for a one-time order or a repeat requirement? Expected delivery date?`
- `Artwork can be PDF, AI, CDR, JPG or PNG. If design is needed, share text/logo/reference and we'll guide you.`
- `Quotation covers price, MOQ and timeline for your exact specification. Printing is arranged through production partners and we coordinate design support, proofing and delivery.`

## 4. Response and follow-up workflow

Use `/admin` pipeline states and follow-up records; keep customer details in the database/admin, not in repo documents.

| Stage | Target response | Action | Next follow-up |
| --- | --- | --- | --- |
| New enquiry | Within business hours: same day; after hours: next business morning | Acknowledge, confirm product/quantity/location, ask missing specs, set `contacted` | 1–2 business days if no reply |
| Specification complete | Same/next business day | Prepare quotation with price, MOQ, timeline, inclusions/exclusions, validity, artwork/approval steps; share via WhatsApp/email; set `quoted` | 2 days, then 5 days |
| Quoted – no response | — | Friendly nudge with one clarifying question (not spammy); log follow-up | Close as `lost` after 2–3 attempts or if customer declines; record reason |
| Converted | — | Confirm order, artwork approval, advance/payment per terms, production/delivery milestones | Post-delivery review request + next-order check |
| Lost | — | Record reason (price/timeline/quantity/no response/other) | Review monthly for patterns |

Never promise a delivery date or price before the quotation is prepared and approved. If a customer asks for something outside the 20 services, record as `Other` in notes and decide whether to source through a partner before committing.

## 5. Weekly pipeline review (15 minutes)

1. Open `/admin` / `/admin/operations`: count new, contacted, quoted, converted, lost; clear overdue follow-ups.
2. Log weekly aggregates in `trackers/lead-source-tracker.csv` (no personal details).
3. Review lead quality:
   - Are enquiries giving quantity + location + product? If not, adjust CTA wording on the source page.
   - Which service pages produce high-quality leads vs page views only?
   - Are follow-ups going out on time?
4. Pick one conversion improvement for the next week (e.g., clearer quote-page helper text, stronger CTA above the fold on a service page, better GBP post CTA).

## 6. Conversion improvements backlog (content-level, no code first)

1. **Service pages:** add "What to include in your enquiry" checklist and a short "How the process works" block (requirement → quotation → proofing → production coordination → delivery).
2. **Quote page:** keep form short-feeling by grouping optional fields; current fields are useful for accurate quotes — test whether quantity/location hints reduce drop-off.
3. **Trust:** show real portfolio work and clear production-partner disclosure ("printing arranged through production partners; we coordinate design support, proofing and delivery"). Do not invent reviews/testimonials.
4. **GBP:** add quote-page link in posts; upload real photos; reply to reviews quickly; ask satisfied customers after delivery.
5. **Social:** every post has one CTA (quote link or "WhatsApp us with quantity + city"); use UTM links and consistent tracking.
6. **Blog:** each guide links to the matching service page and quote page with product-specific anchor text.
7. **GA4 (if approved):** event hooks are implemented (`generate_lead`, `whatsapp_click`, `call_click`, `email_click`). Add `NEXT_PUBLIC_GA_ID` in Vercel Production and verify events in Realtime; mark `generate_lead` as a key/conversion event in GA4.

## 7. Existing prospect list note

There is an existing desktop research file `OpenGTM_Leads_Master_AP_TG.csv` (~635 companies with website/city/segment/source). Treat it as a **research list**, not opted-in contacts:

- Do not bulk-message these phone numbers on WhatsApp; public numbers are not marketing consent.
- If used for outreach, verify the business, personalise, use official business contact channels, include opt-out, and respect DND/spam rules.
- Better first step: prioritise existing inbound and referral channels, GBP, and content before cold outbound.

## 8. Monthly lead-quality scorecard

Track per source: enquiries, qualified enquiries, quotes sent, orders won, win rate, average response time, and top objection/reason lost. Use the numbers to shift effort toward sources that produce real orders — not just clicks.

## 9. Privacy

Do not store customer names, phone numbers, emails or artwork in repo trackers or in chat. Use the admin dashboard/database for customer records. Aggregate counts only in `docs/growth/trackers/`.
