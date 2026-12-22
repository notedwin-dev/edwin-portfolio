import { NextRequest, NextResponse } from "next/server"
import { sanitizeDisplayText } from "@/lib/utils"

const GITHUB_USERNAME_PATTERN = /^[a-zA-Z0-9](?:[a-zA-Z0-9]|-(?=[a-zA-Z0-9])){0,38}$/
const DEFAULT_USERNAME = "notedwin-dev"
const DEFAULT_PER_PAGE = 12
const MIN_PER_PAGE = 1
const MAX_PER_PAGE = 100
const DEFAULT_PAGE = 1
const MAX_PAGE = 100
const GITHUB_FETCH_TIMEOUT_MS = 8_000

const SUCCESS_CACHE_HEADERS = {
  "Cache-Control": "public, max-age=60, s-maxage=300, stale-while-revalidate=600",
}
const ERROR_CACHE_HEADERS = {
  "Cache-Control": "no-store",
}

function parseBoundedInt(
  raw: string | null,
  fallback: number,
  min: number,
  max: number
): number | null {
  if (raw === null || raw === "") return fallback
  if (!/^\d+$/.test(raw.trim())) return null
  const value = Number.parseInt(raw.trim(), 10)
  if (!Number.isSafeInteger(value) || value < min || value > max) return null
  return value
}

