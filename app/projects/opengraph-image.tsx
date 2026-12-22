import { ImageResponse } from "next/og"
import { caseStudies } from "@/lib/case-studies"
import { SITE_NAME_WITH_ALIAS } from "@/lib/site"

export const alt = `Projects & Case Studies by ${SITE_NAME_WITH_ALIAS}`
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = "image/png"

const studyNames = caseStudies.map((study) => study.name)

export default function OpengraphImage() {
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
            Edwin Ng · Projects &amp; Case Studies
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 24,
              color: "#5E6560",
            }}
          >
            {caseStudies.length} case studies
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
              letterSpacing: -2.8,
              lineHeight: 1.06,
            }}
          >
            Projects &amp; Case Studies
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 24,
              fontSize: 28,
              color: "#5E6560",
              lineHeight: 1.45,
              maxWidth: 1000,
            }}
          >
            {studyNames.join(" · ")}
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
            notedwin.dev/projects
          </div>
          <div style={{ display: "flex" }}>Portfolio &amp; Case Studies</div>
        </div>
      </div>
    ),
    size,
  )
}
