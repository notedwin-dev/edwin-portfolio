import { existsSync, readFileSync, statSync } from "node:fs"
import path from "node:path"
import { describe, expect, it } from "vitest"

const COMPONENT_PATH = new URL(
  "../../components/recommendations.tsx",
  import.meta.url,
)
const componentSource = readFileSync(COMPONENT_PATH, "utf8")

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
