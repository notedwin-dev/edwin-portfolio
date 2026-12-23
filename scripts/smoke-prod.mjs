#!/usr/bin/env node
// Read-only production smoke check for https://notedwin.dev.
//
// Checks status codes, canonical/Open Graph tags, JSON-LD, robots.txt, and
// sitemap.xml for the home page, projects index, all five case studies, and
// crawler endpoints. No dependencies, no secrets, never mutates anything.
//
// Usage:
//   node scripts/smoke-prod.mjs
//   node scripts/smoke-prod.mjs --base-url=https://notedwin.dev
//   node scripts/smoke-prod.mjs --allow-missing=/projects/aimis
//
// `--allow-missing=<path>` (repeatable or comma-separated) treats a 404 for
// that path as a warning instead of a failure and removes that route from the
// sitemap's required URLs (it remains allowed if already present, and unknown
// sitemap URLs are still rejected). This is useful before a new route is
// released to production; the scheduled workflow runs strictly.

import { pathToFileURL } from "node:url";

const DEFAULT_BASE_URL = "https://notedwin.dev"
const CASE_STUDY_ROUTES = [
  "/projects/zenfinance",
  "/projects/aimis",
  "/projects/sudu-ai",
  "/projects/miss-valentina",
  "/projects/apspace",
]
const HTML_ROUTES = ["/", "/projects", ...CASE_STUDY_ROUTES]
const REQUEST_TIMEOUT_MS = 15_000
const PERSON_ID_SUFFIX = "/#person"

function parseArgs(argv) {
  let baseUrl = process.env.SMOKE_BASE_URL || DEFAULT_BASE_URL
  const allowMissing = new Set()
  for (const arg of argv) {
    if (arg.startsWith("--base-url=")) {
      baseUrl = arg.slice("--base-url=".length)
    } else if (arg.startsWith("--allow-missing=")) {
      for (const path of arg.slice("--allow-missing=".length).split(",")) {
        if (path.trim()) allowMissing.add(path.trim())
      }
    } else if (arg === "--help" || arg === "-h") {
      console.log(
        "Usage: node scripts/smoke-prod.mjs [--base-url=URL] [--allow-missing=/path]"
      )
      process.exit(0)
    } else {
      console.error(`Unknown argument: ${arg}`)
      process.exit(2)
    }
  }
  return { baseUrl: baseUrl.replace(/\/+$/, ""), allowMissing }
}

function getSitemapExpectations(baseUrl, allowMissing = new Set()) {
  const allowedUrls = [
    `${baseUrl}/`,
    `${baseUrl}/projects`,
    ...CASE_STUDY_ROUTES.map((route) => `${baseUrl}${route}`),
  ];
  const requiredUrls = allowedUrls.filter((url) => {
    const route = url.slice(baseUrl.length) || "/";
    return !allowMissing.has(route);
  });
  return { requiredUrls, allowedUrls };
}

function evaluateSitemapUrls({ baseUrl, locs, allowMissing = new Set() }) {
  const { requiredUrls, allowedUrls } = getSitemapExpectations(
    baseUrl,
    allowMissing
  );
  return {
    missing: requiredUrls.filter((expected) => !locs.includes(expected)),
    unexpected: locs.filter((loc) => !allowedUrls.includes(loc)),
  };
}

function decodeHtml(value) {
  return value
    .replaceAll("&amp;", "&")
    .replaceAll("&quot;", '"')
    .replaceAll("&#x27;", "'")
    .replaceAll("&#39;", "'")
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replaceAll("&#x2F;", "/")
}

function getAttr(tag, name) {
  const match = tag.match(new RegExp(`\\b${name}\\s*=\\s*"([^"]*)"`, "i"))
  return match ? decodeHtml(match[1]) : null
}

function findTag(html, tagName, predicate) {
  const re = new RegExp(`<${tagName}\\b[^>]*>`, "gi")
  for (const match of html.matchAll(re)) {
    if (predicate(match[0])) return match[0]
  }
  return null
}

function extractMeta(html, attribute, key) {
  const tag = findTag(
    html,
    "meta",
    (candidate) => getAttr(candidate, attribute) === key
  )
  return tag ? getAttr(tag, "content") : null
}

function extractCanonical(html) {
  const tag = findTag(html, "link", (candidate) =>
    (getAttr(candidate, "rel") || "").split(/\s+/).includes("canonical")
  )
  return tag ? getAttr(tag, "href") : null
}

