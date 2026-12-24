import { existsSync, readFileSync, statSync } from "node:fs"
import path from "node:path"
import { createElement } from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, it } from "vitest"
import { Recommendations } from "@/components/recommendations"
import {
  RECOMMENDATION_DWELL_MS,
  RecommendationDwell,
  getRecommendationDwellProgress,
} from "@/lib/recommendation-timing"

const COMPONENT_PATH = new URL(
  "../../components/recommendations.tsx",
  import.meta.url,
)
const componentSource = readFileSync(COMPONENT_PATH, "utf8")

const CAROUSEL_PATH = new URL(
  "../../components/recommendations-carousel.tsx",
  import.meta.url,
)
const carouselSource = readFileSync(CAROUSEL_PATH, "utf8")

const TIMING_PATH = new URL(
  "../../lib/recommendation-timing.ts",
  import.meta.url,
)
const timingSource = readFileSync(TIMING_PATH, "utf8")

const EXPECTED_RECOMMENDATIONS = [
  {
    name: "Mohamed Ashraf",
    title: "Technical Lead Manager",
    company: "CompAsia",
    date: "March 5, 2025",
    relationship:
      "Mohamed was senior to Edwin but didn't manage Edwin directly",
    linkedinUrl: "https://www.linkedin.com/in/mohamed-ashraf-2155831aa",
    profileImage: "/images/recommendations/mohamed-ashraf.jpg",
    content:
      "I had the pleasure of working alongside Edwin Ng in a professional capacity where I served as a senior colleague. Edwin consistently demonstrated exceptional intelligence and a remarkable ability to stay ahead of the curve with the latest technologies. His proactive approach to learning and applying cutting-edge solutions made him a valuable asset in our collaborative efforts. I highly recommend Edwin for any role that requires a forward-thinking and highly skilled professional.",
  },
  {
    name: "Alex Lalonde",
    title: "Fiverr Client",
    company: "",
    date: "August 17, 2025",
    relationship: "Alex hired Edwin as a freelance developer on Fiverr",
    linkedinUrl: "https://www.linkedin.com/in/alexsl2174",
    profileImage: "/images/recommendations/alex-lalonde.jpg",
    content:
      "I would really recommend hiring Edwin if you are in any need of a developer. Personally he has helped me with a discord bot since November 2024 and I have never seen a more dedicated developer. He is really great at what he does and quick to bug fix if need be. I am really satisfied to have found them and I couldn't recommend them enough!",
  },
  {
    name: "Harmony Nizam",
    title: "Former QA Tester",
    company: "SuDu.AI",
    date: "November 16, 2025",
    relationship: "Harmony worked with Edwin on different teams at SuDu.AI",
    linkedinUrl: "https://www.linkedin.com/in/harmony-nizam-1786652a8",
    profileImage: "/images/recommendations/harmony-nizam.jpg",
    content:
      "I've had the pleasure to work with Mr. Edwin for a little over a year and he has brought a lot to the table from his skills and knowledge as a developer. Not only that he is a great leader and I've witness as he shared his knowledge and findings with his team and lead them to achieve their goals. On a personal level, Mr. Edwin is an honest person and fun to talk to especially when the topic on hand is tech related haha. I do hope we cross paths again in the future and I look forward to see your upcoming projects.",
  },
]

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#x27;")
}

function getRecommendationBlock(name: string) {
  const start = componentSource.indexOf(`name: "${name}"`)
  expect(start).toBeGreaterThan(-1)
  const nextEntry = componentSource.indexOf("\n  {", start)
  return componentSource.slice(
    start,
    nextEntry === -1 ? componentSource.indexOf("\n]", start) : nextEntry,
  )
}

