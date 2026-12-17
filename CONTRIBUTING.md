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

Do not hard-code advisory counts in docs; describe the current override policy instead.

## Code and content standards

- Match the existing Next.js App Router, TypeScript, Tailwind CSS, and shadcn/ui conventions. See [AGENTS.md](AGENTS.md) for architecture, content data modules, SEO patterns, and the contact security pipeline.
- Keep content factual. Do not publish confidential client information, private company source paths, private source details, credentials, or unsupported metrics and claims.
- Update documentation in the same pull request when code, configuration, environment variables, or workflows change.
- Make accessibility and mobile responsiveness part of the definition of done (keyboard access, heading hierarchy, descriptive links, image alt text).
- Avoid adding dependencies unless they are clearly justified.
- Never commit secrets or `.env.local`; keep `.env.example` in sync with variables referenced by the code.
- Do not make deployment, DNS, external account, or third-party service changes without explicit authorisation.
