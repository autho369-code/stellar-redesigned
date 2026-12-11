# Stellar Property Management — Project State (Recovery Summary)

> Written 2026-07-26 after chat-history loss. The code was never lost — this
> document reconstructs the full project context from the git history and the
> codebase so no future session (human or AI) starts from zero.

## What this is

The public website for **Stellar Property Management** (formerly Stellar
Property Group), a Chicago community association management firm — condos,
HOAs, townhomes only, no rentals. Serving Chicago & the North Shore since
2007. 30 associations, 1,495 residences (owner, 2026-11-26); the site shows
the rounded "30+" and "approximately 1,500". 96% retention since 2007.

- **Live site:** https://www.stellarpropertygroup.com (Vercel, SPA + prerender)
- **Repo:** https://github.com/autho369-code/stellar-redesigned (branch `main`)
- **Office:** 5107 N Western Ave, Suite 1S, Chicago, IL 60625
- **Phone:** 773.728.0652 (24/7 live emergency line)
- **Email:** mirsad@stellarpropertygroup.com
- **Resident portal (AppFolio):** https://stellarpropertygrp.appfolio.com/connect/

## Status update — 2026-12-11 (SEO title batch and YouTube, not published)

Open pull request only. Not merged. Five suburb title tags, 26 blog `seoTitle` tags, and Chicago link wording. The header menu still says “Chicago”. The footer link says “Chicago condo & HOA management” and wraps to two lines in its column. The same pull request adds Mirsad’s YouTube profile on `/about` and the founder page, plus three Condo Files videos on their matching guides. The written opening stays above the video. Sitemap and robots.txt are unchanged. Local preview: Playwright 267 passed at 1440 and at 390, Vitest 15 passed. Form submits in those tests are mocked.

## Status update — 2026-12-02 (proposal conversion repair, not published)

Open pull request only. Not merged. The pricing hero, pricing close, header, and phone-menu proposal buttons send one tracked click and land on `#proposal-form`. A proposal is accepted only when Web3Forms returns HTTP 2xx and `success: true`. The first-touch campaign is stored and sent with the lead, separate from the button's source. Name, email, phone, and message are not sent to analytics. Local preview: Playwright 266 passed, Vitest 13 passed. No live-site check.

## Status update — 2026-12-01 (footer shows one site map link)

The footer showed two links side by side: "Site map" (`/site-map`, the visitor
page) and "Sitemap" (`/sitemap.xml`, raw XML). The XML link is removed from the
footer and from `LEGACY_FOOTER` in `tests/link-inventory.spec.ts`. The XML file
and the `Sitemap:` line in `robots.txt` are unchanged.

## Status update — 2026-11-30 (apex redirect is now 308)
- Vercel, project `stellar-redesigned`, Settings → Domains:
  `stellarpropertygroup.com` now redirects to `www.stellarpropertygroup.com`
  with **308 (permanent)**. It was 307 (temporary). Dashboard setting only:
  no code change, no deployment needed for it.
- Closes the "apex 307 → 308" item that the 2026-08-21 and 2026-10-21
  updates below list as open, and the same line in `NEXT-STEPS.md`.
- Confirmed in the Vercel domain list (308, valid configuration). No live
  HTTP header check was run.

## Status update — 2026-11-26 (R9 checks and launch notes)
- `docs/LAUNCH-NOTES.md`: speed table for 13 page types, Rich Results Test
  results, rollback commits, open items. Brand-swap dry run fails (97 files).
  Request indexing blocked by Search Console quota.

## Status update — 2026-11-26 (blog chips, About timeline)
- `/blog`: topic chips above the list. `/about`: timeline (1997, 2007, today)
  and the 60-day contract line. Titles, H1, meta and schema unchanged; 205
  tests pass.

## Status update — 2026-11-26 (D11: three-step proposal form)
- `/contact` board form is three steps. Fields, lead source, thanks page and
  analytics event are unchanged; only name and email required. Mocked submit
  tests added (205 tests pass). No fee is shown or calculated anywhere.

## Status update — 2026-11-26 (D9 guides: "On this page" list)
- Guides: sticky "On this page" list on wide screens, built from each guide's
  own h2 headings (`ArticleToc.tsx`). Hidden on phones and tablets. Titles, H1,
  meta, canonicals, JSON-LD and proposal blocks unchanged (203 tests pass).
- Fixed "manages 29" in the guide author box and founder FAQ ("more than 30").
  Guard in `scripts/verify-built-seo.mjs` widened.

## Status update — 2026-11-26 (handoff D1, D2, D6)

Phone chat button is a 48 px corner icon. Kenmore case study page is live at
`/case-studies/6150-n-kenmore-roof` with result cards on four pages. `/reviews`
shows three Google reviews. Homepage social text updated, 32 meta descriptions
shortened, `/privacy` and `/terms` redirect to the existing legal pages.

## Status update — 2026-11-26 (R4: shorter homepage and fee estimator)

Branch `r4-homepage` (PR open). No fee calculator: the owner sets the fee only
after a walkthrough. Homepage order: hero with a proposal-request card,
trust bar, three Google reviews, "Who we manage" tiles, "Why boards switch to
us" (four points, 96% retention and the approved Kenmore result), the three
steps plus the pricing card with the included checklist, neighborhoods, board
resources, FAQ, final CTA. H1, title, meta description and JSON-LD unchanged.
6,983 px tall at 1440 (was about 12,200). No photo of a building or office is
used (owner decision).

## Status update — 2026-11-26 (R3: trust bar under every hero)

Branch `r3-trustbar-rest`. `TrustBar` added under the hero of the area pages,
Chicago, North Shore, Service Areas, Services, Blog, topic hubs, guides and
About. `scripts/sitemap-lib.mjs` and `scripts/check-uniqueness.mjs` ignore the
`[data-trust-bar]` block, so page dates and the 35% uniqueness limit are not
affected by it. R3 is complete except the unused shadcn parts.

## Status update — 2026-11-26 (portfolio numbers: rounded, no more edits per building)

PR #68. Owner: 30 associations and
1,495 residences after 737 Ridge; he does not want to change the site for
every new building. All pages, schema, llms.txt, the AI-info page and the chat
assistant's facts now say "30+ associations" and "approximately 1,500
residences", from `brand.stats.associationsDisplay` / `residencesDisplay`.
`scripts/verify-built-seo.mjs` rejects exact counts.
## Status update — 2026-11-26 (R3: new header and footer)

PR #67, merged. PR #66 (trust bar, sticky
phone bar) was merged the same day. New header: utility row, six sentence-case
menus, services mega-menu, phone, "Get my flat-fee proposal"; phone menu is a
sheet loaded on first tap. New footer: four link columns, NAP block from the
brand file, resident portal and Google review buttons, sign-off. All header and
footer links come from `src/data/navigation.ts`; `tests/link-inventory.spec.ts`
fails if an old link disappears. Every menu link is in the static HTML. Main
script 78 KB -> 80 KB gzip. Checks: typecheck, schedule, silos, build, 198
tests passed, axe clean on header, open menus, phone menu and footer.

## Status update — 2026-11-26 (area pages batch 3: eight pages)

Branch `area-pages-batch-3`. `src/data/areas/{old-town,highland-park,northbrook,
albany-park,north-park,bucktown,streeterville,lincolnwood}.ts`. Same rules as
before: no managed counts, every issue rests on a linked guide, Cook County
content only where the place is in Cook County (not Highland Park). Edgewater,
River North, Evanston, Morton Grove and Northbrook got extra page-specific
lines so all pairs stay within the limit.

