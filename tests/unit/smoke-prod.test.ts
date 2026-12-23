import { describe, expect, it } from "vitest"
import {
  evaluateSitemapUrls,
  getSitemapExpectations,
} from "../../scripts/smoke-prod.mjs"

const BASE_URL = "https://notedwin.dev"
const AIMIS_URL = `${BASE_URL}/projects/aimis`
const ALL_URLS = [
  `${BASE_URL}/`,
  `${BASE_URL}/projects`,
  `${BASE_URL}/projects/zenfinance`,
  AIMIS_URL,
  `${BASE_URL}/projects/sudu-ai`,
  `${BASE_URL}/projects/miss-valentina`,
  `${BASE_URL}/projects/apspace`,
]
const PRE_RELEASE_URLS = ALL_URLS.filter((url) => url !== AIMIS_URL)

describe("smoke-prod sitemap expectations", () => {
  it("requires every canonical route in strict mode", () => {
    const { requiredUrls, allowedUrls } = getSitemapExpectations(BASE_URL)
    expect(requiredUrls).toEqual(ALL_URLS)
    expect(allowedUrls).toEqual(ALL_URLS)
  })

  it("removes allow-missing routes from required URLs but keeps them allowed", () => {
    const allowMissing = new Set(["/projects/aimis"])
    const { requiredUrls, allowedUrls } = getSitemapExpectations(
      BASE_URL,
      allowMissing
    )
    expect(requiredUrls).toEqual(PRE_RELEASE_URLS)
    expect(allowedUrls).toEqual(ALL_URLS)
  })

  it("accepts a strict sitemap with every canonical route", () => {
    expect(
      evaluateSitemapUrls({ baseUrl: BASE_URL, locs: ALL_URLS })
    ).toEqual({ missing: [], unexpected: [] })
  })

  it("rejects a sitemap missing a route in strict mode", () => {
    expect(
      evaluateSitemapUrls({ baseUrl: BASE_URL, locs: PRE_RELEASE_URLS })
    ).toEqual({ missing: [AIMIS_URL], unexpected: [] })
  })

  it("accepts a pre-release sitemap without the allowed missing route", () => {
    expect(
      evaluateSitemapUrls({
        baseUrl: BASE_URL,
        locs: PRE_RELEASE_URLS,
        allowMissing: new Set(["/projects/aimis"]),
      })
    ).toEqual({ missing: [], unexpected: [] })
  })

  it("still allows the route once it appears in the sitemap", () => {
    expect(
      evaluateSitemapUrls({
        baseUrl: BASE_URL,
        locs: ALL_URLS,
        allowMissing: new Set(["/projects/aimis"]),
      })
    ).toEqual({ missing: [], unexpected: [] })
  })

  it("rejects other missing routes and unknown stale URLs with allow-missing", () => {
    const staleUrl = `${BASE_URL}/projects/retired`
    expect(
      evaluateSitemapUrls({
        baseUrl: BASE_URL,
        locs: [...PRE_RELEASE_URLS, staleUrl].filter(
          (url) => url !== `${BASE_URL}/projects/sudu-ai`
        ),
        allowMissing: new Set(["/projects/aimis"]),
      })
    ).toEqual({
      missing: [`${BASE_URL}/projects/sudu-ai`],
      unexpected: [staleUrl],
    })
  })
})
