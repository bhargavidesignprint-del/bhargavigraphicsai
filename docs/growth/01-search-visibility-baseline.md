# Search Visibility Baseline & Monitoring

Property: `https://www.wedobulkprinting.in/` (URL-prefix)
Primary market: Hyderabad, Telangana, Andhra Pradesh
Goal: establish an honest baseline, then improve impressions, clicks and qualified enquiries page by page. No rankings are guaranteed.

## 1. Baseline pull (do once, then repeat every Monday)

### Google Search Console
1. Open <https://search.google.com/search-console> → select `https://www.wedobulkprinting.in/`.
2. **Performance → Search results**
   - Date: last 28 days (baseline); set comparison to previous period.
   - Tabs: Queries, Pages, Countries, Devices.
   - Export each as CSV (top 1000 rows). Save outside the repo (contains query data).
   - Log totals in `trackers/search-visibility-weekly.csv` under `week_label = YYYY-BASELINE`.
3. **Indexing → Pages**
   - Record counts: Indexed, Not indexed, and each reason (Crawled – currently not indexed, Discovered – currently not indexed, Excluded by ‘noindex’, Alternate page with proper canonical, etc.).
   - Record `sitemap_status` from **Sitemaps** (Success / errors / last read).
4. **Experience → Core Web Vitals**
   - Record mobile and desktop status (Poor / Needs improvement / Good) and failing URL groups.
5. **URL Inspection** for the priority list below:
   - Home, `/services`, `/request-a-quote`, `/portfolio`,
   - `/packaging-cardboard-bulk-printing`, `/brochure-printing`, `/flyers-pamphlets`, `/offset-printing-hyderabad`, `/digital-printing-hyderabad`, `/labels-stickers-printing`, `/visiting-card-printing`, `/flex-vinyl-printing`.
   - Record whether each is indexed ("URL is on Google") or not, and canonical/user-selected canonical value.

### Bing Webmaster Tools
1. Open <https://www.bing.com/webmasters> → site `https://www.wedobulkprinting.in/`.
2. **Search Performance** (if data is flowing): record clicks, impressions, top queries.
3. **Site Explorer / URL Inspection**: record indexed status for the same priority URLs.
4. **Sitemaps**: confirm `sitemap.xml` status (Success, URLs discovered, errors).
5. Note: absence of Bing data early on is common; log `no_data_yet` rather than 0.

### Google Business Profile (local visibility)
Record in `trackers/gbp-weekly-tracker.csv`:
- Calls, Messages, Website clicks, Direction requests, Profile views, Search queries (top 5), Bookings/reservations if shown, New reviews and average rating.
- GBP performance data lags by 1–3 days; log the period shown in the dashboard.

## 2. Metrics definitions (use consistently)

| Metric | Definition |
| --- | --- |
| Clicks | Google Search result clicks (GSC) for the date range and filter |
| Impressions | Google Search impressions (GSC) |
| CTR | Clicks ÷ Impressions |
| Avg position | Mean position across queries in the selected range |
| Indexed pages | GSC Pages report "Indexed" count |
| Not indexed | GSC Pages report "Not indexed" count |
| Qualified enquiries | Enquiries that fit our services, have quantity/location, and are not spam/test |
| Cost per lead | Not tracked until paid spend exists; do not estimate |

## 3. Query clusters to monitor

Map clusters to existing pages; do not create duplicate pages for the same intent.

