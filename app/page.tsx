import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { Hero } from "@/components/hero"
import { Projects } from "@/components/projects"
import { About } from "@/components/about"
import { Skills } from "@/components/skills"
import { Experience } from "@/components/experience"
import { Education } from "@/components/education"
import { Recommendations } from "@/components/recommendations"
import { OfficialProfiles } from "@/components/official-profiles"
import { Contact } from "@/components/contact"

export default function Home() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:inline-flex focus:min-h-11 focus:items-center focus:rounded-lg focus:border focus:border-line focus:bg-surface focus:px-4 focus:text-sm focus:font-medium focus:text-ink"
      >
        Skip to main content
      </a>
      <SiteHeader />
      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        <Hero />
        <Projects />
        <About />
        <Skills />
        <Experience />
        <Education />
        <Recommendations />
        <OfficialProfiles />
        <Contact />
      </main>
      <SiteFooter />
    </>
  )
}
