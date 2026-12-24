import { createElement } from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, it } from "vitest"
import {
  CaseStudyLightbox,
  ScreenshotLightboxDialog,
  type CaseStudyLightboxProps,
} from "@/components/case-study-lightbox"
import { ContentDemo } from "@/components/content-demo"
import { ProjectMedia } from "@/components/project-media"
import {
  getAdjacentScreenshotIndex,
  getCaseStudyScreenshots,
  getScreenshotCounterLabel,
  getScreenshotIndex,
  getScreenshotIndicatorLabel,
  getScreenshotPreviewLabel,
  getScreenshotPreviewLabelForSrc,
  resolveCaseStudyDemoAsset,
} from "@/lib/case-study-screenshots"
import { caseStudies, getCaseStudy } from "@/lib/case-studies"
import { getProjectMedia, type ProjectMediaAsset } from "@/lib/project-media"

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#x27;")
}

const EXPECTED_SCREENSHOTS: Record<string, string[]> = {
  zenfinance: [
    "/images/projects/zenfinance/cover-live.webp",
    "/images/projects/zenfinance/gallery-assets-live.webp",
    "/images/projects/zenfinance/gallery-goals-live.webp",
    "/images/projects/zenfinance/gallery-landing.webp",
  ],
  aimis: [
    "/images/projects/aimis/cover-dashboard.webp",
    "/images/projects/aimis/gallery-feedback.webp",
    "/images/projects/aimis/gallery-configuration.webp",
    "/images/projects/aimis/gallery-profile.webp",
  ],
  "sudu-ai": [
    "/images/projects/sudu-ai/cover-general-report.webp",
    "/images/projects/sudu-ai/gallery-form-page-2024.webp",
    "/images/projects/sudu-ai/gallery-form-layout-create-2024.webp",
  ],
  "miss-valentina": ["/images/projects/miss-valentina/cover.webp"],
  apspace: [
    "/images/projects/apspace/cover-empty-rooms.webp",
    "/images/projects/apspace/gallery-room-schedule.webp",
  ],
}

const noop = () => {}

describe("case study screenshot collection", () => {
  it("collects every case study screenshot in cover, gallery, demo order without duplicates", () => {
    for (const study of caseStudies) {
      const screenshots = getCaseStudyScreenshots(study)
      expect(screenshots.map((screenshot) => screenshot.src)).toEqual(
        EXPECTED_SCREENSHOTS[study.slug],
      )
      expect(new Set(screenshots.map((screenshot) => screenshot.src)).size).toBe(
        screenshots.length,
      )
    }
  })

  it("dedupes SuDu.AI inline demo images that reuse the gallery assets", () => {
    const sudu = getCaseStudy("sudu-ai")
    expect(sudu).toBeDefined()
    const screenshots = getCaseStudyScreenshots(sudu!)
    expect(screenshots).toHaveLength(3)
    expect(
      screenshots.filter((screenshot) =>
        screenshot.src.includes("gallery-form-page-2024.webp"),
      ),
    ).toHaveLength(1)
    expect(
      screenshots.filter((screenshot) =>
        screenshot.src.includes("gallery-form-layout-create-2024.webp"),
      ),
    ).toHaveLength(1)
    expect(
      getScreenshotPreviewLabelForSrc(
        screenshots,
        "/images/projects/sudu-ai/gallery-form-page-2024.webp",
      ),
    ).toBe(`Preview screenshot 2 of 3: ${screenshots[1].caption}`)
    expect(
      getScreenshotPreviewLabelForSrc(
        screenshots,
        "/images/projects/sudu-ai/gallery-form-layout-create-2024.webp",
      ),
    ).toBe(`Preview screenshot 3 of 3: ${screenshots[2].caption}`)
  })

  it("resolves demo assets from the manifest and ignores unknown files", () => {
    const suduMedia = getProjectMedia("sudu-ai")
    expect(
      resolveCaseStudyDemoAsset("sudu-ai", "gallery-form-page-2024.webp"),
    ).toBe(suduMedia.gallery![0])
    expect(resolveCaseStudyDemoAsset("sudu-ai", "missing.webp")).toBeNull()
    expect(resolveCaseStudyDemoAsset("devoverflow", "missing.webp")).toBeNull()
    expect(resolveCaseStudyDemoAsset("not-a-study", "cover.webp")).toBeNull()
  })
})

