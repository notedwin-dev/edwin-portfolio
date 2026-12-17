# Security Policy

## Reporting a vulnerability

Do not report security vulnerabilities through public GitHub issues, pull requests, or discussions.

Preferred method: use GitHub private vulnerability reporting for this repository:

- [Report a vulnerability privately](https://github.com/notedwin-dev/edwin-portfolio/security/advisories/new)

Alternative method: email [hi@notedwin.dev](mailto:hi@notedwin.dev) with `SECURITY` in the subject line.

Please include:

- A description of the issue and its potential impact
- Steps to reproduce or a proof of concept
- Affected URLs, files, or components (if known)
- Any suggested remediation

Do not include real secrets, credentials, or personal data in your report. Never test against production accounts, third-party services, or data you do not own. Only test against your own local environment or a copy you control.

## Scope

In scope:

- This repository's application code and configuration
- The deployed site at `https://notedwin.dev` (read-only testing only; no denial of service, spam, or data exfiltration)

Out of scope:

- Third-party platforms and services (Vercel, Cloudflare, GitHub, email providers, Google Gemini Decisions API, QuickEmailVerification)
- Vulnerabilities in third-party providers themselves; report those to the provider. Integration issues in this repository's code remain in scope.
- Reports generated solely by automated scanners without a demonstrated impact
- Missing security headers or best-practice suggestions without an exploitable issue

## What to expect

Reports are reviewed on a best-effort basis. You will receive an acknowledgement when the report is seen, and updates when there is progress or a resolution. Please allow time for a fix before public disclosure.

## Secrets

If a secret is ever committed or exposed, treat it as compromised and rotate it immediately. Do not open a public issue containing the secret.
