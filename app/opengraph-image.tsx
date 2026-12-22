import { ImageResponse } from "next/og"
import { SITE_DESCRIPTION, SITE_NAME_WITH_ALIAS } from "@/lib/site"

export const alt = `${SITE_NAME_WITH_ALIAS} — Full-Stack Web Developer`
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = "image/png"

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
              fontSize: 26,
              fontWeight: 600,
              letterSpacing: -0.3,
            }}
          >
            Edwin Ng
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 24,
              fontWeight: 500,
              color: "#2C4BDB",
            }}
          >
            notedwin.dev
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
              fontSize: 86,
              fontWeight: 800,
              letterSpacing: -3,
              lineHeight: 1.02,
            }}
          >
            Edwin Ng
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 18,
              fontSize: 38,
              fontWeight: 500,
              color: "#5E6560",
              letterSpacing: -0.8,
            }}
          >
            Full-Stack Web Developer
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 22,
              fontSize: 25,
              color: "#5E6560",
              lineHeight: 1.45,
              maxWidth: 960,
            }}
          >
            {SITE_DESCRIPTION}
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
          <div style={{ display: "flex" }}>
            TypeScript · Node.js · Next.js · Vue.js
          </div>
          <div style={{ display: "flex" }}>Portfolio &amp; Case Studies</div>
        </div>
      </div>
    ),
    size,
  )
}
