import type React from "react"
import type { Metadata, Viewport } from "next"
import { Fraunces, Schibsted_Grotesk } from "next/font/google"
import "./globals.css"
import {
  PERSON_ID,
  PERSON_JSON_LD,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
} from "@/lib/site"

const schibstedGrotesk = Schibsted_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-schibsted",
})

const fraunces = Fraunces({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-fraunces",
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: "%s | Edwin Ng (NotEdwin)",
  },
  description: SITE_DESCRIPTION,
  generator: "Next.js",
  applicationName: "Edwin Ng Portfolio",
  keywords: [
    "Edwin Ng",
    "NotEdwin",
    "Full Stack Developer",
    "Full-Stack Web Developer",
    "Node.js",
    "TypeScript",
    "Next.js",
    "Vue.js",
    "Web Developer",
    "Software Engineer",
    "Portfolio",
    "Web Applications",
    "Frontend Developer",
    "Backend Developer",
    "JavaScript",
    "HTML",
    "CSS",
    "React",
    "Web Development",
    "Software Development",
    "Programming",
    "Tech Portfolio",
    "Developer Portfolio",
    "Edwin Ng Portfolio",
  ],
  authors: [
    {
      name: "Edwin Ng",
      url: `${SITE_URL}/`,
    },
  ],
  creator: "Edwin Ng",
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_US",
    url: `${SITE_URL}/`,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  icons: {
    icon: "/images/icon.ico",
  },
}

export const viewport: Viewport = {
  themeColor: "#F5F5F1",
}

const personJsonLd = JSON.stringify(PERSON_JSON_LD).replace(/</g, "\\u003c")

const websiteJsonLd = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: SITE_NAME,
  alternateName: "NotEdwin",
  url: `${SITE_URL}/`,
  description: SITE_DESCRIPTION,
  inLanguage: "en",
  creator: { "@id": PERSON_ID },
}).replace(/</g, "\\u003c")

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${schibstedGrotesk.variable} ${fraunces.variable} scroll-smooth`}
    >
      <body className="bg-canvas font-sans text-ink antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: personJsonLd }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: websiteJsonLd }}
        />
        {children}
      </body>
    </html>
  )
}
