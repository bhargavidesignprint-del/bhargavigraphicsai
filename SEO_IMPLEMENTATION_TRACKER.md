# SEO Implementation Tracker — Bhargavi Graphics

Last updated: **1 January 2027**
Repository: `C:\Users\User\Documents\Default Project\bhargavigraphicsai`
Production baseline commit: `299c56c` (production remains live at this commit; new local work is **not deployed**)

This tracker records every source-code or content change made under the Phase 1–14 SEO execution plan. Only external-account access, unconfirmed business facts, unavailable files, or production deployment permission are marked **BLOCKED**. Routine local code changes were executed without waiting for approval.

## Guardrails applied

- Keep approved wording: printing is arranged through production partners; Bhargavi Graphics coordinates requirements, design support, proofing and delivery.
- Never invent MOQ, prices, turnaround guarantees, certifications, reviews, factory/machinery ownership, or in-house production claims.
- Portfolio images are design samples unless verified otherwise.
- Owner-confirmed on 1 Jan 2027: office/shop address `11-19-73, Saroornagar, JB Colony, Kothapet, Hyderabad, Telangana 500035, India`; map link `https://www.google.com/maps/search/11-19-73,+Saroornagar,+JB+Colony,+Kothapet,+Hyderabad,+Telangana+500035,+India/@17.3590723,78.5364549,17z`; owner supplied genuine shop photos (exterior signage and services board) for the business profile.
- Sunday/holiday hours remain unconfirmed (website states Mon-Sat 10:00 AM–8:00 PM only).
- Do not deploy to production without explicit user approval.

## Baseline (established before this execution session)

Production baseline at commit `299c56c` (`https://www.wedobulkprinting.in`):

| Check | Result |
| --- | --- |
| `npm run typecheck` | PASS |
| `npm test` (enquiry + catalogue + pricing + ops + ratecard + MCP) | PASS |
| `npm run build` | PASS |
| `npm run test:http` | PASS (23/23) |
| `npm run audit:site` (production) | PASS — 0 issues, 0 warnings; 43/43 sitemap URLs |
| `npm run check:ai` (production) | PASS — 12/12 |
| GSC baseline 16–26 Dec 2026 | 2 clicks, 160 impressions, 1.2% CTR, avg position 10.2; 25 indexed / 16 not indexed; sitemap Success, 43 discovered pages |
| Top GSC opportunities | key-chains (39 imp, pos 8.82), packaging-cardboard (29, 9.28), visiting cards (24, 12.17), cloth (20, 7.65), bill books (16, 7.06), flex-vinyl (12, 7.83), hoarding (9, 7.67) |

Previous technical SEO work (metadata/schema/audit fixes) was merged via PR #1 (`https://github.com/bhargavidesignprint-del/bhargavigraphicsai/pull/1`) and deployed to production as `dpl_AEy6R9n1c5G8mcD9y1bWey5MdrmL` (aliased to `www.wedobulkprinting.in`).

---

## Phase 1 — Baseline and repository-wide SEO audit (DONE)