function parseIntegerHeader(raw: string | null, fallback: number): number {
  if (!raw || !/^\d+$/.test(raw.trim())) return fallback
  const value = Number.parseInt(raw.trim(), 10)
  return Number.isFinite(value) ? value : fallback
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)

  const rawUsername = searchParams.get("username") ?? DEFAULT_USERNAME
  const username = rawUsername.trim()
  if (!username || !GITHUB_USERNAME_PATTERN.test(username)) {
    return NextResponse.json(
      { error: "Invalid GitHub username." },
      { status: 400, headers: ERROR_CACHE_HEADERS }
    )
  }

  const perPage = parseBoundedInt(
    searchParams.get("per_page"),
    DEFAULT_PER_PAGE,
    MIN_PER_PAGE,
    MAX_PER_PAGE
  )
  if (perPage === null) {
    return NextResponse.json(
      { error: `per_page must be an integer between ${MIN_PER_PAGE} and ${MAX_PER_PAGE}.` },
      { status: 400, headers: ERROR_CACHE_HEADERS }
    )
  }

  const page = parseBoundedInt(
    searchParams.get("page"),
    DEFAULT_PAGE,
    DEFAULT_PAGE,
    MAX_PAGE
  )
  if (page === null) {
    return NextResponse.json(
      { error: `page must be an integer between ${DEFAULT_PAGE} and ${MAX_PAGE}.` },
      { status: 400, headers: ERROR_CACHE_HEADERS }
    )
  }

  // Username is validated against a strict GitHub-safe allowlist pattern, and
  // pagination values are parsed integers, so the upstream URL cannot be used
  // for path/query injection.
  const githubUrl = new URL(
    `https://api.github.com/users/${encodeURIComponent(username)}/repos`
  )
  githubUrl.searchParams.set("sort", "updated")
  githubUrl.searchParams.set("direction", "desc")
  githubUrl.searchParams.set("per_page", String(perPage))
  githubUrl.searchParams.set("page", String(page))
  githubUrl.searchParams.set("type", "public")

  const headers: HeadersInit = {
    Accept: "application/vnd.github.v3+json",
    "User-Agent": "edwin-portfolio",
  }

  if (process.env.GITHUB_TOKEN) {
    headers["Authorization"] = `token ${process.env.GITHUB_TOKEN}`
  }

  try {
    const response = await fetch(githubUrl, {
      headers,
      cache: "no-store",
      signal: AbortSignal.timeout(GITHUB_FETCH_TIMEOUT_MS),
    })

    if (!response.ok) {
      if (response.status === 404) {
        return NextResponse.json(
          { error: "GitHub user not found." },
          { status: 404, headers: ERROR_CACHE_HEADERS }
        )
      }

      if (response.status === 429 || response.status === 403) {
        const remaining = response.headers.get("x-ratelimit-remaining")
        const isRateLimited =
          response.status === 429 ||
          remaining === "0" ||
          response.headers.has("retry-after")

        if (isRateLimited) {
          const resetHeader = response.headers.get("x-ratelimit-reset")
          const retryAfterHeader = parseIntegerHeader(
            response.headers.get("retry-after"),
            -1
          )
          let retryAfterSeconds = retryAfterHeader
          if (retryAfterSeconds < 0 && resetHeader) {
            const resetEpoch = parseIntegerHeader(resetHeader, 0)
            if (resetEpoch > 0) {
              retryAfterSeconds = Math.max(
                0,
                Math.ceil(resetEpoch - Date.now() / 1000)
              )
            }
          }
          if (retryAfterSeconds < 0) retryAfterSeconds = 60
          retryAfterSeconds = Math.min(Math.max(retryAfterSeconds, 1), 3600)

          return NextResponse.json(
            { error: "GitHub API rate limit exceeded. Please try again later." },
            {
              status: 429,
              headers: {
                ...ERROR_CACHE_HEADERS,
                "Retry-After": String(retryAfterSeconds),
              },
            }
          )
        }

        console.error(`GitHub API error: ${response.status} ${response.statusText}`)
        return NextResponse.json(
          { error: "GitHub API is currently unavailable." },
          { status: 503, headers: ERROR_CACHE_HEADERS }
        )
      }

      if (response.status >= 500) {
        console.error(`GitHub API error: ${response.status} ${response.statusText}`)
        return NextResponse.json(
          { error: "GitHub API is currently unavailable." },
          { status: 503, headers: ERROR_CACHE_HEADERS }
        )
      }

      console.error(`GitHub API error: ${response.status} ${response.statusText}`)
      return NextResponse.json(
        { error: "Failed to fetch GitHub repositories." },
        { status: 502, headers: ERROR_CACHE_HEADERS }
      )
    }

    const repos: unknown = await response.json()
    if (!Array.isArray(repos)) {
      console.error("GitHub API returned an unexpected response shape")
      return NextResponse.json(
        { error: "Failed to fetch GitHub repositories." },
        { status: 502, headers: ERROR_CACHE_HEADERS }
      )
    }

    // Sanitise third-party descriptions before caching/returning so en and em
    // dashes never appear in the API response or rendered repository list.
    const sanitizedRepos = repos.map((repo) => {
      if (!repo || typeof repo !== "object" || Array.isArray(repo)) {
        return repo
      }
      const record = repo as Record<string, unknown>
      if (typeof record.description !== "string") return record
      return {
        ...record,
        description: sanitizeDisplayText(record.description),
      }
    })

    // Parse Link header to get pagination info
    const linkHeader = response.headers.get("Link")
    let totalPages = page
    let hasNextPage = repos.length === perPage

    if (linkHeader) {
      const links = linkHeader.split(",")
      const lastLink = links.find((link) => link.includes('rel="last"'))
      const nextLink = links.find((link) => link.includes('rel="next"'))

      if (lastLink) {
        const lastPageMatch = lastLink.match(/[?&]page=(\d+)/)
        if (lastPageMatch) {
          const parsedLastPage = Number.parseInt(lastPageMatch[1], 10)
          if (Number.isFinite(parsedLastPage) && parsedLastPage >= page) {
            totalPages = parsedLastPage
          }
        }
      }

      hasNextPage = !!nextLink
    }

    return NextResponse.json(
      {
        repos: sanitizedRepos,
        pagination: {
          currentPage: page,
          totalPages,
          perPage,
          hasNextPage,
          hasPrevPage: page > 1,
        },
      },
      { headers: SUCCESS_CACHE_HEADERS }
    )
  } catch (error) {
    if (
      error instanceof Error &&
      (error.name === "AbortError" || error.name === "TimeoutError")
    ) {
      console.error("GitHub API request timed out")
      return NextResponse.json(
        { error: "GitHub API request timed out. Please try again." },
        { status: 504, headers: ERROR_CACHE_HEADERS }
      )
    }
    console.error("Error fetching GitHub repos:", error)
    return NextResponse.json(
      { error: "Failed to fetch GitHub repositories." },
      { status: 500, headers: ERROR_CACHE_HEADERS }
    )
  }
}
