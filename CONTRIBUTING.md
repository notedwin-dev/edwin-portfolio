# Contributing

Thank you for contributing to the Edwin Ng portfolio repository.

## Branching model

Branches are split into two kinds: **deployment branches** and **working branches**.

### Deployment branches

Deployment branches do **not** contain a `/` in their name:

- `main` — production. Protected: changes must arrive through a pull request; direct pushes and force-pushes are blocked.
- `staging` — integration branch for completed feature work.

### Working branches

Working branches must start with one of these prefixes:

- `feature/<scope>` — new features, enhancements, content, and refactors. Branch from `staging` and open a pull request back into `staging`.
- `hotfix/<scope>` — urgent fixes for production. Branch from `main` and open a pull request back into `main`; afterwards sync the fix back into `staging` so it is not lost in the next batch.

Examples:

```text
feature/case-studies
feature/seo-identity
feature/featured-projects
hotfix/contact-turnstile
```

Rules:

- Never push directly to `main` or `staging`. Open a pull request.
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
```

Commit message guidance:

- Use the imperative mood and a lowercase summary without a trailing period.
- `<feature>` is a short lowercase area/feature name (for example `seo`, `case-studies`, `profiles`), not an issue number.
- Keep the subject line concise (about 72 characters or fewer).
- Put the reason and context in the commit body when the change is not self-explanatory.

## Versioning

This project follows [Semantic Versioning](https://semver.org/): `v<major>.<minor>.<patch>`.

- **MAJOR** — breaking changes, a major redesign, or a major architectural change.
- **MINOR** — a completed feature batch (normally when `staging` is merged into `main`).
- **PATCH** — backwards-compatible fixes, including hotfixes.

Release flow:

1. Feature work lands in `staging` through `feature/*` pull requests. Feature branches do **not** bump the version in `package.json`.
2. When a substantial feature batch is ready, open a pull request from `staging` into `main`.
3. As part of that release pull request (or a release commit on `staging` before opening it), bump `"version"` in `package.json` to the next semantic version.
4. Merge the pull request into `main`, then tag the release from `main`:

   ```bash
   git checkout main
   git pull
   git tag -a v0.2.0 -m "v0.2.0"
   git push origin v0.2.0
   ```

5. Patch fixes should be committed on their respective feature branch (or `hotfix/*` if the fix is urgent and already in production) and released as a `PATCH` bump when they reach `main`.

## Pull request workflow

### Feature pull requests

1. Branch from `staging`:

   ```bash
   git fetch origin
   git checkout -b feature/<scope> origin/staging
   ```

2. Make focused commits following the commit rules.
3. Run validation before pushing:

   ```bash
   pnpm exec tsc --noEmit
   pnpm lint
   pnpm build
   ```

   If a command cannot run because of missing environment variables or external services, say so in the pull request.
4. Push the branch and open a pull request targeting `staging`:

   ```bash
   git push -u origin feature/<scope>
   gh pr create --base staging --head feature/<scope>
   ```

5. In the pull request description include:
   - A short summary of the change and why it is needed.
   - References to related issues, for example `Refs #8` or `Addresses #4, #5, #6`.
   - Screenshots or notes for any visible UI change.
   - Validation results and known limitations or follow-ups.

### Staging to main releases

- Only merge `staging` into `main` when a substantial feature batch is complete and validated.
- Bump `package.json` according to the versioning rules above.
- After merging, tag the release on `main` and push the tag.

### Hotfixes

1. Branch from `main`:

   ```bash
   git fetch origin
   git checkout -b hotfix/<scope> origin/main
   ```

2. Commit with `fix(<feature>): ...`.
3. Open a pull request targeting `main`, then merge and tag a `PATCH` release.
4. Bring the fix back into `staging` as well.

## Code and content standards

- Match the existing Next.js App Router, TypeScript, Tailwind CSS, and shadcn/ui conventions.
- Keep content factual. Do not publish confidential client information, private source details, credentials, or unsupported metrics and claims.
- Make accessibility and mobile responsiveness part of the definition of done (keyboard access, heading hierarchy, descriptive links, image alt text).
- Avoid adding dependencies unless they are clearly justified.
- Do not make deployment, DNS, external account, or third-party service changes without explicit authorisation.
