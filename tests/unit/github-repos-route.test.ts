import { readFileSync } from "node:fs"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { NextRequest } from "next/server"
import { GET } from "@/app/api/github/repos/route"
import { sanitizeDisplayText } from "@/lib/utils"

const originalToken = process.env.GITHUB_TOKEN
const SUCCESS_CACHE =
  "public, max-age=60, s-maxage=300, stale-while-revalidate=600"

function makeRequest(query = ""): NextRequest {
  return new NextRequest(
    `https://portfolio.test/api/github/repos${query ? `?${query}` : ""}`
  )
}

function makeResponse(
  body: unknown,
  options: { status?: number; statusText?: string; headers?: Record<string, string> } = {}
) {
  const status = options.status ?? 200
  return {
    ok: status >= 200 && status < 300,
    status,
    statusText: options.statusText ?? "",
    headers: new Headers(options.headers ?? {}),
    json: async () => body,
  } as unknown as Response
}

async function readJson(response: Response): Promise<Record<string, unknown>> {
  return (await response.json()) as Record<string, unknown>
}

describe("GET /api/github/repos", () => {
  beforeEach(() => {
    delete process.env.GITHUB_TOKEN
    vi.spyOn(console, "error").mockImplementation(() => {})
    vi.stubGlobal("fetch", vi.fn())
  })

  afterEach(() => {
    if (originalToken === undefined) {
      delete process.env.GITHUB_TOKEN
    } else {
      process.env.GITHUB_TOKEN = originalToken
    }
    vi.unstubAllGlobals()
    vi.useRealTimers()
  })

  it("rejects invalid usernames with 400 without calling GitHub", async () => {
    for (const username of ["bad user", "-leading", "trailing-", "a".repeat(40), "user/name", ""]) {
      const response = await GET(
        makeRequest(`username=${encodeURIComponent(username)}`)
      )
      expect(response.status).toBe(400)
      expect(response.headers.get("Cache-Control")).toBe("no-store")
      await expect(readJson(response)).resolves.toEqual({
        error: "Invalid GitHub username.",
      })
    }
    expect(globalThis.fetch).not.toHaveBeenCalled()
  })

  it("rejects invalid per_page values with 400 without calling GitHub", async () => {
    for (const perPage of ["0", "101", "-1", "1.5", "abc", "1e2"]) {
      const response = await GET(makeRequest(`per_page=${perPage}`))
      expect(response.status).toBe(400)
      expect(response.headers.get("Cache-Control")).toBe("no-store")
      await expect(readJson(response)).resolves.toEqual({
        error: "per_page must be an integer between 1 and 100.",
      })
    }
    expect(globalThis.fetch).not.toHaveBeenCalled()
  })

  it("rejects invalid page values with 400 without calling GitHub", async () => {
    for (const page of ["0", "101", "-1", "2.5", "abc"]) {
      const response = await GET(makeRequest(`page=${page}`))
      expect(response.status).toBe(400)
      expect(response.headers.get("Cache-Control")).toBe("no-store")
      await expect(readJson(response)).resolves.toEqual({
        error: "page must be an integer between 1 and 100.",
      })
    }
    expect(globalThis.fetch).not.toHaveBeenCalled()
  })

  it("uses defaults and returns repository pagination metadata", async () => {
    const fetchMock = vi.mocked(globalThis.fetch)
    fetchMock.mockResolvedValue(makeResponse([{ id: 1, name: "demo" }]))

    const response = await GET(makeRequest())
    expect(response.status).toBe(200)
    expect(response.headers.get("Cache-Control")).toBe(SUCCESS_CACHE)
    const json = await readJson(response)
    expect(json).toEqual({
      repos: [{ id: 1, name: "demo" }],
      pagination: {
        currentPage: 1,
        totalPages: 1,
        perPage: 12,
        hasNextPage: false,
        hasPrevPage: false,
      },
    })

    expect(fetchMock).toHaveBeenCalledTimes(1)
    const [url, init] = fetchMock.mock.calls[0] as [URL, RequestInit]
    expect(url.origin).toBe("https://api.github.com")
    expect(url.pathname).toBe("/users/notedwin-dev/repos")
    expect(url.searchParams.get("sort")).toBe("updated")
    expect(url.searchParams.get("direction")).toBe("desc")
    expect(url.searchParams.get("per_page")).toBe("12")
    expect(url.searchParams.get("page")).toBe("1")
    expect(url.searchParams.get("type")).toBe("public")
    expect(init.cache).toBe("no-store")
    expect(init.signal).toBeInstanceOf(AbortSignal)
    expect(init.headers).toEqual({
      Accept: "application/vnd.github.v3+json",
      "User-Agent": "edwin-portfolio",
    })
  })

  it("supports custom username and pagination and forwards GITHUB_TOKEN", async () => {
    process.env.GITHUB_TOKEN = "ghp_test_token"
    const fetchMock = vi.mocked(globalThis.fetch)
    fetchMock.mockResolvedValue(
      makeResponse(
        [{ id: 1 }, { id: 2 }],
        {
          headers: {
            Link: '<https://api.github.com/user/1/repos?page=1>; rel="prev", <https://api.github.com/user/1/repos?page=3>; rel="next", <https://api.github.com/user/1/repos?page=7>; rel="last"',
          },
        }
      )
    )

    const response = await GET(
      makeRequest("username=Notedwin-Dev&per_page=2&page=2")
    )
    expect(response.status).toBe(200)
    await expect(readJson(response)).resolves.toEqual({
      repos: [{ id: 1 }, { id: 2 }],
      pagination: {
        currentPage: 2,
        totalPages: 7,
        perPage: 2,
        hasNextPage: true,
        hasPrevPage: true,
      },
    })

    const [url, init] = fetchMock.mock.calls[0] as [URL, RequestInit]
    expect(url.pathname).toBe("/users/Notedwin-Dev/repos")
    expect(url.searchParams.get("per_page")).toBe("2")
    expect(url.searchParams.get("page")).toBe("2")
    expect(init.headers).toEqual({
      Accept: "application/vnd.github.v3+json",
      "User-Agent": "edwin-portfolio",
      Authorization: "token ghp_test_token",
    })
  })

  it("infers hasNextPage from repo count when no Link header is present", async () => {
    const fetchMock = vi.mocked(globalThis.fetch)
    fetchMock.mockResolvedValueOnce(
      makeResponse([{ id: 1 }, { id: 2 }], {})
    )
    const full = await GET(makeRequest("per_page=2"))
    await expect(readJson(full)).resolves.toMatchObject({
      pagination: { currentPage: 1, totalPages: 1, perPage: 2, hasNextPage: true },
    })

    fetchMock.mockResolvedValueOnce(makeResponse([{ id: 1 }], {}))
    const partial = await GET(makeRequest("per_page=2"))
    await expect(readJson(partial)).resolves.toMatchObject({
      pagination: { currentPage: 1, totalPages: 1, perPage: 2, hasNextPage: false },
    })
  })

  it("sanitizes en and em dashes in repository descriptions before responding", async () => {
    vi.mocked(globalThis.fetch).mockResolvedValue(
      makeResponse([
        {
          id: 1,
          name: "finance-tracker-app-backend",
          description:
            "Personal portfolio \u2014 full-stack developer. Active 2021\u20132024.",
          homepage:
            "https://finance-tracker-app-backend-sigma.vercel.app/",
        },
        { id: 2, name: "empty-description", description: null },
      ])
    )

    const response = await GET(makeRequest())
    expect(response.status).toBe(200)
    expect(response.headers.get("Cache-Control")).toBe(SUCCESS_CACHE)
    const json = await readJson(response)
    expect(json.repos).toEqual([
      {
        id: 1,
        name: "finance-tracker-app-backend",
        description:
          "Personal portfolio · full-stack developer. Active 2021-2024.",
        homepage: "https://finance-tracker-app-backend-sigma.vercel.app/",
      },
      { id: 2, name: "empty-description", description: null },
    ])
    expect(JSON.stringify(json)).not.toMatch(/[\u2013\u2014]/)
  })

  it("maps upstream 404 to 404 with no-store", async () => {
    vi.mocked(globalThis.fetch).mockResolvedValue(
      makeResponse({ message: "Not Found" }, { status: 404, statusText: "Not Found" })
    )
    const response = await GET(makeRequest("username=ghost"))
    expect(response.status).toBe(404)
    expect(response.headers.get("Cache-Control")).toBe("no-store")
    await expect(readJson(response)).resolves.toEqual({
      error: "GitHub user not found.",
    })
  })

  it("maps 429 to 429 and honors Retry-After with safe bounds", async () => {
    const fetchMock = vi.mocked(globalThis.fetch)

    fetchMock.mockResolvedValueOnce(
      makeResponse({}, { status: 429, headers: { "Retry-After": "120" } })
    )
    const explicit = await GET(makeRequest())
    expect(explicit.status).toBe(429)
    expect(explicit.headers.get("Retry-After")).toBe("120")
    expect(explicit.headers.get("Cache-Control")).toBe("no-store")
    await expect(readJson(explicit)).resolves.toEqual({
      error: "GitHub API rate limit exceeded. Please try again later.",
    })

    fetchMock.mockResolvedValueOnce(makeResponse({}, { status: 429 }))
    const fallback = await GET(makeRequest())
    expect(fallback.status).toBe(429)
    expect(fallback.headers.get("Retry-After")).toBe("60")

    fetchMock.mockResolvedValueOnce(
      makeResponse({}, { status: 429, headers: { "Retry-After": "0" } })
    )
    expect((await GET(makeRequest())).headers.get("Retry-After")).toBe("1")

    fetchMock.mockResolvedValueOnce(
      makeResponse({}, { status: 429, headers: { "Retry-After": "99999" } })
    )
    expect((await GET(makeRequest())).headers.get("Retry-After")).toBe("3600")
  })

  it("maps 403 rate limits using reset time and plain 403 to 503", async () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date("2026-01-01T00:00:00.000Z"))
    const resetEpoch = Math.floor(Date.now() / 1000) + 120
    const fetchMock = vi.mocked(globalThis.fetch)

    fetchMock.mockResolvedValueOnce(
      makeResponse(
        {},
        {
          status: 403,
          headers: {
            "x-ratelimit-remaining": "0",
            "x-ratelimit-reset": String(resetEpoch),
          },
        }
      )
    )
    const rateLimited = await GET(makeRequest())
    expect(rateLimited.status).toBe(429)
    expect(rateLimited.headers.get("Retry-After")).toBe("120")
    await expect(readJson(rateLimited)).resolves.toEqual({
      error: "GitHub API rate limit exceeded. Please try again later.",
    })

    fetchMock.mockResolvedValueOnce(
      makeResponse({}, { status: 403, headers: { "Retry-After": "30" } })
    )
    const retryAfter403 = await GET(makeRequest())
    expect(retryAfter403.status).toBe(429)
    expect(retryAfter403.headers.get("Retry-After")).toBe("30")

    fetchMock.mockResolvedValueOnce(
      makeResponse({ message: "Forbidden" }, { status: 403, statusText: "Forbidden" })
    )
    const plain403 = await GET(makeRequest())
    expect(plain403.status).toBe(503)
    expect(plain403.headers.get("Cache-Control")).toBe("no-store")
    await expect(readJson(plain403)).resolves.toEqual({
      error: "GitHub API is currently unavailable.",
    })
  })

  it("maps upstream 5xx responses to 503", async () => {
    const fetchMock = vi.mocked(globalThis.fetch)
    for (const status of [500, 502, 503]) {
      fetchMock.mockResolvedValueOnce(
        makeResponse({}, { status, statusText: "Upstream Error" })
      )
      const response = await GET(makeRequest())
      expect(response.status).toBe(503)
      expect(response.headers.get("Cache-Control")).toBe("no-store")
      await expect(readJson(response)).resolves.toEqual({
        error: "GitHub API is currently unavailable.",
      })
    }
  })

  it("maps other non-OK responses and unexpected payloads to 502", async () => {
    const fetchMock = vi.mocked(globalThis.fetch)
    fetchMock.mockResolvedValueOnce(
      makeResponse({ message: "Bad credentials" }, { status: 401, statusText: "Unauthorized" })
    )
    const unauthorized = await GET(makeRequest())
    expect(unauthorized.status).toBe(502)
    expect(unauthorized.headers.get("Cache-Control")).toBe("no-store")
    await expect(readJson(unauthorized)).resolves.toEqual({
      error: "Failed to fetch GitHub repositories.",
    })

    fetchMock.mockResolvedValueOnce(makeResponse({ message: "not an array" }))
    const badShape = await GET(makeRequest())
    expect(badShape.status).toBe(502)
    expect(badShape.headers.get("Cache-Control")).toBe("no-store")
    await expect(readJson(badShape)).resolves.toEqual({
      error: "Failed to fetch GitHub repositories.",
    })
  })

  it("maps fetch timeouts to 504 and unexpected errors to 500", async () => {
    const timeoutError = new Error("timed out")
    timeoutError.name = "TimeoutError"
    const fetchMock = vi.mocked(globalThis.fetch)
    fetchMock.mockRejectedValueOnce(timeoutError)
    const timedOut = await GET(makeRequest())
    expect(timedOut.status).toBe(504)
    expect(timedOut.headers.get("Cache-Control")).toBe("no-store")
    await expect(readJson(timedOut)).resolves.toEqual({
      error: "GitHub API request timed out. Please try again.",
    })

    const abortError = new Error("aborted")
    abortError.name = "AbortError"
    fetchMock.mockRejectedValueOnce(abortError)
    const aborted = await GET(makeRequest())
    expect(aborted.status).toBe(504)

    fetchMock.mockRejectedValueOnce(new Error("socket hang up"))
    const failed = await GET(makeRequest())
    expect(failed.status).toBe(500)
    expect(failed.headers.get("Cache-Control")).toBe("no-store")
    await expect(readJson(failed)).resolves.toEqual({
      error: "Failed to fetch GitHub repositories.",
    })
  })
})

