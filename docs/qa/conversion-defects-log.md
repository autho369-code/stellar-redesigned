# Conversion defects log — follow-up to #113 and #114

Checked 2026-12-02 against the local production build (`npm run build`, then `vite preview` on port 4173). Every form post in the tests is mocked. No inquiry was sent to Web3Forms. Nothing here was checked on the live site.

## 1. Pricing and header proposal buttons were not tracked

**Defect.** After #113 and #114, the pricing hero button, the pricing bottom button, the desktop header proposal button, and the mobile menu proposal button pointed at `#proposal-form` but had no `data-proposal-cta` or `data-proposal-page`. The sticky bar still had both attributes. Clicks on the four buttons did not fire `Proposal CTA Click`.

**Root cause.** The hash-link change replaced `<Link>` nodes and did not copy the tracking attributes onto the new `<a>` tags. The listener in `ConversionTracking` only records a click when it can find `data-proposal-cta`.

**Fix.** Those four buttons now carry the attributes. Values: `pricing-hero`, `pricing-bottom`, `header`, and `mobile-menu`, each with `data-proposal-page` set to the page. The sticky bar attributes were not edited.

**Test.** `tests/conversion-repair.spec.ts` — “desktop hero, bottom and header buttons track once and open the form”, “mobile menu proposal button closes the menu, tracks once, and shows the form”, “sticky bar tracking is unchanged and still fires once”.

**Lesson.** When a link is rewritten, copy the tracking attributes in the same change. A scroll fix that drops the attributes looks fine in the browser and is invisible in analytics.

## 2. One click could be counted twice

**Defect.** The audit asked us to check for two listeners (a delegated listener plus a direct handler, and React StrictMode binding the listener twice).

**Root cause.** Tracking is one document click listener with cleanup, so StrictMode’s setup/cleanup/setup cycle leaves a single listener. A second mounted copy, or a listener that failed to unsubscribe, would see the same click again. There was no guard on the event itself.

**Fix.** The listener records the event object in a `WeakSet` and ignores that same click if another listener sees it. Buttons do not call `trackEvent` themselves.

**Test.** `tests/unit/proposal-cta.test.tsx` — “fires one Proposal CTA Click when StrictMode and a second listener are both mounted”. The Playwright click tests expect exactly one event per click.

**Lesson.** Cleanup is not enough once two copies can mount. Dedupe on the event object.

## 3. `#proposal-form` landed under the header, and the phone menu stayed open

**Defect.** Opening `/pricing#proposal-form` (first load or an in-app route change) did not reliably show the form. Same-page clicks could stop under the fixed header. The phone menu stayed open on its proposal button, and closing the menu sent focus back to the menu button.

**Root cause.** `ScrollToTop` calls `window.scrollTo(0, 0)` on every route, including the first load, and that effect runs after child effects. The form’s own effect called `scrollIntoView()` once, with no retry for the lazy page chunk, and did not move focus. `scroll-mt-24` (96px) is shorter than the desktop header when the utility row is open (about 108px). The phone sheet closes on a path change, not on a hash click, and its close handler focused the menu button.

**Fix.** A hash of `#proposal-form` skips the scroll-to-top. The app retries until `#proposal-form` is in the document, then scrolls by the measured header height and focuses the form. Same-page hash clicks are handled in script so a smooth CSS scroll cannot finish under the header. The section uses `scroll-mt-32` and `scroll-mb-24` for the no-JavaScript jump. The phone proposal button closes the menu and focuses the form after the sheet releases its scroll lock.

**Test.** `tests/conversion-repair.spec.ts` — the desktop and phone button tests, “first load of /pricing#proposal-form clears the header on desktop and phone”, and “SPA navigation to /pricing#proposal-form scrolls after the lazy chunk”. Screenshots: `test-results/conversion/pricing-hero-desktop.jpg`, `pricing-mobile-menu.jpg`, `hash-first-load-phone.jpg`.

**Lesson.** Do not add a second scroll effect beside “scroll to top”. One effect has to own the hash, and it has to wait until the lazy chunk exists.

## 4. A rejected Web3Forms body was treated as success, and a double click could send two leads

**Defect.** Any HTTP 2xx was enough to show the thank-you page and fire the conversion. `{ "success": false }` with status 200 still counted. Next and Back were already `type="button"`, but nothing locked the submit button against a second click before React re-rendered. The ops lead was sent in parallel with Web3Forms, so a rejected email could still create an ops lead and a retry could duplicate it.

**Root cause.** `handleSubmit` checked only `response.ok`. `isSubmitting` is set in state, which updates after the current click. There was no in-flight flag and no id for the attempt.