| Cluster | Primary landing page | Example queries (monitor, not guarantees) |
| --- | --- | --- |
| Cardboard / packaging bulk | `/packaging-cardboard-bulk-printing`, `/services/packaging-labels` | cardboard box printing Hyderabad, bulk packaging printing Hyderabad, custom carton printing |
| Flute board / corrugated | `/flute-board-printing` | flute board printing Hyderabad, corrugated box printing Hyderabad |
| Pouches | `/pouches-printing` | printed pouches Hyderabad, stand up pouch printing |
| Labels & stickers | `/labels-stickers-printing` | label printing Hyderabad, sticker printing bulk, product labels |
| Brochures & catalogues | `/brochure-printing` | brochure printing Hyderabad, catalogue printing Hyderabad, tri fold brochure printing |
| Flyers & pamphlets | `/flyers-pamphlets` | flyer printing Hyderabad, pamphlet printing near me, bulk flyers |
| Offset printing | `/offset-printing-hyderabad` | offset printing Hyderabad, offset printing services |
| Digital printing | `/digital-printing-hyderabad` | digital printing Hyderabad, short run printing Hyderabad |
| Business stationery | `/letterhead-printing`, `/visiting-card-printing`, `/bill-books`, `/id-cards` | letterhead printing Hyderabad, visiting card printing Hyderabad, bill book printing |
| Healthcare print | `/report-covers-files` | op file printing Hyderabad, x-ray cover printing, hospital file cover |
| Signage & displays | `/flex-vinyl-printing`, `/hoarding-stalls-standees` | flex banner printing Hyderabad, vinyl printing, standee printing |
| Apparel & promotional | `/cloth-printing`, `/screen-printing`, `/jute-carry-bags-printing`, `/gift-items-printing`, `/key-chains-printing` | t shirt printing Hyderabad bulk, jute bag printing, keychain printing |
| Brand / navigational | `/`, `/portfolio`, `/about`, `/contact` | bhargavi graphics, wedobulkprinting |
| Transactional | `/request-a-quote` | printing quote Hyderabad, bulk printing quote |
| Informational | `/blog` + 6 guides | bulk printing guide, offset vs digital, brochure printing guide |

## 4. Weekly review rules (what to do with the numbers)

Keep decisions small: one change per page per review cycle, and wait 2–4 weeks before judging SEO effects.

| Signal | Likely meaning | First action |
| --- | --- | --- |
| Page indexed, 0 impressions over 28 days | Not matching any query yet OR too low authority | Confirm query cluster has real search demand; add practical sections and internal links from stronger pages; check GSC URL Inspection for indexing/canonical |
| Impressions > 0, CTR < 1% with avg position 1–10 | Snippet not compelling vs competitors | Rewrite title and meta description using concrete service + Hyderabad + quote CTA (keep ≤60/≤180 chars) |
| Avg position 8–20 on relevant queries | Close to page 1 | Strengthen the page: clearer H2s, FAQ, internal links from related pages, specific use cases; do not keyword-stuff |
| Query not in top 50 | Content gap or authority gap | Add a section/FAQ to the closest page or guide; only create a new page if intent is genuinely different |
| Indexed but "Crawled – currently not indexed" | Content seen as low value/duplicate | Expand unique practical content and internal links; avoid publishing near-identical pages |
| "Discovered – currently not indexed" | Crawl budget/quality | Reduce low-value URLs (there are only 43), improve internal linking, re-check after 2–3 weeks |
| Sudden impressions drop across all pages | Tracking/seasonality/SERP change | Check GSC manual actions/security issues, sitemap status, and whether the site is reachable; do not panic-edit pages |
| Quote submissions fall while clicks flat | Conversion/CTA/seasonality | Check quote page and WhatsApp CTA, form success rate, response time, and lead follow-up log |

## 5. Title/meta experiment rules (post-tech-freeze)

- Keep unique titles and descriptions per URL; descriptions must be 50–180 characters.
- Title target: clearly name the service + Hyderabad (or Andhra Pradesh/Telangana where relevant), brand name only if it fits under ~60 characters typical display.
- Do not change URLs, canonical tags, structured data or noindex rules without a technical review.
- After any change: run `npm run typecheck`, `npm test`, `npm run build`, `npm run test:http`, then deploy via PR and run `npm run audit:site` + `npm run check:ai` on production.
- Record the change date and metrics before/after in `trackers/page-priority-tracker.csv` notes.

## 6. Reporting template (weekly message to owner)

```
Week of: YYYY-MM-DD
GSC (last 7 days): clicks __ | impressions __ | CTR __% | avg pos __
Indexed / Not indexed: __ / __ | Sitemap: __
Top queries: 1) __ 2) __ 3) __
Top pages: 1) __ 2) __ 3) __
GBP: calls __ | website clicks __ | direction requests __ | new reviews __
Enquiries (site + WhatsApp + MCP): __ | Qualified: __ | Quotes sent: __ | Orders won: __
Actions this week: __
Next actions: __
Blockers: __
```
