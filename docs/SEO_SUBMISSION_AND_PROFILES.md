# Search Console, Bing Webmaster Tools, Google Business Profile & Bing Places

Status checked: **24 Dec 2026**. This file is the submission runbook and the
single source of truth for official profile details. It does not claim that any
account, property, listing or page has been verified or indexed.

## 0. External findings (24 Dec 2026)

- **Google web search:** public `site:wedobulkprinting.in` results already show
  multiple pages from the website, including the homepage and service pages.
  This is an observation from public results only; it is not a Search Console
  index-coverage report.
- **Existing Google Maps / Business Profile listing (unclaimed in this
  session):** `Bhargavi Graphics - Designing & Printing Services`. Public details
  currently show category `Offset Printer`, address `Municipal Office, Near,
  Saroor Nagar Rd, opposite HP Petrol Bunk, Saroornagar, Doctors Colony, JB
  Colony, Kothapet, Hyderabad, Telangana 500035`, hours `Open 24 hours`, phone
  `094412 30700`, website `wedobulkprinting.in`, 5.0 (1 review), 8 photos, and
  an owner post dated 21 Oct 2026 reading `Customized Calendars Printing... Min
  Order 1000.` The listing displays **Own this business?** (claim link opens
  `business.google.com` sign-in). Claim this existing listing; do not create a
  duplicate. The owner confirmed the office/shop address and supplied shop
  photos on 1 Jan 2027; the listing still needs the name, category, hours and
  unapproved MOQ post corrected to match section 1 once claimed.
- **Google web results** also show Instagram posts from existing accounts
  referencing the website; those accounts were not accessed or changed.
- **Bing Maps:** public searches for the business name, phone and domain
  returned no matching Bhargavi Graphics listing. Bing's web search results
  were unreliable in this environment (irrelevant results returned), so Bing
  web indexing status could not be verified.
- **IndexNow (no-account Bing URL notification):** key file added at
  `public/ff87a1f0ffdb42a5b7476adea2a7f391.txt`. The key URL is
  `https://www.wedobulkprinting.in/ff87a1f0ffdb42a5b7476adea2a7f391.txt`.
  Submit the sitemap URLs once after deployment (HTTP 200/202 means received,
  not indexed).

## 1. Official website facts (use exactly)

| Field | Official value |
| --- | --- |
| Business name | Bhargavi Graphics |
| Canonical website | `https://www.wedobulkprinting.in` |
| Sitemap | `https://www.wedobulkprinting.in/sitemap.xml` |
| Public email | `rakesh@wedobulkprinting.in` |
| Phone / WhatsApp | `+91 94412 30700` (`+919441230700`, `wa.me/919441230700`) |
| Contact person | Rakesh Aala |
| Hours | Mon-Sat: 10:00 AM - 8:00 PM |
| Office/Shop address | 11-19-73, Saroornagar, JB Colony, Kothapet, Hyderabad, Telangana 500035, India (owner-confirmed) |
| Service area | Andhra Pradesh and Telangana |
| Map reference | `https://www.google.com/maps/search/11-19-73,+Saroornagar,+JB+Colony,+Kothapet,+Hyderabad,+Telangana+500035,+India/@17.3590723,78.5364549,17z` |
| Geo coordinates | 17.3590723, 78.5364549 |
| Primary services | 20 services in 6 categories (see below) |

Important limits:

- The office/shop address above was confirmed by the owner on 1 Jan 2027 and
  is now published on the website (contact page, footer, legal contact
  sections and `LocalBusiness` structured data). Use this exact address for
  Google Business Profile and Bing Places; do not add landmark wording unless
  the owner confirms it.
- The owner supplied genuine shop photos on 1 Jan 2027 for the business
  profile (exterior signage and printing-services board). Upload only those
  owner-supplied photos; do not use stock or unrelated images.
- The website and business profile state only Mon-Sat hours. Confirm
  Sunday/holiday hours with the owner before entering them in a profile.
- Use the same name, phone, website, address and service area everywhere. Do
  not add keywords to the business name or create duplicate listings.
- Description wording must keep the production disclosure: printing is arranged
  through production partners and Bhargavi Graphics coordinates requirements,
  design support, proofing and delivery. Never claim factory/machinery ownership,
  invented MOQ, pricing, reviews, certifications or delivery guarantees.

### Copy-ready profile description

