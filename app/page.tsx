"use client"

import { useCallback, useState } from "react"
import { Hero } from "@/components/hero"
import { Experience } from "@/components/experience"
import { Projects } from "@/components/projects"
import { Contact } from "@/components/contact"
import { Navigation } from "@/components/navigation"
import { Sidebar } from "@/components/sidebar"
import { About } from "@/components/about"
import { OfficialProfiles } from "@/components/official-profiles"
import { Skills } from "@/components/skills"
import { Education } from "@/components/education"
import { Recommendations } from "@/components/recommendations"
import { Footer } from "@/components/footer"

export default function Home() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const openSidebar = useCallback(() => setSidebarOpen(true), [])
  const closeSidebar = useCallback(() => setSidebarOpen(false), [])

  return (
    <div className="min-h-screen bg-black text-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-black"
      >
        Skip to main content
      </a>
      <Sidebar isOpen={sidebarOpen} onClose={closeSidebar} />
      <Navigation onMenuClick={openSidebar} isOpen={sidebarOpen} />
      <main
        id="main-content"
        tabIndex={-1}
        className="transition-all duration-300 focus:outline-none xl:ml-24"
      >
        <Hero />
        <About />
        <OfficialProfiles />
        <Skills />
        <Experience />
        <Recommendations />
        <Education />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
