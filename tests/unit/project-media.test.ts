import { existsSync, readFileSync, statSync } from "node:fs"
import path from "node:path"
import { describe, expect, it } from "vitest"
import {
  PROJECT_MEDIA,
  PROJECT_MEDIA_KEYS,
  getProjectMedia,
  isProjectMediaKey,
  type ProjectMediaAsset,
  type ProjectMediaKey,
} from "@/lib/project-media"

const EXPECTED_KEYS: readonly ProjectMediaKey[] = [
  "zenfinance",
  "aimis",
  "sudu-ai",
  "miss-valentina",
  "devoverflow",
  "apspace",
]

const EXPECTED_COVERS: Record<
  ProjectMediaKey,
  { src: string; width: number; height: number }
> = {
  zenfinance: {
    src: "/images/projects/zenfinance/cover.webp",
    width: 1440,
    height: 900,
  },
  aimis: {
    src: "/images/projects/aimis/cover.webp",
    width: 1600,
    height: 1000,
  },
  "sudu-ai": {
    src: "/images/projects/sudu-ai/cover.webp",
    width: 1440,
    height: 900,
  },
  "miss-valentina": {
    src: "/images/projects/miss-valentina/cover.webp",
    width: 1600,
    height: 1000,
  },
  devoverflow: {
    src: "/images/projects/devoverflow/cover.webp",
    width: 1440,
    height: 900,
  },
  apspace: {
    src: "/images/projects/apspace/cover.webp",
    width: 1600,
    height: 1000,
  },
}

const EXPECTED_GALLERIES: Record<
  ProjectMediaKey,
  Array<{ src: string; width: number; height: number }>
> = {
  zenfinance: [
    {
      src: "/images/projects/zenfinance/gallery-landing.webp",
      width: 1440,
      height: 900,
    },
  ],
  aimis: [
    {
      src: "/images/projects/aimis/gallery-illustration.webp",
      width: 1600,
      height: 1000,
    },
  ],
  "sudu-ai": [
    {
      src: "/images/projects/sudu-ai/gallery-form-page.webp",
      width: 1440,
      height: 900,
    },
    {
      src: "/images/projects/sudu-ai/gallery-form-layout-create.webp",
      width: 1440,
      height: 900,
    },
  ],
  "miss-valentina": [],
  devoverflow: [],
  apspace: [],
}

const VALID_KINDS = ["screenshot", "legacy", "illustration"]
const VALID_FITS = ["cover", "contain"]

