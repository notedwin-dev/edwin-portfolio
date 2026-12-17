# Edwin Ng - Portfolio Website

A modern, responsive portfolio website built with Next.js 15, showcasing the work and experience of Edwin Ng (NotEdwin), Full-Stack Web Developer.

Live site: [https://notedwin.dev](https://notedwin.dev)

## Features

- **Modern Design**: Clean, professional aesthetic with dark theme and gradient accents
- **Timeline Navigation**: Interactive sidebar with smooth scroll detection and section highlighting
- **Responsive Layout**: Adaptive margins for sidebar visibility on different screen sizes
- **Interactive Home Sections**:
  - Hero with animated profile photo
  - About with skills showcase
  - Official profiles directory (professional, YouTube, and social links)
  - Experience timeline
  - Professional recommendations
  - Education
  - Featured projects
  - Contact form with Cloudflare Turnstile protection, optional Gemini Decisions API spam screening (falls back to heuristics when unconfigured), optional ZeroBounce email deliverability validation (syntax and MX checks still apply and fail open when unconfigured), and email delivery
- **Projects and Case Studies**: `/projects` lists GitHub repositories and curated case studies; `/projects/[slug]` renders full case studies for ZenFinance, SuDu.AI, and Miss Valentina
- **SEO**: Per-route metadata, canonical URLs, Open Graph and Twitter cards, Person JSON-LD, `robots.txt`, and `sitemap.xml`
- **Smooth Animations**: Cascading entrance animations and hover effects

## Tech Stack

- **Framework**: Next.js 15 (App Router, pinned to `15.5.31`)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Icons**: Lucide React
- **Email**: Nodemailer over SMTP
- **Email Validation**: Syntax + MX checks with optional ZeroBounce API verification
- **Spam Screening**: Heuristic checks with optional Google Gemini Decisions API screening
- **Bot Protection**: Cloudflare Turnstile
- **Image Optimization**: Next.js Image component with WebP/AVIF support
- **Font**: Inter (Google Fonts)
- **Package Manager**: pnpm

## Installation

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
   # Subject/message content is sent for screening; falls back to heuristics when unset.
   GEMINI_API_KEY=
   GEMINI_DECISION_MODEL=gemini-decision-1
   CONTACT_AI_DAILY_LIMIT=1000

   # ZeroBounce email validation (optional; syntax + MX checks still apply and fail open)
   EMAIL_VALIDATION_API_KEY=
   ```

   The contact form requires both Turnstile variables. `GITHUB_TOKEN` is optional; without it the GitHub API uses unauthenticated rate limits. Contact spam screening optionally uses the Gemini Decisions API (free-tier-friendly); when `GEMINI_API_KEY` is absent it falls back to heuristics. Email deliverability is optionally checked through the ZeroBounce API; when `EMAIL_VALIDATION_API_KEY` is absent or the provider is unavailable, syntax and MX checks still apply and the check fails open. Never commit `.env.local` or real keys.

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
pnpm build        # Build for production
pnpm start        # Start production server
pnpm lint         # Run ESLint
pnpm typecheck    # Run TypeScript checking (tsc --noEmit)
```

If the `typecheck` script is unavailable in your checkout, run `pnpm exec tsc --noEmit` directly.

`next.config.mjs` ignores ESLint and TypeScript errors during `next build`, so run `pnpm typecheck` and `pnpm lint` explicitly. See [CONTRIBUTING.md](CONTRIBUTING.md) for the full validation workflow.

## Project Structure

```text
edwin-portfolio/
|-- app/                              # Next.js 15 App Router
|   |-- actions.ts                    # Contact form server action (SMTP + Turnstile)
|   |-- api/
|   |   |-- github/repos/route.ts     # GitHub repositories API
|   |   `-- opengraph/route.ts        # Open Graph image scraper API
|   |-- projects/
|   |   |-- [slug]/page.tsx           # Case study route
|   |   `-- page.tsx                  # Projects and case studies listing
|   |-- globals.css                   # Global styles
|   |-- layout.tsx                    # Root layout, metadata, Person JSON-LD
|   |-- page.tsx                      # Home page
|   |-- robots.ts                     # Generated robots.txt
|   `-- sitemap.ts                    # Generated sitemap.xml
|-- components/                       # React components
|   |-- ui/                           # shadcn/ui components
|   |-- about.tsx                     # About section
|   |-- architecture-flow.tsx         # Case study architecture diagram
|   |-- case-study-page.tsx           # Case study layout
|   |-- contact.tsx                   # Contact form
|   |-- education.tsx                 # Education section
|   |-- experience.tsx                # Experience timeline
|   |-- footer.tsx                    # Home footer
|   |-- github-repo-browser.tsx       # GitHub repository browser
|   |-- hero.tsx                      # Hero section
|   |-- main-content.tsx              # Main content layout wrapper
|   |-- navigation.tsx                # Top navigation
|   |-- official-profiles.tsx         # Official profiles directory
|   |-- projects.tsx                  # Featured projects section
|   |-- recommendations.tsx           # Professional recommendations
|   |-- sidebar.tsx                   # Timeline sidebar
|   |-- site-footer.tsx               # Shared site footer
|   |-- skills.tsx                    # Skills section
|   `-- theme-provider.tsx            # Theme provider
|-- docs/
|   |-- seo-audit.md                  # Historical SEO baseline audit
|   `-- seo-manual-checklist.md       # External SEO checklist and monitoring log
|-- hooks/                            # Custom React hooks
|-- lib/
|   |-- case-studies.ts               # Case study content and case-study URLs
|   |-- featured-projects.ts          # Featured project data
|   |-- site.ts                       # Site constants, profiles, Person JSON-LD
|   `-- utils.ts                      # Utility functions
|-- public/
|   |-- images/                       # Profile, logo, icon, and recommendation images
|   `-- Edwin-Ng-Resume.pdf           # Downloadable resume
|-- styles/                           # Additional styles
|-- .env.example                      # Required and optional environment variables
|-- .github/                          # Dependabot config and pull request template
|-- CONTRIBUTING.md                   # Branching, release, and validation rules
|-- SECURITY.md                       # Private vulnerability reporting
|-- LICENSE                           # MIT License
`-- ...config files
```

## Deployment

This site is deployed with Next.js on Vercel behind Cloudflare. Repository branch and release rules are documented in [CONTRIBUTING.md](CONTRIBUTING.md).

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
   - Set `GEMINI_API_KEY` to enable AI spam screening (free-tier-friendly).
   - Optionally override `GEMINI_DECISION_MODEL` (default `gemini-decision-1`) and `CONTACT_AI_DAILY_LIMIT` (default `1000`).
   - Without `GEMINI_API_KEY`, screening falls back to heuristics. Never commit real keys.

3. **Optional email deliverability validation (ZeroBounce)**
   - Set `EMAIL_VALIDATION_API_KEY` to enable ZeroBounce email verification.
   - When the key is absent or ZeroBounce is unavailable, syntax and MX checks still apply and the check fails open.
   - Validation reduces invalid addresses but does not guarantee delivery.

4. **SMTP (Gmail recommended)**
   - Enable 2FA on the Gmail account.
   - Generate an App Password.
   - Use the App Password in `SMTP_PASS`.

5. **Other email providers**
   - Update `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, and `SMTP_PASS` in `.env.local`.
   - Ensure the provider allows SMTP access.

### Contact form data and security notes

- When enabled, contact messages (subject and message content) are sent to the Google Gemini Decisions API for spam screening. Free-tier Gemini data may be used to improve Google products.
- When `EMAIL_VALIDATION_API_KEY` is configured, the sender's email address is sent to ZeroBounce to check deliverability.
- Without these optional keys the form still runs with heuristic screening and syntax/MX checks.
- Do not put secrets, tokens, or personal data in the repository or in contact-form test messages committed to the repository.

## Contributing

Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request. It covers the branching model, commit conventions, release flow, and validation commands.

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
