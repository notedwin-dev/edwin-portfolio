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
          padding: "72px 80px",
          background:
            "linear-gradient(135deg, #050505 0%, #0a0a0a 55%, #171717 100%)",
          color: "#fafafa",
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
              alignItems: "center",
              gap: 20,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 76,
                height: 76,
                borderRadius: 18,
                border: "2px solid rgba(255,255,255,0.18)",
                background: "rgba(255,255,255,0.06)",
                fontSize: 32,
                fontWeight: 700,
                letterSpacing: -1,
              }}
            >
              EN
            </div>
            <div
              style={{
                display: "flex",
                fontSize: 26,
                color: "rgba(255,255,255,0.7)",
                letterSpacing: 0.5,
              }}
            >
              Edwin Ng · Case Study
            </div>
          </div>
          <div
            style={{
              display: "flex",
              padding: "10px 22px",
              borderRadius: 999,
              border: "1px solid rgba(255,255,255,0.2)",
              background: "rgba(255,255,255,0.06)",
              fontSize: 22,
              color: "rgba(255,255,255,0.78)",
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
              fontSize: 72,
              fontWeight: 700,
              letterSpacing: -2,
              lineHeight: 1.08,
            }}
          >
            {card.name}
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 22,
              fontSize: 28,
              color: "rgba(255,255,255,0.68)",
              lineHeight: 1.4,
              maxWidth: 1000,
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
            paddingTop: 26,
            borderTop: "1px solid rgba(255,255,255,0.12)",
            fontSize: 24,
            color: "rgba(255,255,255,0.55)",
          }}
        >
          <div style={{ display: "flex" }}>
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