describe("recommendations contract", () => {
  it("keeps Mohamed Ashraf first with the confirmed Technical Lead Manager role", () => {
    const block = getRecommendationBlock("Mohamed Ashraf")

    expect(componentSource.indexOf('name: "Mohamed Ashraf"')).toBeLessThan(
      componentSource.indexOf('name: "Alex Lalonde"'),
    )
    expect(block).toContain('title: "Technical Lead Manager"')
    expect(block).toContain('company: "CompAsia"')
  })

  it("includes Harmony Nizam with truthful SuDu.AI context and exact quote", () => {
    const block = getRecommendationBlock("Harmony Nizam")

    expect(block).toContain('title: "Former QA Tester"')
    expect(block).toContain('company: "SuDu.AI"')
    expect(block).toContain('date: "November 16, 2025"')
    expect(block).toContain("different teams")
    expect(block).toContain(
      'linkedinUrl: "https://www.linkedin.com/in/harmony-nizam-1786652a8"',
    )
    expect(block).toContain(
      "I've had the pleasure to work with Mr. Edwin for a little over a year and he has brought a lot to the table from his skills and knowledge as a developer. Not only that he is a great leader and I've witness as he shared his knowledge and findings with his team and lead them to achieve their goals. On a personal level, Mr. Edwin is an honest person and fun to talk to especially when the topic on hand is tech related haha. I do hope we cross paths again in the future and I look forward to see your upcoming projects.",
    )
  })

  it("keeps the existing Alex Lalonde spelling and testimonial unchanged", () => {
    const block = getRecommendationBlock("Alex Lalonde")

    expect(block).toContain('name: "Alex Lalonde"')
    expect(block).toContain(
      'profileImage: "/images/recommendations/alex-lalonde.jpg"',
    )
    expect(block).toContain(
      "I would really recommend hiring Edwin if you are in any need of a developer.",
    )
  })

  it("uses small local JPEG profile photos for every recommendation", () => {
    const images = [...componentSource.matchAll(/profileImage: "([^"]+)"/g)]

    expect(images).toHaveLength(3)
    expect(images.map((match) => match[1])).toContain(
      "/images/recommendations/harmony-nizam.jpg",
    )

    for (const [, imagePath] of images) {
      const filePath = path.join(process.cwd(), "public", imagePath)
      expect(existsSync(filePath)).toBe(true)
      expect(statSync(filePath).size).toBeLessThan(10_000)
    }
  })

  it("contains no em or en dashes", () => {
    expect(/[\u2013\u2014]/.test(componentSource)).toBe(false)
  })
})

