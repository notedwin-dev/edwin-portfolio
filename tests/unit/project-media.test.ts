import { createHash } from "node:crypto"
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
  type ProjectMediaVideo,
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
    src: "/images/projects/zenfinance/cover-live.webp",
    width: 1440,
    height: 900,
  },
  aimis: {
    src: "/images/projects/aimis/cover-dashboard.webp",
    width: 1440,
    height: 900,
  },
  "sudu-ai": {
    src: "/images/projects/sudu-ai/cover-general-report.webp",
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
    src: "/images/projects/apspace/cover-empty-rooms.webp",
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
      src: "/images/projects/zenfinance/gallery-assets-live.webp",
      width: 1440,
      height: 900,
    },
    {
      src: "/images/projects/zenfinance/gallery-goals-live.webp",
      width: 1440,
      height: 900,
    },
    {
      src: "/images/projects/zenfinance/gallery-landing.webp",
      width: 1440,
      height: 900,
    },
  ],
  aimis: [
    {
      src: "/images/projects/aimis/gallery-feedback.webp",
      width: 1440,
      height: 900,
    },
    {
      src: "/images/projects/aimis/gallery-configuration.webp",
      width: 1440,
      height: 900,
    },
    {
      src: "/images/projects/aimis/gallery-profile.webp",
      width: 1440,
      height: 900,
    },
  ],
  "sudu-ai": [
    {
      src: "/images/projects/sudu-ai/gallery-form-page-2024.webp",
      width: 1440,
      height: 900,
    },
    {
      src: "/images/projects/sudu-ai/gallery-form-layout-create-2024.webp",
      width: 1440,
      height: 900,
    },
  ],
  "miss-valentina": [],
  devoverflow: [],
  apspace: [
    {
      src: "/images/projects/apspace/gallery-room-schedule.webp",
      width: 1600,
      height: 1000,
    },
  ],
}

const EXPECTED_VIDEOS: Record<
  ProjectMediaKey,
  {
    src: string
    poster: string
    width: number
    height: number
    durationSeconds: number
    type: ProjectMediaVideo["type"]
  } | null