function extractJsonLd(html) {
  const documents = []
  const re = /<script\b[^>]*>([\s\S]*?)<\/script>/gi
  for (const match of html.matchAll(re)) {
    const attrs = match[0].slice(0, match[0].indexOf(">") + 1)
    if ((getAttr(attrs, "type") || "").toLowerCase() !== "application/ld+json") {
      continue
    }
    documents.push(match[1])
  }
  const nodes = []
  const errors = []
  for (const raw of documents) {
    try {
      const parsed = JSON.parse(raw)
      const queue = Array.isArray(parsed) ? [...parsed] : [parsed]
      while (queue.length > 0) {
        const node = queue.shift()
        if (!node || typeof node !== "object") continue
        nodes.push(node)
        if (Array.isArray(node["@graph"])) queue.push(...node["@graph"])
      }
    } catch (error) {
      errors.push(error instanceof Error ? error.message : String(error))
    }
  }
  return { nodes, errors }
}

function hasType(node, type) {
  const nodeType = node["@type"]
  if (Array.isArray(nodeType)) return nodeType.includes(type)
  return nodeType === type
}

async function fetchRoute(url) {
  try {
    const response = await fetch(url, {
      headers: { "User-Agent": "edwin-portfolio-prod-smoke" },
      redirect: "follow",
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    })
    return {
      status: response.status,
      ok: response.ok,
      body: await response.text(),
      error: null,
    }
  } catch (error) {
    return {
      status: 0,
      ok: false,
      body: "",
      error: error instanceof Error ? `${error.name}: ${error.message}` : String(error),
    }
  }
}

function createReporter() {
  const results = { passed: 0, failed: 0, skipped: 0 }
  const failures = []

  function record(ok, label, detail = "") {
    if (ok) {
      results.passed += 1
      console.log(`PASS ${label}${detail ? ` — ${detail}` : ""}`)
    } else {
      results.failed += 1
      failures.push(label)
      console.log(`FAIL ${label}${detail ? ` — ${detail}` : ""}`)
    }
  }

  function check(ok, label, detail = "") {
    record(Boolean(ok), label, detail)
    return Boolean(ok)
  }

  function skip(label, detail = "") {
    results.skipped += 1
    console.log(`SKIP ${label}${detail ? ` — ${detail}` : ""}`)
  }

  return { results, failures, check, skip }
}