function publicPath(src: string): string {
  return path.join(process.cwd(), "public", src.replace(/^\//, ""))
}

interface ImageInfo {
  format: "webp" | "jpeg"
  width: number
  height: number
}

function readImageInfo(filePath: string): ImageInfo {
  const bytes = readFileSync(filePath)
  const ascii = (start: number, end: number) =>
    bytes.subarray(start, end).toString("ascii")

  if (
    bytes.length >= 30 &&
    ascii(0, 4) === "RIFF" &&
    ascii(8, 12) === "WEBP"
  ) {
    const chunk = ascii(12, 16)
    if (chunk === "VP8X") {
      return {
        format: "webp",
        width: 1 + bytes.readUIntLE(24, 3),
        height: 1 + bytes.readUIntLE(27, 3),
      }
    }
    if (chunk === "VP8L") {
      const bits = bytes.readUInt32LE(21)
      return {
        format: "webp",
        width: 1 + (bits & 0x3fff),
        height: 1 + ((bits >> 14) & 0x3fff),
      }
    }
    if (chunk === "VP8 ") {
      return {
        format: "webp",
        width: bytes.readUInt16LE(26) & 0x3fff,
        height: bytes.readUInt16LE(28) & 0x3fff,
      }
    }
    throw new Error(`Unsupported WebP chunk in ${filePath}: ${chunk}`)
  }

  if (bytes.length >= 4 && bytes[0] === 0xff && bytes[1] === 0xd8) {
    const sofMarkers = new Set([
      0xc0, 0xc1, 0xc2, 0xc3, 0xc5, 0xc6, 0xc7, 0xc9, 0xca, 0xcb, 0xcd, 0xce,
      0xcf,
    ])
    let offset = 2
    while (offset < bytes.length) {
      if (bytes[offset] !== 0xff) {
        offset += 1
        continue
      }
      while (bytes[offset] === 0xff) offset += 1
      const marker = bytes[offset]
      offset += 1
      if (marker === 0xd8 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) {
        continue
      }
      if (marker === 0xd9 || marker === 0xda) break
      if (offset + 2 > bytes.length) break
      const segmentLength = bytes.readUInt16BE(offset)
      if (sofMarkers.has(marker)) {
        return {
          format: "jpeg",
          width: bytes.readUInt16BE(offset + 5),
          height: bytes.readUInt16BE(offset + 3),
        }
      }
      offset += segmentLength
    }
    throw new Error(`No JPEG SOF marker found in ${filePath}`)
  }

  throw new Error(`Unsupported image format in ${filePath}`)
}

function allAssets(): Array<{
  key: ProjectMediaKey
  role: "cover" | "gallery"
  asset: ProjectMediaAsset
}> {
  return PROJECT_MEDIA_KEYS.flatMap((key) => {
    const media = PROJECT_MEDIA[key]
    const assets: Array<{
      key: ProjectMediaKey
      role: "cover" | "gallery"
      asset: ProjectMediaAsset
    }> = [{ key, role: "cover", asset: media.cover }]
    for (const asset of media.gallery ?? []) {
      assets.push({ key, role: "gallery", asset })
    }
    return assets
  })
}

describe("project media manifest", () => {
  it("lists the six expected project keys and resolves each set via getProjectMedia", () => {
    expect(PROJECT_MEDIA_KEYS).toEqual(EXPECTED_KEYS)
    expect(Object.keys(PROJECT_MEDIA)).toEqual(EXPECTED_KEYS)

    for (const key of EXPECTED_KEYS) {
      const media = getProjectMedia(key)
      expect(media).toBe(PROJECT_MEDIA[key])
      expect(media.cover).toBeDefined()
      expect(media.cover.src.length).toBeGreaterThan(0)
    }

    expect(() => getProjectMedia("does-not-exist" as ProjectMediaKey)).toThrow(
      /Unknown project media key/
    )
    expect(isProjectMediaKey("aimis")).toBe(true)
    for (const key of EXPECTED_KEYS) {
      expect(isProjectMediaKey(key)).toBe(true)
    }
    expect(isProjectMediaKey("does-not-exist")).toBe(false)
  })

  it("matches the expected cover and gallery inventory and dimensions", () => {
    for (const key of EXPECTED_KEYS) {
      const media = PROJECT_MEDIA[key]
      const cover = EXPECTED_COVERS[key]
      expect({
        src: media.cover.src,
        width: media.cover.width,
        height: media.cover.height,
      }).toEqual(cover)

      const galleries = (media.gallery ?? []).map((asset) => ({
        src: asset.src,
        width: asset.width,
        height: asset.height,
      }))
      expect(galleries).toEqual(EXPECTED_GALLERIES[key])
    }

    expect(PROJECT_MEDIA.zenfinance.gallery?.length).toBeGreaterThanOrEqual(1)
    expect(PROJECT_MEDIA.aimis.gallery?.length).toBeGreaterThanOrEqual(1)
    expect(PROJECT_MEDIA["sudu-ai"].gallery).toHaveLength(2)
  })

  it("points every asset at an existing, non-empty WebP file with matching real dimensions", () => {
    const assets = allAssets()
    expect(assets.length).toBeGreaterThanOrEqual(EXPECTED_KEYS.length)

    const srcs = assets.map(({ asset }) => asset.src)
    expect(new Set(srcs).size).toBe(srcs.length)

    for (const { key, asset } of assets) {
      expect(asset.src.startsWith("/images/projects/")).toBe(true)
      expect(asset.src.startsWith(`/images/projects/${key}/`)).toBe(true)
      expect(asset.src.endsWith(".webp")).toBe(true)
      expect(asset.src).toMatch(
        /^\/images\/projects\/[a-z0-9-]+\/[a-z0-9-]+\.webp$/
      )

      expect(Number.isInteger(asset.width)).toBe(true)
      expect(Number.isInteger(asset.height)).toBe(true)
      expect(asset.width).toBeGreaterThan(0)
      expect(asset.height).toBeGreaterThan(0)

      const filePath = publicPath(asset.src)
      expect(existsSync(filePath)).toBe(true)
      expect(statSync(filePath).size).toBeGreaterThan(1000)

      const bytes = readFileSync(filePath)
      expect(bytes.subarray(0, 4).toString("ascii")).toBe("RIFF")
      expect(bytes.subarray(8, 12).toString("ascii")).toBe("WEBP")

      const info = readImageInfo(filePath)
      expect(info.format).toBe("webp")
      expect(info.width).toBe(asset.width)
      expect(info.height).toBe(asset.height)
    }
  })

  it("uses valid metadata fields, kinds, fit values, and meaningful copy", () => {
    for (const { asset } of allAssets()) {
      expect(VALID_KINDS).toContain(asset.kind)
      if (asset.fit !== undefined) {
        expect(VALID_FITS).toContain(asset.fit)
      }
      if (asset.position !== undefined) {
        expect(asset.position.trim().length).toBeGreaterThan(0)
      }
      if (asset.credit !== undefined) {
        expect(asset.credit.trim().length).toBeGreaterThan(0)
      }

      expect(asset.alt).toBe(asset.alt.trim())
      expect(asset.caption).toBe(asset.caption.trim())
      expect(asset.alt.length).toBeGreaterThanOrEqual(20)
      expect(asset.caption.length).toBeGreaterThanOrEqual(20)
    }
  })

  it("keeps asset copy free of legacy domains and unsafe Discord links", () => {
    const serialized = JSON.stringify(PROJECT_MEDIA)
    expect(serialized).not.toContain("notedwin.codes")
    expect(serialized).not.toContain("dev-overflow.notedwin.dev")
    expect(serialized).not.toMatch(
      /discord(?:app)?\.(?:gg|com)\/(?:invite|oauth2)/i
    )
    expect(serialized).not.toMatch(/discord\.com\/api\/oauth2/i)
    expect(serialized).not.toMatch(/discord\.gg/i)
    expect(serialized).not.toMatch(/(?<![a-z0-9.-])sudu\.ai(?![a-z0-9-])/)
  })

  it("describes project provenance truthfully", () => {
    const zenfinance = PROJECT_MEDIA.zenfinance.cover
    expect(zenfinance.alt).toMatch(/local-only|offline/i)
    expect(zenfinance.caption).toMatch(/local-only|offline/i)
    expect(zenfinance.caption).toContain("finance.notedwin.dev")

    const aimisCover = PROJECT_MEDIA.aimis.cover
    expect(aimisCover.kind).toBe("screenshot")
    expect(aimisCover.alt).toMatch(/AIMIS public landing page/i)
    expect(aimisCover.alt).toMatch(/Sign in/i)
    expect(aimisCover.alt).toMatch(/Create account/i)
    expect(aimisCover.caption).toMatch(/public landing page/i)
    expect(aimisCover.caption).toMatch(/pre-sign-in hero/i)
    expect(aimisCover.caption).toMatch(/interview room requires an account/i)
    expect(aimisCover.caption).not.toMatch(/live interview|question UI|interview room screenshot/i)
    expect(aimisCover.credit).toMatch(/public landing page/i)
    expect(aimisCover.credit).toMatch(/site's own assets/i)

    const aimisGallery = PROJECT_MEDIA.aimis.gallery ?? []
    const aimisIllustration = aimisGallery.find((asset) =>
      asset.src.includes("gallery-illustration")
    )
    expect(aimisIllustration).toBeDefined()
    expect(aimisIllustration?.kind).toBe("illustration")
    expect(aimisIllustration?.caption).toMatch(/official.*illustration/i)

    const suduMedia = PROJECT_MEDIA["sudu-ai"]
    const suduCover = suduMedia.cover
    expect(suduCover.kind).toBe("screenshot")
    expect(suduCover.alt).toMatch(/local demo state/i)
    expect(suduCover.alt).toMatch(/18 Dec 2024/)
    expect(suduCover.caption).toMatch(/sanitized local demo capture/i)
    expect(suduCover.caption).toMatch(/demo\/template data/i)
    expect(suduCover.caption).toMatch(/not live customer data/i)
    expect(suduCover.caption).toMatch(/December 2024/)

    const suduGallery = suduMedia.gallery ?? []
    const formPage = suduGallery.find((asset) =>
      asset.src.includes("gallery-form-page")
    )
    expect(formPage).toBeDefined()
    expect(formPage?.kind).toBe("screenshot")
    expect(formPage?.alt).toMatch(/standardized/i)
    expect(formPage?.alt).toMatch(/2024-12-18/)
    expect(formPage?.caption).toMatch(/standardized/i)
    expect(formPage?.caption).toMatch(/sanitized local demo capture/i)

    const formLayoutCreate = suduGallery.find((asset) =>
      asset.src.includes("gallery-form-layout-create")
    )
    expect(formLayoutCreate).toBeDefined()
    expect(formLayoutCreate?.kind).toBe("screenshot")
    expect(formLayoutCreate?.alt).toMatch(/2024-12-18/)
    expect(formLayoutCreate?.caption).toMatch(/FormPageLayout/)
    expect(formLayoutCreate?.caption).toMatch(/sanitized local demo capture/i)

    for (const asset of [suduCover, ...suduGallery]) {
      expect(`${asset.alt} ${asset.caption}`).not.toMatch(/\b2026\b/)
      expect(`${asset.alt} ${asset.caption}`).not.toMatch(/A Serious Company/)
      expect(`${asset.alt} ${asset.caption}`).not.toMatch(
        /[A-Za-z]:\\|\/src\/|\.tsx?\b|localhost|127\.0\.0\.1/i
      )
    }

    const missValentina = PROJECT_MEDIA["miss-valentina"].cover
    expect(missValentina.kind).toBe("legacy")
    expect(missValentina.caption).toMatch(/archived/i)
    expect(missValentina.caption).toMatch(/offline/i)

    const devoverflow = PROJECT_MEDIA.devoverflow.cover
    expect(devoverflow.caption).toMatch(/archived/i)
    expect(devoverflow.caption).toMatch(/placeholder/i)

    const apspace = PROJECT_MEDIA.apspace.cover
    expect(apspace.kind).toBe("screenshot")
    expect(apspace.alt).toMatch(/\/timetable empty-rooms/)
    expect(apspace.alt).toMatch(/Thu Jun 12 2025/)
    expect(apspace.caption).toMatch(/public repository README screenshot/i)
    expect(apspace.caption).toMatch(/June 2025 timetable data/i)
    expect(apspace.caption).toMatch(/not live availability/i)
    expect(apspace.caption).toMatch(/cropped after the Block E/i)
    expect(apspace.caption).toMatch(/1\.9x/)
    expect(apspace.credit).toMatch(/public ApSpace-Discord-Bot repository/i)
    expect(apspace.credit).toMatch(/Edwin Ng/)
  })
})

describe("profile image asset", () => {
  it("exists as a non-empty 800x800 JPEG", () => {
    const filePath = path.join(process.cwd(), "public", "images", "profile.jpg")
    expect(existsSync(filePath)).toBe(true)
    expect(statSync(filePath).size).toBeGreaterThan(1000)

    const bytes = readFileSync(filePath)
    expect(bytes[0]).toBe(0xff)
    expect(bytes[1]).toBe(0xd8)
    expect(bytes.subarray(bytes.length - 2)).toEqual(
      Buffer.from([0xff, 0xd9])
    )

    const info = readImageInfo(filePath)
    expect(info).toEqual({ format: "jpeg", width: 800, height: 800 })
  })
})
