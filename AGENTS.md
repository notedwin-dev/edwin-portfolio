# Contributor and Agent Context

Practical context for working in this repository. User-facing setup lives in [README.md](README.md); branching, commits, and releases live in [CONTRIBUTING.md](CONTRIBUTING.md); security reporting lives in [SECURITY.md](SECURITY.md).

## Stack and layout

- Next.js 15 (App Router, pinned to `15.5.31`), React 19, TypeScript (strict), Tailwind CSS, shadcn/ui, Lucide icons.
- Runtime/tooling: Node.js 22.12+ (supported ranges: Node 22.12+, Node 24, Node 26+; see `engines` in `package.json`; CI runs Node 22) and pnpm (pinned via `packageManager`).
- Dependency overrides live in `pnpm-workspace.yaml` (`overrides:`), not a `pnpm` field in `package.json` (pnpm 12 ignores that field). They pin patched versions in transitive dependency chains (the PostCSS chain and safe dev tooling) for security advisories. When changing dependencies, validate with `pnpm install --frozen-lockfile --ignore-scripts`, `pnpm audit --prod`, and the quality gate (`pnpm typecheck`, `pnpm lint`, `pnpm test`, `pnpm build`); describe current policy rather than hard-coded advisory counts.
- Content is data-driven through local modules, not a CMS:
  - `lib/site.ts` - canonical site URL/name/description, profile registry (`visible` and `sameAs` flags), Person and WebSite JSON-LD data. Single source of truth for URLs; do not hard-code profile URLs in components.
  - `lib/case-studies.ts` - case study types, content, `getCaseStudy`, `getCaseStudyUrl`. Case study routes and sitemap entries derive from `caseStudies`.
  - `lib/featured-projects.ts` - featured project cards and links.
- Routes: `/` (`app/page.tsx`), `/projects` (`app/projects/page.tsx`), `/projects/[slug]` (`app/projects/[slug]/page.tsx`), `/api/github/repos`, and generated `/manifest.webmanifest` (`app/manifest.ts`). Contact form logic is in `app/actions.ts`.
- Homepage sections are server-rendered data/components (`hero.tsx`, `about.tsx`, `official-profiles.tsx`, `skills.tsx`, `experience.tsx`, `recommendations.tsx`, `education.tsx`, `projects.tsx`, `footer.tsx`). `components/case-study-page.tsx`, `case-study-back-to-top.tsx`, and `case-study-mobile-contents.tsx` support the case study routes; `components/architecture-flow.tsx` renders the architecture diagram used by all four case studies.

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

`app/actions.ts` runs the pipeline in this order; do not reorder casually:

1. SMTP and Turnstile configuration check.
2. Honeypot field (`website_url`); a filled value returns a fake success without recording attempts or calling external services.
3. Client IP resolution and best-effort in-memory rate-limit check (per serverless instance only). Limit windows are 10 minutes: 5 attempts per IP and 60 verified submissions globally, with up to 1000 tracked IPs. Client IP headers are validated in order: first valid IP from `x-vercel-forwarded-for`, `cf-connecting-ip`, `x-real-ip`, then the rightmost hop of `x-forwarded-for`; invalid values are skipped and an unresolved IP uses the `unknown` bucket.
4. Missing Turnstile token check: count the request in the per-IP attempt bucket and return before field validation or external calls.
5. Required field, length, control-character (single-line fields reject CR/LF; message allows normal line breaks/tabs), and email syntax validation. These local failures are not counted in the rate-limit buckets.
6. Zero-cost local heuristic spam screening (`screenContactMessageHeuristically` in `lib/contact-screening.ts`); obvious spam/outreach exits before paid/external calls and is not counted.
7. Record the per-IP attempt (so bogus Turnstile tokens remain rate-limited), then verify Turnstile (10s timeout). The client resets the single-use widget after every action result.
8. Only after Turnstile succeeds, check and record the global verified-submission quota. Missing/bogus tokens never consume this quota.
9. Local MX lookup (3s timeout).
10. Optional QuickEmailVerification check (`lib/email-verification.ts`, `EMAIL_VALIDATION_API_KEY`, endpoint `https://api.quickemailverification.com/v1/verify`, 4s timeout). Free tier: 100 credits/day, daily reset, no card. Fails open when unconfigured/unavailable or on transient/unrecognized provider reasons after syntax+MX; rejects clearly invalid/undeliverable, disposable, or unsafe addresses and allows unknown/catch-all/role/free-provider addresses conservatively.
11. Optional Gemini spam screening (`lib/contact-screening.ts`) after local heuristic re-check: Google Gemini Decisions API `choice` percentages plus classifier-manipulation check with explicit thresholds. The per-instance daily AI budget (`CONTACT_AI_DAILY_LIMIT`, default 1000) is consumed only at this stage, after Turnstile and local screening. Falls back to heuristics when `GEMINI_API_KEY` is absent, the budget is exhausted, or the API fails. Only subject and message are sent to Gemini.
12. SMTP owner notification, then confirmation email scheduled with `after()` (fire-and-forget fallback if `after()` throws).

