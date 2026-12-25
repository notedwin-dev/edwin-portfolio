# External Profile Cross-Linking and Post-Deployment Search Monitoring Checklist

Tracking issue: #7 (child of #2 - Improve Google search visibility and establish Edwin Ng / NotEdwin brand relationships).

This document separates the code work delivered in this repository from manual actions that require owner access to external accounts, DNS/registrar, production infrastructure, or Google Search Console. It also defines the baseline and follow-up measurements to track after deployment.

> **Status refresh (current production v0.5.0; dated v0.5.0 verification record from 2026-12-22):** Production (`main`) is currently release `v0.5.0` (release merge `28a50a1fe7bcbc727027a12d43aa7a5d502d54e2`, annotated tag `v0.5.0` object `8c88a1128edf228aa64ec9c6a4cf37f4ea85c862`; version `0.5.0` on `main` and `staging`; Vercel production deployment `8749628711` at SHA `28a50a1fe7bcbc727027a12d43aa7a5d502d54e2`), which adds the owner-approved, privacy-cleaned SuDu.AI sidebar prototype recording in the SuDu.AI case study on top of `v0.4.0`'s minimalist light UI overhaul and real project media. It follows `v0.4.0` (release merge `be7aa9a6fb24b22609a5845176c7e6e02c8f4695`, annotated tag `v0.4.0`), `v0.3.1` (release merge `55ac4226c717fd74987ff0ee6b957d3c2bfc54f6`, tag `v0.3.1`), and `v0.3.0` (release merge `354ccc91830c90cc1bfaae6215c47f853598446a`, tag `v0.3.0`). `staging` is synced with `main` via PR #90 (merge `23ebefb14a346571ad8443e78855f0ecb45118eb`). To determine the exact live version/tag, identify the active Vercel production deployment's commit SHA first, then read the version in `package.json` and the git tags at that commit; a later patch release may supersede `v0.5.0`. The technical code work from issues #4, #5, and #6 and the Wave 2 + Wave 3 batch remain live, and `v0.5.0` was verified on 2026-12-22 against deployment `8749628711` at SHA `28a50a1fe7bcbc727027a12d43aa7a5d502d54e2`: strict production smoke passed (exit 0, 78 passed / 0 failed / 0 skipped), supplemental read-only checks passed (105 passed / 0 failed), and `pnpm audit --prod` reported 0 vulnerabilities on `main` and `staging`. See §1.5 and §6.4 for the dated v0.5.0 record; §1.4 and §6.3 retain the dated v0.4.0 record.
>
> **v0.4.0 UI overhaul release (previous release, retained in v0.5.0; verified 2026-12-22):** The minimalist light redesign (Schibsted Grotesk typography, light editorial tokens, shared `SiteHeader`/`SiteFooter` chrome, server-rendered homepage sections with `Contact` as the only section island, redesigned `/projects` index and case studies with desktop scrollspy/mobile contents/back-to-top, Quiet Frame project media manifest with real covers/galleries and truthful captions/provenance including owner-authorized sanitized December 2024 SuDu.AI local demo/template captures and the refreshed LinkedIn portrait, light error/404 pages, light-restyled 1200x630 Open Graph cards, and accessibility improvements including enlarged skip-link targets and 44px minimum targets) was merged via PR #79, released as `v0.4.0` (release merge `be7aa9a6fb24b22609a5845176c7e6e02c8f4695`, annotated tag `v0.4.0`), deployed to production as Vercel deployment `8748545279`, and verified read-only on 2026-12-22. See §1.4 and §6.3 for the dated record.
> **v0.5.0 sidebar prototype recording release (live in production; verified 2026-12-22):** Adds the owner-approved, privacy-cleaned SuDu.AI sidebar prototype recording to the SuDu.AI case study's "Product imagery" section: `ProjectVideo`/Quiet Frame `<video>` (352x1168, controls, muted, loop, `playsInline`, preload metadata, no autoplay), `sidebar-prototype-july-2024.webm` (625,008 bytes) and WebP poster (22,996 bytes), factual "Early interface prototype" row and caption "Early sidebar prototype · July 2024." (no defensive/meta copy). Merged via PR #86, released as `v0.5.0` (PR #89 release merge `28a50a1fe7bcbc727027a12d43aa7a5d502d54e2`, annotated tag `v0.5.0`), synced to `staging` via PR #90, deployed as Vercel production deployment `8749628711`, and verified read-only on 2026-12-22. See §1.5 and §6.4.
>
> **Owner-access and external actions still pending:** Sections §2-§5 (Google Search Console/Bing verification and sitemap submission, external profile cross-linking, legacy listing/domain review, Cloudflare crawler policy, and external schema/contact-form validation) are **still outstanding** and have **not** been performed. Nothing in those sections should be treated as done.
>
> **Historical context:** [`docs/seo-audit.md`](seo-audit.md) is the historical pre-change baseline audit and no longer describes the current site.
>
> **Pending on `feature/home-premium` (PR #92 to `staging`; not merged to `staging`, released, or production-verified):** Adds `/projects/apspace` as a fifth case study with public ApSpace-Discord-Bot README screenshots (`cover-empty-rooms.webp` and the `/timetable room` `gallery-room-schedule.webp`, both 1600x1000 with June 2025 timetable data and no personal intake or timetable data; other README screenshots showing an intake code, tutorial group or personal schedule are excluded), moves ApSpace from the open-source ledger card into the `Case studies` group, balances the shared case-study gallery and visual-step grids, and cache-busts replaced project and profile images with new unique filenames (removing the old paths), plus updates sitemap, smoke expectations and docs (7 canonical URLs / 5 case-study routes once released). It also adds SuDu.AI company/team framing with visual contributions (result stats, stage cards and icon-led cards via `components/visual-contributions.tsx`), inline reusable form-layout demos (`ContentItem.demo` via `components/content-demo.tsx`, showing `gallery-form-page-2024.webp` and `gallery-form-layout-create-2024.webp`), the restored server-rendered `OfficialProfiles` homepage section (`#profiles`, "05 / Profiles", visible confirmed profiles and descriptions only, no hidden X/Reddit), Contact "06 / Contact" and footer Profiles link to `/#profiles` with `id="footer-profiles"`, corrected backend/infrastructure copy, work-cards SuDu deck/role updates, the pausable Recommendations carousel (`components/recommendations-carousel.tsx` client island rendered by the `Recommendations` section shell, with hover/focus/pointer-hold/hidden-tab pause, reduced-motion handling, 44px controls and numbered indicators), and regression tests (11 test files / 157 tests). Production remains `v0.5.0` with 6 routes / 4 case studies; dated v0.4.0/v0.5.0 verification records below are unchanged and this branch is not claimed live.

> **Staged on `staging` (merged via PR #103 and PR #104; release PR #105 to `main` pending, not yet released or production-verified):** Restores the original `public/images/icon.ico` favicon metadata and bytes, removes the generated `app/icon.tsx` and `app/apple-icon.tsx` EN monogram overrides, and mirrors the original 32x32 icon bytes at `public/favicon.ico`. The separate PWA manifest icons under `public/icons/` remain. Historical verification records below that mention `/icon` or `/apple-icon` returning `200` predate this restoration and do not describe the restored build. Production verification of the restored favicon is still pending and is not claimed here.
>
> **Authorization rule:** Nothing in the "External / access-dependent actions" sections may be executed without explicit owner authorization. Do not edit external profiles, submit sitemaps, change DNS/registrar settings, change CDN/WAF rules, request indexing, or modify third-party accounts as part of a code change. No secrets, passwords, recovery codes, or verification tokens should be committed to this repository.

---

## 1. Code work (repository scope) vs. external work

### 1.1 Code-side batch (issues #4, #5, #6)

The technical SEO changes below were implemented and released (v0.2.4, carried forward and extended in the Wave 2/3 release v0.3.0; deployed at `https://notedwin.dev`). This document remains the owner checklist for external actions.

| Issue | Code-side scope | Status | Post-deployment verification |
| --- | --- | --- | --- |
| #4 | Audit of current SEO, routing, metadata, and deployment behavior | **Completed** - historical baseline recorded in [`docs/seo-audit.md`](seo-audit.md) | Historical document; dated live checks recorded in §1.2, §6.1, and §6.2. |
| #5 | Edwin Ng / NotEdwin identity copy and official profile directory (visible directory kept separate from `sameAs`) | **Completed and released** (v0.2.4; live in production) | Verified read-only on 2026-12-17 in the v0.2.4 snapshot and again in the dated v0.3.0 checks: homepage shows "known online as NotEdwin" copy and the "Find Me Online" directory with public profiles; Reddit is not shown publicly. See §1.2. |
| #6 | Canonical metadata, Open Graph/Twitter cards, sitemap, robots, and JSON-LD `Person` structured data | **Completed and released** (v0.2.4; extended and live in production) | Verified read-only on 2026-12-17 in the dated v0.3.0 production checks: live `robots.txt` (with `/api/` disallow), 6-URL `sitemap.xml`, canonicals, OG/Twitter tags, six dynamic 1200x630 OG images, and Person JSON-LD are present. See §1.2 and §6.1. |

The repository-side work from issues #4, #5, and #6 is complete and released; the Wave 2/3 feature set introduced in v0.3.0 is live in production. Remaining items in this document are owner-authorized external actions or optional external validations.

### 1.2 Post-deployment code verification (dated record: completed read-only on 2026-12-17 against the v0.3.0 production deployment)

These checks were run read-only on the v0.3.0 production deployment (Vercel deployment `8620241668`, SHA `354ccc91830c`). This is a dated verification record for the v0.3.0 release; production is currently v0.5.0 (see §1.5 and §6.4 for the dated 2026-12-22 v0.5.0 verification record; §1.4 and §6.3 retain the dated v0.4.0 record), and to determine the exact live version/tag, identify the active Vercel production deployment's commit SHA first, then read the version in `package.json` and the git tags at that commit. The v0.4.0 UI overhaul was not part of this v0.3.0 verification. Unchecked items remain unverified or require owner access/external tools.

- [x] `https://notedwin.dev/robots.txt` returns `200` (`text/plain`) with `User-Agent: *`, `Allow: /`, `Disallow: /api/`, `Host: https://notedwin.dev`, and `Sitemap: https://notedwin.dev/sitemap.xml`; no staging `noindex`. Response header `x-matched-path: /robots.txt` shows the app route is served (the earlier Cloudflare-only comment block is gone). Whether Cloudflare could override future edge behavior still needs owner dashboard confirmation (§3.1).
- [x] `https://notedwin.dev/sitemap.xml` returns `200` (`application/xml`) and lists 6 canonical public `https://notedwin.dev/...` URLs: `/`, `/projects`, `/projects/zenfinance`, `/projects/aimis`, `/projects/sudu-ai`, and `/projects/miss-valentina`. No legacy `notedwin.codes`, staging, or API routes.
- [x] Six public routes (`/`, `/projects`, and the four case studies including `/projects/aimis`) return `200` with metadata, JSON-LD, and expected headers; the branded 404 works. Each public route has a unique `<title>`, meta description, absolute self-referencing `<link rel="canonical">`, Open Graph/Twitter tags, and valid social image URLs:
  - `/` - title `Edwin Ng (NotEdwin) - Full-Stack Web Developer`, canonical `https://notedwin.dev`, dynamic OG card
  - `/projects` - `Projects & Case Studies | Edwin Ng (NotEdwin)`, canonical `https://notedwin.dev/projects`, `CollectionPage`/`BreadcrumbList` JSON-LD, dynamic OG card
  - `/projects/zenfinance` - canonical `https://notedwin.dev/projects/zenfinance`
  - `/projects/aimis` - canonical `https://notedwin.dev/projects/aimis`
  - `/projects/sudu-ai` - canonical `https://notedwin.dev/projects/sudu-ai`
  - `/projects/miss-valentina` - canonical `https://notedwin.dev/projects/miss-valentina`
  - No `noindex` meta tag was observed on these routes.
- [x] All six dynamic Open Graph images (homepage, `/projects`, and four case studies) return `200` at 1200x630; web app manifest, icon URLs, and resume metadata/assets are present.
- [x] Important identity/profile text is present in the server-rendered HTML (`NotEdwin` appears in the homepage HTML; the profile directory is server-rendered), not only after client-side interaction.
- [x] Canonical SuDu.AI link uses `https://www.sudu.ai`; no dead DevOverflow demo link, no legacy domains, and no ZeroBounce references were found in production checks; no legacy `notedwin.codes` references.
- [ ] Validate live JSON-LD with Schema Markup Validator and Google Rich Results Test (external tools, not run in this refresh). Local checks confirmed parseable Person JSON-LD and `/projects` `CollectionPage`/`BreadcrumbList` JSON-LD. Confirm with external validators; `Person` markup may not qualify for a rich result.
- [x] The visible profile directory links only the intended public profiles (GitHub, LinkedIn, Fiverr, three YouTube channels, Instagram). Reddit is absent from visible links and from page HTML outside the JSON-LD payload (`sameAs` only); inactive X is also not shown visibly.
- [x] A default-user-agent request and a curl request with a spoofed `OAI-SearchBot/1.0` user agent to `/` both returned `200`. A spoofed request is not proof that Cloudflare/WAF allowlists the real `OAI-SearchBot`; confirm via infrastructure logs/dashboard (§3.2).
- [x] `https://www.notedwin.dev/` returns `308` redirecting to `https://notedwin.dev/`.
- [x] Strict production smoke `node scripts/smoke-prod.mjs` on `https://notedwin.dev` exited 0 (78 passed / 0 failed / 0 skipped); supplemental production verification passed 125/125; browser checks on `/` and `/projects/aimis` showed no app-origin errors.
- [ ] Contact-form end-to-end test was not run (SMTP/Turnstile secrets were not read or used); owner can run this separately with real secrets. This is unrelated to the SEO checks.

### 1.3 Wave 2 + Wave 3 batch (released and live; introduced in v0.3.0)

These code-side items were introduced in release v0.3.0 (tag `v0.3.0`, main release merge `354ccc91830c90cc1bfaae6215c47f853598446a`) and verified in production on Vercel deployment `8620241668` at SHA `354ccc91830c`. They remain part of production after subsequent releases; to determine the exact live version/tag, identify the active Vercel production deployment's commit SHA first, then read the version in `package.json` and the git tags at that commit. The `v0.4.0` UI overhaul is retained in current production `v0.5.0` and was deployed and post-deploy verified on 2026-12-22; the entries below note where v0.4.0 restyles or extends the earlier v0.3.0 work. See §1.4 and §6.3 (v0.4.0 record) and §1.5/§6.4 (current v0.5.0 record).

| Item | Code-side state | Production state | Verification |
| --- | --- | --- | --- |
| AIMIS case study (`/projects/aimis`) | In `lib/case-studies.ts`, `lib/featured-projects.ts`, case study route, and sitemap generator | **Live** | `/projects/aimis` returns `200` with metadata/JSON-LD; included in the 6-URL sitemap; browser check clean of app-origin errors |
| Dynamic Open Graph images | `app/opengraph-image.tsx` (homepage), `app/projects/opengraph-image.tsx` (1200x630 `/projects` card), and `app/projects/[slug]/opengraph-image.tsx` (case studies). The `v0.4.0` UI overhaul restyles these cards to the light palette | **Live** (v0.3.0 cards; light `v0.4.0` restyle live) | All six 1200x630 OG images returned `200` on 2026-12-17 (v0.3.0 record); light-restyled OG/Twitter metadata (1200x630) verified in production on 2026-12-22 (§1.4, §6.3) |
| `/projects` metadata and structured data | Dynamic description from all four case studies, self-referencing canonical, `CollectionPage` (`ItemList`/`Article`) and `BreadcrumbList` JSON-LD, and a 1200x630 OG/Twitter card (curated index `v0.4.0` restyle keeps the same metadata contracts) | **Live** | Metadata, JSON-LD, and OG card verified in production checks |
| Web app manifest and icons | `app/manifest.ts`, `public/icons/` (192/512 standard and maskable PNGs), `public/favicon.ico`, and `viewport.themeColor` | **Live** | `/manifest.webmanifest`, icons, resume, and theme color verified in production checks |
| Robots `/api/` disallow | `app/robots.ts` adds `Disallow: /api/` while keeping `Allow: /` and the sitemap | **Live** | Live `robots.txt` includes `/api/` disallow |
| Server-rendered homepage | `app/page.tsx` is a Server Component; sections render in the initial HTML without reveal gating and `components/contact.tsx` is the only section client island. The `v0.4.0` UI overhaul uses shared `components/site-header.tsx` (client mobile menu) and `components/site-footer.tsx` (server) instead of the v0.3.0 shell wrapper | **Live** (server-rendered sections; shared-chrome `v0.4.0` overhaul live) | Initial HTML includes server-rendered sections; browser check on `/` clean of app-origin errors (2026-12-17 v0.3.0 record); shared-chrome `v0.4.0` HTML (header/footer present, light canvas, Schibsted Grotesk) verified in production on 2026-12-22 (§1.4, §6.3) |
| Canonical SuDu.AI link | Case study link and source use `https://www.sudu.ai` | **Live** | Live SuDu.AI link verified to point to `https://www.sudu.ai`; no dead DevOverflow demo link or legacy domains |
| Test and quality tooling | `tests/unit/` (including contact actions/screening, email verification, SEO, and smoke tests), `vitest.config.mts`, CI test step, `scripts/smoke-prod.mjs`, and `.github/workflows/prod-smoke.yml` | Repository tooling; strict smoke passed on production | Strict production smoke: 78 passed / 0 failed / 0 skipped; supplemental checks: 125 passed / 0 failed |
| Contact submission security hardening (Wave 3, PR #58) | Zero-cost local checks before external calls; per-IP attempt accounting; Turnstile before MX/QuickEmailVerification/Gemini/SMTP and before consuming the Gemini daily budget; global verified quota counted only after Turnstile success; trusted-IP resolution precedence; metadata-only safe error logging; transient QuickEmailVerification failures fail open | **Live** | Included since v0.3.0; end-to-end contact form submission with real SMTP/Turnstile secrets remains an owner check and is not claimed complete |
| Case study UX and smoke fixes (Wave 3, PR #59) | Deferred mobile contents scroll/focus with hardened focus trap, inert background and scroll lock; reduced-motion contact field scrolling; single case-study scroll-padding offset; sources included in case-study ToC; `--allow-missing` remains for pre-release checks only, with unit tests | **Live** | Included since v0.3.0; strict smoke passes on production without `--allow-missing`; browser check on `/projects/aimis` clean |
| Documentation and quality-gate refresh | README, AGENTS, CONTRIBUTING, PR template, environment docs, and SEO docs refreshed for Wave 2/3 and post-release status | Release docs updated | Owner actions remain pending in §2-§5 |

### 1.4 v0.4.0 UI overhaul release batch (released and live; production verified 2026-12-22)

The UI overhaul was merged into `staging` via PR #79 (merge commit `45ee940398882ccebb5e5101f16ec27f104956df`, feature head `2129a7c9420d91c7533dfd75a08566bbfe1dc246`), followed by release-status docs (PR #80, merge `29174de97666964f584d7ac7474f9bdec63c766c`), the `package.json` version bump to `0.4.0` (PR #81, merge `d10ed0fceb1c010353c233505c84c734aa5b4408`), a two-line accessibility/layout fix from release review (PR #83, merge `e5bfbe8c905dcec6666ed608799aad927217e94c`: focus returns to the menu trigger when the Resume link closes the mobile menu; long repository headings wrap with `min-w-0`), and a staged validation re-run. The release PR #82 merged `staging` into `main` at `be7aa9a6fb24b22609a5845176c7e6e02c8f4695` (annotated tag `v0.4.0`, tag object `40558261ad0aa82d3989b9cb7aa71c54f1953983`), and sync PR #84 brought `main` back to `staging` at `f95011d17030ec81133ec3b71597ec330bd79b7b`. Vercel production deployment `8748545279` succeeded for `be7aa9a6fb24b22609a5845176c7e6e02c8f4695`, and dated read-only production verification passed on 2026-12-22: strict `node scripts/smoke-prod.mjs` exited 0 (78 passed / 0 failed / 0 skipped), supplemental production checks passed 96/96, and production `pnpm audit --prod` reported 0 vulnerabilities.

| Item | Code-side state (released in `v0.4.0`) | Production state (verified 2026-12-22) |
| --- | --- | --- |
| Minimal light design system | Warm canvas `#F5F5F1`, surface, ink, muted, accent, live, hairline, and danger tokens; no dark theme or legacy HUD styling; Schibsted Grotesk via `next/font/google` mapped to `font-sans` | **Live** - light theme-color `#F5F5F1`, `bg-canvas`, and Schibsted Grotesk font-face verified on `/` |
| Shared chrome and server-rendered pages | Shared `components/site-header.tsx` (client mobile menu with focus trap, inert background, scroll lock) and `components/site-footer.tsx`; server-rendered homepage with `Contact` as the only section island; redesigned `/projects` index and case studies | **Live** - shared header/footer, skip link/main landmark, and server-rendered pages verified on all six routes |
| Project media and provenance | Typed `lib/project-media.ts` manifest and Quiet Frame `ProjectMedia` component; real covers/galleries under `public/images/projects/`, truthful captions/credits, including owner-authorized sanitized December 2024 SuDu.AI local demo/template captures, archived DevOverflow Tags demo cover, Miss Valentina legacy GitBook card, and refreshed 800x800 LinkedIn portrait `public/images/profile.jpg` | **Live** - all six covers, SuDu gallery captures, ZenFinance/AIMIS galleries, and refreshed `profile.jpg` (75,560 bytes) returned `200`; SuDu December 2024 provenance caption present |
| Light error/404 pages and restyled Open Graph cards | Light error boundaries, 404 page with shared header/footer, and light-restyled 1200x630 OG/Twitter cards for `/`, `/projects`, and case studies | **Live** - light noindex 404 verified; homepage and `/projects` OG/Twitter metadata 1200x630 and light theme-color verified |
| Accessibility improvements | Enlarged skip-link targets, minimum 44px interactive targets, visible focus outlines, keyboard-operable dialogs/sheets, reduced-motion support | **Live** - skip link/main landmark, enlarged targets, keyboard-operable dialogs, and reduced-motion support present in shipped UI; release-review focus-return fix included in deployed `be7aa9a` tree |
| Quality gate snapshot | Release-stage validation on post-fix `staging` (`e5bfbe8`): `pnpm install --frozen-lockfile --ignore-scripts`, `pnpm typecheck`, `pnpm lint` (zero warnings), `pnpm test` (8 test files / 105 tests), `pnpm build` (17 static routes), `pnpm audit --prod` (0 vulnerabilities), `git diff --check` | Production validation on `be7aa9a` (deployment `8748545279`) passed strict smoke 78/0/0, supplemental checks 96/0, and production audit 0 |

### 1.5 v0.5.0 SuDu.AI sidebar prototype recording release (released and live; production verified 2026-12-22)

The owner-approved, privacy-cleaned SuDu.AI sidebar prototype recording was merged into `staging` via PR #86 (merge commit `21202e8e5cf1090ed449cddd18c545c9a5a8c56b`; feature commit `d3caff30dc2ccc5852c96ece083b5d8a69b205ca`), followed by release-status docs (PR #87, merge `556d25d7613c29de02550d5add6d2e074fda0cfe`) and the `package.json` version bump to `0.5.0` (PR #88, merge `cd992ead9c3557fdc344b3b4c0f297d23f85af59`). The release PR #89 merged `staging` into `main` at `28a50a1fe7bcbc727027a12d43aa7a5d502d54e2` (annotated tag `v0.5.0`, tag object `8c88a1128edf228aa64ec9c6a4cf37f4ea85c862`), sync PR #90 brought `main` back to `staging` at `23ebefb14a346571ad8443e78855f0ecb45118eb` (sync commit `dcfaf8bdac8e7141f6191216bd9526a36c06f09d`), and Vercel production deployment `8749628711` succeeded for `28a50a1fe7bcbc727027a12d43aa7a5d502d54e2`. Dated read-only production verification passed on 2026-12-22: strict `node scripts/smoke-prod.mjs` exited 0 (78 passed / 0 failed / 0 skipped), supplemental checks passed 105/105, and `pnpm audit --prod` reported 0 vulnerabilities on `main` and `staging`.

| Item | Code-side state (released in `v0.5.0`) | Production state (verified 2026-12-22) |
| --- | --- | --- |
| SuDu.AI sidebar prototype recording | Typed `ProjectMediaVideo` manifest metadata and server-compatible `ProjectVideo` Quiet Frame (`<video>` 352x1168, controls, muted, loop, `playsInline`, `preload="metadata"`, no autoplay); WebM 625,008 bytes and WebP poster 22,996 bytes under `public/images/projects/sudu-ai/`; "Early interface prototype" row in SuDu.AI "Product imagery" with caption "Early sidebar prototype · July 2024." and no defensive/meta copy | **Live** - `/projects/sudu-ai` serves `<video>` with expected src/poster/width/height/attributes and factual copy; video GET/HEAD `200` `video/webm` 625,008 bytes, Range `bytes=0-1023` `206`, poster `200` `image/webp` 22,996 bytes |
| Contract tests and docs | Project-media tests expanded to cover video/poster asset contracts (8 test files / 107 tests); README, AGENTS, CONTRIBUTING, and SEO status docs updated | **Live** - release merge, tag, sync, and production checks recorded in §6.4; `staging` validation and `main`/`staging` production audit passed |

---

## 2. Google Search Console (owner access required)

GSC property verification and data access require the owner's Google account. Do not claim any GSC check passed until the owner performs it or provides screenshot/export evidence. None of the items in this section have been performed.

### 2.1 Property setup

- [ ] Confirm ownership/access model: use a **Domain property** for `notedwin.dev` (DNS verification) if DNS access is available; a **URL-prefix** property (`https://notedwin.dev/`) is an acceptable fallback if only HTML/file verification or a Google account with existing access is available.
- [ ] Add the property in Google Search Console under the owner's account (or a delegated owner/full user account, avoiding shared logins).
- [ ] Complete verification using the method appropriate to the property type. Do not remove existing verification records/tokens until the property is verified and the owner confirms.
- [ ] Note the verification method, date, and account owner in the measurement log below (do **not** record secrets or full verification tokens).
- [ ] Confirm there is no conflicting property for `www.notedwin.dev` or `notedwin.codes`; canonical domain is `https://notedwin.dev/`.

### 2.2 URL Inspection

Now that the Wave 2/3 release is deployed, and only once the owner authorizes GSC actions:

- [ ] Inspect the homepage `https://notedwin.dev/` via URL Inspection. Confirm "URL is on Google" or request indexing if not indexed; record the reported canonical URL, crawl date, and any coverage issue.
- [ ] Inspect `/projects`.
- [ ] Inspect each public case-study route (`/projects/zenfinance`, `/projects/aimis`, `/projects/sudu-ai`, `/projects/miss-valentina`), `/sitemap.xml`, `/robots.txt` where appropriate. `/projects/aimis` is now live in production (introduced in v0.3.0) and included in the production sitemap.
- [ ] Use "Test live URL" to confirm Googlebot can fetch the rendered content and sees the expected canonical and indexable status.
- [ ] Do not use "Request indexing" repeatedly for the same URL; use it once for genuinely new/changed canonical pages and record the date.
- [ ] Note any "Crawled - currently not indexed", "Discovered - currently not indexed", duplicate/canonical mismatch, or blocked-by-robots issues as follow-up items rather than assuming success.

### 2.3 Sitemap submission

- [ ] Confirm `https://notedwin.dev/sitemap.xml` is valid XML, returns `200`, and contains only canonical `https://notedwin.dev` URLs. (Live check on 2026-12-17 against the v0.3.0 deployment confirmed 6 URLs: `/`, `/projects`, and the four case studies including `/projects/aimis`; re-confirm immediately before submission.)
- [ ] Confirm `/projects/aimis` and current last-modified dates are present in the sitemap at submission time (verified 6 URLs in production on 2026-12-17).
- [ ] In GSC -> Sitemaps, submit `https://notedwin.dev/sitemap.xml` (or `sitemap.xml` under the property). Record submission date and reported status.
- [ ] Wait for processing; check "Pages" and "Sitemaps" reports after a few days and record discovered/indexed counts.
- [ ] Do not submit a sitemap that returns an error or includes non-canonical/legacy-domain URLs.

### 2.4 Monitoring and baseline measurements

Search Console performance should be the primary source of truth rather than occasional `site:` searches (which are incomplete and personalised).

- [ ] Capture a **before-deployment or earliest-available baseline** once GSC access is verified. If the property is new and has no history, record "no historical GSC data available - baseline begins on verification date" and note the latency (GSC often needs days to accumulate data).
- [ ] Capture Performance -> Results by **query** and by **page**:
  - impressions, clicks, CTR, average position;
  - top queries and top pages;
  - country/device filters if relevant;
  - date range and timezone.
- [ ] Capture Indexing -> Pages: indexed count, not-indexed reasons, and sitemap-discovered count.
- [ ] Capture Links -> Top linking sites (referring links) and top linked pages; export if available.
- [ ] Capture a Core Web Vitals / Page indexing snapshot if GSC has enough data; otherwise mark as "insufficient data".
- [ ] Schedule follow-up captures at approximately **24-72 hours, 1 week, 2 weeks, 4 weeks, and 8 weeks** after enabling GSC (and/or after deployment). SEO changes take time to be recrawled and reflected; short-term fluctuations are normal.
- [ ] Compare follow-ups against the baseline: indexed canonical pages, impressions/clicks/CTR for "Edwin Ng", "NotEdwin", and project-related queries, and correctness of the displayed site name/sitelinks/profile links.

#### Baseline and follow-up measurement log template

Record one row per capture. Keep exports/screenshots in the owner's private storage, not in this public repository if they contain sensitive data.

| Capture | Date (UTC) | Property | Trigger / release | Indexed pages | Sitemap discovered / submitted | Impressions | Clicks | CTR | Avg. position | Top queries (summary) | Top pages (summary) | Referring domains/pages (summary) | Notes / blocking issues |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Baseline (pre-GSC) | _not yet captured_ | `notedwin.dev` | Wave 2/3 release (v0.3.0) deployed; GSC not verified | _blocked - GSC not verified_ | _blocked_ | _blocked_ | _blocked_ | _blocked_ | _blocked_ | _blocked_ | _blocked_ | _blocked_ | Awaiting owner GSC access |
| Baseline (earliest available) | _TBD_ | `notedwin.dev` | First GSC capture after verification | _TBD_ | _TBD_ | _TBD_ | _TBD_ | _TBD_ | _TBD_ | _TBD_ | _TBD_ | _TBD_ | |
| Follow-up 1 | _TBD_ | `notedwin.dev` | 24-72h after GSC baseline | _TBD_ | _TBD_ | _TBD_ | _TBD_ | _TBD_ | _TBD_ | _TBD_ | _TBD_ | _TBD_ | |
| Follow-up 2 | _TBD_ | `notedwin.dev` | 1 week after baseline | _TBD_ | _TBD_ | _TBD_ | _TBD_ | _TBD_ | _TBD_ | _TBD_ | _TBD_ | _TBD_ | |
| Follow-up 3 | _TBD_ | `notedwin.dev` | 4 weeks after baseline | _TBD_ | _TBD_ | _TBD_ | _TBD_ | _TBD_ | _TBD_ | _TBD_ | _TBD_ | _TBD_ | |
| Follow-up 4 | _TBD_ | `notedwin.dev` | 8 weeks after baseline | _TBD_ | _TBD_ | _TBD_ | _TBD_ | _TBD_ | _TBD_ | _TBD_ | _TBD_ | _TBD_ | |

#### Documented baseline vs. assumptions

Distinguish measured facts from assumptions in every report:

| Item | Type | Detail |
| --- | --- | --- |
| GSC performance baseline (impressions, clicks, CTR, queries, referring links, indexing) | **Not yet measured** | No GSC access was used while preparing or refreshing this checklist. Treat all GSC fields as **blocked/pending owner access** until populated from actual GSC exports. |
| Bing Webmaster Tools baseline | **Not yet measured** | Optional; no Bing account access assumed. |
| Live homepage, projects, and case-study availability | **Measured** on 2026-12-17 (§6.1) | `https://notedwin.dev/` returned `200`; `/projects` and all four case studies (`/projects/zenfinance`, `/projects/aimis`, `/projects/sudu-ai`, `/projects/miss-valentina`) returned `200`; branded 404 verified. |
| Live `robots.txt` | **Measured** on 2026-12-17 (§6.1) | Returned `200` with `User-Agent: *`, `Allow: /`, `Disallow: /api/`, `Host`, and `Sitemap: https://notedwin.dev/sitemap.xml`, served by the app route (`x-matched-path: /robots.txt`). Pre-deployment Cloudflare comment block no longer present. |
| Live `sitemap.xml` | **Measured** on 2026-12-17 (§6.1) | Returned `200` XML listing 6 canonical `https://notedwin.dev/...` URLs including `/projects/aimis`. |
| Live metadata and JSON-LD | **Measured** on 2026-12-17 (§6.1) | Canonical, Open Graph/Twitter tags, Person JSON-LD, and `/projects` `CollectionPage`/`BreadcrumbList` JSON-LD present; six dynamic 1200x630 OG images; manifest/icons/resume present; canonical SuDu.AI link; no dead DevOverflow demo link or legacy domains. External schema validators not run. |
| Wave 2/3 additions (AIMIS case study, dynamic OG cards including `/projects`, PWA manifest/icons, `/projects` structured data, server-rendered homepage, canonical SuDu.AI link, test/smoke tooling, contact submission ordering/logging hardening, case study mobile UX/smoke fixes) | **Released and verified** | Included in production since v0.3.0; dated verification on deployment `8620241668`, SHA `354ccc91830c`: strict smoke 78/78 passed, supplemental checks 125/125 passed; see §1.2, §1.3, and §6.1. |
| OAI-SearchBot access | **Not fully verified** | A spoofed `OAI-SearchBot/1.0` request returned `200` on 2026-12-17; this does not prove Cloudflare/WAF/bot-management allows the real crawler. Verify via server/CDN logs or firewall analytics where available. |
| Owner control of `notedwin.codes`, Top.gg listing, and each social account | **Assumption - must be confirmed** | Do not assume owner control or access. No DNS, registrar, account, or profile changes were made. |
| Indexing/ranking outcomes | **Not guaranteed** | No ranking, citation, or ChatGPT recommendation outcome can be guaranteed. |

### 2.5 Bing Webmaster Tools (optional, independent diagnostics)

- [ ] If the owner wants additional diagnostics, verify `https://notedwin.dev/` in Bing Webmaster Tools (import from GSC or use the supported verification method).
- [ ] Submit `https://notedwin.dev/sitemap.xml` (now live and validated) after verification.
- [ ] Record indexed page count, top queries, and crawl errors as a secondary reference. Treat Bing data as independent diagnostics, not as a substitute for GSC.

---

## 3. Deployed `robots.txt`, CDN/WAF, and AI crawler decisions

### 3.1 `robots.txt` and edge behavior

- [x] After deployment, fetch `https://notedwin.dev/robots.txt` directly and confirm the full body (not only headers). Verified 2026-12-17 on the v0.3.0 deployment: `User-Agent: *`, `Allow: /`, `Disallow: /api/`, `Host: https://notedwin.dev`, `Sitemap: https://notedwin.dev/sitemap.xml`.
- [x] Confirm `Sitemap: https://notedwin.dev/sitemap.xml` is present, public routes are crawlable, and no `noindex` header/meta is sent in production for checked public routes. Verified 2026-12-17 for `/`, `/projects`, and all four case-study routes including `/projects/aimis`.
- [ ] Investigate in the Cloudflare dashboard whether a Cloudflare-managed robots.txt or content-signals feature could override or merge with the app-generated file (`x-matched-path: /robots.txt` on 2026-12-17 suggests the app response is currently served; the pre-deployment Cloudflare comment block is gone). **Do not change CDN/WAF settings without explicit owner authorization.**
- [x] Check response headers on `/robots.txt`, `/sitemap.xml`, homepage, and public routes for unexpected `X-Robots-Tag: noindex`, auth challenges, or cache behavior that blocks crawlers. Observed 2026-12-17: no unexpected `noindex` or auth challenges on checked public routes (`x-matched-path` matched the expected route).

### 3.2 AI crawler decisions (keep separate)

`OAI-SearchBot` (search index eligibility / ChatGPT Search discovery) and `GPTBot` (potential model-training crawl) are **separate decisions**. Allowing or blocking one does not require the same choice for the other. No AI crawler policy decision has been made or applied.

- [ ] Confirm the owner's preference for **`OAI-SearchBot`** before any change. If the owner wants ChatGPT Search discovery, verify it can fetch intended public pages (homepage, `/projects`, case-study pages, `robots.txt`, `sitemap.xml`).
- [ ] Verify `OAI-SearchBot` access through actual infrastructure evidence where possible: Cloudflare firewall/analytics events, Vercel/edge logs, or owner-side GSC/Cloudflare dashboard. A curl request with a spoofed user agent (returned `200` on 2026-12-17) is only a lightweight smoke test and can be misleading.
- [ ] If `OAI-SearchBot` is challenged or blocked by a managed bot rule, document the exact rule/behavior and propose the minimal allowlist change for owner approval. Do not disable protections globally.
- [ ] Confirm the owner's separate preference for **`GPTBot`** (training crawl). Do not enable, allow, or block `GPTBot` based on the `OAI-SearchBot` decision or on the presence of Cloudflare content-signals comments; follow the owner's explicit choice.
- [ ] If Cloudflare content-signals (`search`, `ai-input`, `ai-train`) or other edge content policies are configured, review them with the owner and note how they align (or conflict) with the chosen crawler policy. Changing content signals requires owner authorization.
- [ ] Document the final decisions and date in the measurement log; do not claim a crawler is allowed/blocked without checking actual rules and infrastructure behavior.

---

## 4. External profile cross-linking (owner-authorized manual actions)

All items below are external-account edits unless noted. Only complete them if the owner explicitly authorizes the edit and controls the account. Match each link to the audience/purpose of the profile; avoid cross-linking every profile from everywhere. None of these external edits have been performed.

### 4.1 GitHub

- [ ] **Profile README** (`github.com/notedwin-dev/notedwin-dev`, public): already has `# Hi there, I'm [Edwin](https://notedwin.dev)` and a Connect section. Review adding a clear, natural website/portfolio link (for example a Website badge or `Portfolio: https://notedwin.dev`) alongside the existing professional links, keeping the existing audience/tone. The GitHub profile "Website" field is already set to `https://notedwin.dev`.
- [ ] Optional cleanup check: review existing social badges/links in the profile README for accuracy and placeholders (for example verify any template-derived links actually belong to the owner before changing them). Do not alter music/artist links as part of the SEO checklist without owner approval.
- [x] **`edwin-portfolio` repository README**: repository documentation links the live site (`https://notedwin.dev`), `CONTRIBUTING.md`, `AGENTS.md`, and `SECURITY.md`. No external-account edit is needed for this item.
- [ ] **Relevant public project READMEs** - add a genuine, brief author/portfolio link where it is useful and not spammy:
  - [ ] `language-learning-ai-companion`: the README currently contains placeholder clone/issue commands using `your-username`:
    - `git clone https://github.com/your-username/language-learning-ai-companion.git`
    - `https://github.com/your-username/language-learning-ai-companion/issues`
    Replace with the real repository owner (`notedwin-dev`) and optionally add a short author line linking to `https://notedwin.dev`. Do not edit the repository from this checklist; this requires owner-authorized changes in that repo.
  - [ ] Other public, relevant project READMEs (for example `ai-mock-interview`, `talecraft-ai`, `apmod`, `onspot-music`, `miss-valentina-dashboard`) - add a concise author/portfolio link only where it genuinely helps readers. Skip forks/tutorials/unrelated repos (`models.dev`, `html-css`, `jsm_gta_vi_landing`, etc.) where a portfolio link would be noise.
- [ ] Do not add links to private repositories or expose personal details.

### 4.2 LinkedIn

- [ ] Update the Contact info -> Website field to `https://notedwin.dev/` (or add it if missing) if the owner approves.
- [ ] Add a Featured link to the portfolio or a relevant case study **if** the link preview renders well and the owner approves. Confirm the URL is canonical and not a legacy domain.
- [ ] Keep the public profile URL as `https://www.linkedin.com/in/edwin-ng2404`; avoid creating duplicate profiles.

### 4.3 Fiverr

- [ ] Update the Fiverr profile description/links to include `https://notedwin.dev/` only where permitted by current Fiverr policies (Fiverr restricts off-platform contact/redirect behaviour in some contexts). Review Fiverr's current rules before editing; do not use workarounds or bypass platform policies.
- [ ] Ensure the profile/gig descriptions match facts already published on the portfolio (no unsupported metrics or claims). Keep the existing profile URL `https://www.fiverr.com/edwin_2004`.

### 4.4 YouTube channels (match each channel's purpose)

Use the About section / channel links where platform eligibility allows (link eligibility may depend on channel verification/standing). Each channel's description and links should reflect its own audience rather than duplicating every link.

- [ ] **NotEdwinDev** (`https://www.youtube.com/@NotEdwinDev`) - developer/content channel: add `https://notedwin.dev/` and optionally the GitHub profile where relevant to development content.
- [ ] **EdwinCreatives** (`https://www.youtube.com/@EdwinCreatives`) - creative channel: add a suitable portfolio link only if it fits the channel's purpose (for example a portfolio/creative-work link); do not force developer-only links if the audience is different.
- [ ] **NotEdwinOfficial** (`https://www.youtube.com/@NotEdwinOfficial`) - music/artist channel: link only where natural for the artist audience (for example an official links hub if one exists). Do not clutter with unrelated developer links; cross-link channels only where useful.
- [ ] Keep `https://notedwin.dev/` as the canonical website wherever a website link is shown. Check that YouTube's link display matches the purpose of each channel.

### 4.5 Other profiles (only if owner-approved)

- [ ] Instagram (`https://www.instagram.com/edwin.nggggggggg/`): add `https://notedwin.dev/` to the bio link if the owner wants and it fits the profile.
- [ ] X/Twitter (`https://twitter.com/_Edwin_Ng_`, owner-confirmed inactive) and Reddit (`https://www.reddit.com/user/NotEdwinMusic/`, owner-confirmed **not** for public display): do not publicly cross-link Reddit; leave inactive X as-is unless the owner requests a change. These may remain referenced in structured data `sameAs` as decided in #5/#6 (Reddit and X are currently in `sameAs` only and are not rendered publicly).

---

## 5. Legacy references and domain migration (only if owner controls them)

Do not assume access or ownership. These items are intentionally gated on explicit owner confirmation. No checks or changes in this section have been performed.

### 5.1 Legacy Top.gg listing and older references

- [ ] Confirm whether the owner still controls the Top.gg account/listing and any other older profiles referencing `notedwin.codes` or retired projects.
- [ ] If controlled, review the listing/profile for accuracy: mark inactive/discontinued services clearly as inactive rather than implying they are live; update website links to `https://notedwin.dev/` where appropriate and allowed.
- [ ] Do not delete or rewrite legacy listings if the owner does not control them; do not attempt to claim/report listings owned by others.
- [ ] Record what was found, what was changed (if authorized), and dates in the measurement log.

### 5.2 `notedwin.codes` migration evaluation

- [ ] Confirm with the owner whether `notedwin.codes` is still controlled and whether a real migration to `notedwin.dev` applies. (During checklist preparation, DNS for `notedwin.codes` did not resolve from the check environment; this is **not** proof of ownership or current registrar status.)
- [ ] If and only if the owner controls `notedwin.codes` and a migration is intended, evaluate:
  - URL-to-URL permanent (`301`) redirects from old `notedwin.codes` URLs to the corresponding `https://notedwin.dev/...` URLs (avoid blanket redirects to the homepage where equivalent pages exist);
  - preserving paths/query behaviour where reasonable and avoiding redirect chains/loops;
  - Google Search Console **Change of Address** tool for the `notedwin.codes` property, after the redirects are live and verified;
  - updating external references that still point to `notedwin.codes`.
- [ ] Do **not** change DNS, registrar settings, nameservers, or redirects as part of this checklist. Any change requires explicit owner authorization and a separate implementation/change window.
- [ ] Until migration is confirmed, do not add new canonical, sitemap, internal, or JSON-LD references to `notedwin.codes`; keep `https://notedwin.dev/` canonical.

---

## 6. Lightweight live checks

### 6.1 Post-v0.3.0 release verification (dated record: read-only, 2026-12-17, v0.3.0 deployment)

Performed read-only against the v0.3.0 production deployment (Vercel deployment `8620241668`, SHA `354ccc91830c`; main release merge `354ccc91830c90cc1bfaae6215c47f853598446a`, tag `v0.3.0`). This is the dated verification record for the v0.3.0 release; production is currently v0.5.0 (verified on 2026-12-22 in §1.5 and §6.4; the retained v0.4.0 record is in §1.4 and §6.3), and to determine the exact live version/tag, identify the active Vercel production deployment's commit SHA first, then read the version in `package.json` and the git tags at that commit (it may be a later patch release). The `v0.4.0` UI overhaul, including the light-restyled Open Graph cards and project media, was not part of this v0.3.0 check. These are point-in-time observations, not proof of search indexing or crawler allowlisting. Owner-access/external items in §2-§5 remain pending.

| Check | Observed result (2026-12-17) | Interpretation |
| --- | --- | --- |
| Release and deployment | Main release merge `354ccc91830c90cc1bfaae6215c47f853598446a`, annotated tag `v0.3.0`, version `0.3.0` on `main`/`staging`; Vercel production deployment `8620241668` at SHA `354ccc91830c` succeeded. | Wave 2/3 feature release v0.3.0 deployed; `staging` synced at release. For the exact live version/tag, identify the active Vercel production deployment's commit SHA first, then read `package.json` and git tags at that commit. |
| Strict production smoke | `node scripts/smoke-prod.mjs` on `https://notedwin.dev`: exit 0, 78 passed / 0 failed / 0 skipped. | Strict smoke passed without `--allow-missing`. |
| Supplemental production verification | 125 passed / 0 failed across public routes, robots, sitemap, OG images, manifest/icons/resume, metadata/JSON-LD/headers, links, and legacy-domain checks. | Broader technical checks passed. |
| Public routes and 404 | Six public routes (`/`, `/projects`, four case studies including `/projects/aimis`) returned `200`; branded 404 verified. | All expected routes live. |
| `robots.txt` | `200`; `User-Agent: *`, `Allow: /`, `Disallow: /api/`, sitemap declaration; app route served. | Crawling allowed; API disallowed. |
| `sitemap.xml` | `200`; 6 canonical URLs: `/`, `/projects`, `/projects/zenfinance`, `/projects/aimis`, `/projects/sudu-ai`, `/projects/miss-valentina`. | Canonical sitemap ready for owner submission. |
| Open Graph images | All six dynamic OG images (homepage, `/projects`, four case studies) returned `200` at 1200x630. | Dynamic OG cards live (v0.3.0 cards); the `v0.4.0` UI overhaul's light restyle is live and verified in production on 2026-12-22 (§1.4, §6.3). |
| Manifest, icons, resume | Web app manifest, icon URLs, and resume metadata/assets verified. | PWA/resume assets live. |
| Metadata, JSON-LD, headers | Metadata, Person and `/projects` `CollectionPage`/`BreadcrumbList` JSON-LD, and expected headers verified; no unexpected `noindex`. | Technical SEO checks passed. |
| Links and legacy references | Canonical SuDu.AI link (`https://www.sudu.ai`) verified; no dead DevOverflow demo link; no legacy domains or ZeroBounce references. | Content/link checks passed. |
| Browser checks | `/` and `/projects/aimis` checked in a browser with no app-origin errors. | No client-side app-origin errors observed. |
| GSC / Bing / external actions | Not accessed or performed | Owner-access/external sections remain pending. |

### 6.2 Post-v0.2.4 refresh (historical snapshot: read-only, 2026-12-17, live v0.2.4)

Performed read-only against the live v0.2.4 deployment before v0.3.0 was released. These are point-in-time observations, not proof of search indexing or crawler allowlisting. They predate the Wave 2/3 batch, which is now live and verified in §6.1.

| Check | Observed result (2026-12-17) | Interpretation |
| --- | --- | --- |
| `GET https://notedwin.dev/` | `200`; title `Edwin Ng (NotEdwin) - Full-Stack Web Developer`; canonical `https://notedwin.dev`; OG/Twitter tags present; `og:image` `https://notedwin.dev/images/profile.jpg`; single Person JSON-LD block parses (`@id: https://notedwin.dev/#person`, 9 `sameAs`). `NotEdwin` copy and "Find Me Online" profile directory present in server-rendered HTML; no Reddit links outside JSON-LD. | Technical SEO/identity work deployed. |
| `GET https://notedwin.dev/projects` and `/projects/zenfinance`, `/projects/sudu-ai`, `/projects/miss-valentina` | All `200`; unique titles; self-referencing canonicals; descriptions, OG/Twitter tags present; no `noindex`. | Public routes live and indexable. |
| `GET https://notedwin.dev/robots.txt` | `200` `text/plain`; body has `User-Agent: *`, `Allow: /`, `Host: https://notedwin.dev`, `Sitemap: https://notedwin.dev/sitemap.xml`; header `x-matched-path: /robots.txt`; no Cloudflare comment block. | App route served; re-check Cloudflare dashboard setting with owner. |
| `GET https://notedwin.dev/sitemap.xml` | `200` `application/xml`; 5 `<loc>` entries: `/`, `/projects`, `/projects/zenfinance`, `/projects/sudu-ai`, `/projects/miss-valentina`; header `x-matched-path: /sitemap.xml`. | Valid canonical sitemap ready for owner submission. |
| `GET https://www.notedwin.dev/` | `308` redirect to `https://notedwin.dev/`. | Canonical host redirect works. |
| `GET https://notedwin.dev/` with curl user agent `OAI-SearchBot/1.0` | `200` | Spoofed-UA smoke test only; does not prove Cloudflare/WAF allows the real `OAI-SearchBot`. Verify via infrastructure logs/dashboard. |
| GSC / Bing Webmaster Tools | Not accessed | Baseline fields remain **blocked/unverified** until the owner verifies properties and provides data. |
| External profile edits, DNS, Cloudflare settings | Not performed | Await explicit owner authorization. |
| Wave 2/3 batch (`/projects/aimis`, dynamic OG cards including `/projects`, PWA manifest/icons, `/projects` structured data, `/api/` robots disallow, contact security hardening, case study mobile UX/smoke fixes, etc.) | Not in production at this v0.2.4 snapshot | Was not yet released at the time; now live and verified in §6.1. |

### 6.3 Checklist preparation baseline (historical, pre-v0.2.4, 2026-12-16)

Performed read-only from the original checklist worktree environment. Kept for history; superseded by §6.1 and §6.2 where results differ.

| Check | Observed result (checklist prep) | Interpretation |
| --- | --- | --- |
| `GET https://notedwin.dev/` | `200`, final URL `https://notedwin.dev/`; headers show `server: cloudflare`, `x-vercel-cache: HIT` | Site reachable behind Cloudflare + Vercel. |
| `GET https://notedwin.dev/projects` | `200`; `x-matched-path: /projects`, `x-vercel-cache: PRERENDER` | Projects route reachable. |
| `GET https://notedwin.dev/robots.txt` | `200`; body contained only the Cloudflare content-signals comment block (search / ai-input / ai-train definitions), no `User-agent` or `Sitemap` rules; response headers included `x-matched-path: /404`, `X-Next-Error-Status: 404`, `cf-cache-status: REVALIDATED` | Pre-deployment state. The app 404'd the route while edge/Cloudflare supplied the comment block. Now superseded by §6.1 and §6.2. |
| `GET https://notedwin.dev/sitemap.xml` | `404` (`text/html`) | Pre-deployment; now `200` (§6.1, §6.2). |
| `GET https://notedwin.dev/` with curl user agent `OAI-SearchBot/1.0` | `200` | Only a spoofed-UA smoke test; does not prove Cloudflare/WAF allows the real `OAI-SearchBot`. Verify via infrastructure logs/dashboard. |
| `GET https://notedwin.codes/` | DNS did not resolve from check environment | Do not assume owner control or domain status; no changes made. |
| GitHub profile API | Name `Edwin Ng`; blog field `https://notedwin.dev`; profile README exists and opens with a link to `https://notedwin.dev` | Profile README/website link exists; optional further cross-linking awaits owner authorization. |
| `language-learning-ai-companion` README | Contains `your-username` placeholders in the clone command (`https://github.com/your-username/language-learning-ai-companion.git`) and Issues URL | Needs owner-authorized README fix in that repository; not edited here. |
| GSC / Bing Webmaster Tools | Not accessed | Baseline fields remain **blocked/unverified** until the owner performs verification and provides data. |

### 6.3 Post-v0.4.0 release verification (dated record: read-only, 2026-12-22, v0.4.0 deployment)

Performed read-only against Vercel production deployment `8748545279` at SHA `be7aa9a6fb24b22609a5845176c7e6e02c8f4695` (main release merge `be7aa9a6fb24b22609a5845176c7e6e02c8f4695`, annotated tag `v0.4.0` object `40558261ad0aa82d3989b9cb7aa71c54f1953983`; version `0.4.0` on `main` and `staging`). At the time of this record production was `v0.4.0`; production is currently `v0.5.0` (see §1.5 and §6.4). To determine the exact live version/tag later, identify the active Vercel production deployment's commit SHA first, then read `package.json` and the git tags at that commit. Owner-access/external items in §2-§5 remain pending.

| Check | Observed result (2026-12-22) | Interpretation |
| --- | --- | --- |
| Release and deployment | Release PR #82 merge `be7aa9a6fb24b22609a5845176c7e6e02c8f4695`, annotated tag `v0.4.0` (peeled `be7aa9a6fb24b22609a5845176c7e6e02c8f4695`), version `0.4.0` on `main` and `staging` (sync PR #84 merge `f95011d17030ec81133ec3b71597ec330bd79b7b`); Vercel production deployment `8748545279` at SHA `be7aa9a6fb24b22609a5845176c7e6e02c8f4695` succeeded. | v0.4.0 UI overhaul release live; `main` is an ancestor of `staging`. |
| Strict production smoke | `node scripts/smoke-prod.mjs` on `https://notedwin.dev`: exit 0, 78 passed / 0 failed / 0 skipped. | Strict smoke passed without `--allow-missing`. |
| Supplemental production checks | 96 passed / 0 failed across public routes, light UI/font/theme markers, project covers/galleries/portrait, metadata/JSON-LD/OG/Twitter, 404, robots/sitemap, manifest/icons/resume, security headers, and legacy/ZeroBounce/bare SuDu URL checks. | Broader technical checks passed. |
| Public routes | `/`, `/projects`, `/projects/zenfinance`, `/projects/aimis`, `/projects/sudu-ai`, `/projects/miss-valentina` all returned `200`. | All six public routes live. |
| Homepage and `/projects` UI | Light theme-color `#F5F5F1`, `bg-canvas`, Schibsted Grotesk font-face/CSS variable, shared header/footer (`data-site-footer="true"`), skip link and `main#main-content`; all six project covers referenced; `/projects` OG/Twitter width/height `1200`/`630` and `CollectionPage`/`BreadcrumbList` JSON-LD present. | Light editorial UI and metadata live. |
| Project media | Direct assets returned `200` with expected bytes: zenfinance cover 42,950; aimis cover 45,026; sudu-ai cover 62,822; miss-valentina cover 32,460; devoverflow cover 39,872; apspace cover 89,516; sudu-ai `gallery-form-page.webp` 60,578 and `gallery-form-layout-create.webp` 58,230; zenfinance `gallery-landing.webp` 65,674; aimis `gallery-illustration.webp` 54,116; refreshed `profile.jpg` 75,560 bytes. SuDu.AI December 2024 provenance caption present. | Real project media live with truthful provenance. |
| Case studies | All four routes include Article and BreadcrumbList JSON-LD, cover image, shared header/footer, and architecture `<figure>` content. | Case-study structure and structured data live. |
| 404 and error pages | Missing route returned `404` with `meta name="robots" content="noindex"`, light `#F5F5F1` theme-color and `bg-canvas`; no legacy dark markers. | Light noindex 404 live. |
| Robots and sitemap | `/robots.txt` `200` allows `/`, disallows `/api/`, declares sitemap; `/sitemap.xml` `200` lists exactly 6 canonical URLs (`/`, `/projects`, four case studies). | Crawl/sitemap contracts live. |
| Manifest, icons, resume, headers | Manifest `200` with light theme/background and 4 icons; `/icons/icon-192.png`, `/icons/icon-512.png`, `/icons/icon-maskable-192.png`, `/icons/icon-maskable-512.png`, `/favicon.ico`, `/icon`, `/apple-icon`, and `/Edwin-Ng-Resume.pdf` (219,211 bytes) returned `200`; CSP `frame-ancestors 'none'; upgrade-insecure-requests`, HSTS `max-age=63072000`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, and `Permissions-Policy` camera/microphone/geolocation disabled verified. | Assets and security headers live. |
| Links and legacy references | No `notedwin.codes`, ZeroBounce, or bare `https://sudu.ai`/`//sudu.ai` URLs found in the six fetched pages; canonical SuDu.AI links use `https://www.sudu.ai`. | Link hygiene checks passed. |
| Dependency audit | `pnpm audit --prod` reported 0 vulnerabilities (production release tree and repository lockfile). | No known production dependency advisories at verification time. |
| GSC / Bing / external actions | Not accessed or performed | Owner-access/external sections remain pending. |

### 6.4 Post-v0.5.0 release verification (dated record: read-only, 2026-12-22, v0.5.0 deployment)

Performed read-only against Vercel production deployment `8749628711` at SHA `28a50a1fe7bcbc727027a12d43aa7a5d502d54e2` (main release merge `28a50a1fe7bcbc727027a12d43aa7a5d502d54e2`, annotated tag `v0.5.0` object `8c88a1128edf228aa64ec9c6a4cf37f4ea85c862`; version `0.5.0` on `main` and `staging`). Production is currently `v0.5.0`; to determine the exact live version/tag later, identify the active Vercel production deployment's commit SHA first, then read `package.json` and the git tags at that commit. Owner-access/external items in §2-§5 remain pending.

| Check | Observed result (2026-12-22) | Interpretation |
| --- | --- | --- |
| Release and deployment | PR #86 merge `21202e8e5cf1090ed449cddd18c545c9a5a8c56b`; docs prep PR #87 merge `556d25d7613c29de02550d5add6d2e074fda0cfe`; release bump PR #88 merge `cd992ead9c3557fdc344b3b4c0f297d23f85af59`; release PR #89 merge `28a50a1fe7bcbc727027a12d43aa7a5d502d54e2`, annotated tag `v0.5.0` (tag object `8c88a1128edf228aa64ec9c6a4cf37f4ea85c862`, peeled `28a50a1fe7bcbc727027a12d43aa7a5d502d54e2`); sync PR #90 merge `23ebefb14a346571ad8443e78855f0ecb45118eb` (sync commit `dcfaf8bdac8e7141f6191216bd9526a36c06f09d`); Vercel production deployment `8749628711` at SHA `28a50a1fe7bcbc727027a12d43aa7a5d502d54e2` succeeded. Version `0.5.0` on `main` and `staging`; `main` is an ancestor of `staging`. | v0.5.0 sidebar recording release live and synced. |
| Combined staging validation | On post-PR #86 `staging` `21202e8e`: frozen install, typecheck, zero-warning lint, 8 test files / 107 tests, 17-route build, `pnpm audit --prod` 0 vulnerabilities, `git diff --check` passed. | Release candidate gate passed. |
| Strict production smoke | `node scripts/smoke-prod.mjs` on `https://notedwin.dev`: exit 0, 78 passed / 0 failed / 0 skipped. | Strict smoke passed without `--allow-missing`. |
| Supplemental production checks | 105 passed / 0 failed across all six routes, light UI/font/theme markers, project media, metadata/JSON-LD/OG/Twitter, light 404, robots/sitemap, manifest/icons/resume, security headers, SuDu video/poster, and legacy URL/copy checks. | Broader technical checks passed. |
| SuDu sidebar video markup and copy | `/projects/sudu-ai` `200`; `<video>` has `src` `/images/projects/sudu-ai/sidebar-prototype-july-2024.webm`, `poster` `...-poster.webp`, `width="352"`, `height="1168"`, `controls`, `muted`, `loop`, `playsInline`, `preload="metadata"`, no `autoplay`, factual `aria-label`, and `aria-describedby` resolving to caption `Early sidebar prototype · July 2024.`; "Early interface prototype" heading and factual paragraph present; video row has no defensive/meta/private copy. | SuDu sidebar prototype recording is live with accessible quiet-frame presentation and factual copy. |
| SuDu video and poster delivery | Video GET `200` `Content-Type: video/webm` `Content-Length: 625,008` (EBML header verified); HEAD `200` `video/webm` 625,008 bytes; Range `bytes=0-1023` `206` with `Content-Range: bytes 0-1023/625008` and 1,024-byte body; poster GET `200` `image/webp` 22,996 bytes. | WebM and poster assets live and serve range requests. |
| Project media, OG/JSON-LD, routes | All six covers, ZenFinance/AIMIS/SuDu galleries, and refreshed `profile.jpg` returned `200` with expected bytes; `/projects` and `/projects/sudu-ai` OG/Twitter 1200x630 present; `CollectionPage`/`BreadcrumbList` on `/projects`; Article/BreadcrumbList JSON-LD and architecture figures on all four case studies. | Existing media, metadata, and structured data retained. |
| 404, robots, sitemap, manifest/assets, headers | Unknown route `404` with light `#F5F5F1` theme-color, `bg-canvas`, and noindex; `robots.txt` `200` with `/api/` disallow and canonical sitemap; sitemap lists exactly 6 URLs; manifest 4 icons, icons/favicon/apple-icon/resume `200`; CSP `frame-ancestors 'none'; upgrade-insecure-requests`, HSTS `max-age=63072000`, `nosniff`, `DENY`, strict referrer policy, permissions policy disabled camera/microphone/geolocation verified. | Technical SEO, assets, and security headers live. |
| Link hygiene and production audit | No `notedwin.codes`, ZeroBounce, or non-canonical SuDu URLs in fetched pages; `pnpm audit --prod` reported 0 vulnerabilities on `main` and `staging`. | Copy/link hygiene and production dependency audit passed. |
| GSC / Bing / external actions | Not accessed or performed | Owner-access/external sections remain pending. |

---

## 7. Link-quality and content guardrails

- Prefer useful case studies, genuine open-source repositories, and reputable references over low-quality backlinks, paid link schemes, fake directories, fake reviews, or mass-generated thin pages.
- Do not publish unsupported metrics, employer claims, awards, credentials, or guaranteed SEO/ChatGPT ranking claims.
- Keep the canonical domain `https://notedwin.dev/`; avoid creating new references to legacy domains.
- Follow each platform's current terms/policies (LinkedIn, Fiverr, YouTube, Top.gg, GitHub) and do not work around link restrictions.
- Record external changes (what changed, who authorized it, date) and measurement snapshots without committing secrets or private analytics exports to this public repository.

---

## 8. Acceptance criteria traceability

| Acceptance criterion (from #7) | Where addressed |
| --- | --- |
| Clear manual checklist separates completed code work from external actions and access-dependent items | §1, §2-§5, §6 |
| Baseline and follow-up measurements documented | §2.4 (measurement log template and documented baseline vs. assumptions) |
| No external profile, DNS, registrar, Search Console, or deployment changes performed without explicit authorization | Authorization rule at top, §1, §3-§5, §7 |
| Deployed `robots.txt` and `OAI-SearchBot` infrastructure behavior verified | §1.2, §3.1, §3.2, §6: deployed `robots.txt`/`sitemap.xml`/metadata verified live 2026-12-17; real `OAI-SearchBot` allowlisting still requires owner-side infrastructure evidence |
| `OAI-SearchBot` and `GPTBot` decisions kept separate | §3.2 (no policy applied; owner decisions pending) |
| GitHub/README cross-linking and `your-username` placeholder check | §4.1 (portfolio README links updated; placeholder confirmed in `language-learning-ai-companion` README, not edited; profile/project cross-links await owner authorization) |
| LinkedIn/Fiverr/YouTube updates respecting policies | §4.2-§4.4 (owner-authorized actions pending) |
| Legacy Top.gg and older domain references reviewed only if controlled; inactive services labelled accurately | §5.1 (pending owner confirmation) |
| `notedwin.codes` redirect / GSC Change of Address evaluated only if controlled; no DNS/registrar changes | §5.2 (pending owner confirmation) |
| Useful case studies/open-source/reputable references preferred over spam | §7 |