describe("recommendations carousel rendering", () => {
  const html = renderToStaticMarkup(createElement(Recommendations))

  it("renders a labelled carousel region over three labeled slides", () => {
    expect(html).toContain('<section id="recommendations"')
    expect(html).toContain('aria-labelledby="recommendations-heading"')
    expect(html).toContain(
      'role="region" aria-roledescription="carousel" aria-labelledby="recommendations-heading"',
    )
    expect(html).toContain('aria-live="off"')
    expect(html.match(/aria-roledescription="slide"/g)).toHaveLength(3)
    for (const [slideIndex, recommendation] of EXPECTED_RECOMMENDATIONS.entries()) {
      expect(html).toContain(
        `aria-label="${slideIndex + 1} of 3"`,
      )
      expect(html).toContain(`Show recommendation ${slideIndex + 1} of 3: ${recommendation.name}`)
    }
    expect(html).toContain('aria-current="true"')
    expect(html.match(/aria-current="true"/g)).toHaveLength(1)
    expect(html.match(/inert=""/g)).toHaveLength(2)
    expect(html.match(/aria-hidden="true" inert=""/g)).toHaveLength(2)
    expect(html).not.toContain('aria-hidden="false"')
  })

  it("renders every preserved recommendation with exact copy, meta and avatar", () => {
    for (const recommendation of EXPECTED_RECOMMENDATIONS) {
      expect(html).toContain(escapeHtml(recommendation.name))
      expect(html).toContain(
        escapeHtml(
          recommendation.company
            ? `${recommendation.title} at ${recommendation.company}`
            : recommendation.title,
        ),
      )
      expect(html).toContain(escapeHtml(recommendation.relationship))
      expect(html).toContain(escapeHtml(recommendation.date))
      expect(html).toContain(
        `\u201c${escapeHtml(recommendation.content)}\u201d`,
      )
      expect(html).toContain(`href="${recommendation.linkedinUrl}"`)
      expect(html).toContain(
        `for ${escapeHtml(recommendation.name)} (opens in new tab)`,
      )
      expect(html).toContain(encodeURIComponent(recommendation.profileImage))
    }
    expect(html).not.toContain("Fiverr Client at")
    expect(html.match(/<img\b/g)).toHaveLength(3)
    expect(html.match(/loading="eager"/g)).toHaveLength(3)
  })

  it("renders 44px previous, next, indicator and pause controls", () => {
    expect(html).toContain(
      'aria-label="Previous recommendation" class="inline-flex h-11 w-11',
    )
    expect(html).toContain(
      'aria-label="Next recommendation" class="inline-flex h-11 w-11',
    )
    expect(html).toContain('aria-label="Choose a recommendation"')
    expect(html.match(/class="group inline-flex h-11 w-11/g)).toHaveLength(3)
    expect(html).toContain(
      'aria-label="Pause automatic rotation" aria-pressed="false" class="inline-flex h-11',
    )
    expect(html).toContain("<span>Pause</span>")
    expect(html).not.toContain('md:grid-cols-2')
  })

  it("integrates a purely visual progress bar on the controls divider", () => {
    expect(html).toContain(
      'relative mt-8 flex flex-col gap-4 border-t border-ink/15 pt-5 sm:flex-row',
    )
    expect(html).toContain(
      'aria-hidden="true" data-recommendations-progress="running"',
    )
    expect(html).toContain(
      "pointer-events-none absolute inset-x-0 -top-px h-0.5 overflow-hidden",
    )
    expect(html).toContain(
      "h-full w-full origin-left scale-x-0 bg-accent",
    )
    expect(html).not.toContain('role="progressbar"')
    expect(html).not.toContain("aria-valuenow")
    expect(html).not.toContain("aria-valuemin")
    expect(html).not.toContain("aria-valuemax")
  })

  it("renders a single aria-hidden progress track with no extra announcement semantics", () => {
    expect(html.match(/data-recommendations-progress=/g)).toHaveLength(1)
    expect(
      html.match(
        /<div aria-hidden="true" data-recommendations-progress="running"/g,
      ),
    ).toHaveLength(1)
    expect(html.match(/origin-left scale-x-0 bg-accent/g)).toHaveLength(1)
  })
})

describe("recommendation dwell timing", () => {
  it("uses exactly a 7.5 second dwell", () => {
    expect(RECOMMENDATION_DWELL_MS).toBe(7500)
    expect(new RecommendationDwell().elapsed).toBe(0)
    expect(new RecommendationDwell().progress).toBe(0)
    expect(carouselSource).toContain(
      "const AUTOPLAY_INTERVAL_MS = RECOMMENDATION_DWELL_MS",
    )
    expect(carouselSource).toContain(
      "new RecommendationDwell(AUTOPLAY_INTERVAL_MS)",
    )
  })

  it("fills from 0 to 1 across 7500ms without advancing early", () => {
    const dwell = new RecommendationDwell()

    expect(dwell.tick(0)).toEqual({
      elapsedMs: 0,
      progress: 0,
      shouldAdvance: false,
    })

    const almostDone = dwell.tick(7499)
    expect(almostDone.elapsedMs).toBe(7499)
    expect(almostDone.progress).toBeCloseTo(7499 / 7500, 10)
    expect(almostDone.shouldAdvance).toBe(false)

    const complete = dwell.tick(1)
    expect(complete).toEqual({
      elapsedMs: 7500,
      progress: 1,
      shouldAdvance: true,
    })

    const extra = dwell.tick(500)
    expect(extra).toEqual({
      elapsedMs: 7500,
      progress: 1,
      shouldAdvance: true,
    })
  })

  it("keeps elapsed progress across pause and resume without restarting", () => {
    const dwell = new RecommendationDwell()

    const beforePause = dwell.tick(3000)
    expect(beforePause.elapsedMs).toBe(3000)
    expect(beforePause.progress).toBeCloseTo(0.4, 10)
    expect(beforePause.shouldAdvance).toBe(false)

    // Paused: the component stops ticking, so elapsed and progress stay put.
    expect(dwell.elapsed).toBe(3000)
    expect(dwell.progress).toBeCloseTo(0.4, 10)

    const resumed = dwell.tick(1500)
    expect(resumed.elapsedMs).toBe(4500)
    expect(resumed.progress).toBeCloseTo(0.6, 10)
    expect(resumed.shouldAdvance).toBe(false)

    const complete = dwell.tick(3000)
    expect(complete.elapsedMs).toBe(7500)
    expect(complete.progress).toBe(1)
    expect(complete.shouldAdvance).toBe(true)
  })

  it("resets to zero for a fresh 7.5 second dwell after manual navigation", () => {
    const dwell = new RecommendationDwell()

    dwell.tick(5000)
    dwell.reset()

    expect(dwell.elapsed).toBe(0)
    expect(dwell.progress).toBe(0)
    expect(dwell.tick(7499).shouldAdvance).toBe(false)
    expect(dwell.tick(1).shouldAdvance).toBe(true)
  })

  it("accumulates frame deltas without drift or double advance", () => {
    const dwell = new RecommendationDwell()
    let previousTimestamp: number | null = null
    let advancedAt: number | null = null

    for (let timestamp = 0; timestamp <= 9000; timestamp += 16) {
      const deltaMs =
        previousTimestamp === null ? 0 : timestamp - previousTimestamp
      previousTimestamp = timestamp
      const tick = dwell.tick(deltaMs)

      if (tick.shouldAdvance && advancedAt === null) {
        advancedAt = timestamp
      }
    }

    expect(advancedAt).not.toBeNull()
    expect(advancedAt as number).toBeGreaterThanOrEqual(7500)
    expect(advancedAt as number).toBeLessThan(7500 + 16)
    expect(dwell.elapsed).toBe(7500)
    expect(dwell.progress).toBe(1)
  })

  it("sanitizes invalid progress inputs", () => {
    expect(getRecommendationDwellProgress(-100)).toBe(0)
    expect(getRecommendationDwellProgress(Number.NaN)).toBe(0)
    expect(getRecommendationDwellProgress(3750)).toBe(0.5)
    expect(getRecommendationDwellProgress(8000)).toBe(1)
    expect(getRecommendationDwellProgress(100, 0)).toBe(0)

    const dwell = new RecommendationDwell()
    dwell.tick(1000)
    expect(dwell.tick(-500).elapsedMs).toBe(1000)
    expect(dwell.tick(Number.NaN).elapsedMs).toBe(1000)
  })
})

describe("recommendations carousel behavior contract", () => {
  it("auto-advances on a 7.5 second dwell driven by animation frames", () => {
    expect(RECOMMENDATION_DWELL_MS).toBe(7500)
    expect(carouselSource).toContain(
      "const AUTOPLAY_INTERVAL_MS = RECOMMENDATION_DWELL_MS",
    )
    expect(carouselSource).toContain("window.requestAnimationFrame(step)")
    expect(carouselSource).toContain("window.cancelAnimationFrame(frameRef.current)")
    expect(carouselSource).toContain("lastFrameTimeRef.current = performance.now()")
    expect(carouselSource).toContain("tick.shouldAdvance")
    expect(carouselSource).toContain(
      "setIndex((previous) => (previous + 1) % count)",
    )
  })

  it("synchronizes the progress bar with every pause, resume and navigation path", () => {
    expect(carouselSource).toContain(
      'data-recommendations-progress={progressState}',
    )
    expect(carouselSource).toContain(
      'const progressState = !isProgressEnabled',
    )
    expect(carouselSource).toContain('? "disabled"')
    expect(carouselSource).toContain('? "running"')
    expect(carouselSource).toContain(': "paused"')
    expect(carouselSource).toContain(
      "count > 1 && (autoplayOverride !== null || !isReducedMotion)",
    )
    expect(carouselSource).toContain(
      "if (!isProgressEnabled || !isAutoAdvancing) return",
    )
    expect(carouselSource).toContain("dwell.tick(deltaMs)")
    expect(carouselSource).toContain("paintProgress(tick.progress)")
    expect(carouselSource).toContain("fill.style.transform = `scaleX(${progress})`")
    expect(carouselSource).toContain("[safeIndex, dwellEpoch, paintProgress]")
    expect(carouselSource).toContain("[isProgressEnabled, paintProgress]")
    expect(carouselSource.match(/restartDwell\(\)/g)).toHaveLength(3)
    expect(carouselSource).toContain("dwellRef.current?.reset()")

    const cleanupMatch = carouselSource.match(
      /return \(\) => \{\s*active = false;[\s\S]*?lastFrameTimeRef\.current = null;\s*\};/,
    )
    expect(cleanupMatch).not.toBeNull()
    expect(cleanupMatch?.[0]).not.toContain("reset")
  })

  it("pauses on hover, focus, pointer hold, hidden tab and explicit toggle", () => {
    expect(carouselSource).toContain("onPointerEnter")
    expect(carouselSource).toContain("onPointerLeave")
    expect(carouselSource).toContain("onPointerDown")
    expect(carouselSource).toContain("onPointerMove")
    expect(carouselSource).toContain("onPointerUp")
    expect(carouselSource).toContain("onPointerCancel")
    expect(carouselSource).toContain("onFocus")
    expect(carouselSource).toContain("onBlur")
    expect(carouselSource).toContain("visibilitychange")
    expect(carouselSource).toContain("document.hidden")
    expect(carouselSource).toContain("aria-pressed={isManuallyPaused}")
    expect(carouselSource).toContain("Pause automatic rotation")
    expect(carouselSource).toContain("Play automatic rotation")
    expect(carouselSource).toContain("isAutoplayOn && !isHeld")
    expect(carouselSource).toContain("const handleAutoplayToggle = () =>")
    expect(carouselSource).toContain("onClick={handleAutoplayToggle}")
    expect(carouselSource).toContain("setIsHovered(false)")
    expect(carouselSource).toContain("setIsFocusWithin(false)")
  })

  it("supports arrow keys, swipe gestures, reduced motion and live-region discipline", () => {
    expect(carouselSource).toContain('event.key === "ArrowLeft"')
    expect(carouselSource).toContain('event.key === "ArrowRight"')
    expect(carouselSource).toContain("SWIPE_THRESHOLD_PX")
    expect(carouselSource).toContain("touch-pan-y")
    expect(carouselSource).toContain("(prefers-reduced-motion: reduce)")
    expect(carouselSource).toContain(
      'aria-live={isAutoAdvancing ? "off" : "polite"}',
    )
    expect(carouselSource).toContain("motion-reduce:transition-none")
    expect(carouselSource).toContain("if (isProgressEnabled) return;")
  })

  it("contains no em or en dashes", () => {
    expect(/[\u2013\u2014]/.test(carouselSource)).toBe(false)
    expect(/[\u2013\u2014]/.test(timingSource)).toBe(false)
  })
})
