import { Hero } from "@/components/hero"
import { Experience } from "@/components/experience"
import { Projects } from "@/components/projects"
import { Contact } from "@/components/contact"
import { About } from "@/components/about"
import { OfficialProfiles } from "@/components/official-profiles"
import { Skills } from "@/components/skills"
import { Education } from "@/components/education"
import { Recommendations } from "@/components/recommendations"
import { Footer } from "@/components/footer"
import { HomeShell } from "@/components/home-shell"

export default function Home() {
  return (
    <HomeShell footer={<Footer />}>
      <Hero />
      <About />
      <OfficialProfiles />
      <Skills />
      <Experience />
      <Recommendations />
      <Education />
      <Projects />
      <Contact />
    </HomeShell>
  )
}
