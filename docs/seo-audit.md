# SEO, Routing, Metadata, and Deployment Audit (Historical Baseline)

> **Historical document - no longer current.** This audit records the state of the repository and live site on 2026-12-17 **before** the SEO, identity, and case-study changes were implemented. It is kept for history, not as a description of the current site. Production (`main`) is currently release `v0.5.0` (release merge `28a50a1fe7bcbc727027a12d43aa7a5d502d54e2`, annotated tag `v0.5.0`, tag object `8c88a1128edf228aa64ec9c6a4cf37f4ea85c862`), which adds the SuDu.AI sidebar prototype recording to the minimalist light UI overhaul and real project media released in `v0.4.0`: Schibsted Grotesk, light tokens, shared `SiteHeader`/`SiteFooter`, server-rendered homepage sections, redesigned `/projects` and case studies, Quiet Frame project media, light error/404 pages, and light-restyled Open Graph cards. `v0.5.0` was verified in production on 2026-12-22 against Vercel production deployment `8749628711` at SHA `28a50a1fe7bcbc727027a12d43aa7a5d502d54e2` (strict smoke 78 passed / 0 failed / 0 skipped; supplemental 105 passed / 0 failed; production audit 0 vulnerabilities); `v0.4.0` was verified on 2026-12-22 against deployment `8748545279` at SHA `be7aa9a6fb24b22609a5845176c7e6e02c8f4695`, and releases `v0.3.1`/`v0.3.0` remain part of its history. Production status and checks are tracked in [`docs/seo-manual-checklist.md`](seo-manual-checklist.md), and to determine the exact live version/tag, identify the active Vercel production deployment's commit SHA first, then read the version in `package.json` and the git tags at that commit (a later patch may supersede `v0.5.0`). Old component and layout names below (such as the baseline homepage shell/navigation references) describe only the pre-change baseline and are no longer in the current tree. Do not treat findings below as open work unless the checklist still lists them.

Date: 2026-12-17
Branch: `feature/seo-identity` (based on `staging` at `25a2047`)
Issues: #4 (audit), parent #2

This audit records the baseline before any SEO or identity changes. It was produced from the repository in this worktree and read-only checks of the live site. No external dashboards, DNS, or third-party accounts were accessed.

## Framework and tooling (at baseline)

- Next.js `15.2.8` (App Router), React `19.1.0`, TypeScript `5.8.3`, Tailwind CSS `3.4.17`, shadcn/ui components. At the time this historical note was written the released version was v0.2.4 on Next.js `15.5.31` with updated dependencies; the production feature set was later introduced in release v0.3.0, production is currently v0.5.0; the UI overhaul was released in v0.4.0 and verified in production on 2026-12-22, and v0.5.0 added the SuDu.AI sidebar prototype recording (verified in production on 2026-12-22). To determine the exact live version/tag, identify the active Vercel production deployment's commit SHA first, then read `package.json` and the git tags at that commit.
- Scripts at baseline: `dev`, `build`, `start`, `lint` (`next lint`). There was no test script and no test files at baseline. Later work added `typecheck` and zero-warning `lint`, and the Wave 2 batch (released in v0.3.0) added a Vitest `test` script. (Historical baseline, not current tooling; v0.2.4 predated the test tooling.)
- At baseline, `next.config.mjs` set `eslint.ignoreDuringBuilds` and `typescript.ignoreBuildErrors` to `true`; quality checks therefore relied on running `typecheck`, `lint`, and `build` explicitly. Those ignores were removed in later staging work (Wave 1), and releases now enforce ESLint and TypeScript during `next build` with zero-warning lint. Image remote patterns cover project-related external hosts.
- Deployment target is not declared in the repo. Live response headers show Vercel (`x-vercel-cache`, `x-vercel-id`) behind Cloudflare (`server: cloudflare`, `cf-cache-status`, `cf-ray`). DNS and platform configuration are outside the repository.

## Routes and files at baseline

| Route / file | State at baseline |
| --- | --- |
| `/` (`app/page.tsx`) | Client component composing Hero, About, Skills, Experience, Recommendations, Education, Projects, Contact, Sidebar, Navigation, Footer. Next still server-renders the HTML. |
| `/projects` (`app/projects/page.tsx`) | Client component listing GitHub repositories via `/api/github/repos`; no route-specific metadata file. |
| `/api/github/repos` | API route used by `/projects`. |
| `/api/opengraph` | API route that scrapes `og:image` from project demo URLs. |
| `/projects/sudu-ai`, `/projects/miss-valentina` | Not present at baseline (case-study routes were planned in parallel). |
| `app/sitemap.ts`, `app/robots.ts`, `app/robots.txt` | Absent at baseline. |
| `public/` | `images/profile.jpg` (800x800), `images/logo.png` (1080x1080), `images/icon.ico`, `Edwin-Ng-Resume.pdf`, two recommendation photos. No dedicated 1200x630 social card image. |