> Bhargavi Graphics provides printing and packaging coordination for businesses
> in Hyderabad, Andhra Pradesh and Telangana. Services include packaging and
> cardboard box printing, flute board, labels and stickers, pouches, brochures,
> flyers, offset and digital printing, letterheads, visiting cards, bill books,
> ID cards, OP files and report covers,
> flex and vinyl printing, hoardings, stall branding, standees, cloth and
> T-shirt printing, screen printing, jute carry bags, gift items and key chains.
> Printing is arranged through production partners; Bhargavi Graphics
> coordinates your requirements, design support, proofing and delivery. Minimum
> order quantity, pricing and timelines depend on the product and
> specifications and are confirmed in the quotation. Request a quotation at
> https://www.wedobulkprinting.in/request-a-quote.

### Services to list (20 published services)

- Packaging / Cardboard Bulk Printing
- Flute Board Printing
- Packing Pouches Printing
- Labels / Stickers
- Brochures / Catalogues
- Flyers / Pamphlets
- Offset Printing
- Digital Printing
- Letterheads Printing
- Visiting Cards
- Bill Books / Voucher Books
- ID Cards
- OP Files, X-Ray Covers, Report Covers
- Flex & Vinyl Printing
- Hoarding / Stalls / Standees Making
- Cloth Printing (T-Shirts & Cloth Flags)
- Screen Printing
- Jute Bags / Carry Bags Printing
- Gift Items Printing
- Key Chains Printing

## 2. Google Search Console

Current on-site readiness:

- `https://www.wedobulkprinting.in/robots.txt` points to the sitemap and allows
  crawling of public pages while disallowing `/admin` and `/api/`.
- `https://www.wedobulkprinting.in/sitemap.xml` returns 200 and lists 43 public
  `https://www.wedobulkprinting.in/...` URLs.
- The Google HTML verification file is already deployed and live at
  `https://www.wedobulkprinting.in/googlefb857bc4b7f84560.html` (HTTP 200,
  body: `google-site-verification: googlefb857bc4b7f84560.html`).

Status (27 Dec 2026): property ownership verified and `sitemap.xml` submitted.
Remaining: export the Performance baseline and Indexing/Pages report from the
authenticated dashboard (see `docs/growth/01-search-visibility-baseline.md`).

1. Open <https://search.google.com/search-console> and sign in with an account
   that owns/manages Bhargavi Graphics.
2. Add a **URL-prefix** property: `https://www.wedobulkprinting.in/`.
   Choose **HTML file** verification; it should detect the existing
   `googlefb857bc4b7f84560.html` file. If adding a **Domain** property instead,
   a DNS TXT record is required and must be approved before any DNS change.
3. Once verified, open **Sitemaps** and submit
   `https://www.wedobulkprinting.in/sitemap.xml`.
4. Use **URL Inspection** on the homepage, a service page, `/portfolio`,
   `/request-a-quote`, and a guide article. Request indexing only if needed.
5. Check **Pages / Indexing** later. A submitted sitemap or successful fetch
   does not mean a URL is indexed; report indexing only from the GSC report
   ("URL is on Google").

## 3. Bing Webmaster Tools

Current on-site readiness:

- The same `robots.txt` and 43-URL sitemap serve Bing.
- No Bing verification file or `msvalidate.01` meta tag is currently present in
  the repository or live HTML. Do not claim Bing verification until one is
  added and the account shows verified.

Status (27 Dec 2026): Bing Webmaster Tools site added/verified and
`sitemap.xml` submitted. Remaining: confirm indexing status inside the
authenticated dashboard (see `docs/growth/01-search-visibility-baseline.md`).

1. Open <https://www.bing.com/webmasters> and sign in.
2. Add site `https://www.wedobulkprinting.in/`.
3. Verify using either:
   - **Import from Google Search Console** if the GSC property above is verified
     and linked, or
   - a Bing-provided XML file / meta tag / DNS record. If a DNS record is
     required, show the exact record and get approval before changing DNS.
4. Submit `https://www.wedobulkprinting.in/sitemap.xml` under **Sitemaps**.
5. Check **Site Explorer / URL Inspection** for indexing status. Do not report
   pages as indexed until Bing shows them.

## 4. IndexNow (executed without an account)

- Key file: `public/ff87a1f0ffdb42a5b7476adea2a7f391.txt` (served at
  `https://www.wedobulkprinting.in/ff87a1f0ffdb42a5b7476adea2a7f391.txt`).
