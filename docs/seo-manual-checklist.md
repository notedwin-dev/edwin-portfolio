# External Profile Cross-Linking and Post-Deployment Search Monitoring Checklist

Tracking issue: #7 (child of #2 - Improve Google search visibility and establish Edwin Ng / NotEdwin brand relationships).

This document separates the code work delivered in this repository from manual actions that require owner access to external accounts, DNS/registrar, production infrastructure, or Google Search Console. It also defines the baseline and follow-up measurements to track after deployment.

> **Status refresh (2026-12-17, v0.2.4 production):** Production `main` is v0.2.4. The technical code work from issues #4, #5, and #6 is implemented, merged, and released in v0.2.4. Read-only checks of the live site on 2026-12-17 confirmed the deployable technical items listed in §1.2 and §6. The owner-access and external-action sections (§2-§5, including Google Search Console, Bing, search submissions, external profile cross-linking, legacy references, and AI crawler policy) are **still outstanding** and have **not** been performed. Nothing in those sections should be treated as done.
>
> **Unreleased staging / Wave 2 + Wave 3 batch (not yet in production):** `staging` contains merged Wave 2 and Wave 3 follow-ups, including the AIMIS case study (`/projects/aimis`), dynamic Open Graph images for `/`, `/projects`, and every case study (`app/opengraph-image.tsx`, `app/projects/opengraph-image.tsx`, `app/projects/[slug]/opengraph-image.tsx`), `/projects` `CollectionPage`/`BreadcrumbList` JSON-LD, PWA manifest/icons, `/api/` robots disallow, server-rendered homepage sections, the canonical `https://www.sudu.ai` link, Vitest/production smoke tooling, contact submission ordering/logging hardening (PR #58), and case study mobile UX/smoke fixes (PR #59). None of these are **live on production** while `main` remains v0.2.4: do not claim `/projects/aimis`, the new OG cards, or other Wave 2/3 changes are deployed, and do not submit or validate them in production until a release is cut. See §1.3.
>
> **Historical context:** [`docs/seo-audit.md`](seo-audit.md) is the historical pre-change baseline audit and no longer describes the current site.

> **Authorization rule:** Nothing in the "External / access-dependent actions" sections may be executed without explicit owner authorization. Do not edit external profiles, submit sitemaps, change DNS/registrar settings, change CDN/WAF rules, request indexing, or modify third-party accounts as part of a code change. No secrets, passwords, recovery codes, or verification tokens should be committed to this repository.

---

## 1. Code work (repository scope) vs. external work

### 1.1 Code-side batch (issues #4, #5, #6)

The technical SEO changes below were implemented and released in v0.2.4 (deployed at `https://notedwin.dev`). This document remains the owner checklist for external actions.

| Issue | Code-side scope | Status | Post-deployment verification |
| --- | --- | --- | --- |
| #4 | Audit of current SEO, routing, metadata, and deployment behavior | **Completed** - historical baseline recorded in [`docs/seo-audit.md`](seo-audit.md) | Historical document; current live checks recorded in §1.2 and §6. |
| #5 | Edwin Ng / NotEdwin identity copy and official profile directory (visible directory kept separate from `sameAs`) | **Completed and released in v0.2.4** | Verified read-only on 2026-12-17: homepage shows "known online as NotEdwin" copy and the "Find Me Online" directory with public profiles; Reddit is not shown publicly. See §1.2. |
| #6 | Canonical metadata, Open Graph/Twitter cards, sitemap, robots, and JSON-LD `Person` structured data | **Completed and released in v0.2.4** | Verified read-only on 2026-12-17: live `robots.txt`, `sitemap.xml`, canonicals, OG/Twitter tags, social image URLs, and a single Person JSON-LD entity are present. See §1.2 and §6. |

The repository-side work from issues #4, #5, and #6 is complete and released in v0.2.4. Remaining items in this document are owner-authorized external actions or optional external validations.

### 1.2 Post-deployment code verification (historical snapshot: checked read-only on 2026-12-17 against live v0.2.4)

These checks were run read-only on the live deployment at v0.2.4. They are a point-in-time snapshot and must be re-run after the next release (which adds `/projects/aimis`, the new OG images, `/projects` structured data, and the Wave 2/3 fixes). Unchecked items remain unverified or require owner access/external tools.

- [x] `https://notedwin.dev/robots.txt` returns `200` (`text/plain`) with `User-Agent: *`, `Allow: /`, `Host: https://notedwin.dev`, and `Sitemap: https://notedwin.dev/sitemap.xml`; no `Disallow: /` and no staging `noindex`. Response header `x-matched-path: /robots.txt` shows the app route is served (the earlier Cloudflare-only comment block is gone). Whether Cloudflare could override future edge behavior still needs owner dashboard confirmation (§3.1).
- [x] `https://notedwin.dev/sitemap.xml` returns `200` (`application/xml`) and at v0.2.4 lists only canonical public `https://notedwin.dev/...` URLs: `/`, `/projects`, `/projects/zenfinance`, `/projects/sudu-ai`, and `/projects/miss-valentina`. No legacy `notedwin.codes`, staging, or API routes. (`/projects/aimis` is on unreleased `staging` and not in this production snapshot.)
- [x] Homepage and public routes return `200` and have unique `<title>`, meta description, absolute self-referencing `<link rel="canonical">`, Open Graph/Twitter tags, and valid social image URLs:
  - `/` - title `Edwin Ng (NotEdwin) - Full-Stack Web Developer`, canonical `https://notedwin.dev`, `og:image` `https://notedwin.dev/images/profile.jpg`
  - `/projects` - `Projects & Case Studies | Edwin Ng (NotEdwin)`, canonical `https://notedwin.dev/projects`
  - `/projects/zenfinance` - canonical `https://notedwin.dev/projects/zenfinance`
  - `/projects/sudu-ai` - canonical `https://notedwin.dev/projects/sudu-ai`
  - `/projects/miss-valentina` - canonical `https://notedwin.dev/projects/miss-valentina`
  - No `noindex` meta tag was observed on these routes.
- [x] Important identity/profile text is present in the server-rendered HTML (`NotEdwin` appears in the homepage HTML; the profile directory is server-rendered), not only after client-side interaction.
- [ ] Validate live JSON-LD with Schema Markup Validator and Google Rich Results Test (external tools, not run in this refresh). Local check on 2026-12-17: exactly one `application/ld+json` block, valid JSON, `@type: Person`, `@id: https://notedwin.dev/#person`, and 9 `sameAs` URLs. Confirm the same with external validators; `Person` markup may not qualify for a rich result.
- [x] The visible profile directory links only the intended public profiles (GitHub, LinkedIn, Fiverr, three YouTube channels, Instagram). Reddit is absent from visible links and from page HTML outside the JSON-LD payload (`sameAs` only); inactive X is also not shown visibly.
- [x] A default-user-agent request and a curl request with a spoofed `OAI-SearchBot/1.0` user agent to `/` both returned `200`. A spoofed request is not proof that Cloudflare/WAF allowlists the real `OAI-SearchBot`; confirm via infrastructure logs/dashboard (§3.2).
- [x] `https://www.notedwin.dev/` returns `308` redirecting to `https://notedwin.dev/`.
- [ ] Contact-form end-to-end test was not run (SMTP/Turnstile secrets were not read or used); this is unrelated to the SEO checks.

### 1.3 Unreleased staging / Wave 2 + Wave 3 batch (not in production)

These code-side items are part of the unreleased Wave 2/3 batch merged to `staging` and pending the next release. They are **not** part of production v0.2.4.

| Item | Code-side state | Production state | Follow-up after release |
| --- | --- | --- | --- |
| AIMIS case study (`/projects/aimis`) | Added to `lib/case-studies.ts`, `lib/featured-projects.ts`, case study route, and sitemap generator on `staging` | **Not live** (v0.2.4 does not include it) | Re-check `/projects/aimis` and `/sitemap.xml` (§1.2, §6) after the next release |
| Dynamic Open Graph images | `app/opengraph-image.tsx` (homepage), `app/projects/opengraph-image.tsx` (1200x630 `/projects` card), and `app/projects/[slug]/opengraph-image.tsx` (case studies) are all present on `staging` (including PR #55) | **Not live** (production still uses the v0.2.4 metadata images) | Verify rendered OG/Twitter image URLs for `/`, `/projects`, and all case studies return `200` after the next release |
| `/projects` metadata and structured data | Dynamic description from all four case studies (including AIMIS), self-referencing canonical, `CollectionPage` (`ItemList`/`Article`) and `BreadcrumbList` JSON-LD, and a 1200x630 OG/Twitter card are implemented on `staging` (`app/projects/page.tsx`, `app/projects/opengraph-image.tsx`; PR #55) | **Not live** (production v0.2.4 has the older `/projects` metadata) | Validate metadata, JSON-LD, and the OG card after release |
| Web app manifest and icons | `app/manifest.ts`, `public/icons/` (192/512 standard and maskable PNGs), `public/favicon.ico`, and `viewport.themeColor` are on `staging` | **Not live** | Confirm `/manifest.webmanifest`, icon URLs, and theme color after release |
| Robots `/api/` disallow | `app/robots.ts` adds `Disallow: /api/` while keeping `Allow: /` and the sitemap on `staging` | **Not live** (v0.2.4 `robots.txt` has no `Disallow` line) | Confirm the live `robots.txt` includes `/api/` disallow after release |
| Server-rendered homepage | `app/page.tsx` is a Server Component with `components/home-shell.tsx` as the home shell client island and `components/contact.tsx` as the form client island; sections render in the initial HTML without reveal gating on `staging` | **Not live** | Confirm initial HTML contains the sections and no opacity/reveal gating after release |
| Canonical SuDu.AI link | Case study link and source use `https://www.sudu.ai` instead of the redirecting bare domain on `staging` | **Not live** (v0.2.4 still links the bare URL) | Confirm the live SuDu.AI link points to `https://www.sudu.ai` |
| Test and quality tooling | `tests/unit/` (including contact actions/screening, email verification, SEO, and smoke tests), `vitest.config.mts`, CI test step, `scripts/smoke-prod.mjs` (with `--allow-missing` sitemap handling), and `.github/workflows/prod-smoke.yml` are on `staging` | Not a deployed page/feature; production v0.2.4 is unchanged | Run local/CI tests after merge; run the strict smoke script after release |
| Contact submission security hardening (Wave 3, PR #58) | On `staging`: zero-cost local checks (config, honeypot, missing token, field/length/control-character/email syntax, local heuristic spam) before external calls; per-IP attempt accounting; Turnstile before MX/QuickEmailVerification/Gemini/SMTP and before consuming the Gemini daily budget; global verified quota counted only after Turnstile success; trusted-IP resolution precedence; metadata-only safe error logging; transient QuickEmailVerification failures fail open | **Not live** (production v0.2.4 runs the older contact ordering/logging) | After release, the owner can run an end-to-end contact form check with real SMTP/Turnstile secrets; do not claim it passed in this docs change |
| Case study UX and smoke fixes (Wave 3, PR #59) | On `staging`: deferred mobile contents scroll/focus with hardened focus trap, inert background and scroll lock; reduced-motion contact field scrolling; single case-study scroll-padding offset; sources included in case-study ToC; `--allow-missing` stops requiring that route in the sitemap while still rejecting stale/unknown URLs, with unit tests | **Not live** | Re-check case study mobile navigation and run the strict smoke script after the next release |
| Documentation and quality-gate refresh | README, AGENTS, CONTRIBUTING, PR template, environment docs, and SEO docs updated for Wave 2 and Wave 3 | Not released | Keep owner actions pending; fold verification results into §1.2/§6 after release |

---

## 2. Google Search Console (owner access required)

GSC property verification and data access require the owner's Google account. Do not claim any GSC check passed until the owner performs it or provides screenshot/export evidence. None of the items in this section have been performed.

### 2.1 Property setup

- [ ] Confirm ownership/access model: use a **Domain property** for `notedwin.dev` (DNS verification) if DNS access is available; a **URL-prefix** property (`https://notedwin.dev/`) is an acceptable fallback if only HTML/file verification or a Google account with existing access is available.
- [ ] Add the property in Google Search Console under the owner's account (or a delegated owner/full user account, avoiding shared logins).
- [ ] Complete verification using the method appropriate to the property type. Do not remove existing verification records/tokens until the property is verified and the owner confirms.
- [ ] Note the verification method, date, and account owner in the measurement log below (do **not** record secrets or full verification tokens).
- [ ] Confirm there is no conflicting property for `www.notedwin.dev` or `notedwin.codes`; canonical domain is `https://notedwin.dev/`.

### 2.2 URL Inspection

Now that v0.2.4 is deployed, and only once the owner authorizes GSC actions:

- [ ] Inspect the homepage `https://notedwin.dev/` via URL Inspection. Confirm "URL is on Google" or request indexing if not indexed; record the reported canonical URL, crawl date, and any coverage issue.
- [ ] Inspect `/projects`.
- [ ] Inspect each public case-study route (`/projects/zenfinance`, `/projects/sudu-ai`, `/projects/miss-valentina`), `/sitemap.xml`, `/robots.txt` where appropriate.
- [ ] **After the next release only:** inspect `/projects/aimis` (currently on `staging`, not in production v0.2.4) and confirm it appears in the production sitemap. Do not inspect or submit it while production remains v0.2.4.
- [ ] Use "Test live URL" to confirm Googlebot can fetch the rendered content and sees the expected canonical and indexable status.
- [ ] Do not use "Request indexing" repeatedly for the same URL; use it once for genuinely new/changed canonical pages and record the date.
- [ ] Note any "Crawled - currently not indexed", "Discovered - currently not indexed", duplicate/canonical mismatch, or blocked-by-robots issues as follow-up items rather than assuming success.

### 2.3 Sitemap submission

- [ ] Confirm `https://notedwin.dev/sitemap.xml` is valid XML, returns `200`, and contains only canonical `https://notedwin.dev` URLs. (Live check on 2026-12-17 confirmed 5 URLs for v0.2.4: `/`, `/projects`, and three case studies; re-confirm immediately before submission.)
- [ ] **After the next release:** re-check the sitemap and expect `/projects/aimis` to be included (6 URLs total: `/`, `/projects`, and four case studies) along with current last-modified dates. Until that release, production correctly lists only the v0.2.4 URLs.
- [ ] In GSC -> Sitemaps, submit `https://notedwin.dev/sitemap.xml` (or `sitemap.xml` under the property). Record submission date and reported status.
- [ ] Wait for processing; check "Pages" and "Sitemaps" reports after a few days and record discovered/indexed counts.
- [ ] Do not submit a sitemap that returns an error or includes non-canonical/legacy-domain URLs.

### 2.4 Monitoring and baseline measurements

Search Console performance should be the primary source of truth rather than occasional `site:` searches (which are incomplete and personalised).

- [ ] Capture a **before-deployment or earliest-available baseline** once GSC access is verified. If the property is new and has no history, record "no historical GSC data available - baseline begins on verification date" and note the latency (GSC often needs days to accumulate data).
- [ ] Capture Performance -> Results by **query** and by **page**:
  - impressions, clicks, CTR, average position;
  - top queries and top pages;
  - country/device filters if relevant;
  - date range and timezone.
- [ ] Capture Indexing -> Pages: indexed count, not-indexed reasons, and sitemap-discovered count.
- [ ] Capture Links -> Top linking sites (referring links) and top linked pages; export if available.
- [ ] Capture a Core Web Vitals / Page indexing snapshot if GSC has enough data; otherwise mark as "insufficient data".
- [ ] Schedule follow-up captures at approximately **24-72 hours, 1 week, 2 weeks, 4 weeks, and 8 weeks** after enabling GSC (and/or after deployment). SEO changes take time to be recrawled and reflected; short-term fluctuations are normal.
- [ ] Compare follow-ups against the baseline: indexed canonical pages, impressions/clicks/CTR for "Edwin Ng", "NotEdwin", and project-related queries, and correctness of the displayed site name/sitelinks/profile links.

#### Baseline and follow-up measurement log template

Record one row per capture. Keep exports/screenshots in the owner's private storage, not in this public repository if they contain sensitive data.

| Capture | Date (UTC) | Property | Trigger / release | Indexed pages | Sitemap discovered / submitted | Impressions | Clicks | CTR | Avg. position | Top queries (summary) | Top pages (summary) | Referring domains/pages (summary) | Notes / blocking issues |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Baseline (pre-GSC) | _not yet captured_ | `notedwin.dev` | v0.2.4 deployed; GSC not verified | _blocked - GSC not verified_ | _blocked_ | _blocked_ | _blocked_ | _blocked_ | _blocked_ | _blocked_ | _blocked_ | _blocked_ | Awaiting owner GSC access |
| Baseline (earliest available) | _TBD_ | `notedwin.dev` | First GSC capture after verification | _TBD_ | _TBD_ | _TBD_ | _TBD_ | _TBD_ | _TBD_ | _TBD_ | _TBD_ | _TBD_ | |
| Follow-up 1 | _TBD_ | `notedwin.dev` | 24-72h after GSC baseline | _TBD_ | _TBD_ | _TBD_ | _TBD_ | _TBD_ | _TBD_ | _TBD_ | _TBD_ | _TBD_ | |
| Follow-up 2 | _TBD_ | `notedwin.dev` | 1 week after baseline | _TBD_ | _TBD_ | _TBD_ | _TBD_ | _TBD_ | _TBD_ | _TBD_ | _TBD_ | _TBD_ | |
| Follow-up 3 | _TBD_ | `notedwin.dev` | 4 weeks after baseline | _TBD_ | _TBD_ | _TBD_ | _TBD_ | _TBD_ | _TBD_ | _TBD_ | _TBD_ | _TBD_ | |
| Follow-up 4 | _TBD_ | `notedwin.dev` | 8 weeks after baseline | _TBD_ | _TBD_ | _TBD_ | _TBD_ | _TBD_ | _TBD_ | _TBD_ | _TBD_ | _TBD_ | |

#### Documented baseline vs. assumptions

Distinguish measured facts from assumptions in every report:

| Item | Type | Detail |
| --- | --- | --- |
| GSC performance baseline (impressions, clicks, CTR, queries, referring links, indexing) | **Not yet measured** | No GSC access was used while preparing or refreshing this checklist. Treat all GSC fields as **blocked/pending owner access** until populated from actual GSC exports. |
| Bing Webmaster Tools baseline | **Not yet measured** | Optional; no Bing account access assumed. |
| Live homepage, projects, and case-study availability | **Measured** on 2026-12-17 (§6) | `https://notedwin.dev/` returned `200`; `/projects` and `/projects/zenfinance`, `/projects/sudu-ai`, `/projects/miss-valentina` returned `200`. |
| Live `robots.txt` | **Measured** on 2026-12-17 (§6) | Returned `200` with `User-Agent: *`, `Allow: /`, `Host`, and `Sitemap: https://notedwin.dev/sitemap.xml`, served by the app route (`x-matched-path: /robots.txt`). Pre-deployment Cloudflare comment block no longer present. |
| Live `sitemap.xml` | **Measured** on 2026-12-17 (§6) | Returned `200` XML listing 5 canonical `https://notedwin.dev/...` URLs. |
| Live metadata and JSON-LD | **Measured** on 2026-12-17 (§6) | Canonical, Open Graph/Twitter tags, and a single Person JSON-LD block (`@id: https://notedwin.dev/#person`) present on homepage; unique titles/canonicals on `/projects` and case studies. External schema validators not run. |
| Unreleased Wave 2/3 additions (AIMIS case study, dynamic OG cards including `/projects`, PWA manifest/icons, `/projects` structured data, server-rendered homepage, canonical SuDu.AI link, test/smoke tooling, contact submission ordering/logging hardening, case study mobile UX/smoke fixes) | **Not released** | Merged to `staging`; production `main` remains v0.2.4. Do not claim them live until release, then re-run §1.2 and §6. |
| OAI-SearchBot access | **Not fully verified** | A spoofed `OAI-SearchBot/1.0` request returned `200` on 2026-12-17; this does not prove Cloudflare/WAF/bot-management allows the real crawler. Verify via server/CDN logs or firewall analytics where available. |
| Owner control of `notedwin.codes`, Top.gg listing, and each social account | **Assumption - must be confirmed** | Do not assume owner control or access. No DNS, registrar, account, or profile changes were made. |
| Indexing/ranking outcomes | **Not guaranteed** | No ranking, citation, or ChatGPT recommendation outcome can be guaranteed. |

### 2.5 Bing Webmaster Tools (optional, independent diagnostics)

- [ ] If the owner wants additional diagnostics, verify `https://notedwin.dev/` in Bing Webmaster Tools (import from GSC or use the supported verification method).
- [ ] Submit `https://notedwin.dev/sitemap.xml` (now live and validated) after verification.
- [ ] Record indexed page count, top queries, and crawl errors as a secondary reference. Treat Bing data as independent diagnostics, not as a substitute for GSC.

---

## 3. Deployed `robots.txt`, CDN/WAF, and AI crawler decisions

### 3.1 `robots.txt` and edge behavior

- [x] After deployment, fetch `https://notedwin.dev/robots.txt` directly and confirm the full body (not only headers). Verified 2026-12-17: `User-Agent: *`, `Allow: /`, `Host: https://notedwin.dev`, `Sitemap: https://notedwin.dev/sitemap.xml`.
- [x] Confirm `Sitemap: https://notedwin.dev/sitemap.xml` is present, public routes are crawlable, and no `noindex` header/meta is sent in production for checked public routes. Verified 2026-12-17 for `/`, `/projects`, and the three case-study routes.
- [ ] Investigate in the Cloudflare dashboard whether a Cloudflare-managed robots.txt or content-signals feature could override or merge with the app-generated file (`x-matched-path: /robots.txt` on 2026-12-17 suggests the app response is currently served; the pre-deployment Cloudflare comment block is gone). **Do not change CDN/WAF settings without explicit owner authorization.**
- [x] Check response headers on `/robots.txt`, `/sitemap.xml`, homepage, and public routes for unexpected `X-Robots-Tag: noindex`, auth challenges, or cache behavior that blocks crawlers. Observed 2026-12-17: no unexpected `noindex` or auth challenges on checked public routes (`x-matched-path` matched the expected route).

### 3.2 AI crawler decisions (keep separate)

`OAI-SearchBot` (search index eligibility / ChatGPT Search discovery) and `GPTBot` (potential model-training crawl) are **separate decisions**. Allowing or blocking one does not require the same choice for the other. No AI crawler policy decision has been made or applied.

- [ ] Confirm the owner's preference for **`OAI-SearchBot`** before any change. If the owner wants ChatGPT Search discovery, verify it can fetch intended public pages (homepage, `/projects`, case-study pages, `robots.txt`, `sitemap.xml`).
- [ ] Verify `OAI-SearchBot` access through actual infrastructure evidence where possible: Cloudflare firewall/analytics events, Vercel/edge logs, or owner-side GSC/Cloudflare dashboard. A curl request with a spoofed user agent (returned `200` on 2026-12-17) is only a lightweight smoke test and can be misleading.
- [ ] If `OAI-SearchBot` is challenged or blocked by a managed bot rule, document the exact rule/behavior and propose the minimal allowlist change for owner approval. Do not disable protections globally.
- [ ] Confirm the owner's separate preference for **`GPTBot`** (training crawl). Do not enable, allow, or block `GPTBot` based on the `OAI-SearchBot` decision or on the presence of Cloudflare content-signals comments; follow the owner's explicit choice.
- [ ] If Cloudflare content-signals (`search`, `ai-input`, `ai-train`) or other edge content policies are configured, review them with the owner and note how they align (or conflict) with the chosen crawler policy. Changing content signals requires owner authorization.
- [ ] Document the final decisions and date in the measurement log; do not claim a crawler is allowed/blocked without checking actual rules and infrastructure behavior.

---

## 4. External profile cross-linking (owner-authorized manual actions)

All items below are external-account edits unless noted. Only complete them if the owner explicitly authorizes the edit and controls the account. Match each link to the audience/purpose of the profile; avoid cross-linking every profile from everywhere. None of these external edits have been performed.

### 4.1 GitHub

- [ ] **Profile README** (`github.com/notedwin-dev/notedwin-dev`, public): already has `# Hi there, I'm [Edwin](https://notedwin.dev)` and a Connect section. Review adding a clear, natural website/portfolio link (for example a Website badge or `Portfolio: https://notedwin.dev`) alongside the existing professional links, keeping the existing audience/tone. The GitHub profile "Website" field is already set to `https://notedwin.dev`.
- [ ] Optional cleanup check: review existing social badges/links in the profile README for accuracy and placeholders (for example verify any template-derived links actually belong to the owner before changing them). Do not alter music/artist links as part of the SEO checklist without owner approval.
- [x] **`edwin-portfolio` repository README**: repository documentation links the live site (`https://notedwin.dev`), `CONTRIBUTING.md`, `AGENTS.md`, and `SECURITY.md`. No external-account edit is needed for this item.
- [ ] **Relevant public project READMEs** - add a genuine, brief author/portfolio link where it is useful and not spammy:
  - [ ] `language-learning-ai-companion`: the README currently contains placeholder clone/issue commands using `your-username`:
    - `git clone https://github.com/your-username/language-learning-ai-companion.git`
    - `https://github.com/your-username/language-learning-ai-companion/issues`
    Replace with the real repository owner (`notedwin-dev`) and optionally add a short author line linking to `https://notedwin.dev`. Do not edit the repository from this checklist; this requires owner-authorized changes in that repo.
  - [ ] Other public, relevant project READMEs (for example `ai-mock-interview`, `talecraft-ai`, `apmod`, `onspot-music`, `miss-valentina-dashboard`) - add a concise author/portfolio link only where it genuinely helps readers. Skip forks/tutorials/unrelated repos (`models.dev`, `html-css`, `jsm_gta_vi_landing`, etc.) where a portfolio link would be noise.
- [ ] Do not add links to private repositories or expose personal details.

### 4.2 LinkedIn

- [ ] Update the Contact info -> Website field to `https://notedwin.dev/` (or add it if missing) if the owner approves.
- [ ] Add a Featured link to the portfolio or a relevant case study **if** the link preview renders well and the owner approves. Confirm the URL is canonical and not a legacy domain.
- [ ] Keep the public profile URL as `https://www.linkedin.com/in/edwin-ng2404`; avoid creating duplicate profiles.

### 4.3 Fiverr

- [ ] Update the Fiverr profile description/links to include `https://notedwin.dev/` only where permitted by current Fiverr policies (Fiverr restricts off-platform contact/redirect behaviour in some contexts). Review Fiverr's current rules before editing; do not use workarounds or bypass platform policies.
- [ ] Ensure the profile/gig descriptions match facts already published on the portfolio (no unsupported metrics or claims). Keep the existing profile URL `https://www.fiverr.com/edwin_2004`.

### 4.4 YouTube channels (match each channel's purpose)

Use the About section / channel links where platform eligibility allows (link eligibility may depend on channel verification/standing). Each channel's description and links should reflect its own audience rather than duplicating every link.

- [ ] **NotEdwinDev** (`https://www.youtube.com/@NotEdwinDev`) - developer/content channel: add `https://notedwin.dev/` and optionally the GitHub profile where relevant to development content.
- [ ] **EdwinCreatives** (`https://www.youtube.com/@EdwinCreatives`) - creative channel: add a suitable portfolio link only if it fits the channel's purpose (for example a portfolio/creative-work link); do not force developer-only links if the audience is different.
- [ ] **NotEdwinOfficial** (`https://www.youtube.com/@NotEdwinOfficial`) - music/artist channel: link only where natural for the artist audience (for example an official links hub if one exists). Do not clutter with unrelated developer links; cross-link channels only where useful.
- [ ] Keep `https://notedwin.dev/` as the canonical website wherever a website link is shown. Check that YouTube's link display matches the purpose of each channel.

### 4.5 Other profiles (only if owner-approved)

- [ ] Instagram (`https://www.instagram.com/edwin.nggggggggg/`): add `https://notedwin.dev/` to the bio link if the owner wants and it fits the profile.
- [ ] X/Twitter (`https://twitter.com/_Edwin_Ng_`, owner-confirmed inactive) and Reddit (`https://www.reddit.com/user/NotEdwinMusic/`, owner-confirmed **not** for public display): do not publicly cross-link Reddit; leave inactive X as-is unless the owner requests a change. These may remain referenced in structured data `sameAs` as decided in #5/#6 (Reddit and X are currently in `sameAs` only and are not rendered publicly).

---

## 5. Legacy references and domain migration (only if owner controls them)

Do not assume access or ownership. These items are intentionally gated on explicit owner confirmation. No checks or changes in this section have been performed.

### 5.1 Legacy Top.gg listing and older references

- [ ] Confirm whether the owner still controls the Top.gg account/listing and any other older profiles referencing `notedwin.codes` or retired projects.
- [ ] If controlled, review the listing/profile for accuracy: mark inactive/discontinued services clearly as inactive rather than implying they are live; update website links to `https://notedwin.dev/` where appropriate and allowed.
- [ ] Do not delete or rewrite legacy listings if the owner does not control them; do not attempt to claim/report listings owned by others.
- [ ] Record what was found, what was changed (if authorized), and dates in the measurement log.

### 5.2 `notedwin.codes` migration evaluation

- [ ] Confirm with the owner whether `notedwin.codes` is still controlled and whether a real migration to `notedwin.dev` applies. (During checklist preparation, DNS for `notedwin.codes` did not resolve from the check environment; this is **not** proof of ownership or current registrar status.)
- [ ] If and only if the owner controls `notedwin.codes` and a migration is intended, evaluate:
  - URL-to-URL permanent (`301`) redirects from old `notedwin.codes` URLs to the corresponding `https://notedwin.dev/...` URLs (avoid blanket redirects to the homepage where equivalent pages exist);
  - preserving paths/query behaviour where reasonable and avoiding redirect chains/loops;
  - Google Search Console **Change of Address** tool for the `notedwin.codes` property, after the redirects are live and verified;
  - updating external references that still point to `notedwin.codes`.
- [ ] Do **not** change DNS, registrar settings, nameservers, or redirects as part of this checklist. Any change requires explicit owner authorization and a separate implementation/change window.
- [ ] Until migration is confirmed, do not add new canonical, sitemap, internal, or JSON-LD references to `notedwin.codes`; keep `https://notedwin.dev/` canonical.

---

## 6. Lightweight live checks

### 6.1 Post-v0.2.4 refresh (historical snapshot: read-only, 2026-12-17, live v0.2.4)

Performed read-only against the live v0.2.4 deployment. These are point-in-time observations, not proof of search indexing or crawler allowlisting. They predate the unreleased Wave 2/3 batch (AIMIS case study, new OG cards including `/projects`, PWA icons/manifest, `/projects` structured data, contact security hardening, case study mobile UX/smoke fixes, and other staging changes), which is not covered here and must be verified after the next release.

| Check | Observed result (2026-12-17) | Interpretation |
| --- | --- | --- |
| `GET https://notedwin.dev/` | `200`; title `Edwin Ng (NotEdwin) - Full-Stack Web Developer`; canonical `https://notedwin.dev`; OG/Twitter tags present; `og:image` `https://notedwin.dev/images/profile.jpg`; single Person JSON-LD block parses (`@id: https://notedwin.dev/#person`, 9 `sameAs`). `NotEdwin` copy and "Find Me Online" profile directory present in server-rendered HTML; no Reddit links outside JSON-LD. | Technical SEO/identity work deployed. |
| `GET https://notedwin.dev/projects` and `/projects/zenfinance`, `/projects/sudu-ai`, `/projects/miss-valentina` | All `200`; unique titles; self-referencing canonicals; descriptions, OG/Twitter tags present; no `noindex`. | Public routes live and indexable. |
| `GET https://notedwin.dev/robots.txt` | `200` `text/plain`; body has `User-Agent: *`, `Allow: /`, `Host: https://notedwin.dev`, `Sitemap: https://notedwin.dev/sitemap.xml`; header `x-matched-path: /robots.txt`; no Cloudflare comment block. | App route served; re-check Cloudflare dashboard setting with owner. |
| `GET https://notedwin.dev/sitemap.xml` | `200` `application/xml`; 5 `<loc>` entries: `/`, `/projects`, `/projects/zenfinance`, `/projects/sudu-ai`, `/projects/miss-valentina`; header `x-matched-path: /sitemap.xml`. | Valid canonical sitemap ready for owner submission. |
| `GET https://www.notedwin.dev/` | `308` redirect to `https://notedwin.dev/`. | Canonical host redirect works. |
| `GET https://notedwin.dev/` with curl user agent `OAI-SearchBot/1.0` | `200` | Spoofed-UA smoke test only; does not prove Cloudflare/WAF allows the real `OAI-SearchBot`. Verify via infrastructure logs/dashboard. |
| GSC / Bing Webmaster Tools | Not accessed | Baseline fields remain **blocked/unverified** until the owner verifies properties and provides data. |
| External profile edits, DNS, Cloudflare settings | Not performed | Await explicit owner authorization. |
| Unreleased Wave 2/3 batch (`/projects/aimis`, dynamic OG cards including `/projects`, PWA manifest/icons, `/projects` structured data, `/api/` robots disallow, contact security hardening, case study mobile UX/smoke fixes, etc.) | Not checked in production | Not yet released; production v0.2.4 does not include them. Re-run checks after release. |

### 6.2 Checklist preparation baseline (historical, pre-v0.2.4, 2026-12-16)

Performed read-only from the original checklist worktree environment. Kept for history; superseded by §6.1 where results differ.

| Check | Observed result (checklist prep) | Interpretation |
| --- | --- | --- |
| `GET https://notedwin.dev/` | `200`, final URL `https://notedwin.dev/`; headers show `server: cloudflare`, `x-vercel-cache: HIT` | Site reachable behind Cloudflare + Vercel. |
| `GET https://notedwin.dev/projects` | `200`; `x-matched-path: /projects`, `x-vercel-cache: PRERENDER` | Projects route reachable. |
| `GET https://notedwin.dev/robots.txt` | `200`; body contained only the Cloudflare content-signals comment block (search / ai-input / ai-train definitions), no `User-agent` or `Sitemap` rules; response headers included `x-matched-path: /404`, `X-Next-Error-Status: 404`, `cf-cache-status: REVALIDATED` | Pre-deployment state. The app 404'd the route while edge/Cloudflare supplied the comment block. Now superseded by §6.1. |
| `GET https://notedwin.dev/sitemap.xml` | `404` (`text/html`) | Pre-deployment; now `200` (§6.1). |
| `GET https://notedwin.dev/` with curl user agent `OAI-SearchBot/1.0` | `200` | Only a spoofed-UA smoke test; does not prove Cloudflare/WAF allows the real `OAI-SearchBot`. Verify via infrastructure logs/dashboard. |
| `GET https://notedwin.codes/` | DNS did not resolve from check environment | Do not assume owner control or domain status; no changes made. |
| GitHub profile API | Name `Edwin Ng`; blog field `https://notedwin.dev`; profile README exists and opens with a link to `https://notedwin.dev` | Profile README/website link exists; optional further cross-linking awaits owner authorization. |
| `language-learning-ai-companion` README | Contains `your-username` placeholders in the clone command (`https://github.com/your-username/language-learning-ai-companion.git`) and Issues URL | Needs owner-authorized README fix in that repository; not edited here. |
| GSC / Bing Webmaster Tools | Not accessed | Baseline fields remain **blocked/unverified** until the owner performs verification and provides data. |

---

## 7. Link-quality and content guardrails

- Prefer useful case studies, genuine open-source repositories, and reputable references over low-quality backlinks, paid link schemes, fake directories, fake reviews, or mass-generated thin pages.
- Do not publish unsupported metrics, employer claims, awards, credentials, or guaranteed SEO/ChatGPT ranking claims.
- Keep the canonical domain `https://notedwin.dev/`; avoid creating new references to legacy domains.
- Follow each platform's current terms/policies (LinkedIn, Fiverr, YouTube, Top.gg, GitHub) and do not work around link restrictions.
- Record external changes (what changed, who authorized it, date) and measurement snapshots without committing secrets or private analytics exports to this public repository.

---

## 8. Acceptance criteria traceability

| Acceptance criterion (from #7) | Where addressed |
| --- | --- |
| Clear manual checklist separates completed code work from external actions and access-dependent items | §1, §2-§5, §6 |
| Baseline and follow-up measurements documented | §2.4 (measurement log template and documented baseline vs. assumptions) |
| No external profile, DNS, registrar, Search Console, or deployment changes performed without explicit authorization | Authorization rule at top, §1, §3-§5, §7 |
| Deployed `robots.txt` and `OAI-SearchBot` infrastructure behavior verified | §1.2, §3.1, §3.2, §6: deployed `robots.txt`/`sitemap.xml`/metadata verified live 2026-12-17; real `OAI-SearchBot` allowlisting still requires owner-side infrastructure evidence |
| `OAI-SearchBot` and `GPTBot` decisions kept separate | §3.2 (no policy applied; owner decisions pending) |
| GitHub/README cross-linking and `your-username` placeholder check | §4.1 (portfolio README links updated; placeholder confirmed in `language-learning-ai-companion` README, not edited; profile/project cross-links await owner authorization) |
| LinkedIn/Fiverr/YouTube updates respecting policies | §4.2-§4.4 (owner-authorized actions pending) |
| Legacy Top.gg and older domain references reviewed only if controlled; inactive services labelled accurately | §5.1 (pending owner confirmation) |
| `notedwin.codes` redirect / GSC Change of Address evaluated only if controlled; no DNS/registrar changes | §5.2 (pending owner confirmation) |
| Useful case studies/open-source/reputable references preferred over spam | §7 |