## Metadata and structured data at baseline

- Only `app/layout.tsx` exports metadata: title `"Edwin Ng - Full Stack Developer"`, description, keywords, `applicationName`, `authors` (`https://notedwin.dev`), `creator`, `generator`, and favicon.
- No `metadataBase`, no canonical `alternates`, no Open Graph fields, no Twitter card fields.
- No JSON-LD or other structured data anywhere in the repository or rendered homepage.
- No `noindex`/`robots` meta tags, no `robots.txt` or `sitemap` files in the repository, and no redirect configuration in `next.config.mjs`.
- `/projects` inherits the homepage title and description, so titles/descriptions are duplicated.
- `README.md` at baseline contained stale details (Next.js version mismatch, placeholder contact email, non-`www` LinkedIn URL); these were addressed in later documentation and code changes.
- No occurrences of `notedwin.codes` exist in the repository.

## Identity and social links at baseline

- Visible copy presents "Edwin Ng" and "Full-Stack Web Developer" / "Full Stack Developer" with a self-taught full-stack narrative. The alias "NotEdwin" does not appear in visible page text; the only near-match is the email/domain `notedwin.dev`.
- No visible official-profile directory and no YouTube, Instagram, Fiverr, X, or Reddit links anywhere in the UI.
- Social links present at baseline:
  - `components/hero.tsx`: icon-only buttons using `onClick={() => window.open(...)}` for GitHub and LinkedIn (plus a Mail scroll button). Buttons have no accessible names; the LinkedIn URL is `https://linkedin.com/in/edwin-ng2404` (missing `www`).
  - `components/footer.tsx`: GitHub, LinkedIn, and Mail icon buttons are inert: no `href`, no `onClick`, no accessible labels.
  - `components/contact.tsx`: GitHub and LinkedIn icon anchors work and have `rel="noopener noreferrer"` but no accessible names; LinkedIn uses the non-`www` URL.
  - `components/recommendations.tsx` and `app/projects/page.tsx`: external links/buttons open new tabs with text labels; profile links are unrelated to the owner's directory.
- No shared profile/site URL data module exists; URLs are hard-coded in multiple components.
- `components/sidebar.tsx` and `components/navigation.tsx` icon-only controls and footer Quick Links target existing section IDs on `/`. No profile URLs involved.

## Live site checks at baseline (read-only, 2026-12-16 UTC)

| Check | Result at baseline |
| --- | --- |
| `https://notedwin.dev/` | `200`, final URL `https://notedwin.dev/`, prerendered HTML (`x-nextjs-prerender: 1`). |
| `https://www.notedwin.dev/` | `308` redirect (host-level behavior). |
| `https://notedwin.dev/robots.txt` | `200 text/plain`; served by Cloudflare as a content-signals comment block (1248 bytes). No crawl directives or `Sitemap:` line in the retrieved content. |
| `https://notedwin.dev/sitemap.xml` | `404`. |
| `https://notedwin.dev/projects` | `200`; `<title>` and description identical to homepage; no canonical/OG/Twitter/JSON-LD. |
| `https://notedwin.dev/projects/sudu-ai` | `404` at baseline (not yet implemented). |
| `https://notedwin.dev/projects/miss-valentina` | `404` at baseline (not yet implemented). |
| Homepage `<head>` | Has title, description, application-name, author, generator, keywords, creator, icon. Missing canonical, `og:*`, `twitter:*`, `application/ld+json`. |
| `https://notedwin.codes/` | DNS did not resolve; no legacy references in repo or live homepage HTML. |
| Rendered homepage HTML | Contains visible "Edwin Ng" text server-rendered; does not contain "NotEdwin", "instagram", or "youtube". |

## Findings summary at baseline

### Already working / preserve

- Preferred host `https://notedwin.dev/` is live over HTTPS.
- Root metadata provides a title, description, author, creator, and favicon; build is static/prerender-friendly.
- Public pages are indexable: no `noindex`, no staging `Disallow`.
- Client components are still server-rendered by Next, so visible copy is present in initial HTML.
- Contact and footer email use `hi@notedwin.dev`; resume PDF and images are hosted locally.
- `profile.jpg` is a real, locally hosted 800x800 image that can serve as a valid absolute social-card image without new assets.

