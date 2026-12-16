import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import {
  DEFAULT_OG_IMAGE,
  PERSON_JSON_LD,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
} from "@/lib/site"

const inter = Inter({ subsets: ["latin"] })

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
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
  icons: {
    icon: "/images/icon.ico",
  },
}

const personJsonLd = JSON.stringify(PERSON_JSON_LD).replace(/</g, "\\u003c")

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="dns-prefetch" href="//fonts.googleapis.com" />
      </head>
      <body className={inter.className}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: personJsonLd }}
        />
        {children}
      </body>
    </html>
  )
}