describe("screenshot lightbox labels and navigation", () => {
  const zenfinance = getCaseStudyScreenshots(getCaseStudy("zenfinance")!)

  it("builds truthful preview and indicator labels with fallbacks", () => {
    expect(getScreenshotPreviewLabel(zenfinance, 0)).toBe(
      `Preview screenshot 1 of 4: ${zenfinance[0].caption}`,
    )
    expect(getScreenshotIndicatorLabel(zenfinance, 1)).toBe(
      `Show screenshot 2 of 4: ${zenfinance[1].caption}`,
    )
    const noCaption: ProjectMediaAsset = {
      ...zenfinance[0],
      caption: "   ",
    }
    expect(getScreenshotPreviewLabel([noCaption], 0)).toBe(
      `Preview screenshot 1 of 1: ${noCaption.alt.trim()}`,
    )
    expect(getScreenshotPreviewLabel([], 0)).toBe("")
    expect(getScreenshotIndex(zenfinance, zenfinance[2].src)).toBe(2)
    expect(getScreenshotIndex(zenfinance, "/missing.webp")).toBe(-1)
    expect(getScreenshotPreviewLabelForSrc(zenfinance, "/missing.webp")).toBe(
      undefined,
    )
  })

  it("wraps prev and next consistently and stays at index 0 for single images", () => {
    expect(getAdjacentScreenshotIndex(0, -1, 4)).toBe(3)
    expect(getAdjacentScreenshotIndex(3, 1, 4)).toBe(0)
    expect(getAdjacentScreenshotIndex(2, 0, 4)).toBe(2)
    expect(getAdjacentScreenshotIndex(0, 1, 1)).toBe(0)
    expect(getAdjacentScreenshotIndex(0, -1, 1)).toBe(0)
    expect(getAdjacentScreenshotIndex(2, 1, 0)).toBe(0)
  })

  it("formats the visible counter for multi and single image sets", () => {
    expect(getScreenshotCounterLabel(0, 4)).toBe("1 of 4")
    expect(getScreenshotCounterLabel(3, 4)).toBe("4 of 4")
    expect(getScreenshotCounterLabel(0, 1)).toBe("1 of 1")
    expect(getScreenshotCounterLabel(0, 0)).toBe("0 of 0")
  })
})

describe("ProjectMedia screenshot preview triggers", () => {
  const asset = getProjectMedia("zenfinance").cover
  const previewLabel = getScreenshotPreviewLabel(
    getCaseStudyScreenshots(getCaseStudy("zenfinance")!),
    0,
  )

  it("renders a focusable preview button naming the screenshot when previewLabel is set", () => {
    const html = renderToStaticMarkup(
      createElement(ProjectMedia, { asset, previewLabel }),
    )
    expect(html).toContain(`data-screenshot-preview="${asset.src}"`)
    expect(html).toContain(`aria-label="${escapeHtml(previewLabel)}"`)
    expect(html).toContain('aria-haspopup="dialog"')
    expect(html).toContain('type="button"')
    expect(html).toContain(`alt="${escapeHtml(asset.alt)}"`)
    expect(html).toContain(`<figcaption`)
    expect(html).toContain(escapeHtml(asset.caption))
    expect(html).toContain("cursor-zoom-in")
    expect(html).toContain("group-focus-within:text-ink")
    expect(html).toContain("lucide-expand")
    expect(html).toContain('aria-hidden="true"')
  })

  it("leaves non case study ProjectMedia markup without preview controls", () => {
    const html = renderToStaticMarkup(createElement(ProjectMedia, { asset }))
    expect(html).not.toContain("data-screenshot-preview")
    expect(html).not.toContain("aria-haspopup")
    expect(html).not.toContain("cursor-zoom-in")
    expect(html).toContain(`alt="${escapeHtml(asset.alt)}"`)
  })
})

describe("ContentDemo case study previews", () => {
  it("links SuDu.AI inline demo frames to their deduped carousel indexes", () => {
    const sudu = getCaseStudy("sudu-ai")!
    const screenshots = getCaseStudyScreenshots(sudu)
    const demo = sudu.sections
      .flatMap((section) => section.items ?? [])
      .find((item) => item.demo)?.demo
    expect(demo).toBeDefined()
    const html = renderToStaticMarkup(
      createElement(ContentDemo, {
        studySlug: "sudu-ai",
        demo: demo!,
        screenshots,
      }),
    )
    const triggers = [
      ...html.matchAll(/data-screenshot-preview="([^"]+)"/g),
    ].map((match) => match[1])
    expect(triggers).toEqual([
      "/images/projects/sudu-ai/gallery-form-page-2024.webp",
      "/images/projects/sudu-ai/gallery-form-layout-create-2024.webp",
    ])
    expect(html).toContain(
      `aria-label="${escapeHtml(getScreenshotPreviewLabelForSrc(screenshots, triggers[0])!)}"`,
    )
    expect(html).toContain(
      `aria-label="${escapeHtml(getScreenshotPreviewLabelForSrc(screenshots, triggers[1])!)}"`,
    )
    expect(html).toContain("Preview screenshot 2 of 3:")
    expect(html).toContain("Preview screenshot 3 of 3:")
  })
})