### Missing at baseline

- `metadataBase` and consistent absolute self-referencing canonicals (`/`, `/projects`, future case studies).
- Unique `/projects` metadata (currently duplicates the homepage).
- Open Graph and Twitter card metadata and absolute image URLs.
- Repository-managed `sitemap` and `robots` routes (current `robots.txt` is Cloudflare-managed with no sitemap declaration).
- Single Person JSON-LD entity linking Edwin Ng / NotEdwin to confirmed profiles.
- Visible "known online as NotEdwin" copy and an accessible official-profiles directory grouped by professional, YouTube, and Instagram.
- Centralized profile/site URL data.

### Broken / inconsistent in UI at baseline

- Footer social icon buttons do nothing (inert).
- Hero social icon buttons lack accessible names and open via JS `window.open` without `rel="noopener noreferrer"`; LinkedIn URL omits `www`.
- Contact icon-only social anchors have no accessible names; LinkedIn URL omits `www`.
- README LinkedIn URL omits `www` and README states Next.js 14 while `package.json` uses Next.js 15.2.8.

## Planned changes (historical plan, smallest safe set)

The table below was the planned change set for the SEO/identity batch. It has since been implemented and released in v0.2.4 (carried forward in v0.3.0); it is retained only to explain the original scope.

| File | Planned change |
| --- | --- |
| `docs/seo-audit.md` | This baseline audit. |
| `lib/site.ts` | Central site constants (canonical origin, Person `@id`, default social image) and profile registry with visibility/sameAs flags and a Person JSON-LD builder. Reddit and inactive X are in `sameAs` only; Reddit is never rendered publicly. |
| `app/layout.tsx` | Add `metadataBase`, canonical `/`, Open Graph/Twitter metadata, and one server-rendered Person JSON-LD script. Preserve existing metadata fields and preload links. |
| `app/projects/layout.tsx` | Route-level metadata for `/projects` (title, description, canonical, OG/Twitter) without editing the client page being rebuilt in parallel. |
| `app/sitemap.ts` | Canonical URLs for `/`, `/projects`, `/projects/sudu-ai`, `/projects/miss-valentina` (case-study entries ready for the integrated release). |
| `app/robots.ts` | Allow public crawling and declare `https://notedwin.dev/sitemap.xml`; no noindex/disallow. |
| `components/official-profiles.tsx` | Visible, accessible "Find me online" section driven by `lib/site.ts` (professional: GitHub, LinkedIn, Fiverr; YouTube: NotEdwinOfficial, NotEdwinDev, EdwinCreatives; Instagram). Text labels, new-tab `rel`, accessible names. |
| `components/hero.tsx`, `components/about.tsx`, `components/footer.tsx`, `components/contact.tsx`, `app/page.tsx` | Natural "Edwin Ng, known online as NotEdwin" copy; fix inert/broken social buttons with centralized URLs, accessible names, and safe external-link behavior; add profiles section to homepage. |
| `README.md` | Fix stale LinkedIn URL/Next.js version note if touched (minor consistency only). |

No new dependencies were planned. No deployment, DNS, Cloudflare, or external-account changes were planned.

## External-access blockers and post-deployment validation (at baseline)

The following could not be completed from the repository at baseline and remained unverified until deployment or account access:

- Google Search Console / Bing Webmaster Tools verification, sitemap submission, and index coverage or brand-query monitoring.
- Schema Markup Validator and Google Rich Results Test against the deployed URL (Person markup is generally not eligible for a rich result; local JSON-LD parse validation can still be performed).
- Live verification of deployed `<head>` tags, canonicals, OG/Twitter previews, `/sitemap.xml`, `/robots.txt`, HTTP/HTTPS and `www` redirects, and new-tab/link behavior after release.
- Whether Cloudflare's managed `robots.txt` setting overrides or merges with the application's `/robots.ts` output. This needed checking in the Cloudflare dashboard after deployment; no third-party changes were made.
- Availability of `/projects/sudu-ai` and `/projects/miss-valentina` depended on the parallel case-study work landing in the same release; they returned `404` at baseline.
- Search ranking/impression outcomes, which depend on external crawling and indexing.
- Local contact-form end-to-end testing needs SMTP/Turnstile secrets (`.env.local` absent in the audit worktree and secrets were not read); this is unrelated to SEO changes.

Current verification status and remaining owner-access tasks are tracked in [`docs/seo-manual-checklist.md`](seo-manual-checklist.md).
