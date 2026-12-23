import { existsSync, readFileSync, statSync } from "node:fs"
import path from "node:path"
import { createElement } from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, it } from "vitest"
import { Recommendations } from "@/components/recommendations"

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
})

describe("recommendations carousel behavior contract", () => {
  it("auto-advances on a 6 to 7 second interval", () => {
    const match = carouselSource.match(/const AUTOPLAY_INTERVAL_MS = (\d+)/)

    expect(match).not.toBeNull()
    const interval = Number(match?.[1])
    expect(interval).toBeGreaterThanOrEqual(6000)
    expect(interval).toBeLessThanOrEqual(7000)
    expect(carouselSource).toContain("window.setTimeout")
    expect(carouselSource).toContain("window.clearTimeout")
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
  })

  it("contains no em or en dashes", () => {
    expect(/[\u2013\u2014]/.test(carouselSource)).toBe(false)
  })
})