describe("GitHub repository row contract", () => {
  it("links only to the GitHub repository and never renders arbitrary homepage URLs", () => {
    const source = readFileSync(
      new URL("../../components/github-repo-browser.tsx", import.meta.url),
      "utf8"
    )

    expect(source).not.toMatch(/\bhomepage\b/i)
    expect(source).not.toContain("finance-tracker-app-backend")
    expect(source).not.toContain("ExternalLink")
    expect(source.match(/<a\b/g)).toHaveLength(3)
    const hrefs = [...source.matchAll(/href=\{([^\n]+)\}/g)].map(
      (match) => match[1]
    )
    expect(hrefs).toEqual([
      "repo.html_url",
      "`${GITHUB_PROFILE_URL}?tab=repositories`",
      "`${GITHUB_PROFILE_URL}?tab=repositories`",
    ])
    expect(source).toContain("href={repo.html_url}")
    expect(source).toContain("sanitizeDisplayText")
    expect(source).not.toMatch(/[\u2013\u2014]/)
  })
})

describe("sanitizeDisplayText", () => {
  it("replaces em and en dashes in third-party descriptions", () => {
    expect(
      sanitizeDisplayText(
        "Personal portfolio \u2014 full-stack developer. Active 2021\u20132024.",
      ),
    ).toBe("Personal portfolio · full-stack developer. Active 2021-2024.")
    expect(sanitizeDisplayText("No dashes here.")).toBe("No dashes here.")
  })
})
