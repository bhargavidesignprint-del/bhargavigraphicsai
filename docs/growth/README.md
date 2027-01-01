# Growth & Visibility Execution Kit — Bhargavi Graphics

Prepared: 28 December 2026
Scope: Bhargavi Graphics only (`https://www.wedobulkprinting.in`). No code changes are required by this kit; it is an operating playbook plus tracker templates.

## Current status

| Area | Status | Notes |
| --- | --- | --- |
| Technical SEO | Live and green | Production audit: 0 issues, 0 warnings; 43/43 sitemap URLs; 43/43 unique titles and descriptions; JSON-LD parsed on 43/43 pages; AI readiness 12/12 |
| Google Search Console | Baseline captured 28 Dec 2026 | 2 clicks / 160 impressions / 1.2% CTR / avg pos 10.2 (16–26 Dec data); 25 indexed, 16 not indexed; sitemap success with 43 discovered pages. See `06-baseline-2026-12-28.md` |
| Bing Webmaster Tools | Site added, sitemap submitted | Confirm indexing status inside the authenticated dashboard |
| IndexNow | Key file live, sitemap URLs submitted previously | Do not resubmit unchanged URLs repeatedly |
| Google Business Profile | Existing listing found; address and shop photo rights confirmed 1 Jan 2027; claim pending | Owner confirmed the office/shop address and supplied genuine shop photos on 1 Jan 2027. Claim the existing listing; do not create a duplicate. Sunday/holiday hours still need confirmation |
| Bing Places | No existing listing found earlier | Create only after Google Business Profile is verified; import from GBP where offered |
| GA4 | Optional hook exists (`NEXT_PUBLIC_GA_ID`) | Confirm whether a GA4 property/measurement ID is configured before relying on click/conversion reports |
| Service-page content | 20 service pages live, metadata clean | Next step is conversion-oriented content and internal linking, not more technical fixes |
| Portfolio marketing | 65 usable portfolio images across 6 categories | Use the 12-week calendar in `04-portfolio-content-calendar.md` |
| Lead attribution | Quote form captures `utm_*`, referrer, landing page and channel server-side | GA4 event hooks added for quote success, WhatsApp, call and email clicks (active once `NEXT_PUBLIC_GA_ID` is configured); standardise prefilled messages and links |

## What needs access or owner input

