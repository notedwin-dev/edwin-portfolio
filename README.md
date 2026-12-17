# Edwin Ng - Portfolio Website

A modern, responsive portfolio website built with Next.js 15, showcasing the work and experience of Edwin Ng (NotEdwin), Full-Stack Web Developer.

Live site: [https://notedwin.dev](https://notedwin.dev)

> **Release status:** Production `main` is v0.2.4. Unreleased Wave 2 work (on `staging` and in open Wave 2 pull requests) includes the AIMIS case study, dynamic Open Graph cards, `/projects` structured data, PWA manifest/icons, the server-rendered homepage, the canonical SuDu.AI link, and Vitest/production smoke tooling. None of it is live on production until a release is cut. See [docs/seo-manual-checklist.md](docs/seo-manual-checklist.md).

## Features

- **Modern Design**: Clean, professional aesthetic with dark theme and gradient accents
- **Timeline Navigation**: Interactive sidebar with scroll-spy section highlighting and smooth scrolling (reduced-motion aware)
- **Responsive Layout**: Adaptive margins for sidebar visibility on different screen sizes
- **Server-Rendered Home Sections**: `app/page.tsx` is a Server Component with `components/home-shell.tsx` as the shell client island and `components/contact.tsx` as the form client island; all sections render in the initial HTML without scroll-reveal gating
  - Hero with profile photo and gradient ring
  - About with skills showcase
  - Official profiles directory (professional, YouTube, and social links)
  - Experience timeline
  - Professional recommendations
  - Education
  - Featured projects
  - Contact form with Cloudflare Turnstile protection, optional Gemini Decisions API spam screening (category probabilities plus heuristics, falling back to heuristics when unconfigured or unavailable), optional QuickEmailVerification deliverability validation (local syntax and MX checks still apply; the provider check fails open when unconfigured or unavailable), and email delivery
- **Projects and Case Studies**: `/projects` lists GitHub repositories and curated case studies with `CollectionPage` and `BreadcrumbList` JSON-LD plus a dynamic Open Graph card; `/projects/[slug]` renders full case studies for ZenFinance, AIMIS, SuDu.AI, and Miss Valentina. External links use verified canonical destinations (for example SuDu.AI links to `https://www.sudu.ai`)
- **SEO**: Per-route metadata, canonical URLs, Open Graph and Twitter cards, dynamic Open Graph images (homepage, `/projects`, and case studies), Person and WebSite JSON-LD, `CollectionPage`/`BreadcrumbList` JSON-LD on `/projects`, Article and BreadcrumbList JSON-LD on case studies, web app manifest and app icons, `robots.txt` (allows `/`, disallows `/api/`), and `sitemap.xml`
- **Quality Gate**: TypeScript check, zero-warning ESLint, Vitest tests, and a production build enforced locally and in CI, plus a read-only production smoke script
- **Motion**: Smooth scrolling, subtle hover effects, and reduced-motion support for navigation

## Tech Stack

- **Framework**: Next.js 15 (App Router, pinned to `15.5.31`)
- **Language**: TypeScript
- **Runtime and Package Manager**: Node.js 22.12+ (see `engines` in `package.json`; CI runs Node 22), pnpm
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Icons**: Lucide React
- **Email**: Nodemailer over SMTP
- **Email Validation**: Syntax + MX checks with optional QuickEmailVerification API verification (free tier: 100 credits/day, resets daily, no card required)
- **Spam Screening**: Heuristic checks with optional Google Gemini Decisions API screening
- **Bot Protection**: Cloudflare Turnstile
- **Testing**: Vitest (`pnpm test`; tests in `tests/unit/`)
- **Production Smoke Checks**: Read-only `scripts/smoke-prod.mjs` (weekly/manual workflow)
- **Image Optimization**: Next.js Image component with WebP/AVIF support
- **Font**: Inter (Google Fonts)

## Installation

Prerequisites: Node.js 22.12+ (see `engines` in `package.json`) and pnpm.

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
node scripts/smoke-prod.mjs # Check production; pass --allow-missing=/projects/aimis pre-release
```

If a script is unavailable in your checkout, run the underlying tool directly (for example `pnpm exec tsc --noEmit`) and note it in the pull request.

`next.config.mjs` no longer ignores ESLint or TypeScript errors: both are enforced during `next build`. `pnpm lint` uses `eslint . --max-warnings=0`, so warnings fail the check. Run `pnpm typecheck`, `pnpm lint`, `pnpm test`, and `pnpm build` before pushing; the quality gate must pass with zero lint warnings before merge. See [CONTRIBUTING.md](CONTRIBUTING.md) for the full validation workflow and CI requirements.

`pnpm test` runs the Vitest suite in `tests/unit/` configured by `vitest.config.mts`. `node scripts/smoke-prod.mjs` performs read-only checks against production; `.github/workflows/prod-smoke.yml` runs it weekly and on manual dispatch and is not part of the PR gate. CI (`.github/workflows/ci.yml`) runs `pnpm test`, `pnpm typecheck`, `pnpm lint`, and `pnpm build` on Node 22.

Production v0.2.4 does not yet include `/projects/aimis`, so a local strict smoke run fails on that route until the next release. Pass `--allow-missing=/projects/aimis` when checking pre-release; that mode skips the missing route in both the HTML and sitemap checks while still requiring every other canonical page and rejecting unknown sitemap URLs.

## Project Structure

```text
edwin-portfolio/
|-- app/                              # Next.js 15 App Router
|   |-- actions.ts                    # Contact form server action (validation, screening, SMTP)
|   |-- api/
|   |   `-- github/repos/route.ts     # GitHub repositories API
|   |-- projects/
|   |   |-- [slug]/
|   |   |   |-- opengraph-image.tsx   # Dynamic case study Open Graph image
|   |   |   `-- page.tsx              # Case study route (static params + JSON-LD)
|   |   |-- opengraph-image.tsx       # Dynamic 1200x630 OG/Twitter card for /projects
|   |   `-- page.tsx                  # Projects/case studies listing + CollectionPage/BreadcrumbList JSON-LD
|   |-- apple-icon.tsx                # Apple touch icon
|   |-- error.tsx                     # Route error boundary
|   |-- global-error.tsx              # Global error boundary
|   |-- globals.css                   # Global styles
|   |-- icon.tsx                      # Generated favicon
|   |-- layout.tsx                    # Root layout, metadata, Person/WebSite JSON-LD
|   |-- manifest.ts                   # Web app manifest (/manifest.webmanifest, icons in /icons/)
|   |-- not-found.tsx                 # Not found page
|   |-- opengraph-image.tsx           # Dynamic homepage Open Graph image
|   |-- page.tsx                      # Server Component homepage composition (HomeShell + Contact islands)
|   |-- robots.ts                     # Generated robots.txt (allow /, disallow /api/, sitemap)
|   `-- sitemap.ts                    # Generated sitemap.xml (home, /projects, four case studies)
|-- components/                       # React components
|   |-- ui/                           # shadcn/ui components (badge, button, card, input, textarea)
|   |-- about.tsx                     # About section (server-rendered)
|   |-- architecture-flow.tsx         # SuDu.AI case study architecture diagram
|   |-- case-study-back-to-top.tsx    # Case study back-to-top control
|   |-- case-study-mobile-contents.tsx # Case study mobile contents menu
|   |-- case-study-page.tsx           # Case study layout
|   |-- contact.tsx                   # Contact form (client component: form, Turnstile, action state)
|   |-- education.tsx                 # Education section (server-rendered)
|   |-- experience.tsx                # Experience timeline (server-rendered)
|   |-- footer.tsx                    # Home footer
|   |-- github-repo-browser.tsx       # GitHub repository browser
|   |-- hero.tsx                      # Hero section (server-rendered)
|   |-- home-shell.tsx                # Only home shell client island (sidebar/drawer state)
|   |-- inner-site-header.tsx         # Header for inner routes
|   |-- navigation.tsx                # Top navigation
|   |-- official-profiles.tsx         # Official profiles directory (server-rendered)
|   |-- projects.tsx                  # Featured projects section (server-rendered)
|   |-- recommendations.tsx           # Professional recommendations (server-rendered)
|   |-- sidebar.tsx                   # Timeline sidebar (scroll-spy)
|   |-- site-footer.tsx               # Shared site footer
|   `-- skills.tsx                    # Skills section (server-rendered)
|-- lib/
|   |-- case-studies.ts               # Case study content, types, and case-study URLs
|   |-- contact-screening.ts          # Heuristic + optional Gemini contact screening
|   |-- email-verification.ts         # Optional QuickEmailVerification deliverability check
|   |-- featured-projects.ts          # Featured project data and verified links
|   |-- site.ts                       # Site constants, profiles, Person JSON-LD
|   `-- utils.ts                      # Utility functions
|-- public/
|   |-- favicon.ico                   # Static /favicon.ico fallback
|   |-- icons/                        # icon-192.png, icon-512.png, icon-maskable-192.png, icon-maskable-512.png
|   |-- images/                       # Profile, logo, icon, and recommendation images
|   `-- Edwin-Ng-Resume.pdf           # Downloadable resume
|-- scripts/
|   `-- smoke-prod.mjs                # Read-only production smoke checks (strict by default)
|-- tests/
|   `-- unit/                         # Vitest unit/contract tests (case studies, SEO, contact, API route)
|-- docs/
|   |-- seo-audit.md                  # Historical SEO baseline audit
|   `-- seo-manual-checklist.md       # External SEO checklist and monitoring log
|-- .env.example                      # Required and optional environment variables
|-- .github/
|   |-- workflows/ci.yml              # Typecheck, lint, test, and build quality gate
|   |-- workflows/prod-smoke.yml      # Weekly + manual production smoke checks
|   |-- dependabot.yml                # Grouped monthly dependency updates
|   `-- pull_request_template.md      # PR summary and validation checklist
|-- AGENTS.md                         # Architecture and contributor context for agents
|-- CONTRIBUTING.md                   # Branching, release, and validation rules
|-- SECURITY.md                       # Private vulnerability reporting
|-- LICENSE                           # MIT License
|-- vitest.config.mts                 # Vitest Node config with @/ alias
`-- ...config files
```

## Deployment

This site is deployed with Next.js on Vercel behind Cloudflare. Repository branch and release rules are documented in [CONTRIBUTING.md](CONTRIBUTING.md).

No release has been cut for Wave 2: `main` remains v0.2.4, and items marked unreleased above are not live on production until they reach `main` through the release flow.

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

2. **Optional spam screening (Gemini Decisions API)**
   - Set `GEMINI_API_KEY` to enable AI spam screening (free-tier-friendly). Only the message subject and body are sent; name, email, and IP address are not sent to Gemini.
   - Optionally override `GEMINI_DECISION_MODEL` (default `gemini-decision-1`) and `CONTACT_AI_DAILY_LIMIT` (default `1000`, a best-effort per-instance daily cap).
   - Without `GEMINI_API_KEY`, or when the API is unavailable, screening falls back to the heuristic prefilter. Never commit real keys.

3. **Optional email deliverability validation (QuickEmailVerification)**
   - Set `EMAIL_VALIDATION_API_KEY` to enable QuickEmailVerification email verification. It runs after local syntax and MX checks and before Turnstile so an invalid submission does not consume the single-use captcha token.
   - QuickEmailVerification's free tier provides 100 credits/day (resets daily, no card required). Credits are not consumed for `unknown` results.
   - When the key is absent or the provider is unavailable, syntax and MX checks still apply and the check fails open. When the provider responds, clearly invalid/undeliverable and disposable addresses are rejected; unknown, catch-all, role, and free-provider addresses are allowed conservatively.
   - Validation reduces invalid addresses but does not guarantee delivery.

4. **SMTP (Gmail recommended)**
   - Enable 2FA on the Gmail account.
   - Generate an App Password.
   - Use the App Password in `SMTP_PASS`.

5. **Other email providers**
   - Update `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, and `SMTP_PASS` in `.env.local`.
   - Ensure the provider allows SMTP access.

### Contact form data and security notes

- Submission order: configuration check, honeypot, best-effort in-memory rate limit, field validation, email syntax and MX checks, optional QuickEmailVerification check, heuristic prefilter plus optional Gemini Decisions API screening, Turnstile verification, owner notification email, and an asynchronous confirmation email.
- When enabled, the contact message subject and body are sent to the Google Gemini Decisions API for spam screening. Name, email, and IP address are not included. Free-tier Gemini data may be used to improve Google products.
- When `EMAIL_VALIDATION_API_KEY` is configured, the sender's email address is sent to QuickEmailVerification to check deliverability. The form's privacy note tells visitors that their email address may be checked by a third-party email verification provider.
- Without these optional keys the form still runs with heuristic screening and syntax/MX checks.
- In-memory rate limiting and the Gemini daily cap are best-effort per serverless instance only; Turnstile remains the primary bot gate.
- Do not put secrets, tokens, or personal data in the repository or in contact-form test messages committed to the repository.

## Contributing

Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request. It covers the branching model, commit conventions, release flow, and validation commands. See [AGENTS.md](AGENTS.md) for concise architecture and content guidelines.

For security issues, do not open a public issue. Follow [SECURITY.md](SECURITY.md).

## License

This project is open source and available under the [MIT License](LICENSE). Copyright (c) 2026 Edwin Ng.

## Acknowledgments

- [Next.js](https://nextjs.org/) - The React framework
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [shadcn/ui](https://ui.shadcn.com/) - Component collection
- [Lucide](https://lucide.dev/) - Icons
- [Vercel](https://vercel.com/) - Deployment platform

---

**Edwin Ng (NotEdwin)** - Full-Stack Web Developer
[Contact](mailto:hi@notedwin.dev) | [LinkedIn](https://www.linkedin.com/in/edwin-ng2404) | [GitHub](https://github.com/notedwin-dev)
