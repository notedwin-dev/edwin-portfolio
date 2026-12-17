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
              justifyContent: "center",
              width: 92,
              height: 92,
              borderRadius: 22,
              border: "2px solid rgba(255,255,255,0.18)",
              background: "rgba(255,255,255,0.06)",
              fontSize: 40,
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
              color: "rgba(255,255,255,0.55)",
              letterSpacing: 1,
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
              fontSize: 78,
              fontWeight: 700,
              letterSpacing: -2,
              lineHeight: 1.05,
            }}
          >
            Edwin Ng
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 18,
              fontSize: 38,
              color: "rgba(255,255,255,0.82)",
              letterSpacing: -0.5,
            }}
          >
            Full-Stack Web Developer
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 22,
              fontSize: 25,
              color: "rgba(255,255,255,0.55)",
              lineHeight: 1.4,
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
            paddingTop: 26,
            borderTop: "1px solid rgba(255,255,255,0.12)",
            fontSize: 24,
            color: "rgba(255,255,255,0.55)",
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