1. **Google Search Console** — baseline exported 28 Dec 2026 (saved at `C:\Users\User\Documents\Bhargavi Graphics Growth\gsc-2026-12-28\`). Re-export weekly/monthly as described in `01-search-visibility-baseline.md`.
2. **Google Business Profile** — claim/verify the existing `Bhargavi Graphics - Designing & Printing Services` listing, correct the stale address/hours/name/MOQ post using `02-google-business-profile.md`, and upload the owner-supplied shop photos plus genuine work photos. Owner confirmed the office/shop address and shop photo rights on 1 Jan 2027; the address is now published on the website and in schema. Still to confirm:
   - whether Sunday/holiday hours are open (website states Mon-Sat only),
   - any additional business/work photos that can be published.
3. **GA4** — if a measurement ID exists, add it in Vercel Production env as `NEXT_PUBLIC_GA_ID` and redeploy (code change not needed; requires approval). Then mark `generate_lead` on quote-form success and `whatsapp_click` on `wa.me` clicks.
4. **WhatsApp Business** — confirm whether the number is on WhatsApp Business (labels, quick replies, catalog). Do not use personal WhatsApp for bulk outreach.

## Files in this kit

| File | Purpose |
| --- | --- |
| `01-search-visibility-baseline.md` | How to pull and log GSC/Bing baselines; query clusters mapped to pages; weekly review rules |
| `02-google-business-profile.md` | Claim checklist, exact profile copy for 20 services, categories, photos, posts, Q&A, review workflow |
| `03-service-page-seo-briefs.md` | Content and internal-linking briefs for all 20 service pages, with detailed briefs for the top 8 |
| `04-portfolio-content-calendar.md` | 12-week, 3-posts-per-week calendar using actual portfolio assets, plus caption formulas and metrics |
| `05-lead-generation.md` | UTM/link conventions, WhatsApp and quote follow-up templates, qualification, weekly pipeline review |
| `06-baseline-2026-12-28.md` | Actual GSC baseline: totals, queries, pages, indexing detail, first actions |
| `trackers/search-visibility-weekly.csv` | Weekly scorecard (one row per week) |
| `trackers/page-priority-tracker.csv` | 43 sitemap URLs with page type, priority and monthly baseline columns |
| `trackers/query-cluster-tracker.csv` | Query themes to map and measure in GSC |
| `trackers/gbp-weekly-tracker.csv` | GBP actions and local metrics by week |
| `trackers/portfolio-content-tracker.csv` | 36-post calendar tracker with status and performance columns |
| `trackers/lead-source-tracker.csv` | Weekly lead-source and follow-up tracker |

## Operating rhythm

### Weekly (45–60 minutes)
1. Pull GSC Performance last 7 days vs previous 7 days; log clicks, impressions, CTR, average position in `search-visibility-weekly.csv`.
2. Check GSC Indexing → Pages for new "Not indexed" reasons; check sitemap status.
3. Check GBP: calls, direction requests, website clicks, messages, searches, new reviews; log in `gbp-weekly-tracker.csv`.
4. Publish 3 portfolio/social posts from the calendar; log in `portfolio-content-tracker.csv`.
5. Review new enquiries in `/admin`; tag source/quality; complete follow-ups in `lead-source-tracker.csv`.

### Monthly (2–3 hours)
1. Export GSC Queries + Pages (last 28 days) and update `page-priority-tracker.csv`.
2. Pick 3–5 pages with impressions but weak CTR or position 8–20 and apply one change per page (title/meta for CTR; internal links and added practical sections for position).
3. Review top query themes against `query-cluster-tracker.csv`.
4. Update one or two service pages using the briefs in `03-service-page-seo-briefs.md`; run `npm run audit:site` and `npm run check:ai` after any deployment.
5. Review Google Business Profile insights and publish 4 posts for the month.

### Guardrails
- Keep approved wording: printing is arranged through production partners; Bhargavi Graphics coordinates requirements, design support, proofing and delivery.
- Never publish invented MOQ, pricing, turnaround guarantees, certifications, reviews or factory/machinery ownership.
- Use only genuine business/work photos with rights to publish. Portfolio images are design samples unless verified otherwise; do not caption them as printed in-house.
- Do not send unsolicited bulk WhatsApp messages. Public phone numbers are not WhatsApp marketing consent.
- No paid ads, paid listings, paid tools or billable services without explicit approval.

## Next two weeks (recommended)

| Day | Action | Owner |
| --- | --- | --- |
| 1 | ~~Export GSC baseline (28 days) and Indexing report; update trackers~~ — completed 28 Dec 2026 | Assistant |
| 1 | ~~Confirm office/shop address and shop photo rights~~ — received 1 Jan 2027 and added to website/schema; **claim existing GBP listing** and confirm Sunday/holiday hours | Owner |
| 2 | Optimise GBP profile using `02-google-business-profile.md`; upload the owner-supplied shop photos plus genuine work photos | Owner |
| 3–5 | Publish first GBP post and first 3 portfolio posts from Week 1 of the calendar | Owner + assistant |
| 3–7 | Confirm GA4 status; if no GA4, keep relying on server-side quote attribution + GBP insights | Owner |
| Week 2 | Start Tier-1 service-page edits only after content approval; prioritise packaging, brochure, flyer, offset/digital, labels | Assistant drafts, owner approves |
| Week 2 | Review first weekly numbers; identify pages with impressions and no clicks | Assistant |
