# Contributor and Agent Context

Practical context for working in this repository. User-facing setup lives in [README.md](README.md); branching, commits, and releases live in [CONTRIBUTING.md](CONTRIBUTING.md); security reporting lives in [SECURITY.md](SECURITY.md).

## Stack and layout

- Next.js 15 (App Router, pinned to `15.5.31`), React 19, TypeScript (strict), Tailwind CSS, shadcn/ui, Lucide icons.
- Content is data-driven through local modules, not a CMS:
  - `lib/site.ts` - canonical site URL/name/description, profile registry (`visible` and `sameAs` flags), Person and WebSite JSON-LD data. Single source of truth for URLs; do not hard-code profile URLs in components.
  - `lib/case-studies.ts` - case study types, content, `getCaseStudy`, `getCaseStudyUrl`. Case study routes and sitemap entries derive from `caseStudies`.
  - `lib/featured-projects.ts` - featured project cards and links.
- Routes: `/` (`app/page.tsx`), `/projects` (`app/projects/page.tsx`), `/projects/[slug]` (`app/projects/[slug]/page.tsx`), `/api/github/repos`. Contact form logic is in `app/actions.ts`.

## App Router and RSC guideline

- Prefer Server Components and push `"use client"` to interactive leaves. Keep new content and metadata server-rendered where possible.
- The homepage is currently a client composition (`app/page.tsx` imports client sections). When touching it, avoid moving visible identity/copy into client-only rendering; confirm it remains in the initial server-rendered HTML.
- Case study routes are statically generated (`generateStaticParams`, `dynamicParams = false`) and export route metadata plus Article/BreadcrumbList JSON-LD.

## SEO and metadata patterns

- Set `metadataBase`, a self-referencing canonical (`alternates.canonical`), description, and Open Graph/Twitter fields per route. Root defaults and Person/WebSite JSON-LD live in `app/layout.tsx` using `lib/site.ts`.
- Dynamic OG images live in `app/opengraph-image.tsx` and `app/projects/[slug]/opengraph-image.tsx` (1200x630).
- `app/robots.ts` allows crawling and declares the sitemap; `app/sitemap.ts` emits `/`, `/projects`, and every case study from `caseStudies`. Update the stable `lastModified` dates in `app/sitemap.ts` when page content changes; do not emit build time.
- Keep `https://notedwin.dev` canonical. Do not add `notedwin.codes` references. Reddit and inactive X stay `sameAs` only and are not rendered publicly.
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
- Local validation: `pnpm typecheck`, `pnpm lint`, `pnpm test` (Vitest), `pnpm build`, `git diff --check`. If a script is missing in a checkout, run the underlying tool directly and note it in the PR. Docs-only PRs may skip `pnpm build` / `pnpm test` when stated.
- CI (`.github/workflows/ci.yml`) runs the quality gate. Do not merge with failing CI or lint warnings.
- No emojis in docs unless the project already uses them; avoid mojibake and keep markdown link paths valid.

## Branch, release, and content rules

- Branch from `staging` as `feature/<scope>` and PR back to `staging`. Branch from `main` as `hotfix/<scope>` for urgent production fixes, then sync back to `staging`.
- Never push directly to or force-push `main` or `staging`. Release bumps use `feature/release-vX.Y.Z` and are not done on feature branches; after release, sync `main` back via `feature/sync-staging-vX.Y.Z`. Full release flow: [CONTRIBUTING.md](CONTRIBUTING.md).
- Commit with Conventional Commits, for example `docs(readme): ...` or `feat(projects): ...`.
- Keep content factual. Do not publish confidential client information, private company source paths, private repository details, credentials, or unsupported metrics/claims in case studies or project cards.
- Do not make deployment, DNS, external account, Google Search Console, or third-party service changes without explicit owner authorization.
- Update docs, `.env.example`, and PR validation notes in the same PR as related code or config changes.
