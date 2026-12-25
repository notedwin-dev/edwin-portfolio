# Edwin Ng - Portfolio Website

Personal portfolio for Edwin Ng (NotEdwin), Full-Stack Web Developer based in Kuala Lumpur. Built with Next.js 15 App Router, React 19, TypeScript, Tailwind CSS, and shadcn/ui.

Live site: [https://notedwin.dev](https://notedwin.dev)

## Release status

Production runs from `main` at [https://notedwin.dev](https://notedwin.dev). `staging` is the integration branch for completed feature work and may contain changes that are not live yet. Releases follow Semantic Versioning with annotated `v<major>.<minor>.<patch>` tags on `main`; read `package.json` on the deployed commit and inspect the matching git tag to identify the live version. Dated production verification records and pending owner actions live in [docs/seo-manual-checklist.md](docs/seo-manual-checklist.md). Branch, commit, and release rules live in [CONTRIBUTING.md](CONTRIBUTING.md).

## Features

- **Light editorial design**: warm light palette, Fraunces display headings, and Schibsted Grotesk body and UI text. Ink bands are reserved for Selected Work, Contact/Footer, and the mobile menu, with the full-screen case-study screenshot preview lightbox as the only other ink surface. No dark theme, shadows, gradients, or legacy HUD styling.
- **Server-rendered homepage**: `app/page.tsx` renders Hero, Selected Work, About with My Story milestones and an aligned Toolkit row, Experience with folded Education, Recommendations, Official Profiles, Contact, and Footer in the initial HTML. Client islands are limited to interactive leaves: the mobile menu, contact form, and pausable recommendations carousel.
- **Selected Work ledger and curated `/projects`**: homepage Selected Work and `/projects` share the ordered editorial ledger from `lib/work-cards.ts` (`components/work-gallery.tsx`, `work-row.tsx`, `project-plate.tsx`). The current release includes five case studies (ZenFinance, AIMIS, SuDu.AI, Miss Valentina, ApSpace) and a grouped open-source section with the DevOverflow card. `/projects` adds a status summary, paper-tone ledger, paginated GitHub repository browser backed by `/api/github/repos`, closing contact CTA, breadcrumb, and JSON-LD.
- **Case studies**: statically generated `/projects/[slug]` routes for ZenFinance, AIMIS, SuDu.AI, Miss Valentina, and ApSpace. Each includes real Quiet Frame media, an accessible screenshot preview lightbox carousel with wrapping prev/next, arrow keys, swipe, focus trap, inert background, and restored trigger focus, architecture or visual step flows, grouped or visual contributions, a monochrome tech logo grid with Lucide fallbacks, inline https links, related studies, desktop scrollspy table of contents, mobile contents sheet, back-to-top control, and Article/BreadcrumbList JSON-LD.
- **Pausable recommendations carousel**: a single-slide editorial carousel with a 7.5-second auto-advance dwell, a restrained accent progress bar integrated on the controls divider that freezes and resumes with the timer, manual play/pause (explicit Play resumes immediately from the frozen elapsed position), arrow-key and drag/swipe support, numbered indicators, pause on hover, focus, pointer hold, or hidden tab, reduced-motion awareness (autoplay and progress are disabled by default), and 44px controls.
- **Official profiles**: server-rendered profile directory and footer links driven by `lib/site.ts`. Only confirmed visible profiles render; inactive X and Reddit stay in `sameAs` structured data only.
- **Contact form security pipeline**: configuration check, honeypot, best-effort in-memory rate limiting, field and email validation, local heuristic screening, Cloudflare Turnstile, MX lookup, optional QuickEmailVerification and Gemini spam screening, SMTP delivery, and an asynchronous confirmation email. See [Contact form](#contact-form).
- **SEO, metadata, and PWA**: per-route metadata, self-referencing canonicals, Open Graph and Twitter cards, light dynamic 1200x630 Open Graph images for `/`, `/projects`, and case studies, Person and WebSite JSON-LD, `CollectionPage`/`BreadcrumbList` on `/projects`, Article/BreadcrumbList on case studies, web app manifest and icons, `robots.txt` with `/api/` disallowed, `sitemap.xml`, and security headers.
- **Accessibility and motion**: skip links, semantic landmarks and headings, visible focus outlines, minimum 44px targets, keyboard-operable dialogs and sheets with focus trapping and inert backgrounds, descriptive link and image text, and `prefers-reduced-motion` support.
- **Quality gate and CI**: TypeScript check, zero-warning ESLint, Vitest suite, production build, read-only production smoke script, and GitHub Actions workflows.

## Tech stack

- **Framework**: Next.js 15 (`15.5.31`, App Router) and React 19
- **Language**: TypeScript (strict)
- **Runtime and package manager**: Node.js `^22.12.0 || ^24.0.0 || >=26.0.0` (CI runs Node 22) and pnpm (`12.21.0`, pinned via `packageManager`)
- **Styling**: Tailwind CSS 3.4 with light semantic tokens, shadcn/ui components (`components/ui/`), Radix Slot, class-variance-authority, clsx, and tailwind-merge
- **Icons and fonts**: Lucide React; Fraunces and Schibsted Grotesk via `next/font/google`
- **Email**: Nodemailer over SMTP
- **Bot protection**: Cloudflare Turnstile (`@marsidev/react-turnstile`)
- **Optional screening and validation**: Google Gemini Decisions API for contact spam screening; QuickEmailVerification for email deliverability
- **Testing and tooling**: Vitest (`tests/unit/`), ESLint 9 with `--max-warnings=0`, and a dependency-free production smoke script
- **Images**: `next/image` with WebP and AVIF formats and long-lived caching

## Getting started

### Prerequisites

Node.js 22.12+ (supported ranges: `^22.12.0 || ^24.0.0 || >=26.0.0`; CI uses Node 22) and pnpm.

### Installation

1. Clone the repository and enter the directory:

   ```bash
   git clone https://github.com/notedwin-dev/edwin-portfolio.git
   cd edwin-portfolio
   ```

2. Install dependencies:

   ```bash
   pnpm install
   ```

3. Create the local environment file:

   ```bash
   cp .env.example .env.local
   ```

   Fill in `.env.local` using the variable reference below. Never commit `.env.local` or real credentials.

4. Start the development server:

   ```bash
   pnpm dev
   ```

5. Open [http://localhost:3000](http://localhost:3000).

### Environment variables

[.env.example](.env.example) contains placeholders for every variable.

| Variable | Required | Purpose |
| --- | --- | --- |
| `SMTP_HOST` | Contact form | SMTP host; defaults to `smtp.gmail.com` in code. |
| `SMTP_PORT` | Contact form | SMTP port; defaults to `587`. Port `465` enables implicit TLS. |
| `SMTP_USER` | Contact form | SMTP username and sender address. |
| `SMTP_PASS` | Contact form | SMTP password or app password. |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Contact form | Browser-side Cloudflare Turnstile site key. |
| `TURNSTILE_SECRET_KEY` | Contact form | Server-side Cloudflare Turnstile secret key. |
| `GITHUB_TOKEN` | Optional | Raises rate limits for `/api/github/repos`; without it the route uses unauthenticated limits. |
| `GEMINI_API_KEY` | Optional | Enables Google Gemini Decisions spam screening. Leave blank to use heuristics only. |
| `GEMINI_DECISION_MODEL` | Optional | Gemini model name; defaults to `gemini-decision-1`. |
| `CONTACT_AI_DAILY_LIMIT` | Optional | Best-effort per-instance daily cap for Gemini screening; defaults to `1000`. |
| `EMAIL_VALIDATION_API_KEY` | Optional | Enables QuickEmailVerification deliverability checks. Leave blank to rely on syntax and MX checks only. |

The site builds and runs without contact credentials, but the contact form reports that it is temporarily unavailable until SMTP and Turnstile are configured. Optional providers fail open: when `GEMINI_API_KEY` or `EMAIL_VALIDATION_API_KEY` is absent or unavailable, local heuristic screening and syntax plus MX checks still apply.

## Scripts and quality gate

| Command | Purpose |
| --- | --- |
| `pnpm dev` | Start the development server. |
| `pnpm build` | Build for production. ESLint and TypeScript errors fail the build. |
| `pnpm start` | Start the production server. |
| `pnpm typecheck` | Run `tsc --noEmit`. |
| `pnpm lint` | Run `eslint . --max-warnings=0`; warnings are errors. |
| `pnpm test` | Run the Vitest suite in `tests/unit/`. |
| `pnpm test:watch` | Run Vitest in watch mode. |
| `node scripts/smoke-prod.mjs` | Run read-only production checks, strict by default. |

`scripts/smoke-prod.mjs` accepts `--base-url=<url>` and repeatable or comma-separated `--allow-missing=<path>` flags. `--allow-missing` is intended only for pre-release checks when a new route is not live yet; it treats that route's 404 as a warning and removes it from the required sitemap URLs while still rejecting unknown sitemap entries. The scheduled workflow runs the strict check.

`next.config.mjs` does not ignore ESLint or TypeScript errors, and `pnpm lint` allows zero warnings. Run `pnpm typecheck`, `pnpm lint`, `pnpm test`, `pnpm build`, and `git diff --check` before opening a pull request. If a script is unavailable in a checkout, run the underlying tool directly (for example `pnpm exec tsc --noEmit`) and note it in the pull request. Docs-only changes may skip `pnpm build` and `pnpm test` when stated in the pull request.

The Vitest suite covers 13 files and 184 tests at this revision: case study content, media, contribution, tech-icon, visual-flow, and inline-link contracts (`case-studies.test.ts`); screenshot collection, dedupe, preview labels, lightbox dialog semantics, and server rendering (`case-study-lightbox.test.ts`); contact action ordering, rate limiting, and safe logging (`contact-actions.test.ts`); heuristic and Gemini screening (`contact-screening.test.ts`); QuickEmailVerification handling (`email-verification.test.ts`); original favicon bytes, metadata link, absence of generated icon overrides, and PWA manifest icon contracts (`favicon.test.ts`); the GitHub repositories route (`github-repos-route.test.ts`); official profile and footer rendering (`profiles.test.ts`); project media manifest assets, dimensions, video, and copy (`project-media.test.ts`); recommendation entries, avatars, 7.5-second dwell and progress timing, and carousel semantics (`recommendations.test.ts`); metadata, JSON-LD, robots, and sitemap contracts (`seo.test.ts`); smoke script behavior (`smoke-prod.test.ts`); and work-ledger data contracts (`work-cards.test.ts`).

CI (`.github/workflows/ci.yml`) runs on pull requests and pushes to `main` and `staging`, using Node 22: frozen install, test, typecheck, lint, and build. `.github/workflows/prod-smoke.yml` runs the read-only production smoke check weekly and on manual dispatch; it is not part of the pull request gate. See [CONTRIBUTING.md](CONTRIBUTING.md) for the full validation workflow.

## Project structure

```text
edwin-portfolio/
|-- app/                              # Next.js 15 App Router
|   |-- api/
|   |   `-- github/repos/route.ts     # GitHub repositories API (sanitizes descriptions, repo links only)
|   |-- projects/
|   |   |-- [slug]/
|   |   |   |-- opengraph-image.tsx   # Dynamic light 1200x630 case study Open Graph image
|   |   |   `-- page.tsx              # Static case study route (generateStaticParams, Article/BreadcrumbList JSON-LD)
|   |   |-- opengraph-image.tsx       # Dynamic light 1200x630 Open Graph image for /projects
|   |   `-- page.tsx                  # Server-rendered curated projects index, repo browser, CollectionPage/BreadcrumbList JSON-LD
|   |-- actions.ts                    # Contact server action (validation, Turnstile, screening, MX, SMTP)
|   |-- error.tsx                     # Route error boundary
|   |-- global-error.tsx              # Global error boundary
|   |-- globals.css                   # Light tokens, base typography, focus, and reduced-motion rules
|   |-- layout.tsx                    # Root layout, Fraunces and Schibsted Grotesk fonts, metadata, Person/WebSite JSON-LD
|   |-- manifest.ts                   # Web app manifest (/manifest.webmanifest, light theme, icons)
|   |-- not-found.tsx                 # Not found page with shared header and footer
|   |-- opengraph-image.tsx           # Dynamic light 1200x630 homepage Open Graph image
|   |-- page.tsx                      # Server Component homepage shell
|   |-- robots.ts                     # Generated robots.txt (allow /, disallow /api/, sitemap)
|   `-- sitemap.ts                    # Generated sitemap.xml (home, /projects, five case studies)
|-- components/                       # React components (Server Components by default)
|   |-- ui/                           # shadcn/ui primitives (badge, button, card, input, textarea)
|   |-- about.tsx                     # About section with My Story milestones and aligned Toolkit row (#about/#skills)
|   |-- architecture-flow.tsx         # Shared architecture diagram for case studies
|   |-- case-study-back-to-top.tsx    # Desktop case study back-to-top client island
|   |-- case-study-lightbox.tsx      # Screenshot preview carousel lightbox provider and dialog client island
|   |-- case-study-mobile-contents.tsx # Mobile sticky contents sheet (focus trap, inert background, scroll lock)
|   |-- case-study-page.tsx           # Case study layout: media, gallery, contributions, demos, steps, stack, sources, related
|   |-- case-study-toc.tsx            # Desktop sticky scrollspy table of contents
|   |-- contact.tsx                   # Contact form client island (Turnstile, useActionState, privacy note)
|   |-- content-demo.tsx              # Inline ProjectMedia demo frames for ContentItem.demo
|   |-- experience.tsx                # Experience timeline with folded Education (#experience/#education)
|   |-- github-repo-browser.tsx       # Paginated GitHub repository browser client island
|   |-- hero.tsx                      # Two-column hero with Fraunces name heading and lazy md+ portrait
|   |-- inline-text.tsx               # Safe inline https link renderer
|   |-- official-profiles.tsx         # Server-rendered grouped profile directory (#profiles)
|   |-- project-media.tsx             # Server-compatible Quiet Frame image figure
|   |-- project-plate.tsx             # 16:10 dark-matte ledger plate with full caption and credit
|   |-- project-video.tsx             # Server-compatible Quiet Frame native video figure (no autoplay)
|   |-- projects.tsx                  # Ink Selected Work section using WorkGallery
|   |-- recommendations.tsx           # Stone Recommendations section shell
|   |-- recommendations-carousel.tsx  # Pausable editorial carousel client island with 7.5s progress bar
|   |-- site-footer.tsx               # Shared ink footer with Explore links and visible profiles
|   |-- site-header.tsx               # Shared sticky header with client mobile menu dialog
|   |-- tech-stack.tsx                # Monochrome brand logo grid with labels and Lucide fallbacks
|   |-- visual-contributions.tsx      # Result stats, stage cards, and icon-led contribution cards
|   |-- visual-steps.tsx              # Accessible ordered visual step-flow figure
|   |-- work-gallery.tsx              # Shared single-column WorkGallery ledger (ink or paper tone)
|   `-- work-row.tsx                  # Editorial ledger row with stretched title link, plate, and actions
|-- lib/
|   |-- case-studies.ts               # Case study content, types, status, contributions, visual flows, related studies
|   |-- case-study-screenshots.ts     # Unique case study screenshot collection, preview labels, and carousel index helpers
|   |-- contact-screening.ts          # Local heuristic and optional Gemini contact screening
|   |-- email-verification.ts         # Optional QuickEmailVerification deliverability check
|   |-- featured-projects.ts          # Verified independent project data and links (communityProjects is empty)
|   |-- inline-links.ts               # Parser for safe https-only inline markdown links
|   |-- project-media.ts              # Typed project media manifest (covers, galleries, video, captions, credits)
|   |-- recommendation-timing.ts      # 7.5 second recommendation dwell clock and progress helpers
|   |-- site.ts                       # Site constants, profile registry (visible/sameAs), Person/WebSite data, default OG image
|   |-- tech-brand-icons.ts           # Local CC0 Simple Icons SVG paths for technology logos
|   |-- tech-icons.ts                 # Technology to brand or fallback icon resolver
|   |-- utils.ts                      # Utility helpers
|   `-- work-cards.ts                 # Typed ordered ledger data shared by homepage and /projects
|-- public/
|   |-- Edwin-Ng-Resume.pdf           # Downloadable resume
|   |-- favicon.ico                   # Static /favicon.ico mirror of the original icon bytes
|   |-- icons/                        # PWA manifest PNGs: icon-192.png, icon-512.png, icon-maskable-192.png, icon-maskable-512.png
|   |-- images/
|   |   |-- icon.ico                  # Original 32x32 favicon asset served through metadata.icons
|   |   |-- logo.png                  # Local logo asset
|   |   |-- profile-linkedin.jpg      # 800x800 LinkedIn portrait (hero and default social image)
|   |   |-- recommendations/          # alex-lalonde.jpg, harmony-nizam.jpg, mohamed-ashraf.jpg
|   |   |-- projects/                 # Project media assets by manifest key
|   |   |   |-- aimis/                # cover-dashboard.webp, gallery-feedback.webp, gallery-configuration.webp, gallery-profile.webp
|   |   |   |-- apspace/              # cover-empty-rooms.webp, gallery-room-schedule.webp
|   |   |   |-- devoverflow/          # cover.webp
|   |   |   |-- miss-valentina/       # cover.webp
|   |   |   |-- sudu-ai/              # cover-general-report.webp, gallery-form-page-2024.webp, gallery-form-layout-create-2024.webp, sidebar-prototype-july-2024.webm, sidebar-prototype-july-2024-poster.webp
|   |   |   `-- zenfinance/           # cover-live.webp, gallery-assets-live.webp, gallery-goals-live.webp, gallery-landing.webp
|-- scripts/
|   `-- smoke-prod.mjs                # Read-only production smoke checks (strict by default)
|-- tests/
|   `-- unit/
|       |-- case-studies.test.ts      # Case study content, media, contributions, visual flows, inline links
|       |-- case-study-lightbox.test.ts # Screenshot collection/dedupe, preview labels, lightbox dialog and SSR contracts
|       |-- contact-actions.test.ts   # Contact action ordering, limits, rate limiting, safe logging
|       |-- contact-screening.test.ts # Heuristic and Gemini screening logic
|       |-- email-verification.test.ts # QuickEmailVerification response handling
|       |-- favicon.test.ts          # Original favicon bytes, metadata icon link, no generated icon routes, PWA manifest icons
|       |-- github-repos-route.test.ts # GitHub API route behavior
|       |-- profiles.test.ts          # Official profiles directory and footer rendering/link contracts
|       |-- project-media.test.ts     # Media manifest assets, dimensions, video, and copy contracts
|       |-- recommendations.test.ts   # Recommendation entries, avatars, 7.5s dwell/progress timing, and carousel semantics/controls
|       |-- seo.test.ts               # Metadata, JSON-LD, robots, and sitemap contracts
|       |-- smoke-prod.test.ts        # Smoke script sitemap and allow-missing behavior
|       `-- work-cards.test.ts        # Work-ledger order, group, index, status, and link contracts
|-- docs/
|   |-- seo-audit.md                  # Historical pre-change SEO baseline audit
|   `-- seo-manual-checklist.md       # External SEO checklist, pending owner actions, and dated verification records
|-- .env.example                      # Required and optional environment variable placeholders
|-- .github/
|   |-- workflows/ci.yml              # Test, typecheck, lint, and build quality gate
|   |-- workflows/prod-smoke.yml      # Weekly and manual production smoke checks
|   |-- dependabot.yml                # Grouped monthly npm and GitHub Actions updates
|   `-- pull_request_template.md      # PR summary and validation checklist
|-- .gitignore                        # Ignored local and build files
|-- AGENTS.md                         # Architecture, design, media, SEO, and contributor context
|-- CONTRIBUTING.md                   # Branching, commit, release, and validation rules
|-- LICENSE                           # MIT License
|-- README.md                         # Project overview, setup, and architecture
|-- SECURITY.md                       # Private vulnerability reporting
|-- components.json                   # shadcn/ui configuration
|-- eslint.config.mjs                 # ESLint flat config
|-- next.config.mjs                   # Next.js config, image settings, security headers
|-- package.json                      # Scripts, dependencies, and Node engines
|-- pnpm-lock.yaml                    # Locked dependency graph
|-- pnpm-workspace.yaml               # pnpm 12 dependency overrides for transitive security patches
|-- postcss.config.mjs                # PostCSS and Tailwind pipeline
|-- tailwind.config.ts                # Light design tokens and font mappings
|-- tsconfig.json                     # TypeScript configuration
`-- vitest.config.mts                 # Vitest Node config with @/ alias
```

## Design, media, and content conventions

- **Design tokens and typography**: use the semantic tokens from `tailwind.config.ts` and `app/globals.css` (`bg-canvas`, `bg-stone`, `bg-surface`, `bg-ink`, `bg-ink-2`, `bg-ink-3`, `text-ink`, `text-muted`, `text-muted-ink`, `border-line`, `border-line-ink`, `text-accent`, `text-accent-ink`, `bg-live`, `bg-live-ink`, `text-danger`, `.site-container`, `.hairline`, `.hairline-ink`, `.text-balance`) and the 4/8/14px control, inner, and plate radii. The base palette is canvas `#F5F5F1`, stone `#EBE9E2`, surface `#FFFFFF`, ink `#131512`, muted `#5E6560`, accent `#2C4BDB`, live `#167A55`, line `#E2E4DF`, and danger `#B42318`, with ink-band variants. Fraunces is mapped to `font-display` for hero and project display headings; Schibsted Grotesk is mapped to `font-sans` for body and UI. Do not reintroduce dark-mode, HUD, gradient, glow, shadow, or pill-cluster styling.
- **Server and client boundaries**: keep pages, content, and metadata server-rendered, and push `"use client"` to interactive leaves. The homepage section client islands are `Contact` and `RecommendationsCarousel` (with `SiteHeader` as the shared chrome client component); `/projects` uses `GitHubRepoBrowser`, and case studies use the ToC, mobile contents sheet, back-to-top, and screenshot lightbox islands. Do not add scroll-reveal opacity gating that hides content without JavaScript.
- **Quiet Frame media**: show case-study imagery through `ProjectMedia` (hairline border, surface background, 12px radius, no shadow, 16:10 frame, caption and optional credit) and prototype clips through `ProjectVideo` (native controls, `muted`, `loop`, `playsInline`, `preload="metadata"`, poster, no autoplay, accessible label and description). Case-study covers, gallery frames, and inline `ContentDemo` frames pass a `previewLabel`, making the frame focusable and openable in the screenshot lightbox; the full collection takes the cover, gallery, then deduped inline demo assets from `lib/case-study-screenshots.ts`. Homepage and `/projects` `ProjectMedia`/ledger imagery do not pass `previewLabel`, so their markup and appearance are unchanged. Both media components read from the typed `lib/project-media.ts` manifest; homepage Selected Work and `/projects` imagery uses the shared `WorkGallery`/`WorkRow`/`ProjectPlate` ledger driven by `lib/work-cards.ts`. When replacing an image, give it a new unique filename and remove the old asset so Next.js image optimization and CDN caches cannot serve stale pixels.
- **Media provenance**: never fabricate screenshots, UI states, metrics, or captions, and never publish NSFW content, PII, credentials, confidential client information, private company source paths, private repository details, or private code.
  - **ZenFinance**: live owner-account captures from `finance.notedwin.dev` (December 2026) with account names visible and monetary amount numbers masked with solid opaque black bars; currency labels such as RM and MYR remain visible. `gallery-landing.webp` is a public landing page capture.
  - **AIMIS**: four real 1440x900 app captures from the Dev Candidate demo account (December 2026), with no email, credentials, keys, or personal data visible.
  - **SuDu.AI**: owner-authorized, sanitized December 2024 local demo/template captures, not live customer data. The sidebar prototype recording is an owner-approved, privacy-cleaned July 2024 WebM (352x1168, 4.633s, video-only, metadata stripped) with a WebP poster and the concise caption "Early sidebar prototype · July 2024." Do not publish company source paths or private code.
  - **ApSpace**: public ApSpace-Discord-Bot repository README screenshots of `/timetable` command replies (`cover-empty-rooms.webp` and `gallery-room-schedule.webp`, 1600x1000, June 2025 timetable data, not live availability). README screenshots showing an intake code, tutorial group, or personal schedule stay excluded.
  - **DevOverflow**: archived hosted demo Tags page with placeholder seeded demo data. It is a public repository with no live demo; do not add a live-demo claim or link.
  - **Miss Valentina**: legacy GitBook documentation card for an archived, offline project (`kind: "legacy"`). Legacy docs links are historical and do not imply a live app.
- **Accessibility and motion**: keep skip links, semantic landmarks and heading hierarchy, `aria-current`, descriptive link, button, and image text, visible `focus-visible` outlines (white on ink sections, accent on light surfaces), minimum 44px targets (`min-h-11`), keyboard-operable dialogs and sheets with focus trapping, inert backgrounds, scroll lock, Escape and backdrop dismissal, and focus restoration, plus `prefers-reduced-motion` handling for smooth scroll, transitions, and carousel rotation. The recommendations progress bar is visual only (`aria-hidden`); the slide counter, indicator labels, and polite live region remain the accessible status output.
- **Content and SEO sources**: content and metadata come from local modules in `lib/` (`site.ts`, `case-studies.ts`, `case-study-screenshots.ts`, `featured-projects.ts`, `project-media.ts`, `work-cards.ts`, `tech-icons.ts`, `inline-links.ts`), not a CMS. Keep the canonical origin `https://notedwin.dev` and do not add `notedwin.codes` links. SuDu.AI links use the canonical `https://www.sudu.ai`. Only confirmed visible profiles from `lib/site.ts` render publicly; X and Reddit stay `sameAs` only. Keep copy factual, statuses and captions truthful, and docs free of emojis, em dashes, and en dashes. Update `docs/seo-manual-checklist.md` when release or verification state changes; do not perform owner-only external actions as part of a code change.

## Contact form

The form is implemented in `components/contact.tsx` (client) and `app/actions.ts` (server action), with screening and verification helpers in `lib/contact-screening.ts` and `lib/email-verification.ts`.

### Setup

1. **Cloudflare Turnstile**: create a widget in the Cloudflare dashboard and set `NEXT_PUBLIC_TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY` in `.env.local` and production. The widget uses the light theme. Reset the single-use widget after every action result.
2. **SMTP**: configure `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, and `SMTP_PASS`. For Gmail, enable 2FA and use an App Password. Other providers work when they allow SMTP access. Both SMTP credentials and the Turnstile secret are required for the form to submit.
3. **Optional Gemini spam screening**: set `GEMINI_API_KEY` to enable Google Gemini Decisions API screening. Only the message subject and body are sent; name, email, and IP address are not sent. `GEMINI_DECISION_MODEL` defaults to `gemini-decision-1`, and `CONTACT_AI_DAILY_LIMIT` defaults to `1000` as a best-effort per-instance daily cap consumed only after Turnstile and local screening pass. Free-tier Gemini data may be used to improve Google products. When the key is absent, the budget is exhausted, or the API fails, screening falls back to heuristics.
4. **Optional email deliverability validation**: set `EMAIL_VALIDATION_API_KEY` to enable QuickEmailVerification after syntax, Turnstile, and MX checks. The free tier provides 100 credits per day (daily reset, no card required). The sender's email address is sent for verification. When the key is absent, the provider is unavailable, or it returns a transient or unrecognized failure, the check fails open and syntax plus MX checks still apply. Clearly invalid, undeliverable, disposable, or unsafe addresses are rejected; unknown, catch-all, role, and free-provider addresses are allowed conservatively.

### Security and privacy

`app/actions.ts` runs the submission pipeline in this order:

1. Check SMTP and Turnstile configuration.
2. Check the `website_url` honeypot. A filled value returns a fake success without recording attempts or calling external services.
3. Resolve the client IP and check the best-effort in-memory rate limit.
4. Check for a missing Turnstile token; missing tokens count in the per-IP attempt bucket and return early.
5. Validate required fields, length limits, control characters, and email syntax. Local failures are not counted in rate-limit buckets.
6. Run zero-cost local heuristic spam screening; obvious spam and outreach exit before external calls and are not counted.
7. Record the per-IP attempt, then verify Turnstile (10 second timeout).
8. Check and record the global verified-submission quota only after Turnstile succeeds.
9. Run a local DNS MX lookup (3 second timeout).
10. Run the optional QuickEmailVerification check (4 second timeout).
11. Apply optional Gemini screening after a local heuristic recheck, using Gemini Decisions choice scores and a classifier-manipulation check with explicit thresholds.
12. Send the SMTP owner notification, then schedule the confirmation email with `after()` (fire-and-forget fallback if `after()` throws).

Rate limiting uses a 10-minute window with 5 attempts per IP and 60 verified submissions globally. The in-memory IP map is pruned when it exceeds 1,000 tracked IPs: crossing the threshold removes only entries with no recent attempts, so 1,000 is a pruning threshold rather than a hard cap. Client IP resolution takes the first valid IP from `x-vercel-forwarded-for`, `cf-connecting-ip`, `x-real-ip`, then the rightmost hop of `x-forwarded-for`; invalid values are skipped and an unresolved IP uses the `unknown` bucket. The limiter and Gemini daily budget live in memory per serverless instance only, are not shared across instances or regions, and reset on cold start or redeploy. They are defense-in-depth; Turnstile remains the primary bot gate.

Logging is metadata-only: never log API keys, email addresses, or message content. Error logs use sanitized error names plus an optional numeric SMTP response code (100-599), HTTP status or generic error names, or Turnstile error codes; raw provider errors, response bodies, and submission content are not logged. When enabled, the sender's email address is sent to QuickEmailVerification and the subject and message are sent to Gemini; name and IP are not sent to either. The form privacy note mentions Google Gemini and third-party email verification. Without the optional keys, heuristic screening and syntax plus MX checks still run. Keep this section, `.env.example`, and the form privacy note aligned when changing providers or data flow.

## Deployment

The site is deployed with Next.js on Vercel behind Cloudflare. Production deployments come from `main`; `staging` is the integration branch. Never push directly to or force-push `main` or `staging`; changes arrive through pull requests. See [CONTRIBUTING.md](CONTRIBUTING.md) for branching, release, hotfix, and sync rules.

### Vercel

1. Push the repository to GitHub.
2. Connect the repository to [Vercel](https://vercel.com).
3. Add the environment variables from `.env.example` in the Vercel dashboard.
4. Deploy automatically on push to the deployment branch.

Do not make deployment, DNS, external account, or third-party service changes without explicit owner authorization.

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request. It covers the branching model, Conventional Commits, release flow, dependency updates, and validation commands. See [AGENTS.md](AGENTS.md) for architecture, design, media, SEO, and contact pipeline context.

For security issues, do not open a public issue. Follow [SECURITY.md](SECURITY.md).

## License

This project is open source and available under the [MIT License](LICENSE). Copyright (c) 2026 Edwin Ng.

## Acknowledgments

- [Next.js](https://nextjs.org/) - React framework
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [shadcn/ui](https://ui.shadcn.com/) - Component collection
- [Lucide](https://lucide.dev/) - Icons
- [Schibsted Grotesk](https://fonts.google.com/specimen/Schibsted+Grotesk) - Typeface via Google Fonts
- [Fraunces](https://fonts.google.com/specimen/Fraunces) - Display typeface via Google Fonts
- [Vercel](https://vercel.com/) - Deployment platform

---

**Edwin Ng (NotEdwin)** - Full-Stack Web Developer
[Contact](mailto:hi@notedwin.dev) | [LinkedIn](https://www.linkedin.com/in/edwin-ng2404) | [GitHub](https://github.com/notedwin-dev)