> = {
  zenfinance: null,
  aimis: null,
  "sudu-ai": {
    src: "/images/projects/sudu-ai/sidebar-prototype-july-2024.webm",
    poster:
      "/images/projects/sudu-ai/sidebar-prototype-july-2024-poster.webp",
    width: 352,
    height: 1168,
    durationSeconds: 4.633,
    type: "video/webm",
  },
  "miss-valentina": null,
  devoverflow: null,
  apspace: null,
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

  it("matches the expected cover, gallery, and video inventory and dimensions", () => {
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

      const expectedVideo = EXPECTED_VIDEOS[key]
      if (expectedVideo) {
        expect(media.video).toBeDefined()
        expect(
          media.video && {
            src: media.video.src,
            poster: media.video.poster,
            width: media.video.width,
            height: media.video.height,
            durationSeconds: media.video.durationSeconds,
            type: media.video.type,
          }
        ).toEqual(expectedVideo)
      } else {
        expect(media.video).toBeUndefined()
      }
    }

    expect(PROJECT_MEDIA.zenfinance.gallery?.length).toBeGreaterThanOrEqual(1)
    expect(PROJECT_MEDIA.aimis.gallery).toHaveLength(3)
    expect(PROJECT_MEDIA["sudu-ai"].gallery).toHaveLength(2)
    expect(PROJECT_MEDIA["sudu-ai"].video).toBeDefined()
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

  it("points the SuDu.AI video at an existing lightweight VP9 WebM and matching WebP poster", () => {
    const video = PROJECT_MEDIA["sudu-ai"].video
    expect(video).toBeDefined()
    if (!video) throw new Error("Expected SuDu.AI video metadata")

    expect(video.src).toMatch(
      /^\/images\/projects\/sudu-ai\/[a-z0-9-]+\.webm$/
    )
    expect(video.poster).toMatch(
      /^\/images\/projects\/sudu-ai\/[a-z0-9-]+\.webp$/
    )
    expect(video.src).not.toBe(video.poster)
    expect(video.type).toBe("video/webm")
    expect(video.width).toBe(352)
    expect(video.height).toBe(1168)
    expect(Number.isInteger(video.width)).toBe(true)
    expect(Number.isInteger(video.height)).toBe(true)
    expect(video.durationSeconds).toBeCloseTo(4.633, 3)
    expect(video.durationSeconds).toBeGreaterThan(4)
    expect(video.durationSeconds).toBeLessThan(5)

    const imageSrcs = allAssets().map(({ asset }) => asset.src)
    expect(imageSrcs).not.toContain(video.src)
    expect(imageSrcs).not.toContain(video.poster)

    const videoPath = publicPath(video.src)
    const posterPath = publicPath(video.poster)
    expect(existsSync(videoPath)).toBe(true)
    expect(existsSync(posterPath)).toBe(true)

    const videoSize = statSync(videoPath).size
    expect(videoSize).toBe(625_008)
    expect(videoSize).toBeGreaterThan(100_000)
    expect(videoSize).toBeLessThan(1024 * 1024)

    const posterSize = statSync(posterPath).size
    expect(posterSize).toBe(22_996)
    expect(posterSize).toBeGreaterThan(1000)
    expect(posterSize).toBeLessThan(100 * 1024)

    const videoBytes = readFileSync(videoPath)
    expect(createHash("sha256").update(videoBytes).digest("hex")).toBe(
      "c346780b5f07d087fd88f37e79e224980145dc4956d80990cbd8e68bc1e537a8"
    )
    // EBML header magic bytes identify a WebM/Matroska container.
    expect([...videoBytes.subarray(0, 4)]).toEqual([0x1a, 0x45, 0xdf, 0xa3])
    // VP9 video track only: the privacy-cleaned clip carries no audio track.
    expect(videoBytes.includes(Buffer.from("V_VP9"))).toBe(true)
    expect(videoBytes.includes(Buffer.from("A_OPUS"))).toBe(false)
    expect(videoBytes.includes(Buffer.from("A_VORBIS"))).toBe(false)

    const videoAscii = videoBytes.toString("latin1").toLowerCase()
    for (const forbidden of [
      "localhost",
      "127.0.0.1",
      "customer",
      "registration",
      "a serious company",
      "notedwin.codes",
    ]) {
      expect(videoAscii).not.toContain(forbidden)
    }

    const posterBytes = readFileSync(posterPath)
    expect(createHash("sha256").update(posterBytes).digest("hex")).toBe(
      "1551c416ad25e52faba31610139e4721efc972d3b899cd2deac6f4cc35257365"
    )
    expect(posterBytes.subarray(0, 4).toString("ascii")).toBe("RIFF")
    expect(posterBytes.subarray(8, 12).toString("ascii")).toBe("WEBP")
    expect(readImageInfo(posterPath)).toEqual({
      format: "webp",
      width: video.width,
      height: video.height,
    })
  })

  it("uses valid video metadata, types, and truthful visible copy", () => {
    const video = PROJECT_MEDIA["sudu-ai"].video
    expect(video).toBeDefined()
    if (!video) throw new Error("Expected SuDu.AI video metadata")

    expect(video.type).toBe("video/webm")
    if (video.credit !== undefined) {
      expect(video.credit.trim().length).toBeGreaterThan(0)
    }
    expect(video.alt).toBe(video.alt.trim())
    expect(video.caption).toBe(video.caption.trim())
    expect(video.alt.length).toBeGreaterThanOrEqual(20)
    expect(video.caption.length).toBeGreaterThanOrEqual(20)

    expect(video.alt).toMatch(/July 2024/)
    expect(video.alt).toMatch(/sidebar prototype/i)
    expect(video.alt).toMatch(/Procurement/)
    expect(video.alt).toMatch(/Production/)
    expect(video.alt).toMatch(/Sales & Distribution/)
    expect(video.alt).toMatch(/teal/i)

    expect(video.caption).toBe("Early sidebar prototype · July 2024.")

    const videoCopy = `${video.alt} ${video.caption} ${video.credit ?? ""}`
    expect(videoCopy).not.toMatch(
      /\b(?:localhost|127\.0\.0\.1|taskbar|bookmarks?|browser tabs?|customer|registration)\b/i
    )
    expect(videoCopy).not.toMatch(/A Serious Company/)
    expect(videoCopy).not.toMatch(/\b2026\b/)
    expect(videoCopy).not.toMatch(/[A-Za-z]:\\|\/src\/|\.tsx?\b/)
    expect(videoCopy).not.toMatch(/notedwin\.codes/i)
    expect(videoCopy).not.toMatch(/discord/i)
    expect(videoCopy).not.toMatch(/(?<![a-z0-9.-])sudu\.ai(?![a-z0-9-])/)
    expect(videoCopy).not.toMatch(/\bcollapse|\brail\b/i)
    expect(videoCopy).not.toMatch(
      /\b(?:muted|looped|looping|sidebar-only|no page navigation|phone recording|handheld|crop)\b/i
    )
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
    expect(zenfinance.kind).toBe("screenshot")
    expect(zenfinance.alt).toMatch(/live account/i)
    expect(zenfinance.alt).toMatch(/account names/i)
    expect(zenfinance.alt).toMatch(/solid black bars/i)
    expect(zenfinance.alt).not.toMatch(/blurred/i)
    expect(zenfinance.alt).toMatch(/Privacy Mode off/i)
    expect(zenfinance.caption).toMatch(/live account/i)
    expect(zenfinance.caption).toMatch(/account names/i)
    expect(zenfinance.caption).toMatch(/solid black bars/i)
    expect(zenfinance.caption).not.toMatch(/blurred/i)
    expect(zenfinance.caption).toContain("finance.notedwin.dev")
    expect(zenfinance.caption).toMatch(/December 2026/)

    const zenfinanceCopy = JSON.stringify(PROJECT_MEDIA.zenfinance)
    expect(zenfinanceCopy).not.toMatch(/local-only|offline|empty demo/i)
    expect(zenfinanceCopy).not.toMatch(
      /\b(?:CIMB|StashAway|ShopeePay|MOOMOO|Ryt Bank|GX Bank|Touch 'n Go|PTPTN)\b/
    )
    expect(zenfinanceCopy).not.toMatch(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/)

    const zenfinanceCoverPath = publicPath(zenfinance.src)
    const zenfinanceCoverSize = statSync(zenfinanceCoverPath).size
    expect(zenfinanceCoverSize).toBeGreaterThan(1000)
    expect(zenfinanceCoverSize).toBeLessThan(300 * 1024)

    const zenfinanceGallery = PROJECT_MEDIA.zenfinance.gallery ?? []
    expect(zenfinanceGallery).toHaveLength(3)
    const assetsShot = zenfinanceGallery.find((asset) =>
      asset.src.includes("gallery-assets")
    )
    expect(assetsShot?.kind).toBe("screenshot")
    expect(assetsShot?.alt).toMatch(/My Assets/i)
    expect(assetsShot?.alt).toMatch(/account names/i)
    expect(assetsShot?.alt).toMatch(/solid black bars/i)
    expect(assetsShot?.alt).not.toMatch(/blurred/i)
    expect(assetsShot?.caption).toMatch(/live account/i)
    expect(assetsShot?.caption).toMatch(/solid black bars/i)
    expect(assetsShot?.caption).not.toMatch(/blurred/i)

    const goalsShot = zenfinanceGallery.find((asset) =>
      asset.src.includes("gallery-goals")
    )
    expect(goalsShot?.kind).toBe("screenshot")
    expect(goalsShot?.alt).toMatch(/Financial Goals/i)
    expect(goalsShot?.alt).toMatch(/goal names/i)
    expect(goalsShot?.alt).toMatch(/solid black bars/i)
    expect(goalsShot?.alt).not.toMatch(/blurred/i)
    expect(goalsShot?.caption).toMatch(/live account/i)
    expect(goalsShot?.caption).toMatch(/solid black bars/i)
    expect(goalsShot?.caption).not.toMatch(/blurred/i)

    const landingShot = zenfinanceGallery.find((asset) =>
      asset.src.includes("gallery-landing")
    )
    expect(landingShot?.kind).toBe("screenshot")
    expect(landingShot?.caption).toContain("finance.notedwin.dev")

    const aimisAssets = [PROJECT_MEDIA.aimis.cover, ...(PROJECT_MEDIA.aimis.gallery ?? [])]
    for (const asset of aimisAssets) {
      expect(asset.kind).toBe("screenshot")
      expect(asset.width).toBe(1440)
      expect(asset.height).toBe(900)
      expect(asset.alt).toMatch(/AIMIS app/i)
      expect(asset.caption).toContain("Dev Candidate demo account")
      expect(asset.caption).toContain("captured in December 2026")
      expect(asset.credit).toBeUndefined()
      const assetCopy = `${asset.alt} ${asset.caption}`
      expect(assetCopy).not.toMatch(/illustration|robot/i)
      expect(assetCopy).not.toMatch(/[\w.+-]+@[\w-]+\.[\w.-]+/)
      expect(assetCopy).not.toMatch(/password|api key|secret/i)
      const size = statSync(publicPath(asset.src)).size
      expect(size).toBeGreaterThan(1000)
      expect(size).toBeLessThan(300 * 1024)
    }
    expect(aimisAssets.map((asset) => asset.src)).toEqual([
      "/images/projects/aimis/cover-dashboard.webp",
      "/images/projects/aimis/gallery-feedback.webp",
      "/images/projects/aimis/gallery-configuration.webp",
      "/images/projects/aimis/gallery-profile.webp",
    ])
    expect(existsSync(publicPath("/images/projects/aimis/gallery-illustration.webp"))).toBe(false)
    expect(existsSync(publicPath("/images/projects/aimis/cover.webp"))).toBe(false)

    for (const obsolete of [
      "/images/projects/zenfinance/cover.webp",
      "/images/projects/zenfinance/gallery-assets.webp",
      "/images/projects/zenfinance/gallery-goals.webp",
      "/images/projects/sudu-ai/cover.webp",
      "/images/projects/sudu-ai/gallery-form-page.webp",
      "/images/projects/sudu-ai/gallery-form-layout-create.webp",
      "/images/projects/apspace/cover.webp",
    ]) {
      expect(existsSync(publicPath(obsolete))).toBe(false)
    }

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
    expect(formLayoutCreate?.caption).toMatch(/reusable form layout/)
    expect(formLayoutCreate?.caption).toMatch(/sanitized local demo capture/i)

    for (const asset of [suduCover, ...suduGallery]) {
      expect(`${asset.alt} ${asset.caption}`).not.toMatch(/\b2026\b/)
      expect(`${asset.alt} ${asset.caption}`).not.toMatch(/A Serious Company/)
      expect(`${asset.alt} ${asset.caption}`).not.toMatch(
        /\bthe ERP\b(?!\s+(?:system|Web App))/i
      )
      expect(`${asset.alt} ${asset.caption}`).not.toMatch(
        /\bERP\b(?!\s+(?:system|Web App))/i
      )
      expect(`${asset.alt} ${asset.caption}`).not.toMatch(
        /[A-Za-z]:\\|\/src\/|\.tsx?\b|localhost|127\.0\.0\.1/i
      )
    }

    const suduVideo = suduMedia.video
    expect(suduVideo).toBeDefined()
    expect(suduVideo?.caption).toBe("Early sidebar prototype · July 2024.")
    expect(`${suduVideo?.alt ?? ""} ${suduVideo?.caption ?? ""}`).not.toMatch(
      /\b2026\b|A Serious Company|localhost|127\.0\.0\.1|customer|registration/i
    )

    const missValentina = PROJECT_MEDIA["miss-valentina"].cover
    expect(missValentina.kind).toBe("legacy")
    expect(missValentina.caption).toMatch(/archived/i)
    expect(missValentina.caption).toMatch(/offline/i)

    const devoverflow = PROJECT_MEDIA.devoverflow.cover
    expect(devoverflow.caption).toMatch(/archived/i)
    expect(devoverflow.caption).toMatch(/placeholder/i)

    const apspaceCover = PROJECT_MEDIA.apspace.cover
    expect(apspaceCover.kind).toBe("screenshot")
    expect(apspaceCover.alt).toMatch(/\/timetable empty-rooms/)
    expect(apspaceCover.alt).toMatch(/Thu Jun 12 2025/)
    expect(apspaceCover.caption).toMatch(/public repository README screenshot/i)
    expect(apspaceCover.caption).toMatch(/June 2025 timetable data/i)
    expect(apspaceCover.caption).toMatch(/not live availability/i)
    expect(apspaceCover.caption).toMatch(/cropped after the Block E/i)
    expect(apspaceCover.caption).toMatch(/1\.9x/)
    expect(apspaceCover.credit).toMatch(/public ApSpace-Discord-Bot repository/i)
    expect(apspaceCover.credit).toMatch(/Edwin Ng/)

    const apspaceGallery = PROJECT_MEDIA.apspace.gallery ?? []
    expect(apspaceGallery).toHaveLength(1)
    const roomSchedule = apspaceGallery.find((asset) =>
      asset.src.includes("gallery-room-schedule")
    )
    expect(roomSchedule).toBeDefined()
    expect(roomSchedule?.kind).toBe("screenshot")
    expect(roomSchedule?.alt).toMatch(/\/timetable room/)
    expect(roomSchedule?.alt).toMatch(/Auditorium 2/)
    expect(roomSchedule?.alt).toMatch(/Tue Jun 10 2025/)
    expect(roomSchedule?.caption).toMatch(/public repository README screenshot/i)
    expect(roomSchedule?.caption).toMatch(/June 2025 timetable data/i)
    expect(roomSchedule?.caption).toMatch(/not live availability/i)
    expect(roomSchedule?.caption).toMatch(/cropped and enlarged 2x/i)
    expect(roomSchedule?.credit).toMatch(/public ApSpace-Discord-Bot repository/i)
    expect(roomSchedule?.credit).toMatch(/Edwin Ng/)
    expect(roomSchedule?.credit).not.toBeUndefined()

    if (roomSchedule) {
      const gallerySize = statSync(publicPath(roomSchedule.src)).size
      expect(gallerySize).toBeGreaterThan(40_000)
      expect(gallerySize).toBeLessThan(300 * 1024)
      const copy =
        `${roomSchedule.alt} ${roomSchedule.caption} ${roomSchedule.credit ?? ""}`
      expect(copy).not.toMatch(
        /APU2F2502SE|Group G1|notedwin\.music|@gmail\.com/i
      )
    }
  })
})

describe("profile image asset", () => {
  it("exists as a non-empty 800x800 JPEG", () => {
    const filePath = path.join(process.cwd(), "public", "images", "profile-linkedin.jpg")
    expect(existsSync(filePath)).toBe(true)
    expect(existsSync(path.join(process.cwd(), "public", "images", "profile.jpg"))).toBe(false)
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