The in-memory rate limiter and Gemini daily budget are best-effort defense-in-depth per serverless instance only (not shared across instances/regions and reset on cold start or redeploy); Turnstile remains the primary bot gate.

Privacy and logging: never log API keys, email addresses, or message content. Error logging uses `getSafeErrorMetadata()` (sanitized error name plus optional numeric SMTP response code 100-599) or HTTP status/generic error names; raw provider errors, response bodies, and submission content are not logged. The sender's email address is sent to QuickEmailVerification when configured; subject and message go to Gemini when configured; name and IP are not sent to either. The form's privacy note mentions Google Gemini and third-party email verification. Keep `README.md`, `.env.example`, and the form note aligned when changing providers or data flow. Never commit real keys; `.env.example` carries placeholders only.

## Quality gate

- Require zero lint warnings: `pnpm lint` runs `eslint . --max-warnings=0`.
- `next.config.mjs` does not ignore ESLint or TypeScript errors; both fail `next build`.
- Local validation: `pnpm typecheck`, `pnpm lint`, `pnpm test` (Vitest, tests in `tests/unit/` configured by `vitest.config.mts`), `pnpm build`, `git diff --check`. `pnpm test:watch` runs Vitest in watch mode. If a script is missing in a checkout, run the underlying tool directly and note it in the PR. Docs-only PRs may skip `pnpm build` / `pnpm test` when stated.
- CI (`.github/workflows/ci.yml`) runs the quality gate (typecheck, lint, test, build) on Node 22. Do not merge with failing CI or lint warnings.
- `.github/workflows/prod-smoke.yml` runs the read-only `scripts/smoke-prod.mjs` against production on manual dispatch and a weekly schedule (not PR-blocking). Production includes `/projects/aimis` (introduced in v0.3.0) and the strict smoke run passes. The optional `--allow-missing=/projects/aimis` mode remains only for pre-release checks when a route is not yet live (it stops requiring the path in the sitemap too, while still rejecting other missing or unknown sitemap URLs).
- No emojis in docs unless the project already uses them; avoid mojibake and keep markdown link paths valid.

## Branch, release, and content rules

- Branch from `staging` as `feature/<scope>` and PR back to `staging`. Branch from `main` as `hotfix/<scope>` for urgent production fixes, then sync back to `staging`.
- Never push directly to or force-push `main` or `staging`. Release bumps use `feature/release-vX.Y.Z` and are not done on feature branches; after release, sync `main` back via `feature/sync-staging-vX.Y.Z`. Full release flow: [CONTRIBUTING.md](CONTRIBUTING.md).
- Commit with Conventional Commits, for example `docs(readme): ...` or `feat(projects): ...`.
- Keep content factual. Do not publish confidential client information, private company source paths, private repository details, credentials, or unsupported metrics/claims in case studies or project cards.
- Production (`main`) includes the Wave 2/3 feature set introduced in release `v0.3.0` (release merge `354ccc91830c90cc1bfaae6215c47f853598446a`, tag `v0.3.0`), and `staging` is synced with it. To determine the exact live version/tag, identify the active Vercel production deployment's commit SHA first, then read the version in `package.json` and the git tags at that commit; a later patch release may supersede `v0.3.0` without changing this release-status framing. The Wave 2/3 batch is live: AIMIS case study, dynamic OG cards (`/`, `/projects`, and case studies), PWA manifest/icons, `/api/` robots disallow, `/projects` `CollectionPage`/`BreadcrumbList` structured data, the server-rendered homepage, the canonical SuDu.AI link, test/smoke tooling, contact submission ordering/logging hardening, case study mobile UX/smoke check polish, and pnpm workspace dependency overrides. Dated v0.3.0 post-release technical verification passed on production; owner-access/external actions in `docs/seo-manual-checklist.md` remain pending. For future work, keep `README.md`, `docs/seo-manual-checklist.md`, and PR notes accurate about what is on `staging` vs released on `main`, and do not claim unreleased staging changes or pending owner actions are live.
- Do not make deployment, DNS, external account, Google Search Console, or third-party service changes without explicit owner authorization.
- Update docs, `.env.example`, and PR validation notes in the same PR as related code or config changes.