describe("ScreenshotLightboxDialog semantics", () => {
  it("renders a labelled modal with contained image, caption, credit and close control for multiple screenshots", () => {
    const screenshots = getCaseStudyScreenshots(getCaseStudy("apspace")!)
    const html = renderToStaticMarkup(
      createElement(ScreenshotLightboxDialog, {
        studyName: "ApSpace",
        items: screenshots,
        index: 0,
        onClose: noop,
        onPrevious: noop,
        onNext: noop,
        onSelect: noop,
      }),
    )
    expect(html).toContain('role="dialog"')
    expect(html).toContain('aria-modal="true"')
    expect(html).toContain('aria-labelledby="case-study-lightbox-title"')
    expect(html).toContain('aria-describedby="case-study-lightbox-caption"')
    expect(html).toContain('id="case-study-lightbox-title"')
    expect(html).toContain("Screenshot preview")
    expect(html).toContain(">1 of 2</p>")
    expect(html).toContain('aria-label="Close screenshot preview"')
    expect(html).toContain('aria-label="Previous screenshot"')
    expect(html).toContain('aria-label="Next screenshot"')
    expect(html).toContain('aria-label="Choose a screenshot"')
    expect(html).toContain("object-contain")
    expect(html).toContain("bg-ink/95")
    expect(html).toContain("touch-pan-y touch-pinch-zoom")
    expect(html).toContain(`alt="${escapeHtml(screenshots[0].alt)}"`)
    expect(html).toContain(escapeHtml(screenshots[0].caption))
    expect(html).toContain(escapeHtml(screenshots[0].credit!))
    expect(html).toContain("tabular-nums")
    expect(html.match(/aria-current="true"/g)).toHaveLength(1)
    expect(html).toContain(
      `aria-label="${escapeHtml(getScreenshotIndicatorLabel(screenshots, 1))}"`,
    )
  })

  it("updates counter, caption and active indicator for the selected screenshot", () => {
    const screenshots = getCaseStudyScreenshots(getCaseStudy("apspace")!)
    const html = renderToStaticMarkup(
      createElement(ScreenshotLightboxDialog, {
        studyName: "ApSpace",
        items: screenshots,
        index: 1,
        onClose: noop,
        onPrevious: noop,
        onNext: noop,
        onSelect: noop,
      }),
    )
    expect(html).toContain(">2 of 2</p>")
    expect(html).toContain(escapeHtml(screenshots[1].caption))
    expect(html).toContain(
      `aria-label="${escapeHtml(getScreenshotIndicatorLabel(screenshots, 1))}" aria-current="true"`,
    )
    expect(html).not.toContain(`>${escapeHtml(screenshots[0].caption)}</p>`)
  })

  it("renders a clean single image popup with 1 of 1 and no prev, next or indicators", () => {
    const screenshots = getCaseStudyScreenshots(
      getCaseStudy("miss-valentina")!,
    )
    expect(screenshots).toHaveLength(1)
    const html = renderToStaticMarkup(
      createElement(ScreenshotLightboxDialog, {
        studyName: "Miss Valentina",
        items: screenshots,
        index: 0,
        onClose: noop,
        onPrevious: noop,
        onNext: noop,
        onSelect: noop,
      }),
    )
    expect(html).toContain(">1 of 1</p>")
    expect(html).toContain(escapeHtml(screenshots[0].caption))
    expect(html).toContain('aria-label="Close screenshot preview"')
    expect(html).not.toContain('aria-label="Previous screenshot"')
    expect(html).not.toContain('aria-label="Next screenshot"')
    expect(html).not.toContain('aria-label="Choose a screenshot"')
    expect(html).not.toContain('aria-current="true"')
  })
})

describe("CaseStudyLightbox provider wrapper", () => {
  it("server renders the page children without a dialog or client-only gating", () => {
    const html = renderToStaticMarkup(
      createElement(
        CaseStudyLightbox,
        {
          items: getCaseStudyScreenshots(getCaseStudy("zenfinance")!),
          studyName: "ZenFinance",
        } as unknown as CaseStudyLightboxProps,
        createElement("p", null, "Server rendered case study content"),
      ),
    )
    expect(html).toContain("data-case-study-page")
    expect(html).toContain("Server rendered case study content")
    expect(html).not.toContain('role="dialog"')
    expect(html).not.toContain('aria-modal="true"')
    expect(html).not.toContain("data-case-study-lightbox-overlay")
  })
})
