# Edwin Ng - Portfolio Website

A modern, responsive portfolio website built with Next.js 15, showcasing the work and experience of Edwin Ng (NotEdwin), Full-Stack Web Developer.

Live site: [https://notedwin.dev](https://notedwin.dev)

> **Release status:** Production (`main`, `https://notedwin.dev`) is currently release `v0.5.0` (release merge `28a50a1fe7bcbc727027a12d43aa7a5d502d54e2`, annotated tag `v0.5.0`, version `0.5.0` on `main` and `staging`; Vercel production deployment `8749628711` at SHA `28a50a1fe7bcbc727027a12d43aa7a5d502d54e2` verified on 2026-12-22). It includes the owner-approved, privacy-cleaned SuDu.AI sidebar prototype recording and `ProjectVideo` in the SuDu.AI case study, following previous release `v0.4.0` (release merge `be7aa9a6fb24b22609a5845176c7e6e02c8f4695`, annotated tag `v0.4.0`, tag object `40558261ad0aa82d3989b9cb7aa71c54f1953983`), which delivered the minimalist light UI overhaul and real project media. The Wave 2/3 feature set was introduced in `v0.3.0` and carried through `v0.3.1`, with patch dependency/workflow updates (patched `pnpm-workspace.yaml` overrides for transitive advisories, GitHub Actions version updates at v7, and Dependabot ignoring `lucide-react` major releases). `staging` is synced with `main` via PR #90 (merge `23ebefb14a346571ad8443e78855f0ecb45118eb`). To determine the exact live version/tag, identify the active Vercel production deployment's commit SHA first, then read the version in `package.json` and the git tags at that commit; a later patch release may supersede `v0.5.0`.
>
> **v0.5.0 release (live in production; verified 2026-12-22):** Adds the owner-approved, privacy-cleaned SuDu.AI sidebar prototype recording as a Quiet Frame `ProjectVideo` in the SuDu.AI case study's "Product imagery" section: a video-only WebM (`sidebar-prototype-july-2024.webm`, 352x1168 Chrome-safe padded frames, 4.633s, 625,008 bytes / about 610 KiB, metadata stripped) with a WebP poster (22,996 bytes), native controls, muted, loop, `playsInline`, `preload="metadata"`, and no autoplay. The visible row pairs the vertical clip with the "Early interface prototype" heading and factual copy; the caption is "Early sidebar prototype · July 2024." Contract tests expanded to 8 test files / 107 tests. Dated production verification on 2026-12-22 against Vercel production deployment `8749628711` at SHA `28a50a1fe7bcbc727027a12d43aa7a5d502d54e2`: strict smoke passed (78 passed / 0 failed / 0 skipped), supplemental read-only checks passed (105 passed / 0 failed) including SuDu page `<video>` attributes and copy, video GET 200 `video/webm` 625,008 bytes, HEAD 200, Range 206, poster 200 `image/webp` 22,996 bytes, all six routes, metadata/JSON-LD/OG/Twitter, light 404, robots/sitemap, manifest/icons/resume, security headers, and absence of legacy/ZeroBounce/bare SuDu URLs or defensive video copy; `pnpm audit --prod` reported 0 vulnerabilities on both `main` and `staging`. Feature branches do not bump `package.json`; release bumps use `feature/release-vX.Y.Z`. See [docs/seo-manual-checklist.md](docs/seo-manual-checklist.md).
>
> **Live Wave 2/3 batch (from v0.3.0, retained through v0.5.0):** AIMIS case study, dynamic Open Graph cards for `/`, `/projects`, and every case study, `/projects` `CollectionPage`/`BreadcrumbList` structured data, PWA manifest/icons, `/api/` robots disallow, the server-rendered homepage, the canonical SuDu.AI link, Vitest/production smoke tooling, contact submission ordering/logging hardening, case study mobile UX/smoke check polish, and pnpm workspace dependency overrides for transitive security patches. Owner-access and external follow-ups (Search Console/Bing verification and submission, profile cross-links, Cloudflare crawler policy, legacy listing/domain review) remain pending. See [docs/seo-manual-checklist.md](docs/seo-manual-checklist.md).
>
> **Previous release v0.4.0 (live and verified 2026-12-22; retained in v0.5.0):** The `v0.4.0` release replaced the legacy shell with a minimal light editorial design: Schibsted Grotesk typography, light tokens (canvas `#F5F5F1`, ink `#131512`), shared `SiteHeader`/`SiteFooter` chrome, a server-rendered homepage with `Contact` as the only section client island, a redesigned `/projects` index and case-study reading experience (desktop scrollspy, mobile contents sheet, back-to-top), real project media through the typed Quiet Frame manifest with truthful captions and provenance (covers and galleries including owner-authorized sanitized December 2024 SuDu.AI local demo/template captures, an archived DevOverflow Tags demo capture, the Miss Valentina legacy documentation card, and the refreshed 800x800 LinkedIn portrait), light restyled error/404 pages and Open Graph cards, and accessibility improvements (44px minimum targets, larger skip-link targets, focus trapping/inert backgrounds, reduced-motion support). The release added project media and case-study contract tests (8 test files / 105 tests). Dated production verification on 2026-12-22 (deployment `8748545279`, SHA `be7aa9a6fb24b22609a5845176c7e6e02c8f4695`): strict smoke passed (78 passed / 0 failed / 0 skipped), supplemental read-only checks passed (96 passed / 0 failed) for all six public routes, light UI/font/theme markers, six covers plus galleries and portrait, metadata/JSON-LD/OG/Twitter cards, light noindex 404, robots/sitemap (6 URLs), manifest/icons/resume, security headers, and absence of legacy domain/ZeroBounce/bare `sudu.ai` URLs; `pnpm audit --prod` reported 0 vulnerabilities.
>
> **Prepared on `feature/home-premium` (PR #92 to `staging`; not yet merged to `staging`, released, or live in production):** Editorial Gallery redesign of the homepage and shared project ledger: Fraunces display typography alongside Schibsted Grotesk, extended light tokens (`stone`, `ink-2`, `ink-3`, `muted-ink`, `accent-ink`, `live-ink`, `line-ink`, 4/8/14px radii), a balanced two-column `Edwin Ng.` hero with a single lazy portrait shown from `md` up with no unused preload link on mobile, an ink `Selected Work` band using the typed `lib/work-cards.ts` single-column editorial ledger (`components/work-gallery.tsx`, `work-row.tsx`, `project-plate.tsx`) with horizontal 38/62 plate-and-text rows and six cards (five case studies plus DevOverflow), an editorial About section that presents the full My Story as identity copy plus three milestone rows (including the restored 2021 milestone about helping community members with coding problems and learning JavaScript) with the Toolkit (`#about`/`#skills`) in a clean row below, Experience with folded Education (`#experience`/`#education`), stone Recommendations with a full-width heading over a single-slide editorial carousel (pausable auto-advance, pause on hover/focus/pointer hold/hidden tab, reduced-motion aware), a server-rendered light `OfficialProfiles` section (`#profiles`, "05 / Profiles") restoring the grouped official and social profiles (visible confirmed links and descriptions only, no hidden X/Reddit) between Recommendations and Contact, unified ink Contact+Footer ("06 / Contact") with visible profiles in the footer (`#footer-profiles`) and a Profiles link to `/#profiles`, a paper-tone shared ledger on `/projects`, a dedicated fifth ApSpace case study moved out of the open-source group (cover plus public README `/timetable room` gallery asset, self-hosted public-source status card, sitemap with seven URLs, metadata/OG/JSON-LD, media/smoke contracts), and integrated case-study refinements: real AIMIS app screenshots, live ZenFinance screenshots with account names visible and monetary numbers masked with solid opaque black bars, concise ZenFinance and respectful Miss Valentina copy, grouped contributions across four studies plus SuDu.AI company/team framing with visual contributions (result stats, stage cards and icon-led cards via `components/visual-contributions.tsx`) and an inline reusable form-layout demo (`ContentItem.demo` via `components/content-demo.tsx`, showing `gallery-form-page-2024.webp` and `gallery-form-layout-create-2024.webp`), a monochrome logo tech stack with brand marks or Lucide fallbacks for every listed technology, seven accessible visual step flows (including the ApSpace timetable request and cache flow), proper inline https status/source/sources links, work-cards SuDu deck/role updates, and expanded case-study, media, tech-icon, official-profile and recommendation carousel contracts (11 test files / 157 tests), balanced case-study gallery and visual-step grids for every item count, cache-busted renamed project/profile image filenames with obsolete paths removed, and the Alex Lalonde spelling correction in Recommendations, plus the merged Harmony Nizam recommendation and Mohamed Ashraf role update (Technical Lead Manager at CompAsia). Contact logic, metadata/JSON-LD, and production release state are unchanged.

## Features

- **Light Editorial Design System**: Warm canvas (`#F5F5F1`), stone (`#EBE9E2`), surface (`#FFFFFF`), ink (`#131512` / ink-2 `#1B1D19` / ink-3 `#252822`), muted (`#5E6560` / muted-ink `#A7ADA4`), accent (`#2C4BDB` / accent-ink `#9DAEFF`), live (`#167A55` / live-ink `#5FD39B`), line (`#E2E4DF` / line-ink `rgba(255,255,255,.14)`), and danger (`#B42318`) tokens in `tailwind.config.ts` and `app/globals.css` with 4/8/14px control/inner/plate radii; no shadows, gradients, dark theme, or legacy HUD styling
- **Typography**: Fraunces (`--font-fraunces`, mapped to `font-display`) for display headings and project titles, plus Schibsted Grotesk (`--font-schibsted`, mapped to `font-sans`) for body/UI, both loaded through `next/font/google` in `app/layout.tsx`
- **Shared Chrome**: Sticky `components/site-header.tsx` (client component with desktop navigation, subtle active accent underline, and an accessible ink mobile menu dialog using focus trapping, background inertness, scroll lock, Escape/backdrop dismissal, and route-change close) and ink server-rendered `components/site-footer.tsx` with the wordmark, `Known online as NotEdwin`, Explore links (including Profiles to `/#profiles`), and visible confirmed profiles (`id="footer-profiles"`), used on the homepage, `/projects`, and all case-study routes
- **Server-Rendered Homepage**: `app/page.tsx` is a Server Component rendering Hero, ink Selected Work (`Projects`), About with the full My Story as editorial milestones and an aligned Toolkit row (`#about`/`#skills`), Experience with folded Education (`#experience`/`#education`), stone Recommendations carousel (server shell with the `components/recommendations-carousel.tsx` client island), server-rendered light `OfficialProfiles` (`#profiles`, "05 / Profiles", grouped visible profiles and descriptions from `lib/site.ts`), ink Contact ("06 / Contact"), and ink Footer in the initial HTML; `components/contact.tsx` and the Recommendations carousel are the section client islands (contact form, Turnstile, and `useActionState` logic; carousel controls and pausable auto-advance). The legacy shell and drawer navigation pattern is removed; the About section keeps the full My Story in editorial milestone rows beside identity and opening copy, with the Toolkit (`#skills`) as an aligned row below
- **Quiet Project Media**: Typed `lib/project-media.ts` manifest with server-compatible `components/project-media.tsx` Quiet Frame (hairline border, surface background, 12px radius, no shadow) for case-study interiors. The AIMIS cover and gallery use four real 1440x900 app captures from the Dev Candidate demo account (December 2026), with no email, credentials, keys or personal data visible. The ApSpace cover and gallery use public ApSpace-Discord-Bot README screenshots (`cover-empty-rooms.webp` plus the `/timetable room` `gallery-room-schedule.webp`, 1600x1000 each) with June 2025 timetable data and no personal intake or timetable data. Case-study contributions render as hairline editorial rows from typed `contributions.groups`, or for SuDu.AI as compact result stats, three stage cards and icon-led cards from `contributions.visuals` (`components/visual-contributions.tsx`); a `ContentItem.demo` showcase (`components/content-demo.tsx`) renders existing 16:10 `ProjectMedia` frames from the study's media entry inline, used for SuDu.AI's reusable form layout demo (`gallery-form-page-2024.webp` and `gallery-form-layout-create-2024.webp`) with a link back to the gallery; complex explanations render as accessible ordered step flows (`ContentSection.steps`, `components/visual-steps.tsx`); tech stacks render as a monochrome inline-SVG logo grid with visible labels and Lucide fallbacks for generic terms (`components/tech-stack.tsx`, `lib/tech-icons.ts`, `lib/tech-brand-icons.ts`); and https-only `[label](url)` inline links in status, source and bullet copy render as proper external links (`lib/inline-links.ts`, `components/inline-text.tsx`). Homepage Selected Work and `/projects` share the ordered single-column editorial `components/work-gallery.tsx` ledger (`WorkRow` + `components/project-plate.tsx` in joined ink/paper tones): horizontal rows pair 16:10 project imagery on a dark matte and full visible caption/credit with a 38/62 text column of index/category, status, Fraunces title, deck, role/stack and actions; real `h2` group headings (`Case studies`, `Open source & experiments`) with `h3` project titles; concise statuses/actions derived from `lib/work-cards.ts` (relative internal links, including the self-hosted public-source `repo` card for ApSpace); the GitHub API route sanitizes en/em dashes from fetched repository descriptions before responding, and repository rows link only to the GitHub repository rather than arbitrary homepage URLs. Every project and case study displays real media with truthful captions/provenance; gallery-enabled case studies show additional imagery (including the ApSpace `/timetable room` README screenshot beside its cover), and the SuDu.AI case study includes the owner-approved, privacy-cleaned July 2024 sidebar prototype recording through `components/project-video.tsx` (native controls, no autoplay, concise factual caption)
- **Curated Projects Index and Case Studies**: `/projects` is a server-rendered curated index with a condensed Fraunces masthead, status summary, paper-tone `WorkGallery` ledger, a restyled GitHub repository browser (`components/github-repo-browser.tsx`), ink closing contact CTA block, `CollectionPage`/`BreadcrumbList` JSON-LD, and a dynamic Open Graph card; `/projects/[slug]` renders statically generated case studies with desktop scrollspy TOC, mobile sticky contents sheet, back-to-top control, architecture diagrams, product imagery gallery, and Article/BreadcrumbList JSON-LD
- **Contact Form Security Pipeline**: Local configuration/honeypot/rate-limit checks, required-field validation, zero-cost heuristic screening, Cloudflare Turnstile verification, global verified-submission quota, MX lookup, optional QuickEmailVerification deliverability validation, optional Gemini Decisions API spam screening, SMTP delivery, and async confirmation email. See [Contact form data and security notes](#contact-form-data-and-security-notes)
- **SEO**: Per-route metadata, canonical URLs, Open Graph and Twitter cards, light 1200x630 dynamic Open Graph images (homepage, `/projects`, and case studies; light restyle released in v0.4.0 and production-verified on 2026-12-22), Person and WebSite JSON-LD, `CollectionPage`/`BreadcrumbList` JSON-LD on `/projects`, Article and BreadcrumbList JSON-LD on case studies, web app manifest and app icons, `robots.txt` (allows `/`, disallows `/api/`), and `sitemap.xml`
- **Accessibility and Motion**: Skip links, semantic landmarks, visible `focus-visible` outlines, minimum 44px interactive targets, keyboard-operable dialogs/sheets, descriptive link and image text, and `prefers-reduced-motion` support for smooth scrolling and transitions
- **Quality Gate**: TypeScript check, zero-warning ESLint, Vitest tests, and a production build enforced locally and in CI, plus a read-only production smoke script

## Tech Stack

- **Framework**: Next.js 15 (App Router, pinned to `15.5.31`)
- **Language**: TypeScript (strict)
- **Runtime and Package Manager**: Node.js 22.12+ (supported ranges: Node 22.12+, Node 24, Node 26+; see `engines` in `package.json`; CI runs Node 22), pnpm (pinned via `packageManager`)
- **Styling**: Tailwind CSS with light semantic design tokens and shadcn/ui CSS variables in `app/globals.css`
- **UI Components**: shadcn/ui (`components/ui/`: badge, button, card, input, textarea)
- **Icons**: Lucide React
- **Fonts**: Fraunces (display via `--font-fraunces`) and Schibsted Grotesk (body/UI via `--font-schibsted`) via `next/font/google`
- **Email**: Nodemailer over SMTP
- **Email Validation**: Syntax + MX checks with optional QuickEmailVerification API verification (free tier: 100 credits/day, resets daily, no card required)
- **Spam Screening**: Heuristic checks with optional Google Gemini Decisions API screening
- **Bot Protection**: Cloudflare Turnstile
- **Testing**: Vitest (`pnpm test`; tests in `tests/unit/`)
- **Production Smoke Checks**: Read-only `scripts/smoke-prod.mjs` (weekly/manual workflow)
- **Image Optimization**: Next.js Image component with WebP/AVIF support

## Installation

Prerequisites: Node.js 22.12+ (supported `engines` ranges: `^22.12.0 || ^24.0.0 || >=26.0.0`; CI runs Node 22) and pnpm.

1. **Clone the repository**

   ```bash
   git clone https://github.com/notedwin-dev/edwin-portfolio.git
   cd edwin-portfolio
   ```

2. **Install dependencies**

   ```bash
   pnpm install
   ```

3. **Set up environment variables**

   ```bash
   cp .env.example .env.local
   ```

   Edit `.env.local` with your configuration. Do not commit `.env.local` or any real credentials.

   ```bash
   # SMTP configuration for contact form email delivery
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USER=your-email@gmail.com
   SMTP_PASS=your-app-password

   # GitHub API token (optional, raises the rate limit for /api/github/repos)
   GITHUB_TOKEN=your-github-personal-access-token

   # Cloudflare Turnstile (required for the contact form)
   NEXT_PUBLIC_TURNSTILE_SITE_KEY=your-turnstile-site-key
   TURNSTILE_SECRET_KEY=your-turnstile-secret-key

   # Google Gemini Decisions API (optional contact spam screening)
   # Subject and message content is sent for screening; falls back to heuristics when unset.
   GEMINI_API_KEY=
   GEMINI_DECISION_MODEL=gemini-decision-1
   CONTACT_AI_DAILY_LIMIT=1000

   # QuickEmailVerification email validation (optional; syntax + MX checks still apply and fail open)
   EMAIL_VALIDATION_API_KEY=
   ```

   The contact form requires both Turnstile variables and SMTP credentials. `GITHUB_TOKEN` is optional; without it the GitHub API uses unauthenticated rate limits. Contact spam screening optionally uses the Google Gemini Decisions API (free-tier-friendly); when `GEMINI_API_KEY` is absent or unavailable it falls back to heuristics. `GEMINI_DECISION_MODEL` defaults to `gemini-decision-1`; `CONTACT_AI_DAILY_LIMIT` defaults to `1000` as a best-effort per-instance daily cap. Email deliverability is optionally checked through the QuickEmailVerification API (free tier: 100 credits/day, daily reset, no card); when `EMAIL_VALIDATION_API_KEY` is absent or the provider is unavailable, syntax and MX checks still apply and the check fails open. Never commit `.env.local` or real keys.

4. **Run the development server**

   ```bash
   pnpm dev
   ```

5. **Open your browser**

   Navigate to [http://localhost:3000](http://localhost:3000)

## Scripts

```bash
# Development
pnpm dev          # Start development server
pnpm build        # Build for production (ESLint and TypeScript errors fail the build)
pnpm start        # Start production server

# Quality
pnpm typecheck    # Run TypeScript checking (tsc --noEmit)
pnpm lint         # Run ESLint with --max-warnings=0 (zero warnings allowed)
pnpm test         # Run the Vitest test suite (tests/unit/)
pnpm test:watch   # Run Vitest in watch mode

# Production smoke checks (read-only)
node scripts/smoke-prod.mjs # Check production (strict; strict run passes)
```

If a script is unavailable in your checkout, run the underlying tool directly (for example `pnpm exec tsc --noEmit`) and note it in the pull request.

`next.config.mjs` does not ignore ESLint or TypeScript errors: both are enforced during `next build`. `pnpm lint` uses `eslint . --max-warnings=0`, so warnings fail the check. Run `pnpm typecheck`, `pnpm lint`, `pnpm test`, and `pnpm build` before pushing; the quality gate must pass with zero lint warnings before merge. See [CONTRIBUTING.md](CONTRIBUTING.md) for the full validation workflow and CI requirements.

`pnpm test` runs the Vitest suite in `tests/unit/` configured by `vitest.config.mts`. Current tests cover case study content/link/contribution/visual-flow contracts, SuDu.AI company/team framing, visual contributions and inline form-demo asset references, SEO/sitemap/robots contracts, contact actions/screening, email verification, the GitHub repositories route, project media manifest contracts (including the SuDu.AI sidebar WebM/poster assets, ZenFinance solid-black redaction copy and ApSpace room-schedule gallery asset), tech-icon resolver mappings for every listed technology, work-cards ledger data contracts, recommendation entries, avatar and carousel semantics/controls contracts, official-profile and footer rendering contracts, and production smoke script behavior (11 files / 157 tests). `node scripts/smoke-prod.mjs` performs read-only checks against production; `.github/workflows/prod-smoke.yml` runs it weekly and on manual dispatch and is not part of the PR gate. CI (`.github/workflows/ci.yml`) runs `pnpm test`, `pnpm typecheck`, `pnpm lint`, and `pnpm build` on Node 22.

Production includes `/projects/aimis` (introduced in v0.3.0), and the strict smoke run passes against production. The optional `--allow-missing=/projects/aimis` flag remains available only for pre-release checks when a route is not yet live; it skips the missing route in both the HTML and sitemap checks while still requiring every other canonical page and rejecting unknown sitemap URLs.

## Project Structure

```text
edwin-portfolio/
|-- app/                              # Next.js 15 App Router
|   |-- actions.ts                    # Contact form server action (local checks, Turnstile, screening, SMTP)
|   |-- api/
|   |   `-- github/repos/route.ts     # GitHub repositories API
|   |-- projects/
|   |   |-- [slug]/
|   |   |   |-- opengraph-image.tsx   # Dynamic light case study Open Graph image (1200x630)
|   |   |   `-- page.tsx              # Static case study route (generateStaticParams, Article/BreadcrumbList JSON-LD)
|   |   |-- opengraph-image.tsx       # Dynamic light 1200x630 OG/Twitter card for /projects
|   |   `-- page.tsx                  # Server-rendered curated projects/case studies index + GitHub repo browser + JSON-LD
|   |-- apple-icon.tsx                # Apple touch icon
|   |-- error.tsx                     # Route error boundary
|   |-- global-error.tsx              # Global error boundary
|   |-- globals.css                   # Light design tokens, base typography, focus, reduced-motion rules
|   |-- icon.tsx                      # Generated favicon
|   |-- layout.tsx                    # Root layout, Fraunces + Schibsted Grotesk fonts, metadata, Person/WebSite JSON-LD
|   |-- manifest.ts                   # Web app manifest (/manifest.webmanifest, light theme, icons in /icons/)
|   |-- not-found.tsx                 # Not found page with shared header and footer
|   |-- opengraph-image.tsx           # Dynamic light homepage Open Graph image (1200x630)
|   |-- page.tsx                      # Server Component homepage: SiteHeader, sections, Contact island, SiteFooter
|   |-- robots.ts                     # Generated robots.txt (allow /, disallow /api/, sitemap)
|   `-- sitemap.ts                    # Generated sitemap.xml (home, /projects, five case studies)
|-- components/                       # React components
|   |-- ui/                           # shadcn/ui components (badge, button, card, input, textarea)
|   |-- about.tsx                     # About section with editorial My Story milestones and aligned Toolkit row (#about/#skills)
|   |-- architecture-flow.tsx         # Shared architecture diagram used by case studies
|   |-- case-study-back-to-top.tsx    # Desktop case study back-to-top client island
|   |-- case-study-mobile-contents.tsx # Mobile sticky contents sheet client island (focus trap, inert, scroll lock)
|   |-- case-study-page.tsx           # Server-rendered case study layout, gallery, grouped or visual contributions, inline item demos, visual steps, tech stack, related links, ToC composition
|   |-- case-study-toc.tsx            # Desktop sticky scrollspy table-of-contents client island
|   |-- contact.tsx                   # Contact form section (client component: form, Turnstile, action state)
|   |-- experience.tsx                # Experience timeline with folded Education (server-rendered)
|   |-- github-repo-browser.tsx       # Restyled GitHub repository browser (client island, paginated)
|   |-- hero.tsx                      # Hero section: oversized Edwin Ng. H1, lead, CTAs, portrait (server-rendered)
|   |-- official-profiles.tsx         # Server-rendered official/social profile directory (#profiles) driven by lib/site.ts
|   |-- inline-text.tsx               # Safe inline https link renderer for status, source and bullet copy
|   |-- project-media.tsx             # Quiet Frame project media figure for case studies (server-compatible)
|   |-- tech-stack.tsx                # Monochrome brand logo grid with visible technology labels and Lucide fallbacks
|   |-- visual-steps.tsx              # Accessible ordered step-flow figure for complex explanations
|   |-- project-plate.tsx             # 16:10 dark-matte ledger plate with full caption (server-compatible)
|   |-- project-video.tsx             # Quiet Frame native video figure for prototype clips (server-compatible)
|   |-- projects.tsx                  # Ink Selected Work section with shared WorkGallery (server-rendered)
|   |-- recommendations.tsx           # Stone-band Recommendations section shell (server-rendered)
|   |-- recommendations-carousel.tsx  # Pausable editorial Recommendations carousel (client island)
|   |-- site-footer.tsx               # Ink site footer (server-rendered, visible confirmed profiles and Profiles link)
|   |-- site-header.tsx               # Shared sticky header (client mobile menu disclosure)
|   |-- work-row.tsx                  # Editorial ledger row with stretched title link, plate and actions
|   |-- work-gallery.tsx              # Shared single-column WorkGallery ledger (ink homepage / paper /projects)
|-- lib/
|   |-- case-studies.ts               # Case study content, types, status, related studies, and case-study URLs
|   |-- contact-screening.ts          # Heuristic + optional Gemini contact screening
|   |-- email-verification.ts         # Optional QuickEmailVerification deliverability check
|   |-- featured-projects.ts          # Verified featured and community project data/links
|   |-- project-media.ts              # Typed project media manifest (covers/galleries/video, dimensions, alt, captions)
|   |-- tech-brand-icons.ts           # Local CC0 Simple Icons SVG paths for technology logos
|   |-- tech-icons.ts                 # Technology to brand or fallback icon resolver
|   |-- inline-links.ts               # Parser for safe https-only inline markdown links
|   |-- site.ts                       # Site constants, profiles (visible/sameAs), Person JSON-LD, default OG image
|   |-- work-cards.ts                 # Typed ordered project ledger data derived from case studies and featured projects
|   `-- utils.ts                      # Utility functions
|-- public/
|   |-- favicon.ico                   # Static /favicon.ico fallback
|   |-- icons/                        # icon-192.png, icon-512.png, icon-maskable-192.png, icon-maskable-512.png
|   |-- images/
|   |   |-- icon.ico                  # Legacy local icon asset
|   |   |-- logo.png                  # Legacy local logo asset
|   |   |-- profile-linkedin.jpg     # Refreshed 800x800 LinkedIn portrait JPEG (hero + default social image)
|   |   |-- recommendations/          # Recommendation photos (alex-lalonde.jpg, harmony-nizam.jpg, mohamed-ashraf.jpg)
|   |   `-- projects/                 # Project media assets by manifest key
|   |       |-- aimis/                # cover-dashboard.webp, gallery-feedback.webp, gallery-configuration.webp, gallery-profile.webp
|   |       |-- apspace/              # cover-empty-rooms.webp, gallery-room-schedule.webp
|   |       |-- devoverflow/          # cover.webp
|   |       |-- miss-valentina/       # cover.webp
|   |       |-- sudu-ai/              # cover-general-report.webp, gallery-form-page-2024.webp, gallery-form-layout-create-2024.webp, sidebar-prototype-july-2024.webm, sidebar-prototype-july-2024-poster.webp
|   |       `-- zenfinance/           # cover-live.webp, gallery-assets-live.webp, gallery-goals-live.webp, gallery-landing.webp
|   `-- Edwin-Ng-Resume.pdf           # Downloadable resume
|-- scripts/
|   `-- smoke-prod.mjs                # Read-only production smoke checks (strict by default)
|-- tests/
|   `-- unit/
|       |-- case-studies.test.ts      # Case study content, status, and link contracts
|       |-- contact-actions.test.ts   # Contact action ordering, limits, and safe logging
|       |-- contact-screening.test.ts # Heuristic and Gemini screening logic
|       |-- email-verification.test.ts # QuickEmailVerification response handling
|       |-- github-repos-route.test.ts # GitHub API route behavior
|       |-- project-media.test.ts     # Project media manifest assets, dimensions, video, and copy contracts
|       |-- profiles.test.ts          # Official profiles section and footer rendering/link contracts
|       |-- seo.test.ts               # Metadata, JSON-LD, robots, and sitemap contracts
|       |-- smoke-prod.test.ts        # Smoke script sitemap/allow-missing checks
|       `-- work-cards.test.ts        # Work-ledger order/group/index/status/link contracts
|-- docs/
|   |-- seo-audit.md                  # Historical pre-change SEO baseline audit
|   `-- seo-manual-checklist.md       # External SEO checklist, owner actions, and dated verification log
|-- .env.example                      # Required and optional environment variables
|-- .gitignore                        # Ignored local/build files
|-- .github/
|   |-- workflows/ci.yml              # Typecheck, lint, test, and build quality gate
|   |-- workflows/prod-smoke.yml      # Weekly + manual production smoke checks
|   |-- dependabot.yml                # Grouped monthly dependency updates
|   `-- pull_request_template.md      # PR summary and validation checklist
|-- AGENTS.md                         # Architecture and contributor context for agents
|-- CONTRIBUTING.md                   # Branching, release, and validation rules
|-- LICENSE                           # MIT License
|-- README.md                         # Project overview, setup, and architecture
|-- SECURITY.md                       # Private vulnerability reporting
|-- components.json                   # shadcn/ui configuration
|-- eslint.config.mjs                 # ESLint flat config (zero-warning rule)
|-- next.config.mjs                   # Next.js config (type/lint errors fail builds, image/header settings)
|-- package.json                      # Scripts, dependencies, and Node engines
|-- pnpm-lock.yaml                    # Locked dependency graph
|-- pnpm-workspace.yaml               # pnpm 12 dependency overrides for transitive security patches
|-- postcss.config.mjs                # PostCSS/Tailwind pipeline
|-- tailwind.config.ts                # Tailwind light design tokens, Fraunces/Schibsted font mappings, content paths
|-- tsconfig.json                     # TypeScript configuration
`-- vitest.config.mts                 # Vitest Node config with @/ alias
```

## Design System and Contributor Conventions

- **Use semantic tokens and shared primitives**: `bg-canvas`, `bg-stone`, `bg-surface`, `bg-ink`, `bg-ink-2`, `bg-ink-3`, `text-ink`, `text-muted`, `text-muted-ink`, `border-line`, `border-line-ink`, `text-accent`, `text-accent-ink`, `bg-live`, `bg-live-ink`, `text-danger`, `.site-container`, `.hairline`, `.hairline-ink`, `.text-balance`, and the shadcn/ui token mappings. Do not hard-code legacy dark colors, gradients, pill clusters, glow/HUD motifs, shadows, or generic AI-default styling.
- **Typography**: Use Schibsted Grotesk for section headings and body/UI copy at the global 1.0625rem/1.65 baseline, and Fraunces for display moments: the hero `Edwin Ng.` (only the name plus accent period) and project ledger row titles, Contact's `Let's talk.` H2, and the condensed `/projects` masthead. Homepage section H2s use Schibsted Grotesk 600 `clamp(2.5rem, 4.6vw, 3.75rem)`; Recommendations uses `clamp(1.75rem, 9vw, 3.75rem)` so its longer label fits narrow mobile widths while reaching the same 3.75rem desktop size, placed full width above a single-slide editorial carousel with Fraunces quote copy and a Schibsted Grotesk attribution rail. The hero H1 uses Fraunces 400 `clamp(3.5rem, 8.8vw, 8rem)` in a balanced two-column hero with one lazy portrait shown from `md` up and no preload link on mobile.
- **Project media**: Use `ProjectMedia` with assets from `lib/project-media.ts` for case-study interiors (Quiet Frame: hairline border, surface background, 12px radius, no shadow). The case-study gallery adapts to item count with 16:10 frames and stretched equal-height figures (one item full width, two or four in two columns, three in three columns, trailing odd five-plus item spanning the row, single column on mobile), and `VisualSteps` uses equal-height ordered cells (three steps in three columns, other counts in two columns with a trailing odd five-plus step spanning the row, single column on mobile). Homepage Selected Work and `/projects` use the shared `WorkGallery`/`WorkRow`/`ProjectPlate` single-column editorial ledger driven by `lib/work-cards.ts`, with 16:10 images on dark matte plates, full captions/credits, stretched primary title links covering each row, and one primary action plus at most one quiet secondary action. When adding or changing projects, update the typed manifest and work-card data, keep captions/alt truthful, and add assets under `public/images/projects/<key>/`. When replacing an existing image, give it a new unique filename and delete the old file so Next.js image optimizer and CDN caches cannot serve stale pixels. Prototype clips use `ProjectVideo` with typed `video` metadata (`src`, `poster`, `width`, `height`, `durationSeconds`, `type: "video/webm"`, `alt`, `caption`, optional `credit`), native playback controls, no autoplay, and lightweight assets. Every project/case study ledger entry should show media, and gallery-enabled case studies should include the "Screenshots and prototype" section and ToC entry.
- **Media provenance and safety**: Never fabricate screenshots or UI states, and do not publish NSFW content, PII, credentials, confidential client information, private company source paths, or private repository details. ZenFinance's cover and app gallery captures are owner-authorized screenshots from the live owner account at `finance.notedwin.dev` (December 2026), captured without Privacy Mode; account names, logos, icons, page labels, headings and layout remain visible, while only monetary amount numbers are masked with solid opaque black bars (`#000`) and currency labels such as RM and MYR remain visible. AIMIS's cover and gallery use four real 1440x900 captures from the Dev Candidate demo account (December 2026) with no email, credentials, keys or personal data visible; the old official illustration was removed. SuDu.AI product screenshots are owner-authorized sanitized demo/template UI captures; do not publish company source paths or private code. SuDu.AI's sidebar prototype recording is an owner-approved, privacy-cleaned July 2024 sidebar prototype clip (the original recording stays private and unpublished); the Chrome-safe WebM is 352x1168 (the existing frames plus 2px left/right and 10px top/bottom dark padding), 4.633s, 625,008 bytes (about 610 KiB), metadata-stripped with BT.709/tv color tags and no audio track, paired with a 352x1168 WebP poster (22,996 bytes) and the visible caption "Early sidebar prototype · July 2024." The sidebar prototype video was released in `v0.5.0` and verified in production on 2026-12-22 (deployment `8749628711`); the visible caption is factual and contains no defensive or meta explanations. DevOverflow's cover is an archived hosted Tags page using placeholder seeded demo data and does not imply a live demo. Miss Valentina's cover is a legacy GitBook documentation card for an archived/offline bot; its legacy docs are historical, not a live app claim. Keep all captions, credits, and status labels accurate.
- **Accessibility and motion**: Preserve skip links, heading hierarchy, landmarks, `aria-current`, descriptive link/button names, visible `focus-visible` outlines, minimum 44px targets (`min-h-11`), keyboard-accessible dialogs/sheets with focus trapping and inert backgrounds, and `prefers-reduced-motion` behavior.
- **App Router boundaries**: Keep content and metadata server-rendered. Only interactive chrome/controls should be `"use client"` (`SiteHeader`, `GitHubRepoBrowser`, `Contact`, `RecommendationsCarousel`, case-study ToC/mobile contents/back-to-top, and similar leaves). Do not add scroll-reveal opacity gating that hides content without JavaScript.
- **Content and SEO**: Keep content factual and driven by `lib/site.ts`, `lib/case-studies.ts`, `lib/featured-projects.ts`, `lib/project-media.ts`, and `lib/work-cards.ts`; do not hard-code profile URLs or unsupported claims. Keep `docs/seo-manual-checklist.md` accurate about what is released versus unreleased, and do not perform owner/external actions without authorization.

## Deployment

This site is deployed with Next.js on Vercel behind Cloudflare. Repository branch and release rules are documented in [CONTRIBUTING.md](CONTRIBUTING.md).

Production (`main`) is currently release `v0.5.0` (release merge `28a50a1fe7bcbc727027a12d43aa7a5d502d54e2`, annotated tag `v0.5.0` object `8c88a1128edf228aa64ec9c6a4cf37f4ea85c862`, Vercel production deployment `8749628711` at SHA `28a50a1fe7bcbc727027a12d43aa7a5d502d54e2`, version `0.5.0` on `main` and `staging`), which adds the owner-approved, privacy-cleaned SuDu.AI sidebar prototype recording and `ProjectVideo` row to the SuDu.AI case study. It follows `v0.4.0` (release merge `be7aa9a6fb24b22609a5845176c7e6e02c8f4695`, tag `v0.4.0`, Vercel production deployment `8748545279`), which delivered the minimalist light UI overhaul, real project media, documentation updates, and accessibility improvements, and earlier `v0.3.1`/`v0.3.0` releases with the Wave 2/3 feature set and patch dependency/workflow updates. To determine the exact live version/tag, identify the active Vercel production deployment's commit SHA first, then read the version in `package.json` and the git tags at that commit (a later patch release may supersede `v0.5.0`). Dated `v0.5.0` production verification on 2026-12-22 passed strict production smoke (78 passed / 0 failed / 0 skipped), supplemental read-only checks (105 passed / 0 failed covering all six routes, SuDu `<video>` markup and factual copy, video/poster GET/HEAD/Range responses, project covers/galleries/portrait, metadata/JSON-LD/light OG cards, light noindex 404, robots/sitemap, manifest/icons/resume, security headers, and absence of legacy/ZeroBounce/bare SuDu URLs), and `pnpm audit --prod` (0 vulnerabilities on `main` and `staging`); dated `v0.4.0` checks (96 supplemental passed) and `v0.3.0` checks (2026-12-17) also passed. Owner-access and external follow-ups listed in [docs/seo-manual-checklist.md](docs/seo-manual-checklist.md) remain pending.

### Vercel

1. Push your code to GitHub.
2. Connect your repository to [Vercel](https://vercel.com).
3. Add the environment variables from `.env.example` in the Vercel dashboard.
4. Deploy automatically on push to the deployment branch.

## Contact Form Setup

To enable the contact form:

1. **Cloudflare Turnstile**
   - Create a Turnstile widget in the Cloudflare dashboard.
   - Set `NEXT_PUBLIC_TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY` in `.env.local` (and in production).
   - The widget uses the light theme to match the site.

2. **Optional spam screening (Gemini Decisions API)**
   - Set `GEMINI_API_KEY` to enable AI spam screening (free-tier-friendly). Only the message subject and body are sent; name, email, and IP address are not sent to Gemini. The daily budget is consumed only after Turnstile verification and local screening pass.
   - Optionally override `GEMINI_DECISION_MODEL` (default `gemini-decision-1`) and `CONTACT_AI_DAILY_LIMIT` (default `1000`, a best-effort per-instance daily cap).
   - Without `GEMINI_API_KEY`, or when the API is unavailable, screening falls back to the heuristic prefilter. Never commit real keys.

3. **Optional email deliverability validation (QuickEmailVerification)**
   - Set `EMAIL_VALIDATION_API_KEY` to enable QuickEmailVerification email verification. It runs after local syntax checks, Turnstile verification, and the local MX lookup.
   - QuickEmailVerification's free tier provides 100 credits/day (resets daily, no card required). Credits are not consumed for `unknown` results.
   - When the key is absent, the provider is unavailable, or it returns a transient/unrecognized failure, syntax and MX checks still apply and the check fails open. When the provider clearly reports an invalid/undeliverable/disposable/unsafe address, it is rejected; unknown, catch-all, role, and free-provider addresses are allowed conservatively.
   - Validation reduces invalid addresses but does not guarantee delivery.

4. **SMTP (Gmail recommended)**
   - Enable 2FA on the Gmail account.
   - Generate an App Password.
   - Use the App Password in `SMTP_PASS`.

5. **Other email providers**
   - Update `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, and `SMTP_PASS` in `.env.local`.
   - Ensure the provider allows SMTP access.

### Contact form data and security notes

- Submission order: SMTP/Turnstile configuration check; honeypot; best-effort in-memory rate-limit check; missing Turnstile token check; required field, length, control-character, and email-syntax validation; zero-cost local heuristic spam screening; per-IP attempt recording; Turnstile verification; global verified-submission quota check; DNS MX lookup; optional QuickEmailVerification check; optional Gemini Decisions API screening; SMTP owner notification; asynchronous confirmation email via `after()` (with a fire-and-forget fallback if `after()` is unavailable). Invalid local checks and obvious heuristic spam exit before Turnstile; missing or bogus tokens exit before MX, QuickEmailVerification, Gemini, and SMTP.
- Rate limiting is best-effort and in-memory per serverless instance only (not shared across instances or regions and reset on cold start or redeploy). The per-IP bucket allows 5 attempts per 10 minutes and counts missing tokens plus requests reaching Turnstile (including bogus tokens); the global bucket allows 60 verified submissions per 10 minutes and is checked and incremented only after Turnstile succeeds, so unverified traffic cannot exhaust it. Local field-validation failures and heuristic rejections are not counted. Turnstile remains the primary bot gate.
- Client IP resolution checks validated headers in order: the first valid IP from `x-vercel-forwarded-for`, `cf-connecting-ip`, `x-real-ip`, then the rightmost hop of `x-forwarded-for`; invalid values are skipped and an unresolved IP falls back to an `unknown` bucket. Headers other than `x-vercel-forwarded-for` are only as trustworthy as the immediate proxy, so the in-memory limiter is defense-in-depth rather than a guaranteed global limit.
- Logging is metadata-only: errors are recorded with a sanitized error name and an optional numeric SMTP response code (100-599), or with HTTP status codes, generic error names, or Cloudflare Turnstile error codes. Raw error messages/stacks, provider response bodies, email addresses, message content, and API keys are never logged.
- When enabled, the contact message subject and body are sent to the Google Gemini Decisions API for spam screening. Name, email, and IP address are not included. Free-tier Gemini data may be used to improve Google products.
- When `EMAIL_VALIDATION_API_KEY` is configured, the sender's email address is sent to QuickEmailVerification to check deliverability. The form's privacy note tells visitors that their email address may be checked by a third-party email verification provider.
- Without these optional keys the form still runs with heuristic screening and syntax/MX checks.
- The in-memory rate limiter and the Gemini daily cap are best-effort per serverless instance only; Turnstile remains the primary bot gate.
- Do not put secrets, tokens, or personal data in the repository or in contact-form test messages committed to the repository.

## Contributing

Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request. It covers the branching model, commit conventions, release flow, and validation commands. See [AGENTS.md](AGENTS.md) for concise architecture, design, media, SEO, and content guidelines.

For security issues, do not open a public issue. Follow [SECURITY.md](SECURITY.md).

## License

This project is open source and available under the [MIT License](LICENSE). Copyright (c) 2026 Edwin Ng.

## Acknowledgments

- [Next.js](https://nextjs.org/) - The React framework
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [shadcn/ui](https://ui.shadcn.com/) - Component collection
- [Lucide](https://lucide.dev/) - Icons
- [Schibsted Grotesk](https://fonts.google.com/specimen/Schibsted+Grotesk) - Typeface via Google Fonts
- [Fraunces](https://fonts.google.com/specimen/Fraunces) - Display typeface via Google Fonts
- [Vercel](https://vercel.com/) - Deployment platform

---

**Edwin Ng (NotEdwin)** - Full-Stack Web Developer
[Contact](mailto:hi@notedwin.dev) | [LinkedIn](https://www.linkedin.com/in/edwin-ng2404) | [GitHub](https://github.com/notedwin-dev)