**Fix.** Acceptance requires HTTP 2xx and a JSON body with `success === true`. Anything else (500, non-JSON, `success: false`) shows the existing error, leaves the typed values in place, and does not fire a conversion. An in-flight ref ignores a second click, the button is disabled, and one `submission_id` is accepted only once. The ops lead is sent only after Web3Forms accepts that id. A failed attempt can be submitted again. Name and email remain the only required fields for a proposal, and submit works on every step.

**Test.** `tests/unit/contact-form.test.tsx` and `tests/unit/attribution.test.ts` (“accepts only HTTP 2xx with success true”). Playwright: “MOCKED submit from step 1/2/3”, “MOCKED Next and Back never submit”, “MOCKED rejection keeps the data”, “MOCKED HTTP 500 and a bad JSON body do not convert”, “MOCKED double click sends one lead and one conversion”.

**Lesson.** Treat the vendor’s JSON flag as part of the contract. A disabled button is not a lock until the flag is set synchronously.

## 5. Campaign data was read from the current page, so it died on the next click

**Defect.** `utm_source`, `utm_medium`, and `utm_campaign` were taken from the page that held the form. `utm_term`, `utm_content`, and the click ids were not collected. `landing_page` was the current URL, not the page the visitor landed on. An in-app navigation dropped the campaign.

**Root cause.** The values were read from `useSearchParams()` and `document.referrer` at submit time. Nothing was stored.

**Fix.** The first page of the visit is stored in both `sessionStorage` and `localStorage` (`stellar-first-touch`). Later pages do not overwrite it. The stored fields are `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, `gclid`, `gbraid`, `wbraid`, `fbclid`, `msclkid`, the original landing path, and `document.referrer`. They are hidden fields on the form and in the Web3Forms JSON. `lead_source` is still the CTA placement (`pricing-form`, `header`, and so on), not the campaign.

**Test.** `tests/unit/attribution.test.ts` — “stores the landing page, referrer, utm fields and click ids once” and “does not replace an existing session touch”. Playwright: “MOCKED first-touch attribution survives a later page and stays off the lead source”.

**Lesson.** First-touch has to be written on the landing page. Reading the query string at submit time measures the form page, not the ad click. Reading `sessionStorage` itself can throw when the browser blocks storage, so that read has to sit inside `try` or the tracking effect takes down the page. A `%40` in a referrer is still an email address.

## 6. The conversion event could fire for a lead Web3Forms did not accept

**Defect.** `Contact Form Submit` ran whenever `response.ok` was true. A direct visit to `/contact/thanks` does not fire that custom event (the thank-you page never called `trackEvent`). A honeypot hit also did not fire it, but neither case was locked in with a test. Event properties were only `source` and `page`, so the campaign never reached analytics, and nothing stripped an email if one was passed in by mistake.

**Root cause.** The success check was only the HTTP status. The allow-list stopped at two properties because of the Pro plan cap, and it did not reject contact fields.

**Fix.** The event fires once, only after the accepted submission in defect 4. It is not fired for a failed post, a honeypot, a duplicate click, or a direct open of `/contact/thanks`. Properties are the CTA placement (`source`), the page, and the attribution fields. `name`, `email`, `phone`, and `message` are not on the allow-list, and a value that contains an email address is dropped. The analytics copy of the landing page keeps only the attribution query.

**Test.** The rejection, honeypot, double-click, and thank-you tests above. `tests/unit/attribution.test.ts` — “sends CTA placement, page and attribution, and never name, email, phone or message”.

**Lesson.** The thank-you URL is a page view. It is not proof that this submission was accepted. Fire the custom event at the moment of acceptance, not when the thank-you page renders. Check the decoded URL, not only the raw string, before a referrer is allowed onto an analytics event.

## Vercel Web Analytics, as used here

The site uses `@vercel/analytics` in two ways:

- `<Analytics />` records a page view on each page, including `/contact/thanks`. Page views work on every plan. A direct visit to the thank-you page is only that page view.
- `track()` from `@vercel/analytics` sends the custom events (`Proposal CTA Click`, `Contact Form Submit`, and the other names in `src/lib/track.ts`).

From the Vercel Web Analytics limits and custom-event docs (checked 2026-12-02):

| Plan | Custom events | Properties stored per custom event |
| --- | --- | --- |
| Hobby | No. Calls are accepted and dropped. | — |
| Pro | Yes | 2 |
| Pro with Web Analytics Plus | Yes | 8 |
| Enterprise | Yes | 8 |

Web Analytics Plus is a paid add-on. This change does not buy it and does not turn it on. The code sends the non-personal attribution fields. On Pro, Vercel stores two properties per event; on Plus or Enterprise, eight. The lead email from Web3Forms still receives every attribution field. Names, emails, phone numbers, and messages are not sent to analytics.

## Test record (local preview only)

| Run | Executed | Passed | Failed |
| --- | ---: | ---: | ---: |
| Playwright baseline, before this change, local preview | 252 | 252 | 0 |
| Vitest + Testing Library, after the change | 13 | 13 | 0 |
| Playwright, after the change, local preview | 266 | 266 | 0 |

`npm run seo:verify-silos` passed. `npm run seo:verify-schedule` exits 1 because publishing is frozen at 2026-11-30. That freeze was already in the repo. This work did not change it.

## 2026-12-03 — website leads go to email only

Mirsad asked that proposal and chat leads not be saved to the ops database. `submitLeadToOps` is removed from the proposal form and from the chat widget. `src/lib/leads.ts` is deleted. The email still goes through Web3Forms, with the same attribution fields. The proposal conversion still fires only after Web3Forms accepts the post. Supabase remains on the site for owner sign-in and the staff knowledge page, not for leads. Test: “MOCKED proposal submit does not request any supabase.co host”.

## 2026-12-05 — title and heading wording only

Mirsad approved wording changes for the Chicago page, seven area title tags, one homepage sentence, the how-to-choose title and H1, and one sentence on the choosing-management topic hub. Prices, numbers, URLs, canonicals, robots rules, and the sitemap were not changed.

## 2026-12-11 — SEO title batch and three YouTube additions

Five more suburb title tags, 26 blog title tags (`seoTitle`, so the H1 stays the full headline), and a few Chicago link labels. The header menu still says “Chicago” because the longer label wraps in the desktop menu column. The footer link says “Chicago condo & HOA management”. The homepage “condo management in Chicago” link now goes to `/property-management-chicago`. The Chicago page schema name is “Condo and HOA Management in Chicago”. Prices, the “55+” wording, the how-to guide’s “best”, URLs, canonicals, robots, and the sitemap were not changed.

The same pull request also adds three site-side YouTube items. Mirsad’s Person record on `/about` and `/about/mirsad-cerimovic` lists his LinkedIn profile and `https://www.youtube.com/@TheCondoFiles`. The founder page shows a “The Condo Files on YouTube” link under the LinkedIn link. Three more long-form videos sit on their matching guides (`new-condo-board-member-first-30-days`, `how-to-read-condo-reserve-study`, `first-time-condo-buyer-guide-chicago`). On a guide, the written opening comes first and the video follows it. The footer YouTube link was already live and was not changed.