| Task | Details | Status | Files | Verification |
| --- | --- | --- | --- | --- |
| 1.1 Repository inspection | Inspected layout, home, services hub, category pages, 20 service pages, blog data/index/post, portfolio, about, contact, quote page, legal pages, config, products, categories, schema, sitemap, robots, `llms.txt`, MCP mirror, audit/test scripts, docs and growth kit. | DONE | Read-only inspection | Findings recorded below |
| 1.2 Establish baseline checks | Confirmed baseline suite on production `299c56c` (table above). | DONE | `scripts/*`, `package.json` | Baseline values recorded |
| 1.3 GSC baseline | Exported and saved GSC baseline outside repo at `C:\Users\User\Documents\Bhargavi Graphics Growth\gsc-2026-12-28\`; documented in `docs/growth/06-baseline-2026-12-28.md`. | DONE | `docs/growth/06-baseline-2026-12-28.md` | Baseline doc created |
| 1.4 Define execution phases and tracker | Created this tracker mapping Phases 1–14 to concrete tasks, files, tests and blockers. | DONE | `SEO_IMPLEMENTATION_TRACKER.md` | File created |

**Issues found in audit:** stale "18 services" copy/schema mentions; missing per-page Open Graph/Twitter metadata on several static/legal pages; raw `JSON.stringify` JSON-LD instead of safe serializer; thin service-page content (only 2 H2 sections, generic FAQs, no quote checklist/guide/portfolio links); category hubs lacked buying guidance and related guide links; portfolio did not link to matching service pages; website published only city/state address despite owner confirming full address; no analytics events for WhatsApp/call/quote success; stale docs counts; sitemap date stale after content updates.

---

## Phase 2 — Stale copy, service counts, and documentation alignment (DONE)

| Task | Issue | Fix | Files | Tests / result |
| --- | --- | --- | --- | --- |
| 2.1 Services hub stale count | OG/Twitter descriptions said "18 services in six categories"; visible copy already said 20. | Changed both metadata descriptions to "20 services in six categories". | `app/services/page.tsx` | `typecheck` PASS; local HTTP/build tests pending (Phase 13) |
| 2.2 Category catalogue comments | `lib/categories.ts` header said "18 existing services" and "12 additional service slots". | Updated to 20 owner-approved services and 10 additional pending slots, consistent with `lib/products.ts` and MCP mirror. | `lib/categories.ts` | `test:catalogue` PASS |
| 2.3 Admin settings hardcoded count | Admin settings said "of 18 services configured". | Uses `products.length` (20) dynamically. | `app/admin/settings/page.tsx` | `typecheck` PASS |
| 2.4 Stale docs | `docs/AI_VISIBILITY_PLAN.md` said 18 services, 41 URLs, 95 ImageObjects; `docs/CATALOGUE_STRUCTURE.md`, `docs/DEPLOYMENT.md`, `docs/PRODUCTION_LAUNCH.md` referenced 18 services/12 pending slots/38 routes. | Updated to 20 services, 43 URLs, 65 portfolio ImageObjects, six categories with offset/digital listed; documented candidate services as unpublished until owner confirms; updated launch wording. | `docs/AI_VISIBILITY_PLAN.md`, `docs/CATALOGUE_STRUCTURE.md`, `docs/DEPLOYMENT.md`, `docs/PRODUCTION_LAUNCH.md` | Docs updated; `check:ai` expectations match |
| 2.5 Official address docs | Official facts still said website publishes only city/state; legal README said home-based only city/state. | Updated official facts, legal docs, and growth docs with owner-confirmed address and map link; noted photos received 1 Jan 2027 and Sunday hours still pending. | `docs/SEO_SUBMISSION_AND_PROFILES.md`, `docs/legal/README.md`, `docs/legal/privacy-policy.md`, `docs/legal/terms-and-conditions.md`, `docs/growth/README.md`, `docs/growth/02-google-business-profile.md`, `docs/growth/05-lead-generation.md` | Docs updated |

---

## Phase 3 — Structured data hardening and business entity accuracy (DONE)

| Task | Issue | Fix | Files | Tests / result |
| --- | --- | --- | --- | --- |
| 3.1 Safe JSON-LD serialization | Root layout, about, contact, services hub, category, blog post and service pages used raw `JSON.stringify`, which could break script parsing or allow unsafe script embedding. Only portfolio used `serializeJsonLd`. | Replaced all JSON-LD output with `serializeJsonLd`. | `app/layout.tsx`, `app/about/page.tsx`, `app/contact/page.tsx`, `app/services/page.tsx`, `app/services/[category]/page.tsx`, `app/blog/[slug]/page.tsx`, `app/[slug]/page.tsx` | `typecheck` PASS; build/HTTP pending |
| 3.2 Complete PostalAddress + updated geo | `postalAddress` included only city/region/country; geo differed from owner map coordinates. | `postalAddress` now includes streetAddress, locality, region, postalCode, country from `SITE`; geo uses owner map coordinates 17.3590723, 78.5364549. | `lib/config.ts`, `lib/schema.ts` | `typecheck` PASS; `test` PASS; `test-http`/`check-ai` assertions updated |
| 3.3 Service FAQ completeness | Service pages had 12 FAQs (3 service-specific + 9 shared); new practical buyer FAQs needed for unique content. | Added 2 service-specific buyer FAQs per service to visible FAQ accordion and `FAQPage` JSON-LD; FAQ sets remain unique per service. | `lib/service-content.ts`, `app/[slug]/page.tsx` | `typecheck` PASS; audit uniqueness checked in Phase 13 |
| 3.4 Breadcrumbs and Offer policy | `breadcrumbNode` helper existed but pages had explicit BreadcrumbList nodes; verified positions and URLs remain correct. No Offer/price data published. | Left explicit breadcrumb objects in place (verified); no Offer nodes added. | Reviewed `lib/schema.ts`, `app/**` | `test-http` asserts no Offer/price data; `check-ai` verifies |

---

## Phase 4 — Metadata, canonical, Open Graph and Twitter consistency (DONE)

| Task | Issue | Fix | Files | Tests / result |
| --- | --- | --- | --- | --- |
| 4.1 Shared metadata builder | Static/legal pages inherited homepage `og:url` and had title/OG mismatch; several lacked explicit OG/Twitter fields. | Added `pageMetadata()` helper returning canonical path, aligned `og:title` (`Title | Bhargavi Graphics`), description, `og:url`, `og:image`, `og:site_name`, `og:type`, `og:locale`, Twitter summary_large_image card. | `lib/seo.ts` | `typecheck` PASS |
| 4.2 Apply per-page metadata | Missing/inconsistent metadata on About, Contact, Request a Quote, Privacy, Terms, Cancellation & Reprint Policy, Delivery & Shipping Policy; service/category pages duplicated metadata objects. | Applied `pageMetadata` to all listed pages plus service and category templates; fixed Contact OG title mismatch; kept existing explicit metadata on home, blog, portfolio where already correct. | `app/about/page.tsx`, `app/contact/page.tsx`, `app/request-a-quote/page.tsx`, `app/privacy/page.tsx`, `app/terms/page.tsx`, `app/refund-policy/page.tsx`, `app/shipping/page.tsx`, `app/[slug]/page.tsx`, `app/services/[category]/page.tsx`, `app/services/page.tsx` | `typecheck` PASS; local metadata verification pending Phase 13 |
| 4.3 Title/description lengths | Audit requires titles ≤70 chars and descriptions 50–180 chars, unique across pages. | Preserved existing concise service meta overrides; new content pages reuse existing descriptions; build/audit to confirm no length regressions. | `app/[slug]/page.tsx`, `lib/seo.ts` | Pending Phase 13 |

---

## Phase 5 — Service page content expansion across 20 services (DONE)

| Task | Issue | Fix | Files | Tests / result |
| --- | --- | --- | --- | --- |
| 5.1 Unique buying content | Service pages repeated only `Printing we arrange` + `Good to know` (2 H2s) and generic descriptions; growth brief requires substantive unique sections per service. | Added `SERVICE_CONTENT` with unique sections, practical buying guidance bullets, quote checklist, buyer FAQs, guide slug and portfolio label for all 20 services. | `lib/service-content.ts` | `typecheck` PASS |
| 5.2 Render content and conversion path | Service template lacked sections/checklist; no guide/portfolio links. | Template now renders service sections + bullet lists, "What to share for an accurate quote" checklist with links to quote form, `/request-a-quote` and `/portfolio`, plus related guide link where a guide exists; added design-sample caption beneath gallery. | `app/[slug]/page.tsx` | `typecheck` PASS; `test-http` service checks pending Phase 13 |
| 5.3 No unwanted MCP/catalogue changes | Public MCP tool schema and catalogue mirror expected stable 20 services. | Service-page content kept in separate `lib/service-content.ts`; `lib/products.ts` and MCP mirror unchanged except confirmed address fields. | `lib/service-content.ts` | `test:catalogue`, `test:mcp` PASS |
| 5.4 Approval/wording compliance | Avoid invented MOQ/prices/turnaround or in-house claims. | Content uses phrase "coordinate ... through production partners", refers to MOQ/pricing/timelines as confirmed in quotation, captions portfolio images as design samples. | `lib/service-content.ts`, `app/[slug]/page.tsx` | `test:catalogue` approved wording PASS; audit old-claim regex pending Phase 13 |

---

## Phase 6 — Category hubs, portfolio and internal linking (DONE)

| Task | Issue | Fix | Files | Tests / result |
| --- | --- | --- | --- | --- |
| 6.1 Category buying guidance | Six category hubs only listed services; thin content and no links to portfolio/guides/quote beyond CTA. | Added `CATEGORY_GUIDANCE` for all six categories (intro, 4 practical tips, 2–3 related guide slugs, portfolio label). Category page renders "Buying guidance for {category}" with portfolio, quote, all-services and related guide links. | `lib/category-content.ts`, `app/services/[category]/page.tsx` | `typecheck` PASS |
| 6.2 Services hub internal links | Hub lacked planning/portfolio/guides links near bottom. | Added "Planning your print order" section linking `/portfolio`, `/blog` and explaining how to share requirements. | `app/services/page.tsx` | `typecheck` PASS |
| 6.3 Portfolio service links | Portfolio had CTA but no links to matching service pages. | Added "Printing services for these designs" section linking packaging, brochures, flyers, flex/vinyl, labels, visiting cards, all services, guides and quote page; preserved 65-image gallery and ImageGallery schema. | `app/portfolio/page.tsx` | `typecheck` PASS; audit image count pending Phase 13 |
| 6.4 Category page metadata/schema | Category metadata duplicated helper logic; schema remains CollectionPage + ItemList + BreadcrumbList. | Migrated metadata to `pageMetadata`; kept CollectionPage/ItemList/BreadcrumbList schema. | `app/services/[category]/page.tsx` | `typecheck` PASS; pending Phase 13 |

---

## Phase 7 — Blog/guide internal linking and content freshness (DONE)

| Task | Issue | Fix | Files | Tests / result |
| --- | --- | --- | --- | --- |
| 7.1 Verify guide-to-service links | Six guides exist; four had `serviceSlug`; offset-vs-digital and MOQ guides relied on inline links. | Verified: cardboard, brochure, flex/vinyl, label/sticker posts have serviceSlug; offset-vs-digital links both `/offset-printing-hyderabad` and `/digital-printing-hyderabad` inline; MOQ post links `/request-a-quote`; service pages now link back to related guides; category hubs list related guides. No blog content changes required (keeps existing published/updated dates and tests intact). | Reviewed `app/blog/data.ts`, `app/[slug]/page.tsx`, `app/services/[category]/page.tsx` | `typecheck` PASS; `test-http` blog checks pending Phase 13 |
| 7.2 Blog index/hub links | Blog index links quote and services; service pages link related guide. | Confirmed adequate; no changes needed. | Reviewed `app/blog/page.tsx` | Pending Phase 13 |

---

## Phase 8 — Business NAP, address, map and photo integration (ADDRESS DONE; SHOP PHOTOS INTEGRATED)

| Task | Issue | Fix | Files | Tests / result |
| --- | --- | --- | --- | --- |
| 8.1 Official address data | Website published only `Hyderabad, Telangana, India`; owner supplied full office/shop address + Google Maps link on 1 Jan 2027. | Updated `SITE.address`, `streetAddress`, `locality`, `region`, `postalCode`, `country`, `geo`, `mapLink`; mirrored in standalone MCP `SITE`. | `lib/config.ts`, `mcp-server/src/services.ts` | `typecheck` PASS; `test` PASS |
| 8.2 Publish NAP on website | Contact/footer/about/legal pages lacked street address. | Contact page shows "Office/Shop address" linked to map; footer shows full address; About "Where we serve" includes address link; legal privacy/terms contact sections show full address; admin quotation document uses `SITE.address`. | `app/contact/page.tsx`, `app/layout.tsx`, `app/about/page.tsx`, `app/privacy/page.tsx`, `app/terms/page.tsx`, `app/admin/quotations/[id]/page.tsx` | `typecheck` PASS; `test-http` contact/address assertions updated |
| 8.3 Structured data address | LocalBusiness had no street/pincode. | `postalAddress` includes full street address + postal code; geo updated. | `lib/schema.ts` | `test-http` and `check-ai-readiness` assertions updated; pending Phase 13 |
| 8.4 AI/llms and MCP info | `llms.txt` and MCP only showed city/state. | Added full Address + Map lines to `public/llms.txt`; MCP `SITE.address` automatically returns full address (mirror updated). | `public/llms.txt`, `mcp-server/src/services.ts`, `lib/config.ts` | `check-ai-readiness` updated; pending Phase 13 |
| 8.5 Legacy test guard | `test-http.mjs` previously asserted `/Saroornagar/` must not appear anywhere, based on unverified address state. | Replaced with assertions that Contact publishes the owner-confirmed full address and map link; updated business schema address assertions. | `scripts/test-http.mjs` | Pending Phase 13 |
| 8.6 Shop photos on website/GBP | Owner attached shop photos in chat (exterior signage + services board) and confirmed photo rights; images saved to `public/shop/` and website gallery updated. | Shop photos placed in repo; GBP upload pending owner claim/verification. | `public/shop/bhargavi-graphics-exterior-signage.jpg`, `public/shop/bhargavi-graphics-printing-services-board.jpg`, `app/about/page.tsx`, `lib/schema.ts`, `scripts/test-http.mjs` | `typecheck` PASS; `test-http` PASS; 43/43 audit 0 warnings |

---

## Phase 9 — Search Console, Bing Webmaster Tools, IndexNow and submissions (PARTIAL; DASHBOARD ITEMS BLOCKED)

| Task | Status | Details |
| --- | --- | --- |
| 9.1 GSC property verified + sitemap submitted | DONE (27 Dec 2026) | Ownership verified; sitemap submitted. |
| 9.2 GSC baseline exported | DONE (28 Dec 2026) | 16–26 Dec data saved outside repo; documented in `docs/growth/06-baseline-2026-12-28.md`. |
| 9.3 Bing site added + sitemap submitted | DONE (27 Dec 2026 per runbook) | Same robots/sitemap/IndexNow readiness verified. |
| 9.4 Bing dashboard indexing data | BLOCKED | Requires signed-in Microsoft/Bing session; dashboard data not captured. |
| 9.5 IndexNow key/readiness | DONE (code/file) | `public/ff87a1f0ffdb42a5b7476adea2a7f391.txt` present; sitemap URLs 43. Resubmit only after production deployment of updated sitemap; no repeated resubmission of unchanged URLs. |

---

## Phase 10 — Google Business Profile and Bing Places (BLOCKED — external account/verification)

| Task | Status | Details |
| --- | --- | --- |
| 10.1 Owner-confirmed business facts for profile | PARTIAL / DONE for address & photo rights | Address `11-19-73, Saroornagar, JB Colony, Kothapet, Hyderabad, Telangana 500035, India`, map link, and genuine shop photo rights confirmed 1 Jan 2027. Sunday/holiday hours still need confirmation. |
| 10.2 Claim/verify existing GBP listing | BLOCKED | Existing listing `Bhargavi Graphics - Designing & Printing Services` has stale category/address/hours and an unapproved `Min Order 1000` post. Claiming and verification require owner Google sign-in and Google verification. Do not create a duplicate. |
| 10.3 Correct GBP profile fields/posts/photos | BLOCKED (depends on 10.2 + photo files) | Copy-ready profile description, 20 services, categories, hours guidance, Q&A, posts and review workflow are documented in `docs/growth/02-google-business-profile.md` and `docs/SEO_SUBMISSION_AND_PROFILES.md`. Upload owner-supplied shop photos first once claimed. |
| 10.4 Bing Places for Business | BLOCKED | Requires owner Microsoft sign-in; create/claim only after GBP verified, using identical facts. IndexNow alone does not create a listing. |

---

## Phase 11 — Lead attribution and analytics event readiness (DONE code; GA4 config BLOCKED)

| Task | Issue | Fix | Files | Tests / result |
| --- | --- | --- | --- | --- |
| 11.1 GA4 event helper | No analytics events for quote success, WhatsApp, phone, email clicks. | Added `trackEvent` no-op-safe helper and `AnalyticsEvents` delegated click listener; rendered only when `NEXT_PUBLIC_GA_ID` is set. Events: `whatsapp_click`, `call_click`, `email_click` (no message text/PII). | `lib/analytics.ts`, `components/AnalyticsEvents.tsx`, `app/layout.tsx` | `typecheck` PASS; build pending |
| 11.2 Quote conversion event | Successful quote submission not tracked. | Fires `generate_lead` with channel/UTM params and landing page; fallback WhatsApp opening fires `whatsapp_click` with source `quote_form_fallback`. | `components/QuoteForm.tsx` | `typecheck` PASS |
| 11.3 Update growth playbook | Docs said events not implemented. | Updated `docs/growth/05-lead-generation.md` and `docs/growth/README.md` with implemented event names and remaining GA4 setup step. | `docs/growth/05-lead-generation.md`, `docs/growth/README.md` | Docs updated |
| 11.4 GA4 measurement ID/property | No `NEXT_PUBLIC_GA_ID` configured. | **BLOCKED** — confirm whether a GA4 property/measurement ID exists, add env var in Vercel Production (requires approval/deploy), verify Realtime, mark `generate_lead` conversion. | — | Blocked on external GA4 account/config confirmation |

---

## Phase 12 — Technical SEO, sitemap/robots, images and performance hygiene (DONE)

| Task | Issue | Fix | Files | Tests / result |
| --- | --- | --- | --- | --- |
| 12.1 Sitemap freshness | `CONTENT_UPDATED` fixed at 2026-12-24 despite content updates in this session. | Updated static/service/category sitemap `lastModified` to 2027-01-01; blog entries keep their own updated dates; URL count remains 43. | `app/sitemap.ts` | `typecheck` PASS; pending Phase 13 |
| 12.2 Robots and AI crawler access | Verified explicit allow/block groups for OAI-SearchBot, ChatGPT-User, GPTBot, PerplexityBot/User, ClaudeBot/User/SearchBot, Google-Extended, Applebot-Extended; `/admin` and `/api/` disallowed. | No change needed; verified `app/robots.ts`. | `app/robots.ts` | Existing audit/check-ai pending Phase 13 |
| 12.3 Image alt/width/height/lazy loading | Audit checks every image has alt and dimensions; service gallery + portfolio images remain intact; new sections add no images. | No regression; verified via local audit in Phase 13. | Reviewed `app/**`, `components/**` | Pending Phase 13 |
| 12.4 Canonicals/redirects/security headers | Next config redirects and headers untouched; canonical URLs generated per page. | Verified no change needed. | `next.config.mjs`, metadata helpers | Pending Phase 13 |

---

## Phase 13 — Verification and regression testing (IN PROGRESS — local test results below)

Commands executed 1 Jan 2027 after code changes:

| Command | Result | Notes |
| --- | --- | --- |
| `npm.cmd run typecheck` | PASS | No TypeScript errors |
| `npm.cmd test` | PASS | Enquiry 15/15, catalogue 12/12, pricing 7/7, ops 6/6, ratecard 8/8, MCP build + stdio tests PASS |
| `npm.cmd run build` | PASS | Production build (50/50 static pages generated); re-run after local-base audit build to restore production `NEXT_PUBLIC_SITE_URL` |
| `npm.cmd run test:http` | PASS | 23/23 HTTP integration tests passed, including updated address assertions, LocalBusiness graph, robots/llms/sitemap, metadata and approved wording |
| Local `audit-site` (local base build) | PASS except host-specific regex | 43/43 sitemap URLs, 43/43 unique titles/descriptions, 43/43 JSON-LD parsed, internal links checked; 0 warnings. The single reported issue was `robots.txt missing Sitemap directive` because the local run used `http://127.0.0.1:3100` while the audit regex requires `https://`. No content/metadata/schema issues. |
| Local `check-ai-readiness` (local base build) | 8/12; 4 expected host-mismatch failures | Failures were caused by production URL hard-coded in checks (`https://www.wedobulkprinting.in/` canonical, absolute llms.txt MCP URL, sitemap host, portfolio image host) while testing against localhost. All content checks passed: sitemap 43 URLs HTTP 200, 20 services, 65 portfolio ImageObjects, AI crawler rules, JSON-LD types, MCP 7 tools. |
| Production `audit:site` / `check:ai` | NOT RE-RUN FOR NEW CHANGES | Production still serves baseline `299c56c` (passing 0 issues / 0 warnings and 12/12 before this work); re-run after approved deployment |

---

## Phase 14 — Deployment, post-deploy verification and monitoring (BLOCKED / PENDING APPROVAL)

| Task | Status | Details |
| --- | --- | --- |
| 14.1 Commit local changes | DONE | Verified changes committed as `321ba58` on `main` (then tracker update committed after deployment). |
| 14.2 Production deployment | DONE (1 Jan 2027) | User supplied Vercel token (`vercel-seo.txt`); production deployment `dpl_AaHyFYbxpNgZog1vWLaDFatTmk8d` built and aliased to `https://www.wedobulkprinting.in`. Local `.vercel/project.json` orgId was stale (`team_Oa9x...`) and was updated to the token's project team (`team_cb9txaKYZFnHirnR5dpeuZkR`). Commits `321ba58` and `d793838` were pushed to GitHub `main`; the GitHub-triggered production build `dpl_26AFPjT3ziLMQussk5khgmKPmWku` also reached READY. |
| 14.3 Post-deploy verification | DONE | Live `audit:site`: **0 issues, 0 warnings** (43/43 pages, 43/43 unique titles/descriptions, 43/43 JSON-LD parsed, 108 internal links). Live `check:ai`: **12/12 passed**. Live checks confirmed contact/footer/about show the full address, map link present, LocalBusiness schema includes `streetAddress` + `postalCode`, `llms.txt` has address, `robots.txt` has production sitemap URL. |
| 14.4 Post-deploy submissions | PARTIAL | IndexNow: all 43 live sitemap URLs submitted once to `api.indexnow.org` and `www.bing.com` — both returned HTTP 200 (accepted; not a guarantee of indexing). GSC/Bing sitemap dashboard resubmission and indexing checks still require owner sign-in (tracked in Phases 9–10). |
| 14.5 GBP / Bing Places execution | PARTIAL (photos available locally) | Shop photos now in `public/shop/`; GBP claim/verification and profile edits require owner Google sign-in and Google verification; Sunday/holiday hours still need owner confirmation. |
| 14.6 Ongoing monitoring | READY | Weekly/monthly cadence and CSV trackers saved in `docs/growth/`; GSC baseline stored outside repo. |

---

## Consolidated blocker list

1. **Google Business Profile** — claim/verification and profile edits require owner Google sign-in and Google verification; Sunday/holiday hours still need owner confirmation; shop photos are now available in `public/shop/` for GBP upload once claimed.
2. **Bing Places** — requires owner Microsoft sign-in and verification; complete only after GBP is verified.
3. **Bing Webmaster Tools dashboard indexing data** — requires signed-in Microsoft/Bing session.
4. **GA4** — confirm whether a measurement ID/property exists; add `NEXT_PUBLIC_GA_ID` in Vercel Production and verify events after deployment.
5. **GSC/Bing dashboard sitemap resubmission and indexing checks** — require owner sign-in. IndexNow was already submitted for all 43 URLs with HTTP 200 acceptance.
6. **Photo files** — attached in chat on 1 Jan 2027 and saved to `public/shop/`; website gallery updated in `about` page; repo now includes `public/shop/bhargavi-graphics-exterior-signage.jpg` and `public/shop/bhargavi-graphics-printing-services-board.jpg`.