## Status update — 2026-11-26 (pricing wording: "everything included, with no extra fees")

Branch `pricing-wording-everything-included`. The owner's round-2 fix file
names the exact public phrase and rules out "all-inclusive" as a second
slogan. One fact (`business.priceTerms`), every $30 sentence in body copy,
FAQs, schema descriptions, the concierge's canned answer and three guide
sentences. Static HTML checked: the exact phrase is on the homepage, /pricing,
both service money pages, location pages and all 16 CTA guides; no
"all-inclusive", "$20 per unit", "$24" or BBB anywhere in the build.

## Status update — 2026-11-26 (five more area pages from Search Console demand)

Same branch as the offer line (`sales-service-pages`, PR #53).
`src/data/areas/{avondale,river-north,morton-grove,evanston,glenview}.ts`.
Chosen by last-3-month impressions; Glenview added because it is the flagship
market and Google shows it only 8 times. Neutral wording, no managed counts,
every issue rests on a linked guide; Evanston and the suburbs get no City of
Chicago links. Lake Forest, Wilmette and Lakeview got a few more page-specific
lines to keep every pair under the 35% limit (closest pair now 34.6%).
Homepage title tag changed to lead with the brand, the city and the price.

## Status update — 2026-11-26 (offer line on service, pricing and contact pages)

Branch `sales-service-pages`, based on `main` after PRs #49 to #52 went live.
`HeroOffer` puts one identical line under the hero buttons: "Call
773-728-0652" (tap-to-call, tracked as location "hero"), "Written flat-fee
proposal within two business days", and the starting fee with the owner
wording. On nine service pages, /pricing and /contact. All values come from
`business.ts` and `PROPOSAL_TURNAROUND`.

## Status update — 2026-11-26 (homepage as a sales page, first pass)

Branch `sales-homepage`. **Merged to `main` on 2026-11-26 ("MERGE ALL"),
together with #49, #50 and #51.** The homepage earns 56% of all clicks (354 of 633), so it
went first.

- **Hero:** H1 "Condo and HOA management in Chicago, from $30 per unit a
  month." One primary button ("Request a flat-fee proposal",
  `/contact?source=home-hero`, fires Proposal CTA Click), the phone number as
  a tap-to-call link (`data-track-location="hero"`), and "written proposal
  within two business days". The old line about the stationary engineer left
  the hero; it is still in "Who runs it".
- **New section `#home-offer`:** three real steps (tell us, written proposal,
  managed 30 to 60 day handover) and a price panel with the owner wording.
- **Reviews** moved up, right under the offer.
- Brand kept: same colors and typefaces. No new dependency.

## Status update — 2026-11-26 (Search Console priorities: titles, proposal blocks, four area pages)

Branch `gsc-priority-pages`, stacked on `phase-4-switch-and-cost`. Not live
until Mirsad says merge. Source: his Search Console summary (Aug 26 to Nov 25,
2026) and the updated 37-page brief, both uploaded Nov 26.

- **Why:** 633 clicks / 27,065 impressions in 3 months; almost all known
  clicks are branded. Pages Google shows but nobody clicks: the condo and HOA
  service pages, /contact, the rental-rules guide, Wilmette and Hyde Park.
- **Titles and first lines:** `/services/hoa-management` (title + a direct
  first sentence with the fee), `/services/high-rise-condominium-management`
  (title + H1), `/contact` (title + meta with the phone number),
  rental-rules guide (`seoTitle` + direct-answer first sentence),
  `/property-management-chicago` (title, H1 "Condo & HOA Management in
  Chicago", first sentence; the unverified "more than 55 neighborhoods" line
  is gone). The brief proposed the same title for the Chicago page and the
  condo service page; the Chicago page got its own so no two pages share one.
- **Price wording:** `business.priceTerms` = "all-inclusive, with no extra
  fees" (owner-confirmed in the brief). Used in ProposalCta, the upgraded area
  template, /pricing, HOA and Chicago pages. Third-party costs stay
  association expenses (already in the /pricing FAQ).
- **Proposal blocks:** five more guides in `src/data/ctaPosts.ts` (repairs,
  rental rules, unit entry, elections, declaration amendments) and one block
  on /resources. 16 guides in total.
- **Area pages:** `src/data/areas/{ravenswood,hyde-park,wilmette,lake-forest}.ts`.
  Neutral "we serve boards here" wording, no managed-count claims, every issue
  rests on a linked guide. Lake Forest has no Cook County content (it is in
  Lake County). Suburb H1 now ends ", Illinois". Uniqueness: closest pair
  34.4% (limit 35%).
- **Not done on purpose:** the 12 / 48 / 120 fee example (owner said no);
  competitor prices; portfolio-average fee; any Search Console change.

## Status update — 2026-11-26 (growth brief Phase 4: switch guide, cost section, titles)

Branch `phase-4-switch-and-cost`. No slug changed.

- **Posts can have a separate title tag:** `seoTitle?` on `BlogPost`
  (`src/data/blog-posts/index.ts`); the H1 stays `title`.
- **4A switch guide** (`switch-condo-management-companies-chicago`): title tag
  "Switch Condo Management Companies in Chicago: A Board Guide", the brief's
  meta description, a direct-answer first sentence, a "Switch timeline at a
  glance" table (8 rows, built only from the guide's own content), links to
  the agreement-review, manager-workload and segregated-accounts guides and to
  the small-condo and high-rise pages, five question sections (they become
  FAQPage JSON-LD through the existing question-heading rule, so visible text
  and schema match), and "How Stellar handles a switch" with the published
  30 to 60 day facts. The scorecard link moved from the intro into the table
  so no URL appears twice in the body. `dateModified` 2026-11-26.
- **4B /pricing:** new section `#chicago-condo-management-cost` — the four
  pricing models, what to ask every firm about fees, links. Two FAQ entries
  added. "Current as of November 2026". The 12 / 48 / 120-unit fee example
  was removed on Mirsad's word (2026-11-26): he did not ask for it. Do not
  add worked examples or extras that are not in the brief.
  Portfolio average and competitor prices are NOT shown.
- **4C titles and first sentences:** condominium-management service page
  title; collection-policy, 22.1 checklist (also a new H1) and reserves posts
  get the brief's direct-answer first sentence; facade and budget-workbook
  posts get new title tags. Facts checked against each post's own text.
- **Also in this branch:** the schema price fix (JSON-LD `price` / `minPrice`
  now read `business.priceFrom`; the verifier fails on any other number), and
  the verifier now decodes quotes before measuring a title.

## Status update — 2026-11-26 (growth brief Phase 3, Batch 1: upgraded area pages)

Branch `phase-3-area-pages`, stacked on Phase 2. Five pages upgraded: Rogers
Park, Edgewater, Lincoln Square, Lakeview, Lincoln Park. No slug changed.

