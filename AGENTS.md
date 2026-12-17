# Contributor and Agent Context

Practical context for working in this repository. User-facing setup lives in [README.md](README.md); branching, commits, and releases live in [CONTRIBUTING.md](CONTRIBUTING.md); security reporting lives in [SECURITY.md](SECURITY.md).

## Stack and layout

- Next.js 15 (App Router, pinned to `15.5.31`), React 19, TypeScript (strict), Tailwind CSS, shadcn/ui, Lucide icons.
- Runtime/tooling: Node.js 22.12+ (see `engines` in `package.json`; CI runs Node 22) and pnpm (pinned via `packageManager`).
- Content is data-driven through local modules, not a CMS:
  - `lib/site.ts` - canonical site URL/name/description, profile registry (`visible` and `sameAs` flags), Person and WebSite JSON-LD data. Single source of truth for URLs; do not hard-code profile URLs in components.
  - `lib/case-studies.ts` - case study types, content, `getCaseStudy`, `getCaseStudyUrl`. Case study routes and sitemap entries derive from `caseStudies`.
  - `lib/featured-projects.ts` - featured project cards and links.
- Routes: `/` (`app/page.tsx`), `/projects` (`app/projects/page.tsx`), `/projects/[slug]` (`app/projects/[slug]/page.tsx`), `/api/github/repos`, and generated `/manifest.webmanifest` (`app/manifest.ts`). Contact form logic is in `app/actions.ts`.
- Homepage sections are server-rendered data/components (`hero.tsx`, `about.tsx`, `official-profiles.tsx`, `skills.tsx`, `experience.tsx`, `recommendations.tsx`, `education.tsx`, `projects.tsx`, `footer.tsx`). `components/case-study-page.tsx`, `case-study-back-to-top.tsx`, `case-study-mobile-contents.tsx`, and `architecture-flow.tsx` support the case study routes.

## App Router and RSC guideline

- Prefer Server Components and push `"use client"` to interactive leaves. Keep new content and metadata server-rendered where possible.
- `app/page.tsx` is a Server Component. `components/home-shell.tsx` is the only home shell client island (it manages sidebar/drawer state); `components/contact.tsx` remains a client component for the form, Turnstile, and `useActionState` logic. All other homepage sections are Server Components rendered in the initial HTML with no IntersectionObserver opacity/reveal gating. Do not reintroduce reveal gating that hides content when JavaScript is unavailable.
- Case study routes are statically generated (`generateStaticParams`, `dynamicParams = false`) and export route metadata plus Article/BreadcrumbList JSON-LD. `/projects` is server-rendered and emits `CollectionPage` (with `ItemList`/`Article` references) and `BreadcrumbList` JSON-LD.

## SEO and metadata patterns

- Set `metadataBase`, a self-referencing canonical (`alternates.canonical`), description, and Open Graph/Twitter fields per route. Root defaults and Person/WebSite JSON-LD live in `app/layout.tsx` using `lib/site.ts`.
- Dynamic OG images live in `app/opengraph-image.tsx`, `app/projects/opengraph-image.tsx`, and `app/projects/[slug]/opengraph-image.tsx` (1200x630). `/projects` emits `CollectionPage` and `BreadcrumbList` JSON-LD; case studies emit Article and BreadcrumbList JSON-LD.
- `app/manifest.ts` declares the web app manifest referencing `public/icons/` (192/512 standard and maskable PNGs); `public/favicon.ico` provides a static `/favicon.ico` fallback alongside `app/icon.tsx` and `app/apple-icon.tsx`.
- `app/robots.ts` allows crawling, disallows `/api/`, and declares the sitemap; `app/sitemap.ts` emits `/`, `/projects`, and every case study from `caseStudies` (four case studies, including `/projects/aimis`). Update the stable `lastModified` dates in `app/sitemap.ts` when page content changes; do not emit build time.
- Keep `https://notedwin.dev` canonical. Do not add `notedwin.codes` references. Reddit and inactive X stay `sameAs` only and are not rendered publicly. SuDu.AI external links and sources use the canonical `https://www.sudu.ai` (bare `sudu.ai` redirects).
- `docs/seo-audit.md` is a historical baseline; do not treat its findings as current work. `docs/seo-manual-checklist.md` tracks released verification and pending owner-only actions (GSC, external profiles, DNS/Cloudflare, crawler policy). Never perform those external actions as part of a code change.

## Contact form security pipeline

