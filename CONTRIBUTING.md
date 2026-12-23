# Contributing

Thank you for contributing to the Edwin Ng portfolio repository.

## Branching model

Branches are split into two kinds: **deployment branches** and **working branches**.

### Deployment branches

Deployment branches do **not** contain a `/` in their name:

- `main` - production. Protected: changes must arrive through a pull request; direct pushes and force-pushes are blocked.
- `staging` - integration branch for completed feature work.

### Working branches

Working branches must start with one of these prefixes:

- `feature/<scope>` - new features, enhancements, content, refactors, and release version bumps. Branch from `staging` and open a pull request back into `staging`.
- `hotfix/<scope>` - urgent fixes for production. Branch from `main` and open a pull request back into `main`; afterwards sync the fix back into `staging` so it is not lost in the next batch.

Release version bumps use a `feature/` branch with the `release-v<version>` scope, for example `feature/release-v0.2.3`. Staging syncs after a release also use a `feature/` branch, for example `feature/sync-staging-v0.2.4`.

Examples:

```text
feature/case-studies
feature/seo-identity
feature/featured-projects
feature/release-v0.2.3
feature/sync-staging-v0.2.4
hotfix/security-deps
```

Rules:

- Never push directly to `main` or `staging`. Open a pull request.
- Never force-push `main` or `staging`; use merge commits and sync pull requests to keep history intact.
- Keep one logical unit of work per branch and keep the scope in the branch name short and lowercase.
- Rebase or merge the latest `staging` into your feature branch before requesting review.
- If a change is a fix or follow-up to an existing feature branch, commit it on that same feature branch instead of creating a new branch.

## Commit rules

Use [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/) with a short feature/area scope:

```text
<type>(<feature>): <summary>
```

Allowed types (non-exhaustive):

| Type | Use for |
| --- | --- |
| `feat` | A new feature or user-facing capability |
| `fix` | A bug fix or correction |
| `chore` | Maintenance, dependencies, configuration, housekeeping |
| `docs` | Documentation-only changes |
| `refactor` | Code restructuring without behaviour changes |
| `perf` | Performance improvements |
| `test` | Adding or updating tests |
| `style` | Formatting or styling-only changes |
| `build` | Build system or dependency changes |
| `ci` | Continuous integration and workflows |
| `revert` | Reverting a previous commit |

Examples:

```text
chore(readme): update information in readme
fix(accounts): patch account duplicating bug
feat(history): add a new history search
docs(contributing): document branching and release rules
chore(release): bump version to 0.2.4
```

Commit message guidance:

- Use the imperative mood and a lowercase summary without a trailing period.
- `<feature>` is a short lowercase area/feature name (for example `seo`, `case-studies`, `profiles`), not an issue number.
- Keep the subject line concise (about 72 characters or fewer).
- Put the reason and context in the commit body when the change is not self-explanatory.

## Versioning

