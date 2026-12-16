import type React from "react"
import type { Metadata } from "next"
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/site"

const projectsTitle = "Projects"
const projectsFullTitle = "Projects | Edwin Ng (NotEdwin)"
const projectsDescription =
  "GitHub repositories and selected projects by Edwin Ng (NotEdwin), including Discord bots, AI-powered tools, and web applications."

export const metadata: Metadata = {
  title: projectsTitle,
  description: projectsDescription,
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_US",
    url: `${SITE_URL}/projects`,
    title: projectsFullTitle,
    description: projectsDescription,
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary",
    title: projectsFullTitle,
    description: projectsDescription,
    images: [DEFAULT_OG_IMAGE],
  },
}

export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
