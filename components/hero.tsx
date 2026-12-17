import { Github, Linkedin, Mail, ArrowDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { getProfile } from "@/lib/site"
import Image from "next/image"

export function Hero() {
  const github = getProfile("github")
  const linkedin = getProfile("linkedin")

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="flex min-h-screen items-center justify-center px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-4xl text-center">
        {/* Profile Photo */}
        <div className="mb-8 flex justify-center">
          <div className="relative">
            <div className="h-32 w-32 overflow-hidden rounded-full border-4 border-gray-700 shadow-2xl sm:h-40 sm:w-40 lg:h-48 lg:w-48">
              <Image
                src="/images/profile.jpg"
                alt="Edwin Ng (NotEdwin), Full-Stack Web Developer"
                width={192}
                height={192}
                className="h-full w-full object-cover"
                priority={true}
                quality={80}
                sizes="(max-width: 640px) 128px, (max-width: 768px) 160px, 192px"
              />
            </div>
            {/* Gradient Ring */}
            <div className="absolute inset-0 -z-10 scale-110 rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 opacity-20 blur-sm" />
          </div>
        </div>

        {/* Text content */}
        <div>
          <h1
            id="hero-heading"
            className="mb-6 bg-gradient-to-r from-white to-gray-400 bg-clip-text pb-2 text-4xl font-bold text-transparent sm:text-6xl lg:text-7xl"
          >
            Edwin Ng
          </h1>
          <p className="mb-8 text-xl font-light text-gray-300 sm:text-2xl lg:text-3xl">
            Full-Stack Web Developer
          </p>
          <p className="mx-auto mb-12 max-w-2xl text-lg leading-relaxed text-gray-400">
            Known online as <span className="text-gray-200">NotEdwin</span>,
            building modern web applications with clean code and thoughtful
            design
          </p>
        </div>

        {/* Buttons */}
        <div>
          <div className="mb-12 flex justify-center gap-4 sm:gap-6">
            <Button
              asChild
              variant="ghost"
              size="icon"
              className="h-11 w-11 hover:bg-blue-500/20 hover:text-blue-400"
            >
              <a
                href={github.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${github.label} profile for Edwin Ng (opens in new tab)`}
              >
                <Github
                  className="!h-6 !w-6"
                  aria-hidden="true"
                  focusable="false"
                />
              </a>
            </Button>
            <Button
              asChild
              variant="ghost"
              size="icon"
              className="h-11 w-11 hover:bg-blue-500/20 hover:text-blue-400"
            >
              <a
                href={linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${linkedin.label} profile for Edwin Ng (opens in new tab)`}
              >
                <Linkedin
                  className="!h-6 !w-6"
                  aria-hidden="true"
                  focusable="false"
                />
              </a>
            </Button>
            <Button
              asChild
              variant="ghost"
              size="icon"
              className="h-11 w-11 hover:bg-blue-500/20 hover:text-blue-400"
            >
              <a href="#contact" aria-label="Jump to the contact section">
                <Mail
                  className="!h-6 !w-6"
                  aria-hidden="true"
                  focusable="false"
                />
              </a>
            </Button>
          </div>

          <Button
            asChild
            variant="outline"
            className="h-11 border-gray-600 bg-transparent text-white hover:bg-white hover:text-black"
          >
            <a href="#projects">
              View My Work
              <ArrowDown className="ml-2 h-4 w-4" aria-hidden="true" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