- **Step 0, claims audit:** `docs/area-claims-audit-2026-11-26.md` lists 31
  sentences on the 10 pages that say or imply Stellar manages or has special
  expertise in the neighborhood. Mirsad marks each true / not true. Until
  then the upgraded pages show none of them and use the neutral "Stellar
  provides ... management to X boards from our Chicago office" sentence
  (the brief's variant B).
- **Content model:** `src/data/areas/<slug>.ts` (types in `types.ts`). Every
  block is optional and hidden when its data is null or empty. Owner facts
  (associations managed nearby, fee ranges, photos, extra building types) are
  null with `TODO(Jojo)` comments. `src/data/stellarData.ts` holds the data
  block; unapproved fields are null.
- **Layout:** `src/pages/AreaPageUpgraded.tsx`, used by `NeighborhoodPage`
  when a content file exists. Sections: direct-answer first sentence,
  buildings, issues (each linked to its cluster guide), cost (from $30, link
  to /pricing), three local FAQs (visible text = FAQPage JSON-LD), services,
  Stellar in numbers, official links, curated guides, proposal block
  (`?source=area-<slug>`). The five name-swapped standard FAQs and the
  generic "why choose" section are not on upgraded pages.
- **Sources:** building types come from each page's earlier copy. Issue and
  FAQ text restates the linked guide. One new fact: Chicago's exterior wall
  rules cover buildings 80 feet or more in height (Municipal Code text and
  the City's exterior wall program page).
- **Two-way links:** a guide linked from an upgraded page's issues or FAQs
  gets that area added to its "nearby neighborhoods" module
  (`getAreasLinkingPost`).
- **Titles:** the brief's proposed titles with "| Stellar" are 63-69
  characters, over its own 62 limit. The titles drop "| Stellar":
  "Condo Management in <Name>, Chicago | From $30/Unit" (53-59 characters).
- **Checks in the build:** `scripts/check-uniqueness.mjs` (5-word shingles on
  the built main text, every pair, limit 35% of the smaller page; closest
  pair today is Lakeview / Lincoln Park at 33.3%). `check-links.mjs` also
  checks each upgraded page: 4+ cluster guides, /pricing, /contact, a service
  page, two-way links, title 62 or fewer, meta 140-155, FAQ text = JSON-LD,
  no aggregateRating.
- **Honest gap:** the neighborhood-specific copy is about 450-500 words per
  page, under the brief's 700-900, because every unconfirmed fact is hidden.
  It grows when Mirsad answers the fill-in sheet. No photos yet.

## Status update — 2026-11-26 (growth brief Phase 2: reverse-silo links)

Branch `phase-2-reverse-silo`, stacked on the Phase 1 branch. Links and small
modules only; no slug changed, nothing merged, deleted or redirected.

- **`src/data/clusters.ts`** is the cluster map from the brief: 14 clusters
  (A-N), 75 published guides, one pillar and one money page per cluster, area
  pages per guide, named siblings, pillar cross-links, the extra money-page
  links, and the area-type lists. The brief's tables matched the code exactly
  (0 mismatches on "links to add").
- **Body-link rule changed** (was: exactly one money page per guide). Now: one
  PRIMARY money page (= the cluster money page) plus only the extras listed in
  `also` in `post-silos.ts`. Nine guides moved to their cluster money page and
  keep the old one in `also` (score, how-many, expectations, self-managed,
  segregated-accounts → condominium management; porch-deck, emergency → high-rise;
  snow-removal → HOA; fiduciary-audit → board support).
- **44 guides got one hand-written paragraph** at the end of the intro (first
  third of the body): 30 pillar links, 9 cluster money links, 23 extra
  money-page links. No new legal claims; each sentence only points to what the
  linked page covers.
- **SeriesNav** ("More in this guide"): pillar + up to 3 siblings; a pillar
  shows every member plus its cross-cluster links. **NearbyAreas**: the area
  pages the brief assigns (3, or 7 in cluster J), text "<Name> condo and HOA
  management". Both sit at the end of the article, above the proposal block.
  They replace the old rotating area chips and "Related articles" on clustered
  guides (unpublished guides keep the old sections).
- **Area pages:** the guides block now shows the choosing-a-manager pillar + 5
  guides from the page's area type, rotated by page index. The brief's lists
  cover only 29 guides, which would have left 46 guides with no area-page link
  (it was 18 before). So each remaining guide is also shown on ONE of the area
  pages its own NearbyAreas links to: 0-3 extra per page.
- **`scripts/check-links.mjs`** (in postbuild, also `npm run seo:check-links`)
  reads the built HTML and fails on: a missing required link, a guide with no
  area-page link, any broken internal link, or the same URL twice in an
  article body. Tested by breaking five links on purpose: all five caught.
- **Before → after (built site):** guides linking an area page inside the
  article 0 → 75; guides with no area-page inlink 18 → 0; guides linking each
  money page: /pricing 1 → 5, /board-toolkit 1 → 5, scorecard 1 → 4, townhome
  1 → 3, HOA 1 → 3, high-rise 2 → 7, small-condo 2 → 6, resale 3 → 5,
  condominium management 5 → 10.
- **Judgment calls to confirm with Mirsad:** Old Town is not in the brief's
  area lists (placed with vintage neighborhoods); for the combined
  "townhome and HOA" row, late-fees → HOA page and rules → townhome page.
- **Not done, needs Mirsad:** the brief's duplicates table (report only) and
  the four new post topics. The draft the brief names
  (`/workspace/stellar/drafts/2026-11-02-chicago-high-rise-condo-management.md`)
  is not in this repo.

## Status update — 2026-11-26 (growth brief Phase 1; flat fee now starts at $30)

Source: Mirsad's 33-page brief "Stellar Property Management: website growth
instructions for Claude" (Phases 1-4, from the Nov 25 traffic audit). One phase
at a time; Phases 2-4 wait for his "go". Branch `phase-1-measure-and-capture`.

- **Price:** the customized flat fee starts at **$30 per unit per month**
  (Mirsad, 2026-11-26; the brief still says $20 — $30 wins). `business.priceFrom`
  is 30; all hardcoded mentions updated; `verify-built-seo.mjs` fails the build
  on "$20 per unit".
- **Sitemap (1A):** `/reviews` is listed (150 URLs) and is now `index, follow`
  (it was noindex since Nov 3; the brief asked for it). `<lastmod>` is per
  page: guides use their own date; every other page uses
  `scripts/sitemap-lastmod.json`, a hash of the page's visible main text plus
  the day that text last changed. `scripts/update-sitemap-lastmod.mjs` runs in
  postbuild and only moves a date when the text really changed. Seeded from
  git history. **Commit the JSON when a build changes it.**
- **Tracking (1B):** `src/lib/track.ts` `trackEvent()` — no-op in dev, fixed
  event list, max 2 string properties, never personal data. Events: Contact
  Form Submit, Phone Click, Email Click, Proposal CTA Click, Proposal Tool
  Started, Proposal Tool Completed, Board Toolkit Download, Review Link Click.
  `ConversionTracking.tsx` is the one delegated click listener;
  `data-track-location` = header, footer, contact, cta-mid, cta-end,
  area-page (else "other"). Old event names ("Proposal Form Submitted", the
  generic "Proposal CTA Click" on every /contact link) are retired.
- **Lead source:** the form sends `lead_source` = `?source=` value, else the
  internal page the visitor came from, else `direct` (`src/lib/leadSource.ts`).
  Submissions still go to the same Web3Forms inbox and the ops Supabase table.
- **Thank-you page:** a successful submit goes to `/contact/thanks` (noindex,
  nofollow, not in the sitemap). Its page views count leads on any Vercel plan.
- **Proposal blocks (1C):** `ProposalCta` (mid card + end block) on the 11
  guides in `src/data/ctaPosts.ts`. Button → `/contact?source=blog-<slug>-<mid|end>`.
  The end block replaces each guide's own closing "contact us" sentence at
  render time (`replacesClosing`); the authored post and its silo links are
  untouched, and `verify-content-silos.mjs` fails if that sentence drifts.
  Two guides (collection policy, Fannie/Freddie) keep their closing sentence
  because it also carries the money-page link. Turnaround clause is null
  (`PROPOSAL_TURNAROUND`, TODO for Mirsad) and hidden.
- **Build checks added:** no `[[JOJO` text in built files; `/reviews` listed
  once; `/contact/thanks` noindex and unlisted; every ctaPosts entry valid.
- **Tested locally** in headless Chrome against the built site (form network
  mocked, nothing sent): all 8 events fire with the right properties, the
  hidden field fills, the redirect works. **Not yet tested:** the real
  `/_vercel/insights/event` request on a Vercel deploy, and which Vercel plan
  the project is on (the project is not in the Vercel account Claude can see).
- 1D: no H1 spacing problems found in the prerendered pages; nothing changed.

## Status update — 2026-11-03 (AI-visibility facts: 29 associations, one facts file)

From Mirsad's AI-visibility brief (owner-confirmed figures, Nov 2026):

- Portfolio corrected everywhere — pages, meta, JSON-LD, Arthur's prompt
  (`api/chat.js`), `index.html`: **29 associations and approximately 1,422
  residences**; retention reads "96% ... since 2007". `verify-built-seo.mjs`
  now fails the build on "42 associations" or "2,450".
- `src/data/business.ts` is the single facts file (names, address, phone,
  hours, license, portfolio, profiles, canonical FAQ, footer entity text).
  `prerender.mjs` rewrites the "## Business facts" section of /llms.txt from
  it. For the ownership change, edit this file first.
- Organization `@id` renamed `#business` → `#organization`; every page
  references it. Homepage: `alternateName`, new `knowsAbout`, description
  says "community association management only". No aggregateRating.
- **BBB is deliberately not linked** (sameAs, llms.txt, footer) — Mirsad's
  instruction 2026-11-03.
- /ai-info → AboutPage + canonical FAQ (visible + FAQPage). Homepage FAQ
  leads with the same 8 answers. /about: H1 "About Stellar Property
  Management", short FAQ, link to the new "How boards and management work
  together" section on /services/board-support. /contact: ContactPoint +
  hours on the org node. /reviews: WebPage + breadcrumb, g.page review link
  (stays noindex, so it stays out of the sitemap on purpose).
- Footer: visible entity statement + Google, Yelp, LinkedIn links.
- Sitemap: every URL has `<lastmod>`. H1 line breaks now carry a space, so
  text reads "a well-run", "Management in" without JavaScript.

## Status update — 2026-10-28 (reverse silo on every guide + FAQ schema)

Mirsad's directive: the blog is a **reverse silo**. Guides push authority up
to money pages; they do not spray links across every service. Applied from
`docs/blog-silo-fix-plan-2026-10-28.md` to all 94 guides (68 live + 26 queued):

- `src/data/post-silos.ts` is the map: each guide → one money page (service,
  /pricing or /condo-living), at most one area page, and its sibling/pillar
  guides. **Every new guide needs an entry here or the build fails.**
- Article bodies: off-silo service and area links were unlinked (text kept);
  the money page, area page, sibling links and a /contact link were added with
  short connecting sentences. No substance changed.
- `npm run seo:verify-silos` now loads every guide and fails on: missing or
  second money page, wrong/extra area page, missing sibling, missing /contact,
  links to unknown pages, self-links, or links to a guide that is still
  unpublished on the linking guide's release day.
- Blog template: "Explore …" and "Related articles" follow the silo; guides
  with question headings emit FAQPage JSON-LD built only from on-page Q&A.
- Not done (needs Mirsad): the three possible merges in section 4 of the plan,
  and all off-site AEO items (reviews, BBB, Yelp categories, directories).
- Same day: 16 silo-support guides queued 2026-11-23 to 2026-12-08 in
  `scheduled-nov-2026-silo.ts` and `scheduled-dec-2026-silo.ts`, giving the
  thin money pages (high-rise, small condo, townhome, HOA, resale, pricing)
  and the Glenview, Evanston, Lincoln Park, Lakeview and Edgewater area pages
  their first dedicated guides. New facts read in the primary text on
  2026-10-28: 765 ILCS 605/22.1 and 765 ILCS 160/1-35 (ilga.gov), and the
  City's Heat Ordinance and Boiler Inspections pages (chicago.gov). Backflow
  test rules were left out: no clear City page was found.

## Status update — 2026-10-22 (16 new guides, queue runs to 2026-11-22)

The publishing queue ended 2026-11-06. Sixteen new daily guides now carry it
to 2026-11-22, one per day with no gaps, in two new files:

- `src/data/blog-posts/scheduled-nov-2026-new-laws.ts` (Nov 7–14) — the 2026
  Illinois Public Acts and the agency deadlines.
- `src/data/blog-posts/scheduled-nov-2026-statute.ts` (Nov 15–22) — standing
  Illinois statute and seasonal compliance.

Reading every source note in 765 ILCS 605 and 765 ILCS 160 for recent Public
Acts turned up two 2026 laws nobody had written about:

- **Public Act 104-0797** (HB5449), effective 2027-01-01, adds CPA 18.4(t)
  and CICAA 1-30(l): the board must provide a website **no later than
  2028-01-01** carrying board and membership meeting information and approved
  minutes. The same Act requires the annual itemized accounting to go out by
  electronic transmission to owners who authorized it, and adds "including
  receipts and expenses" to CPA 18(a)(7).
- **Public Act 104-0580** (HB0067), effective 2027-01-01, adds CPA 18.14 and
  CICAA 1-73: an association may not treat a marked police or firefighter
  vehicle assigned to an officer or firefighter, up to 12,000 pounds, as a
  commercial vehicle. Contrary provisions are void and unenforceable.

Note on Section 18.4: PA 104-0734 (collection policy) and PA 104-0797
(website) each added a subsection called "(t)", so the ILCS currently prints
three versions of Section 18.4. The posts say so rather than picking one.

Also checked and deliberately **not** written up: PA 104-0598 carries a
2027-01-01 date on CPA 18.12 (accessible parking) but is a statewide
"persons with disabilities" terminology act — its only effect there is
replacing "disabled person" with "person with a disability". The accessible
parking guide covers the existing substantive duties instead.

Every statutory claim was read in the primary text in the browser pane.
**ilga.gov returns HTTP 403 to WebFetch** — use the browser pane for it. New
primary sources read this session: CPA 9(g), 9.2, 12, 18(a)(8), 18.6, 19;
CICAA 1-30(i), 1-45, 1-70, 1-75; the Homeowners' Energy Policy Statement Act
(765 ILCS 165); the Snow and Ice Removal Act (745 ILCS 75); the Smoke
Detector Act (425 ILCS 60); the Carbon Monoxide Alarm Detector Act
(430 ILCS 135); chicago.gov on MCC 4-4-310 and 10-8-180; and Fannie Mae
Selling Guide B4-2.1-01, B4-2.1-03 and B4-2.2-01.

Verified with seo:verify-schedule (76 posts, 2026-08-18 through 2026-11-22,
no silent days), seo:verify-silos (94 articles), typecheck, and the full
prerender build (139 routes, 137 indexable). A separate check confirmed no
new post links to a post dated after it, which would break a future daily
build.

## Status update — 2026-10-22 (daily publishing runs in the morning)

Mirsad asked why the day's guide was not live. It was: the January 2027
collection-policy guide published at 13:26 Chicago time and is first on
/blog. The cause of the lateness was the release schedule, not the content.

"Publish daily association guide" asked for 14:00 and 16:00 UTC. GitHub
defers scheduled workflows that ask for the top of the hour, and every run
this month actually started between 16:54 and 20:55 UTC — three to five
hours late — so guides reached the live site in the early afternoon.

PR #34 moved both crons to :23 past the hour and an hour earlier: 13:23 and
15:23 UTC, i.e. 08:23 and 10:23 Chicago daylight time (07:23 / 09:23 in
standard time, after 2026-11-01). The marker check is unchanged, so the
backup run still cannot release a second time. No content or site code
changed. Merged to main; verified with seo:verify-schedule,
seo:verify-silos, typecheck and the full prerender build (139 routes).

Queue still ends 2026-11-06 — the next batch of guides is the open task.

## Status update — 2026-10-21, night (three suburb pages)

GBP service areas Lincolnwood, Morton Grove and Norridge had no area page.
Added them to src/data/neighborhoods.ts (region north-shore, ZIPs 60712 /
60053 / 60706, localProof + localFaq with only verifiable facts, no claimed
clients), to llms.txt and to the homepage areaServed; verify-content-silos
count 40 → 43 with the reason recorded. Every other GBP service area already
has a page (Old Irving Park 308s to Irving Park). Note: the site has 43 area
pages, not 70 — the 70 were consolidated on 2026-08-22.

## Status update — 2026-10-21, evening (daily publishing restarted)

Publishing had stopped since 2026-09-26: the guide queue ran out AND the
workflow had a hard-coded "< 2026-09-26" gate, so every daily run since
logged "calendar complete". Fixed: the workflow now checks for a guide dated
today (Chicago) in src/data/blog-posts/scheduled-*.ts; the schedule
verifier only requires no gaps in the upcoming run. 16 new guides queued
2026-10-22 → 2026-11-06 (files scheduled-deadlines-2027.ts and
scheduled-oct-2026-*.ts), every legal fact checked against ilga.gov /
chicago.gov / FDIC / Fannie LL-2026-03 / Freddie Bulletin 2026-C. Leads:
Illinois written collection policy required by 2027-01-01 (SB3527,
P.A. 104-0734) and Fannie/Freddie 15% reserve minimum for applications on or
after 2027-01-04. Facts worth remembering: CAM Act sunset moved to
2032-01-01 by P.A. 104-746 (SB3897, eff. 2026-07-31); P.A. 104-797 (HB5449)
amends ICPA 18(a)(7) annual accounting from 2027-01-01. **When the queue
nears its end (2026-11-06), write the next batch** — otherwise publishing
pauses again (now quietly skips, no failure).

## Status update — 2026-10-21, later (AI recommendation answers)

Mirsad reports callers saying ChatGPT and DuckDuckGo recommended Stellar.
Added recommendation-shaped FAQs (rendered + FAQPage schema): homepage
"what should a board look for when hiring" and "is Stellar Property
Management the same company as Stellar Property Group"; every area page
"how should a {area} board choose a management company". Chrome check of
listings: GBP fields correct (3.3★/68), Bing Places listing verified and
correct, Apple Maps listing present; GBP service area lacks Wilmette,
Winnetka, Kenilworth, Glencoe, Northbrook, Highland Park, Deerfield (awaiting
Mirsad OK). Nextdoor listing shows a wrong-company email
(jeremy@stellar-properties-inc.com). Review link: https://g.page/r/CXsN7jc7d5JTEBM/review

## Status update — 2026-10-21 (Google Maps + AI visibility)

Live audit: the site layer (schema, `/ai-info`, `llms.txt`, area pages, FAQs,
AI crawlers allowed) is already complete. The gap is off-site: web searches
for "Stellar Property Management Chicago" surface Stellar Properties Inc.
(Carol Stream) and Stellar Management (NYC), not this firm, and the address
rarely appears beside the name elsewhere. Apex still answers 307.

Branch `claude/local-ai-visibility`: homepage `#business` now carries
`legalName` Stellar Property Group Inc., `alternateName`, a
`disambiguatingDescription`, all 11 North Shore towns in `areaServed`, and a
24/7 emergency `ContactPoint`; `llms.txt` got the same facts and hours.
Mirsad's plain-English steps (reviews, GBP check, Bing Places / Apple
Business Connect / citations, list outreach): `docs/google-maps-and-ai-plan-2026-10.md`.

## Status update — 2026-08-22 (competitive research + site rebuild)

Five parallel research agents: FirstService Residential + Associa; Castle
Group/KW/Action; RealManage/CCMC/Management Trust/Sentry; the board buyer
journey; and a blunt audit of this site. Full synthesis in
`docs/competitive-research-2026-08.md` — read that before changing positioning.

**The findings that drove the work:**
- Across six national firms and ~500 pages there is **not one interactive
  tool**. No calculators, scorecards, self-assessments or RFP templates.
- **Nobody publishes pricing.** Stellar already does.
- **"No better option" is the real obstacle to switching**, not ignorance.
  Boards diagnose the problem precisely, then conclude nowhere is better. The
  pitch has to beat resignation, not a competitor.
- **AAMC is the only firm-level credential** — 228 firms, ~1 in 43. None of the
  six audited holds it.
- **Illinois is the 4th largest association market in the US** (19,850
  associations, FCAR 2025).

**Shipped 2026-08-22:**
- `/tools/compare-management-proposals` — weighted scorecard, three firms side
  by side, print to PDF, ungated. Uses the weights already published in the
  scoring guide. The category has no equivalent.
- `/ai-info` — HTML fact sheet for LLMs, the pattern Associa uses; neither
  Associa nor FirstService has an llms.txt, Stellar has both now.
- `/services/resale-disclosures` — plus the verified 22.1 terms (10 business
  days, $375 CPI-adjusted cap, $100 rush).
- Homepage reordered: board argument before resident content, "we do not manage
  apartment rentals" moved from FAQ #1 at the bottom into the hero, and a new
  "Who actually runs it" section — the homepage previously never named Mirsad.
- Audience-first nav: Services · For Boards · Residents · Agents & Lenders ·
  Service Areas · About. Three service pages were missing from the nav
  entirely.
- Contact form: association name, unit count and board role no longer required,
  plus an explicit confidentiality note. The form was gating the exact buyer it
  was built for.
- `/about` independence section answering the consolidation fear.
- Asset caching fixed (`max-age=0` → immutable on hashed files).

**Corrected today:** three area pages carried FAQ answers in structured data
claiming Stellar manages housing cooperatives. It does not. Removed.

**Blocked on owner input** — the remaining gaps nobody in the category fills,
listed with reasoning in the research doc: portfolio cap per manager,
line-item fee schedule, contract terms, vendor markup/commission policy, sample
work product, small-association floor.

## Status update — 2026-08-21 (search-reputation audit + founder entity)

**Audit findings (see `docs/reputation-playbook.md` for the full plan):**
- Blog ranking: **not ranking yet, and it is too early to expect it.** Most
  posts are days old (daily cadence since PR #22). Live checks on target
  queries ("can a condo board enter your unit Illinois", "how to switch condo
  management companies Chicago") return law firms, FSR, CooperatorNews, and
  rival managers — no Stellar. Technically the blog is sound: 25 blog URLs in
  the live sitemap, real prerendered HTML, unique titles/canonicals, correct
  `index, follow`. Realistic horizon is 3–6 months.
- **No ranking data exists in this repo** and no GSC credential is configured,
  so the above is inference from live checks, not measurement. Fix by
  committing a GSC CSV export under `docs/` or adding a service-account key.
- Brand SERP is owned by aggregators (Yelp, Birdeye 3.9/162, BBB, YellowPages,
  Yahoo Local, ShowMeLocal, a third-party `localo.site` microsite).
- **BBB rating is C** — not accredited, "failed to respond to 1 complaint".
  Complaint retrieved 2026-08-21: filed **2024-04-29**, "Service or Repair
  Issues", status **Unanswered** — a *tenant* reported heat shut off without
  notification in cold weather and no word on restoration. Ages off the
  profile ~2027-04-29 (BBB keeps complaints 3 years). **There is no reply
  button:** the 14-day window closed in May 2024, the public profile has no
  reply control, and the Business Center portal only shows *open* complaints.
  The path is a phone call to **BBB of Chicago & Northern Illinois,
  (312) 832-0500** — claim the profile, then ask to file a late response and
  request a rating re-evaluation, since the penalty is for non-response.
- LinkedIn `/in/mirsad-cerimovic-0a1a62bb` read "Profile Not Found" during the
  audit but **resolved again later the same day** — now wired into
  `Person.sameAs` + a visible `rel="me"` link. Still owed on the LinkedIn side:
  set its Website field to the profile page (not the homepage) and confirm
  public visibility, or the reciprocal link Google needs never forms.
- Apex `stellarpropertygroup.com` returns **307 (temporary)** to www, not 308.
  Dashboard-only fix; weakens host consolidation. Legacy hacked `/site/*` URLs
  still surface in search under the non-www host (410 is correct on www, but a
  410 only drops a URL when the crawler revisits — file GSC/Bing removals).
- The worst content is a Yelp review alleging legal threats against a reviewer
  (IP identification, suing the association, contacting the reviewer's spouse).
  It now appears in AI-generated summaries of the business. **Do not escalate**
  — Illinois anti-SLAPP (735 ILCS 110) plus the Streisand effect make legal
  pressure counterproductive. Calm factual replies only.

**Shipped this session:**
- **`/about/mirsad-cerimovic`** (`src/pages/AuthorMirsadCerimovic.tsx`) — the
  founder profile page, and the core suppression asset. Name-led title,
  `ProfilePage` + `Person` JSON-LD, verifiable credentials (Illinois CAM,
  CMCA, AMS, firm license #291000211), biography, focus areas, author archive.
  Suppression needs pages targeting the **name**; condo-law posts never rank
  for "Mirsad Cerimovic".
- The Person node **keeps its `@id` of `/about#mirsad-cerimovic`** so all 57
  existing Article author references stay valid, but `url` and
  `mainEntityOfPage` now resolve to the new page — one entity, one home.
- Author box added to every blog post (57 internal links into the profile),
  bylines and `Article.author.url` repointed, About founder card links through,
  `llms.txt` lists the profile for AI crawlers.
- Route registered in **three** places — `App.tsx`, `src/entry-server.tsx`
  (prerender route table, easy to miss — a missing entry silently prerenders
  the NotFound page), and both `scripts/generate-sitemap.mjs` and
  `scripts/prerender.mjs`. 121 routes prerendered, all SEO gates green.

**PERSONAL-NAME SEARCH — the actual priority (owner directive 2026-08-21).**
The reputation goal is not only the business brand SERP: an arrest record ranks
on page one for **"Mirsad Cerimovic"**. Verified target:
`patch.com/illinois/elmhurst/6-elmhurst-duis-over-weekend-cops`, Elmhurst
Patch, **7 March 2022** — a police-blotter roundup of six arrests where the
name appears once, in a list, on a page not about him. Charges only, no case
outcome stated. That shape is favourable: it ranks on Patch's domain authority,
not relevance, and an editor can strike one name without unpublishing.
Full plan in `docs/name-search-plan.md`.
- **Highest leverage is removal at the source**, not SEO — a polite one-time
  request to Patch with the court disposition attached. Much stronger if
  charges were dismissed/reduced/resolved without conviction. Also get an
  Illinois records attorney's read on expungement or sealing.
- Page one holds ~10 slots; **2 are owned** (LinkedIn + the profile page). The
  rest is profile creation — see the doc's table and the paste-ready bio kit.
- **Spelling split is actively hurting:** the Telnyx LOA went out as "Mirsad
  Cermovic". One spelling everywhere, or Google reads two weak entities.
- Timeline: 6–10 weeks to first movement, 4–6 months to realistic page-one
  displacement. It sinks, it does not vanish.
- Do NOT: hire removal vendors, create fake profiles, pay a mugshot
  aggregator, or pressure the newsroom.

**Entity work shipped for the name query (2026-08-21, all live):**
`/about/mirsad-cerimovic` now 2084 words with a six-question entity FAQ
("Who is Mirsad Cerimovic?") in `src/data/founder-faqs.ts` + FAQPage schema;
Organization declares `founder`/`employee` pointing at the Person @id so the
entity is reachable from the homepage graph; site-wide footer link ("Our
Founder") from all 119 pages; **the real headshot is finally in** —
`public/images/mirsad-cerimovic.jpg`, wired as a full `ImageObject` on
`Person.image`, the profile hero, the About founder card, the author box on all
57 articles, and that page's OG image. All "MC" monogram placeholders removed.
This closes the "real photo still wanted" item open since May.

**Bundle fix shipped (PR #27).** A Vite transform empties the `content`
template of future-dated posts in the **client build only** (SSR/prerender
keeps every body, so prerendered HTML is unchanged and hydration still
matches — this avoids the lazy-route refactor that would undo PR #16).
Metadata is deliberately preserved because `getPostNeighborhoods` indexes
against ALL posts. article-content 396KB→185KB raw, **107KB→49.6KB gzip**;
homepage total **293KB→236KB gzip**. Self-maintaining: each body enters the
bundle on its release day via the daily publish workflow.
Note: `npx vercel --prod` failed with "Upload aborted"; the git-integration
production deploy also lagged ~10min behind the merge. Worth watching.

**FAQ coverage closed (PR #25, merged + live).** A full audit of the 119 live
URLs (`node scripts/audit-live-site.mjs`) came back clean — 0 non-200, 0 broken
internal links, 0 thin pages, 0 missing canonicals/alt. The real gaps were
coverage: 39 of 119 pages had no `FAQPage` schema, and the four cluster hubs
were the thinnest pages on the site. Added 6 FAQs to each of the four service
pages that lacked them (`src/data/service-faqs.ts`) and 4 orientation FAQs to
each hub (new `src/data/topic-faqs.ts`, rendered in `BlogTopic.tsx`). Hubs went
415–649w → 1087–1382w; the four service pages land near 2000w.
**Maintenance coordination got the deepest treatment on purpose** — outage
response and repair responsibility are the exact categories generating the 1★
reviews, and the site had no page answering "what happens when the heat goes
out," which is also the substance of the 2024 BBB complaint.

**LinkedIn distribution (PR #26, merged + live).** Posting to a company page
via the API needs Community Management API access — two-tier app review,
registered org, verified page, weeks-to-months approval. Not worth blocking on.
Built `/rss.xml` instead (`scripts/generate-rss.mjs`, runs in prebuild beside
the sitemap, same publication gate, capped at 20 items): Buffer/Hootsuite/
Zapier/Make already hold LinkedIn's approval and can post each new guide on its
release day. Company page is `linkedin.com/company/6977209`. Backfill copy for
six hand-picked guides in `docs/linkedin-launch-posts.md` — post one every 3–4
days; bulk-posting the back catalogue reads as a bot and gets buried.
**Not connected yet** — the scheduler hookup is an account action for Mirsad.

**Performance finding (measured 2026-08-21, NOT yet fixed).** The homepage
downloads **293KB gzip of JS**: `index` 169KB + `article-content` **107KB** +
`area-data` 17KB. The article-content chunk is every blog body including the
~39 future-dated posts that are not published and cannot render. Every page on
the site pays for it, because the public routes are eager (deliberately — that
is what makes `hydrateRoot` hydrate the prerendered HTML in place instead of
wiping it).
A real fix is a genuine refactor, not a config tweak: article *content* must
split from article *metadata* so content loads per-slug, while SSR still gets
content synchronously for `renderToString`, and hydration still finds matching
markup. Naive `React.lazy` on routes re-introduces the DOM-wipe/spinner problem
PR #16 fixed. Treat as a dedicated task with the prerender + hydration path
verified in a browser before merge.

**Localo microsite — CORRECTION 2026-08-21.** An earlier note in this file
called its "28+ years / 50+ properties" claims false. **They are accurate.**
Mirsad entered the community association industry **April 1997** (the 2007 date
is the *firm's* founding), and the portfolio has exceeded 50 associations at
points. The listing is still worth taking control of for a different reason: it
ranks on brand queries and links nowhere back to the site. Ask the agency
(`citadeladvertising@gmail.com`) who holds the Localo login, then add the
website link. Keep the figures — 28 years in the industry is a stronger
credential than the firm's 19.

**LinkedIn confirmed live 2026-08-21** — verified badge, real photo, 748
followers, headline "CMCA, AMS, Principal-Owner at Stellar Property
Management". **The real headshot exists there**: save it to
`public/images/mirsad-cerimovic.jpg` and it can finally close the "real photo
still wanted" item — About founder card, profile page, and `Person.image`.

**Open, human-only (needs account access, in priority order):** respond to the
BBB complaint; email the agency about the Localo listing; set the LinkedIn
Website field to `/about/mirsad-cerimovic` + confirm public visibility; flip
the Vercel apex redirect 307 → 308; file GSC/Bing removals for the `/site/`
prefix (still-indexed spam confirmed 2026-08-21:
`/site/cobra-mk3-mining-build-08336a`); start the weekly review-ask rhythm
(+10 five-star → 3.5, +28 → 3.8, +46 → 4.0); pitch CooperatorNews Chicagoland.

**Ready-to-send copy for every item above:** `docs/reputation-action-pack.md`
(BBB response, five Google review reply patterns, board review-ask email/SMS,
CooperatorNews pitch, Localo/Vercel/GSC steps).

## Status update — 2026-08-13, later session (area consolidation + owner-education flagship)

**PR #17 (merged):** consolidated 13 thin area pages (83 → 70) into parents
with 301s in vercel.json; fixed Edison Park ZIP (60631); added
localProof/localFaq fields + deep-localized 13 areas; built the reverse silo
(area pages show property-type-matched service cards with localized anchors;
all 9 service pages have a "Where we practice" strip via
`src/components/seo/ServiceAreasStrip.tsx` + `src/data/neighborhood-services.ts`).
This closes the "consolidate micro-neighborhood doorway pages" task above.

**Owner-education flagship (this branch, `claude/wow-owner-experience`):**
- **The Owner's Companion** at `/condo-living` (`src/pages/CondoLiving.tsx`):
  eight-chapter owner/resident guide (documents hierarchy, assessments,
  who-fixes-what matrix, ILCPA owner rights, master-policy-vs-HO-6, house
  etiquette, life moments, problem resolution) + 8-question owner FAQ with
  FAQPage schema. Competitive research (8 Chicago firms analyzed) confirmed
  owner/resident education is unclaimed in this market — no competitor has it.
- 4 new owner-education journal posts (dated 2026-08-13, live):
  condo-repairs-owner-vs-association-illinois, moving-into-chicago-condo-guide,
  renting-out-your-condo-chicago-rules, first-time-condo-buyer-guide-chicago.
  Written AEO-style: H2 questions with 40–70-word direct answers first
  (Princeton GEO study: +30–40% generative-answer visibility), ILCPA citations.
- Building-operations topic hub un-gated (first published buildings-cluster
  posts now exist); sitemap 113 URLs, 115 routes prerendered.
- Home: new "Owner's Companion" section + owners FAQ entry; header/footer/llms.txt
  link the guide; Arthur KB answers owner-life questions with the guide.
- Bundle: manualChunks split (client only) — main JS 1.11MB → 666KB (156KB gzip),
  article content (389KB) + area data (57KB) cache as separate parallel chunks.
  This partially addresses the "bundle slimming" task above (scheduled-post
  content still ships in article-content; a true fix needs lazy article bodies).
- Competitor + AEO research reports archived in this session; key takeaways:
  Hales = content-depth rival (~500 posts), Westward360 = only other published
  pricing; recommended next: review count/rating on homepage, RFP-upload form,
  hard-number annual proof point, YouTube/Reddit presence for AI citations.

## Status update — 2026-08-13 (SEO/conversion overhaul + GBP takeover)

**Site (PR #16, merged + verified live on production):**
- `hydrateRoot` + eager public routes: prerendered HTML hydrates in place — no
  more DOM wipe/spinner; biggest CWV win. KnowledgeAdmin stays a lazy chunk.
- Header: "Request a Proposal" primary CTA sitewide (lead-source tracked),
  desktop phone link, mobile click-to-call icon + proposal chip.
- Titles de-cannibalized: Home is entity-led ("Stellar Property Management |
  Chicago Condo & HOA Experts"); /property-management-chicago owns the head
  term; all area pages geo-qualified ("… in Lakeview, Chicago | Stellar").
- About: founder bio (Mirsad Cerimovic, CAM/CMCA/AMS) + Person schema at
  /about#mirsad-cerimovic; blog Article author @id resolves there. Real photo
  still wanted.
- Money pages (HOA + condo mgmt) expanded ~3x: evaluation criteria, transition
  timeline, board deliverables. FAQ content merged into the shared
  `ServiceFAQ` component (`src/data/service-faqs.ts`) during reconciliation
  with PR #15 (which added ServiceFAQ, /blog/topic/ pages, ServiceSchema
  offers). Root canonical now trailing-slash; verify-built-seo updated to match.
- Known trade-off: main JS ~250KB gzip (eager routes pull all blog data incl.
  40 unpublished scheduled posts). Two background task sessions were launched
  to fix this (bundle slimming) and to consolidate micro-neighborhood doorway
  pages with 301s — both must rebase onto the new main when they land.

**Google Business Profile (CID 6022006747972898171):**
- autho369@gmail.com accepted OWNER access 2026-08-13 (agency account
  citadeladvertising@gmail.com remains primary). mirsad@ has no Google account.
- Website field fixed to the www canonical; business description + 9 services
  pasted in by Mirsad (verify they saved). Rating 3.3/63 (33×5★, 24×1★ —
  mostly non-client renters/owners angry at board decisions).
- Review-reply strategy established; replies drafted for Izzy Salhani
  (wrong-business rental complaint), Gladys Cruz (pre-litigation — neutral
  reply, association attorney glance first), Oliver Priest (10-yr neighbor
  feud w/ unit below — reply signed personally by Mirsad). Board-signable
  neighbor-dispute letter (enforcement process + free CCR mediation offer):
  `C:\Users\autho\stellar-letters\neighbor-dispute-letter.docx`.
- Review math: +10 five-star → 3.5, +28 → 3.8, +46 → 4.0. Weekly ask rhythm
  after good board meetings; never incentivize/gate.
- Claude-in-Chrome extension installed + signed in (autho369@gmail.com) but an
  Anthropic-side browser-tools outage blocked connection all session — try
  `list_connected_browsers` first thing next session, then verify GBP fields
  hands-on.

## Tech stack

- Vite + React 18 + TypeScript + Tailwind, React Router 7
- Deployed on **Vercel**: static SPA build + serverless functions in `api/`
- `prebuild` generates the sitemap (`scripts/generate-sitemap.mjs`);
  `postbuild` prerenders pages (`scripts/prerender.mjs`) — this is why
  `public/sitemap.xml` shows a diff after any local build
- Forms deliver via **Web3Forms** to mirsad@stellarpropertygroup.com
- Backend data: **Supabase** project `qfjhmzvuaifxnvmwblux` (shared with the
  retired stellar-ops app, now archived in `legacy-ops/`)

## Arthur — the AI concierge (the big feature)

`src/components/ArthurConcierge.tsx` + `api/chat.js` + `api/knowledge.js`.

- Site-wide chat widget ("Ask Arthur"). Claude-powered via `ANTHROPIC_API_KEY`
  in Vercel env; **DeepSeek** supported as an alternate LLM provider for cost.
  Falls back to a built-in local knowledge base if the API is down.
- Streamed replies, plain-text URLs (no markdown), chat persistence, and a
  one-tap "Request a Proposal" chip when Arthur suggests a proposal.
- Identity/personality loads live from the ops DB (`agent_public_profile`
  view); hard facts + safety rules stay in code in `api/chat.js` (CORE_PROMPT).
- **Owner sign-in:** Supabase Auth (Google, account picker forced). RLS limits
  each signed-in owner to their own records/association knowledge.
- **Staff sign-in:** password-only, restricted to 3 authorized users
  (mirsad@, mustafa@, meho@ — stellarpropertygroup.com), recognized via the
  `team_members` table. Staff sessions get all-association access and must
  NOT impersonate owners. List duplicated in `api/chat.js` and
  `src/lib/ownerAuth.ts` (`AUTHORIZED_STAFF`) — keep in sync.
- **Knowledge base:** `/knowledge` page (`src/pages/KnowledgeAdmin.tsx`) is a
  staff self-service manager (footer "Staff Sign-In" link). Large-file uploads
  go through Supabase Storage; AI reads scanned PDFs. `api/knowledge.js` has a
  300s Vercel maxDuration.
- **Cost controls (latest work, Jul 26):** every chat/upload logs tokens and
  estimated USD to an `ai_usage_ledger` table (service role key), with price
  tables for claude-haiku-4-5 and deepseek-chat in `api/chat.js`.

## Site content & SEO

- Pages: Home (cinematic dark hero), Services (+ per-service pages), About,
  Contact, Resources (Bill Pay section, violation + board-nomination forms),
  Blog (10 SEO posts, 2023–2026 + a Portier369 technology post), Privacy,
  Terms, ServiceAreas.
- **83 localized area pages**: 70+ Chicago neighborhoods
  (`NeighborhoodPage.tsx`), flagship Chicago page (`ChicagoPage.tsx`), and 11
  North Shore communities — each with localized FAQ schema.
- Canonical/schema/sitemap URLs all on the `www` host.
- Google Search Console + Bing Webmaster verified.
- `vercel.json`: 301s for legacy URLs from the old site; `/site/*` (hacked
  spam pages on the old site) rewrites to `api/gone.js` which returns **410**.
- Editorial brand system: light & premium, navy "Trust & Authority" palette,
  serif Stellar wordmark logo.

## Timeline (from git history)

- **May 17** — initial full redesign committed
- **May 19–27** — Vercel setup, Web3Forms, real stats, contact info fixes
- **May 25** — visual overhaul, blog, logo, Bill Pay, rename to
  "Stellar Property Management"
- **Jul 3–4** — editorial redesign + AI/SEO optimization; 83 area pages;
  **Arthur launched**; owner sign-in; leads bridge into Supabase; DeepSeek
  option; knowledge-base answers; unified identity with ops
- **Jul 8** — stellar-ops app retired, archived to `legacy-ops/`
- **Jul 13** — streamed replies, chat persistence, proposal chip; staff/owner
  session separation; `/knowledge` manager; legacy-URL SEO fixes
- **Jul 15** — staff recognition via `team_members`; password-only staff
  sign-in locked to 3 users
- **Jul 26** — large-file uploads via storage + scanned-PDF reading;
  auditable AI cost controls (`ai_usage_ledger`)

## Arthur on the phone (stellar-receptionist)

Separate repo at `C:\Users\autho\stellar-receptionist` — self-hosted AI phone
receptionist (Pipecat + Telnyx + Deepgram + DeepSeek), deployed and healthy on
Fly.io as `stellar-receptionist` (Chicago/ord, always-on, ~$0.025/min all-in).
Full runbook in that repo's README.

- Existing live Telnyx number: **+1 773-241-7993** (RECEPTIONIST_NUMBER).
- Telnyx connection name: **"Stellar AI Receptionist"**.
- Routing: real org chart — Meho (VP, +1 773-892-1261) is primary for
  boards/escalations/new business and default emergency on-call; single-person
  transfers only; 911-first for life-threatening emergencies.
- Messages land in Supabase `phone_messages` + SMS alerts to the office.
- Fly secrets set: Deepgram, DeepSeek, Telnyx, Supabase service role,
  WEB3FORMS_ACCESS_KEY + OFFICE_NOTIFY_EMAIL (added 2026-07-26 — phone
  messages now email mirsad@stellarpropertygroup.com as well).

### Main-line port (in progress, submitted 2026-07-26)

Porting **773.728.0652** out of Ooma into Telnyx so Arthur answers the main
business line. Telnyx port order `12c5d6cc-1e18-4b0f-bc48-489dbf70e9bd`
(request `sr_b9fc70`), status **In Process**, porting from ONVOY LLC (Ooma's
underlying carrier). Partial port — remaining Ooma numbers (staff direct lines
892-12xx, 872-295-5060, primary 773-251-1529) stay active; new Ooma BTN is
Mirsad's line +1 773-892-1265. FastPort eligible; auto-activation, number
pre-configured to route to "Stellar AI Receptionist" on activation. LOA
(signed by Mirsad Cermovic) + Ooma invoice BILL-186 attached. Watch the
order's Timeline/Communications tabs for the FOC date or any rejection.

## Open items

- Monitor the Telnyx port order until FOC/completion; after activation, call
  773.728.0652 to verify Arthur answers, and consider updating
  RECEPTIONIST_NUMBER in the Fly config.
- Per-person phone-message email (2026-07-26): Arthur routes addressed
  messages to individual inboxes via per-person Web3Forms keys (Fly secrets
  `WEB3FORMS_KEY_<NAME>`). **Set: effie, meho, mirsad. Pending: amina,
  mustafa** (blocked on Microsoft 365 mailbox access) — until set, their
  messages fall back to the office inbox. Key creation: web3forms.com with
  that person's email; key arrives in their inbox.
- `public/sitemap.xml` has an uncommitted regeneration diff (harmless,
  produced by `prebuild`).

## Main line routing — OWNER DIRECTIVE 2026-08-02 (do not change without Mirsad's explicit instruction)
- NO AI on 773-728-0652. Arthur is BENCHED from the main line after transfer
  bugs (talked over staff, then dropped transferred calls - both fixed in code
  but trust must be re-earned; Arthur lives only on test line 773-241-7993).
- Routing (server.py NO_AI_ROUTING kill switch, Fly secrets NO_AI_ROUTING=true):
  Mon-Fri 9-5 Central -> OFFICE_LINE +17732511529 (Ooma office phones);
  all other times -> AFTER_HOURS_LINE +17738921261 (Meho direct).
- VERIFIED live 2026-08-02 ~7:11 PM: two test calls forwarded to Meho, no AI,
  Meho confirmed clean human calls.
