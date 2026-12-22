import { ImageResponse } from "next/og"
import { getCaseStudy } from "@/lib/case-studies"
import { SITE_NAME_WITH_ALIAS } from "@/lib/site"

export const alt = "Case study social preview — Edwin Ng (NotEdwin)"
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = "image/png"

const FALLBACK_CARD = {
  category: "Case Study",
  name: SITE_NAME_WITH_ALIAS,
  metaDescription:
    "Full-stack web developer based in Kuala Lumpur, Malaysia, building modern web applications with TypeScript, Node.js, Next.js, and Vue.js.",
  slug: "",
}

export default async function OpengraphImage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const study = getCaseStudy(slug)

  const card = study
    ? {
        category: study.category,
        name: study.name,
        metaDescription: study.metaDescription,
        slug: study.slug,
      }
    : FALLBACK_CARD

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "#F5F5F1",
          color: "#131512",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 24,
              fontWeight: 600,
              letterSpacing: -0.3,
            }}
          >
            Edwin Ng · Case Study
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 24,
              color: "#5E6560",
            }}
          >
            {card.category}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 74,
              fontWeight: 800,
              letterSpacing: -2.5,
              lineHeight: 1.06,
            }}
          >
            {card.name}
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 24,
              fontSize: 27,
              color: "#5E6560",
              lineHeight: 1.45,
              maxWidth: 1010,
            }}
          >
            {card.metaDescription}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            paddingTop: 24,
            borderTop: "1px solid #E2E4DF",
            fontSize: 23,
            color: "#5E6560",
          }}
        >
          <div style={{ display: "flex", color: "#2C4BDB" }}>
            {card.slug
              ? `notedwin.dev/projects/${card.slug}`
              : "notedwin.dev/projects"}
          </div>
          <div style={{ display: "flex" }}>Portfolio &amp; Case Studies</div>
        </div>
      </div>
    ),
    size,
  )
}