async function main() {
  const { baseUrl, allowMissing } = parseArgs(process.argv.slice(2))
  const reporter = createReporter()
  const { check, skip } = reporter
  const origin = new URL(baseUrl).origin

  console.log(`Production smoke check: ${baseUrl}`)

  const routes = [
    ...HTML_ROUTES.map((path) => ({ path, kind: "html" })),
    { path: "/robots.txt", kind: "robots" },
    { path: "/sitemap.xml", kind: "sitemap" },
  ]

  const responses = await Promise.all(
    routes.map(async (route) => {
      const url = `${baseUrl}${route.path}`
      return { ...route, url, response: await fetchRoute(url) }
    })
  )

  for (const { path, kind, url, response } of responses) {
    const labelBase = `${path}`

    if (response.error) {
      check(false, `${labelBase} responds`, `request failed: ${response.error}`)
      continue
    }

    if (response.status === 404 && allowMissing.has(path)) {
      skip(`${labelBase} responds`, "404 allowed via --allow-missing")
      continue
    }

    if (!check(response.status === 200, `${labelBase} responds`, `HTTP ${response.status}`)) {
      continue
    }

    if (kind === "robots") {
      const body = response.body
      check(/^Allow:\s*\/\s*$/m.test(body), `${path} allows crawling`, "Allow: /")
      check(
        body.includes(`Sitemap: ${baseUrl}/sitemap.xml`),
        `${path} declares canonical sitemap`,
        `${baseUrl}/sitemap.xml`
      )
      check(!body.includes("notedwin.codes"), `${path} has no legacy domain`)
      continue
    }

    if (kind === "sitemap") {
      const locs = [...response.body.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
        (match) => decodeHtml(match[1].trim())
      )
      check(new Set(locs).size === locs.length, `${path} has unique URLs`)
      const { missing, unexpected } = evaluateSitemapUrls({
        baseUrl,
        locs,
        allowMissing,
      })
      check(
        missing.length === 0,
        `${path} lists all canonical pages`,
        missing.length > 0 ? `missing ${missing.join(", ")}` : `${locs.length} URLs`
      )
      const foreign = locs.filter((loc) => !loc.startsWith(`${origin}/`))
      check(
        foreign.length === 0,
        `${path} only contains canonical origin URLs`,
        foreign.length > 0 ? `foreign ${foreign.join(", ")}` : origin
      )
      check(
        unexpected.length === 0,
        `${path} has no unexpected URLs`,
        unexpected.length > 0 ? unexpected.join(", ") : "none"
      )
      check(
        !response.body.includes("notedwin.codes"),
        `${path} has no legacy domain`
      )
      continue
    }

    // HTML route checks
    const html = response.body
    const canonical = extractCanonical(html)
    const expectedCanonical = path === "/" ? `${baseUrl}/` : url
    // Next.js may serialize the root canonical/og:url with or without a
    // trailing slash. Both identify the same home URL.
    const allowedCanonicals =
      path === "/" ? [baseUrl, `${baseUrl}/`] : [url]
    check(
      canonical !== null && allowedCanonicals.includes(canonical),
      `${path} canonical`,
      canonical ?? "missing"
    )

    const title = extractMeta(html, "property", "og:title")
    const description = extractMeta(html, "property", "og:description")
    const ogUrl = extractMeta(html, "property", "og:url")
    const ogImage = extractMeta(html, "property", "og:image")
    check(Boolean(title && title.trim()), `${path} og:title`, title ?? "missing")
    check(
      Boolean(description && description.trim()),
      `${path} og:description`,
      description ? `${description.length} chars` : "missing"
    )
    check(
      ogUrl !== null && allowedCanonicals.includes(ogUrl),
      `${path} og:url`,
      ogUrl ?? "missing"
    )
    check(Boolean(ogImage && ogImage.startsWith(`${origin}/`)), `${path} og:image`, ogImage ?? "missing")

    const { nodes, errors } = extractJsonLd(html)
    check(errors.length === 0, `${path} JSON-LD parses`, errors.join("; ") || `${nodes.length} node(s)`)

    const legacy = JSON.stringify(nodes).includes("notedwin.codes")
    check(!legacy, `${path} JSON-LD has no legacy domain`)

    if (path === "/") {
      const person = nodes.find((node) => hasType(node, "Person"))
      check(
        Boolean(person),
        `${path} Person JSON-LD present`
      )
      check(
        person?.["@id"] === `${origin}${PERSON_ID_SUFFIX}`,
        `${path} Person @id`,
        String(person?.["@id"] ?? "missing")
      )
      check(person?.name === "Edwin Ng", `${path} Person name`, String(person?.name ?? "missing"))
      check(
        Array.isArray(person?.sameAs) && person.sameAs.length > 0,
        `${path} Person sameAs`,
        person?.sameAs?.length ? `${person.sameAs.length} URL(s)` : "missing"
      )
    }

    if (path.startsWith("/projects/")) {
      const article = nodes.find((node) => hasType(node, "Article"))
      check(Boolean(article), `${path} Article JSON-LD present`)
      check(
        article?.url === expectedCanonical,
        `${path} Article url`,
        String(article?.url ?? "missing")
      )
      check(
        Boolean(article?.headline && String(article.headline).trim()),
        `${path} Article headline`,
        article?.headline ? "present" : "missing"
      )
      const breadcrumbs = nodes.find((node) => hasType(node, "BreadcrumbList"))
      check(Boolean(breadcrumbs), `${path} BreadcrumbList JSON-LD present`)
    }
  }

  const { passed, failed, skipped } = reporter.results
  console.log(`\nSummary: ${passed} passed, ${failed} failed, ${skipped} skipped`)
  if (failed > 0) {
    console.log(`Failures:\n${reporter.failures.map((label) => `  - ${label}`).join("\n")}`)
    process.exitCode = 1
  }
}

const isMainModule =
  typeof process.argv[1] === "string" &&
  import.meta.url === pathToFileURL(process.argv[1]).href;

if (isMainModule) {
  main().catch((error) => {
    console.error("Smoke check crashed:", error)
    process.exitCode = 1
  })
}

export { evaluateSitemapUrls, getSitemapExpectations };