This project follows [Semantic Versioning](https://semver.org/): `v<major>.<minor>.<patch>`.

Current production (`main`) is release `v0.5.0` (release merge `28a50a1fe7bcbc727027a12d43aa7a5d502d54e2`, annotated tag `v0.5.0`, version `0.5.0` on `main` and `staging`), adding the owner-approved, privacy-cleaned SuDu.AI sidebar prototype recording through `ProjectVideo` in the SuDu.AI case study's "Product imagery" section. It follows `v0.4.0` (release merge `be7aa9a6fb24b22609a5845176c7e6e02c8f4695`, tag `v0.4.0`), which delivered the minimalist light UI overhaul, real project media, light error/404 pages and OG cards, accessibility improvements, and expanded project-media contract tests, following `v0.3.1` (Wave 2/3 feature set from `v0.3.0` plus patch updates). `staging` is synced with `main` via PR #90 (merge `23ebefb14a346571ad8443e78855f0ecb45118eb`). To confirm the exact live version/tag, identify the active Vercel production deployment's commit SHA, then read `package.json` and git tags at that commit; a later patch may supersede `v0.5.0`. Dated post-deploy verification on 2026-12-22 against Vercel production deployment `8749628711` at SHA `28a50a1fe7bcbc727027a12d43aa7a5d502d54e2` passed strict production smoke (78 passed / 0 failed / 0 skipped), supplemental read-only checks (105 passed / 0 failed including SuDu `<video>` markup, video GET/HEAD/Range, poster, routes, metadata/JSON-LD, light 404, robots/sitemap, assets, security headers, and legacy URL/copy checks), and `pnpm audit --prod` (0 vulnerabilities on `main` and `staging`). The `v0.5.0` test suite has 8 test files / 107 tests. Prepared on `feature/home-premium` (PR #92 to `staging`, not yet merged to `staging`, released, or production-verified; 11 test files / 157 tests) is the Editorial Gallery redesign and shared ledger, stone Recommendations with a server-rendered section shell wrapping the pausable `RecommendationsCarousel` client island (`components/recommendations-carousel.tsx`: auto-advance, hover/focus/pointer-hold/hidden-tab pause, reduced-motion handling, 44px controls and numbered indicators), restored 2021 About milestone copy, a dedicated fifth ApSpace case study with cover plus public README `/timetable room` gallery asset (`gallery-room-schedule.webp`; personal intake/timetable screenshots excluded), self-hosted public-source repo card, seven sitemap URLs, grouped contributions plus SuDu.AI company/team framing with visual contributions (result stats, stage cards and icon-led cards via `components/visual-contributions.tsx`) and inline form-layout demos (`ContentItem.demo` via `components/content-demo.tsx`, showing `gallery-form-page-2024.webp` and `gallery-form-layout-create-2024.webp`), the restored server-rendered `OfficialProfiles` homepage section (`#profiles`, "05 / Profiles", visible confirmed profiles and descriptions only, no hidden X/Reddit), Contact "06 / Contact" and footer Profiles link to `/#profiles` with `id="footer-profiles"`, work-cards SuDu deck/role updates, seven visual step flows, a monochrome brand-logo tech stack with Lucide fallbacks, inline https status/source links, and real AIMIS/ZenFinance/Miss Valentina/SuDu.AI case-study refinements. Production remains `v0.5.0` with 6 routes / 4 case studies. Feature branches do not bump `package.json`; the bump happens only on `feature/release-vX.Y.Z`.

- **MAJOR** - breaking changes, a major redesign, or a major architectural change.
- **MINOR** - a completed feature batch (normally when `staging` is merged into `main`).
- **PATCH** - backwards-compatible fixes, including hotfixes.

### Release flow

1. Feature work lands in `staging` through `feature/*` pull requests. Feature branches do **not** bump the version in `package.json`.
2. When a substantial feature batch is ready, create a release branch from the latest `staging`:

   ```bash
   git fetch origin
   git checkout -b feature/release-v0.2.3 origin/staging
   ```

3. Bump `"version"` in `package.json` to the next semantic version and commit it as:

   ```text
   chore(release): bump version to 0.2.3
   ```

4. Open a pull request from `feature/release-v0.2.3` into `staging` and merge it after validation. Do not commit the version bump directly to `staging`.
5. Open a pull request from `staging` into `main` and merge it when the batch is complete and validated.
6. Tag the release from `main` and push the tag:

   ```bash
   git checkout main
   git pull
   git tag -a v0.2.3 -m "v0.2.3"
   git push origin v0.2.3
   ```

7. **Sync `main` back into `staging` after the release.** The `staging` to `main` merge and release tag live on `main`; bring them back so `staging` is not behind production. Use a sync branch and pull request, not a direct push:

   ```bash
   git fetch origin
   git checkout -b feature/sync-staging-v0.2.3 origin/staging
   git merge origin/main
   # resolve any conflicts, commit the merge, then push and open a PR into staging
   git push -u origin feature/sync-staging-v0.2.3
   gh pr create --base staging --head feature/sync-staging-v0.2.3
   ```

   A fast-forward is acceptable when `staging` has no commits missing from `main`, but it still goes through a pull request because direct pushes to `staging` are not allowed.

8. Non-urgent patch fixes are committed on their feature branch and released with the next `PATCH` bump. Urgent production fixes use the hotfix flow below.

## Pull request workflow

All pull requests should follow [`.github/pull_request_template.md`](.github/pull_request_template.md).

### Feature pull requests

1. Branch from `staging`:

   ```bash
   git fetch origin
   git checkout -b feature/<scope> origin/staging
   ```

2. Make focused commits following the commit rules.
3. Run validation before pushing:

   Validation commands require Node.js 22.12+ (supported ranges: Node 22.12+, Node 24, Node 26+; see `engines` in `package.json`; CI runs Node 22) and pnpm.

   ```bash
   pnpm typecheck          # or: pnpm exec tsc --noEmit
   pnpm lint               # eslint . --max-warnings=0
   pnpm test               # Vitest test suite (tests/unit/)
   pnpm build
   git diff --check
   ```

   ESLint and TypeScript errors are enforced during `next build` (ignores have been removed from `next.config.mjs`), and `pnpm lint` runs with `--max-warnings=0`, so **zero lint warnings are allowed**. Run the full quality gate above before pushing. If a command cannot run because of missing environment variables or external services, say so in the pull request. For docs-only changes, `pnpm build` and `pnpm test` may be skipped if you state that in the pull request; still run `pnpm typecheck`, `pnpm lint` when tooling is available, and `git diff --check`.

   CI (`.github/workflows/ci.yml`) runs the quality gate (typecheck, lint, test, build) on Node 22. **CI must pass before merge**; do not merge a pull request with failing CI, failing checks, or lint warnings. `.github/workflows/prod-smoke.yml` runs read-only production smoke checks (`scripts/smoke-prod.mjs`) on manual dispatch and a weekly schedule. It is not part of the PR gate. Production includes `/projects/aimis` (introduced in v0.3.0), so the strict smoke run passes; `--allow-missing=/projects/aimis` is only for pre-release checks when a route is not yet live.

   Tests live in `tests/unit/` and use Vitest (`vitest.config.mts`). They cover case study content/link/plain-copy contracts (including grouped contributions, visual step flows, tech-icon mappings via `lib/tech-icons.ts`, and inline https link parsing via `lib/inline-links.ts`/`components/inline-text.tsx`), SEO metadata/robots/sitemap contracts, contact action ordering and screening, email verification, the GitHub repositories route, project media manifest contracts (including the ApSpace room-schedule gallery asset and ZenFinance redaction copy), work-cards ledger data contracts, shared `WorkGallery`/`WorkRow`/`ProjectPlate` layout expectations, and production smoke script behavior. Update the relevant tests when changing those areas. Do not hard-code test counts in docs.
4. Push the branch and open a pull request targeting `staging`:

   ```bash
   git push -u origin feature/<scope>
   gh pr create --base staging --head feature/<scope>
   ```

5. In the pull request description include:
   - A short summary of the change and why it is needed.
   - References to related issues, for example `Refs #8` or `Addresses #4, #5, #6`.
   - Screenshots or notes for any visible UI change (write "Not applicable" for docs-only or non-visual changes).
   - Validation results and known limitations or follow-ups.

### Staging to main releases

- Only merge `staging` into `main` when a substantial feature batch is complete and validated.
- The version bump must already be merged into `staging` through a `feature/release-vX.Y.Z` pull request; do not push bumps directly to `staging` or `main`.
- After merging `staging` into `main`, tag the release on `main` and push the tag.
- Sync `main` back into `staging` through a sync pull request (for example `feature/sync-staging-vX.Y.Z`) after every release.

### Hotfixes

1. Branch from `main`:

   ```bash
   git fetch origin
   git checkout -b hotfix/<scope> origin/main
   ```

2. Commit the fix with `fix(<feature>): ...`.
3. Bump `"version"` in `package.json` for the `PATCH` release on the same hotfix branch, for example `chore(release): bump version to 0.2.4`.
4. Open a pull request targeting `main`, run the validation commands above, then merge it, tag the `PATCH` release from `main`, and push the tag:

   ```bash
   git checkout main
   git pull
   git tag -a v0.2.4 -m "v0.2.4"
   git push origin v0.2.4
   ```

5. Bring the fix and version bump back into `staging` through a sync pull request (merge `main` into a `feature/sync-staging-vX.Y.Z` branch and open it against `staging`). Update the next release bump accordingly so it does not duplicate or downgrade the hotfix version.

## Dependency updates

Dependabot opens grouped monthly updates for npm dependencies and GitHub Actions in `.github/dependabot.yml`. Review and validate dependency pull requests with the same workflow as any other change.

pnpm 12 dependency overrides live in `pnpm-workspace.yaml` (`overrides:`), not in a `pnpm` field in `package.json` (pnpm 12 ignores that field). The overrides pin patched versions in transitive dependency chains (the PostCSS chain and safe dev tooling) to cover security advisories. When changing dependencies or overrides, validate with:

```bash
pnpm install --frozen-lockfile --ignore-scripts
pnpm audit --prod
pnpm typecheck
pnpm lint
pnpm test
pnpm build
```

Do not hard-code advisory counts in docs; describe the current override policy instead. GitHub Actions workflows use current pinned major versions (`actions/checkout@v7`, `actions/setup-node@v7`, `pnpm/action-setup@v6`), and Dependabot ignores `lucide-react` major releases (recent majors removed brand icon exports and need a manual icon migration).

## Code and content standards

- Match the existing Next.js App Router, TypeScript, Tailwind CSS, and shadcn/ui conventions. See [AGENTS.md](AGENTS.md) for architecture, content data modules, SEO patterns, UI/media conventions, and the contact security pipeline.
- **Design system**: Build new UI from the light semantic tokens and shared primitives (`bg-canvas`, `bg-surface`, `text-ink`, `text-muted`, `border-line`, `text-accent`, `bg-live`, `text-danger`, `.site-container`, `.hairline`, `.text-balance`, shadcn/ui components) and the Schibsted Grotesk type scale. Avoid legacy dark/HUD themes, gradient or glow treatments, pill clusters, and generic AI-default styling.
- **Server Components and accessibility**: Keep content and metadata server-rendered and push `"use client"` to interactive leaves (for example shared header/menu, contact form, GitHub repository browser, and case-study ToC/mobile contents/back-to-top). Do not add scroll-reveal opacity gating that hides content without JavaScript. Keep mobile and keyboard accessibility part of the definition of done: semantic landmarks and headings, descriptive links, image alt text, visible `focus-visible` outlines, minimum 44px interactive targets (`min-h-11`), focus trapping and inert backgrounds for dialogs/sheets, and `prefers-reduced-motion` support.
- **Project media and provenance**: Show project/case-study imagery through `ProjectMedia` Quiet Frames (hairline border, surface background, rounded radius, no shadow) and the typed manifest in `lib/project-media.ts`. When adding or changing a project image, add the manifest entry (src, dimensions, alt, caption, kind, fit, optional position/credit) and place the asset under `public/images/projects/<key>/`, then update tests. When replacing an existing image, use a new unique filename and delete the obsolete file instead of overwriting the old path, so Next.js image optimizer and CDN caches cannot serve stale pixels; update the manifest, tests, and docs in the same change. Keep the adaptive gallery grid and equal-height `VisualSteps` layouts balanced for every gallery and step count, with full captions visible and no empty grid cells. Never fabricate screenshots, UI states, metrics, or captions. Do not publish NSFW content, PII, credentials, confidential client information, private company source paths, private repository details, or private code. SuDu.AI imagery is limited to owner-authorized sanitized demo/template UI captures; DevOverflow's cover is an archived hosted Tags page with seeded placeholder data and must not imply a live demo; Miss Valentina's legacy GitBook card does not imply a live app and the project remains archived/offline. Keep status labels and captions truthful. ApSpace media is limited to public ApSpace-Discord-Bot README screenshots of command replies (`cover-empty-rooms.webp` and `gallery-room-schedule.webp`, 1600x1000 each, under 300KB); README screenshots showing an intake code, tutorial group or personal schedule stay excluded.
- Keep content factual. Do not publish confidential client information, private company source paths, private source details, credentials, or unsupported metrics and claims.
- Update documentation in the same pull request when code, configuration, environment variables, UI architecture/media, or workflows change. Keep released-production claims separate from unreleased `staging`/feature-branch work in `README.md`, `AGENTS.md`, and `docs/seo-manual-checklist.md`.
- Avoid adding dependencies unless they are clearly justified.
- Never commit secrets or `.env.local`; keep `.env.example` in sync with variables referenced by the code.
- Do not make deployment, DNS, external account, or third-party service changes without explicit authorisation.