`app/actions.ts` runs checks in this order; do not reorder casually:

1. SMTP and Turnstile configuration check.
2. Honeypot field (`website_url`).
3. Best-effort in-memory rate limit (per IP and global; per serverless instance only).
4. Required field, length, control-character, and email syntax validation.
5. Local MX lookup (3s timeout).
6. Optional QuickEmailVerification check (`lib/email-verification.ts`, `EMAIL_VALIDATION_API_KEY`, endpoint `https://api.quickemailverification.com/v1/verify`, 4s timeout). Free tier: 100 credits/day, daily reset, no card. Fails open when unconfigured/unavailable after syntax+MX; rejects clearly invalid/disposable/unsafe addresses and allows unknown/catch-all/role/free-provider addresses conservatively.
7. Spam screening (`lib/contact-screening.ts`): high-precision heuristic prefilter, then optional Google Gemini Decisions API `choice` percentages plus classifier-manipulation check with explicit thresholds. Falls back to heuristics when `GEMINI_API_KEY` is absent or the API fails. `CONTACT_AI_DAILY_LIMIT` (default 1000) is a best-effort per-instance cap. Only subject and message are sent to Gemini.
8. Turnstile verification. Screening and email checks run before Turnstile so invalid submissions do not consume the single-use captcha token.
9. SMTP owner notification, then confirmation email scheduled with `after()`.

Privacy and logging: never log API keys, email addresses, or message content. The sender's email address is sent to QuickEmailVerification when configured; subject and message go to Gemini when configured; name and IP are not sent to either. The form's privacy note mentions Google Gemini and third-party email verification. Keep `README.md`, `.env.example`, and the form note aligned when changing providers or data flow. Never commit real keys; `.env.example` carries placeholders only.

## Quality gate

- Require zero lint warnings: `pnpm lint` runs `eslint . --max-warnings=0`.
- `next.config.mjs` does not ignore ESLint or TypeScript errors; both fail `next build`.
- Local validation: `pnpm typecheck`, `pnpm lint`, `pnpm test` (Vitest, tests in `tests/unit/` configured by `vitest.config.mts`), `pnpm build`, `git diff --check`. `pnpm test:watch` runs Vitest in watch mode. If a script is missing in a checkout, run the underlying tool directly and note it in the PR. Docs-only PRs may skip `pnpm build` / `pnpm test` when stated.
- CI (`.github/workflows/ci.yml`) runs the quality gate (typecheck, lint, test, build) on Node 22. Do not merge with failing CI or lint warnings.
- `.github/workflows/prod-smoke.yml` runs the read-only `scripts/smoke-prod.mjs` against production on manual dispatch and a weekly schedule (not PR-blocking). Until the next release includes `/projects/aimis`, production returns 404 for it; use `node scripts/smoke-prod.mjs --allow-missing=/projects/aimis` for a pre-release local check (that mode stops requiring the path in the sitemap too, while still rejecting other missing or unknown sitemap URLs). The scheduled workflow is strict and is expected to pass after the release.
- No emojis in docs unless the project already uses them; avoid mojibake and keep markdown link paths valid.

## Branch, release, and content rules

- Branch from `staging` as `feature/<scope>` and PR back to `staging`. Branch from `main` as `hotfix/<scope>` for urgent production fixes, then sync back to `staging`.
- Never push directly to or force-push `main` or `staging`. Release bumps use `feature/release-vX.Y.Z` and are not done on feature branches; after release, sync `main` back via `feature/sync-staging-vX.Y.Z`. Full release flow: [CONTRIBUTING.md](CONTRIBUTING.md).
- Commit with Conventional Commits, for example `docs(readme): ...` or `feat(projects): ...`.
- Keep content factual. Do not publish confidential client information, private company source paths, private repository details, credentials, or unsupported metrics/claims in case studies or project cards.
- Production `main` is v0.2.4. Unreleased Wave 2 work (on `staging` and in open Wave 2 pull requests) includes the AIMIS case study, dynamic OG cards, PWA manifest/icons, `/projects` structured data, the server-rendered homepage, the canonical SuDu.AI link, and test/smoke tooling. Do not claim these are live in production until a release is cut; keep `README.md`, `docs/seo-manual-checklist.md`, and PR notes accurate about staging vs production.
- Do not make deployment, DNS, external account, Google Search Console, or third-party service changes without explicit owner authorization.
- Update docs, `.env.example`, and PR validation notes in the same PR as related code or config changes.