## 2026-12-17 — Chicago SEO cannibalization, AEO/GEO upgrade, local Maps & mobile overflow batch (PR pending approval)

Batched update addressing Chicago head-term cannibalization, `/property-management-chicago` AEO/GEO & conversion gaps, and `/contact` + `LeadFormSection` mobile overflow:
- Differentiated competing titles on `/`, `/services/hoa-management`, `/services/condominium-management`, `/services/townhome-management`, and `/service-areas` so `/property-management-chicago` cleanly owns Chicago condo & HOA head terms.
- Upgraded all 28 Chicago neighborhood pages (`AreaPageUpgraded.tsx`, `NeighborhoodPage.tsx`) to 4-step breadcrumbs (`Home > Service Areas > Chicago > {Neighborhood}`) in visible UI and `BreadcrumbList` JSON-LD, with `containedInPlace: Chicago` on `Service.areaServed`.
- Added contextual `Chicago condo & HOA management` links to `/property-management-chicago` on Small Condo, Townhome, Condominium Management, and the how-to-choose guide, and consolidated Home's Chicago anchor.
- Upgraded `/property-management-chicago` (`ChicagoPage.tsx`): standardized on 55+ Chicago neighborhoods (zero South Side Chicago additions), embedded inline `#proposal-form` via `LeadFormSection` (Web3Forms only), added IL Firm License #291000211 & Individual CAM #261000524 trust bar, 5 direct-answer blocks, Firm Facts & Credentials table, 6 board-focused statutory FAQs (citing 225 ILCS 427/15, 765 ILCS 605/18, /19, /22.1, 765 ILCS 160/1-30, /1-45 in text; verified-200 IDFPR & CAMICB links), complete self-contained JSON-LD `@graph` (zero `AggregateRating`), fixed `01..06` discipline numbering and US spellings.
- Fixed `/contact` (`Contact.tsx`) directions link to GBP CID `6022006747972898171`, aligned Maps embed coordinates to `41.974506, -87.6887278`, and resolved mobile 390px horizontal overflow (0px overflow across `/`, `/property-management-chicago`, `/contact`, `/pricing`, and `/property-management-ravenswood`) via `min-w-0` on `Contact.tsx` & `LeadFormSection.tsx` plus `overflow-x-clip` on `Layout.tsx`.
- Verified locally (mocked Web3Forms submit on `/property-management-chicago` — 0 live emails sent); production untouched pending owner approval.