- Submission uses all 43 URLs from `sitemap.xml` with host
  `www.wedobulkprinting.in`, the key above and the key location URL above.
- Endpoints: `https://api.indexnow.org/indexnow` and
  `https://www.bing.com/indexnow`.
- A 200/202 response means the URLs were accepted; it does not guarantee
  crawling, indexing or ranking. Do not resubmit unchanged URLs repeatedly.

## 5. Google Business Profile

Public findings above show an existing listing with the **Own this business?**
claim link and stale details. Use that claim flow instead of creating a new
listing; reconcile name, address, hours, category, posts and services with
section 1 after the owner confirms the real business address and hours.

Steps (owner Google account required; no listing created or edited here):

1. Open the existing listing's **Own this business?** link and sign in with the
   owner's Google account (or search Google Maps for `Bhargavi Graphics
   Hyderabad` and claim the existing listing).
2. Use the official facts in section 1 exactly. Suggested primary category:
   **Printing shop**. Choose only additional platform categories that accurately
   describe coordination of printing/packaging services; avoid factory or
   manufacturer claims.
3. Add the website `https://www.wedobulkprinting.in` and quote page; phone
   `+91 94412 30700`; contact email `rakesh@wedobulkprinting.in` if the field is
   offered.
4. Set the service area to **Hyderabad, Andhra Pradesh and Telangana** only.
   Enter the owner-confirmed office/shop address from section 1 exactly:
   `11-19-73, Saroornagar, JB Colony, Kothapet, Hyderabad, Telangana 500035`.
   Do not keep the old Google-generated landmark wording unless the owner
   confirms it.
5. Update hours to `Mon-Sat: 10:00 AM - 8:00 PM`; replace `Open 24 hours`
   because that is inaccurate. Sunday/holiday hours still need owner
   confirmation before they are entered.
6. Add the copy-ready description and the 20 services above. Remove or correct
   the 21 Oct 2026 owner post claiming `Min Order 1000.` Do not add prices,
   MOQs, guarantees or review claims.
7. Upload only genuine business/work/design photos the owner has the right to
   use. The owner supplied shop exterior/photos on 1 Jan 2027; use those and
   other genuine work photos. Do not use stock or unrelated photos.
8. Complete Google's verification process and record the status only after the
   dashboard shows **Verified**.

## 6. Bing Places for Business

Steps (owner Microsoft account required; no listing created or edited here):

1. Open <https://www.bingplaces.com>, search for `Bhargavi Graphics Hyderabad`
   first and claim any existing real listing rather than duplicating it.
2. If Google Business Profile is verified, use Bing Places' import option to
   keep name, phone, website, hours, categories, description and services
   consistent with section 1. Otherwise create the listing manually with the
   same facts.
3. Keep the description, 20 services and production disclosure identical to
   the website. Do not invent prices, attributes, awards or reviews.
4. Complete Bing's verification and record completion only when Bing shows the
   listing as verified.

## 7. Re-check commands (read-only)

```powershell
npm run audit:site
npm run check:ai
node scripts/check-ai-readiness.mjs
```

Manual live checks:

```powershell
# Apex HTTP redirects to www
curl.exe -sS -o NUL -D - --max-redirs 0 https://wedobulkprinting.in/robots.txt?x=1
# Sitemap and verification files
curl.exe -sS https://www.wedobulkprinting.in/sitemap.xml
curl.exe -sS https://www.wedobulkprinting.in/googlefb857bc4b7f84560.html
curl.exe -sS https://www.wedobulkprinting.in/ff87a1f0ffdb42a5b7476adea2a7f391.txt
```

## 8. Current blockers

- An authenticated Google Search Console or Bing Webmaster Tools session is
  currently needed to export the first Performance and Indexing baseline; the
  properties and sitemap submissions are already done.
- Google Business Profile has an existing unclaimed listing with conflicting
  name, category, hours, address and MOQ post. Claiming requires the owner's
  Google sign-in and Google verification. The owner confirmed the office/shop
  address and photo rights on 1 Jan 2027; Sunday/holiday hours still need
  confirmation before the hours can be corrected.
- Bing Places needs the owner's Microsoft sign-in, business details and
  verification. IndexNow notifies Bing of URLs only; it does not create or
  verify a Bing Places listing.
- Do not invent or borrow Sunday/holiday hours, reviews, MOQs or prices.
