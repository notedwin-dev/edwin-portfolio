import { createHash } from "node:crypto"
import { existsSync, readFileSync } from "node:fs"
import { join } from "node:path"
import { describe, expect, it } from "vitest"
import manifest from "@/app/manifest"

const ORIGINAL_ICON_BYTES = 4286
const ORIGINAL_ICON_SHA256 =
  "bd280dde5dbd363fe4ec6c1143cf049ee5106d808e9e8ba2a3f4f5dda01c4c9f"

const projectPath = (...segments: string[]) =>
  join(process.cwd(), ...segments)

const sha256 = (bytes: Buffer) =>
  createHash("sha256").update(bytes).digest("hex")

const readPngSize = (bytes: Buffer) => {
  expect(bytes.subarray(0, 8)).toEqual(
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])
  )
  return {
    width: bytes.readUInt32BE(16),
    height: bytes.readUInt32BE(20),
  }
}

describe("favicon", () => {
  it("keeps the original 32x32 icon asset bytes", () => {
    const icon = readFileSync(projectPath("public/images/icon.ico"))
    expect(icon.length).toBe(ORIGINAL_ICON_BYTES)
    expect(sha256(icon)).toBe(ORIGINAL_ICON_SHA256)
    expect(icon.readUInt16LE(0)).toBe(0)
    expect(icon.readUInt16LE(2)).toBe(1)
    expect(icon.readUInt16LE(4)).toBe(1)
    expect(icon[6]).toBe(32)
    expect(icon[7]).toBe(32)
  })

  it("mirrors the original icon bytes at /favicon.ico", () => {
    const icon = readFileSync(projectPath("public/images/icon.ico"))
    const favicon = readFileSync(projectPath("public/favicon.ico"))
    expect(favicon.equals(icon)).toBe(true)
    expect(sha256(favicon)).toBe(ORIGINAL_ICON_SHA256)
  })

  it("does not generate app icon overrides", () => {
    expect(existsSync(projectPath("app/icon.tsx"))).toBe(false)
    expect(existsSync(projectPath("app/apple-icon.tsx"))).toBe(false)
    expect(existsSync(projectPath("app/icon.ico"))).toBe(false)
    expect(existsSync(projectPath("app/apple-icon.png"))).toBe(false)
  })

  it("restores the original metadata icon link", () => {
    const layout = readFileSync(projectPath("app/layout.tsx"), "utf8")
    expect(layout).toMatch(
      /icons\s*:\s*\{\s*icon:\s*["']\/images\/icon\.ico["'],?\s*\}/
    )
    expect(layout).not.toMatch(/["']\/(?:apple-)?icon["']/)
    expect(existsSync(projectPath("public/images/icon.ico"))).toBe(true)
  })

  it("keeps the separate PWA manifest icons valid", () => {
    const webManifest = manifest()
    expect(webManifest.theme_color).toBe("#F5F5F1")
    expect(webManifest.background_color).toBe("#F5F5F1")
    expect(webManifest.icons).toEqual([
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-maskable-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/icons/icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ])

    for (const icon of webManifest.icons ?? []) {
      const bytes = readFileSync(projectPath("public", icon.src))
      const [width, height] = (icon.sizes ?? "").split("x").map(Number)
      expect(readPngSize(bytes)).toEqual({ width, height })
    }
  })
})
