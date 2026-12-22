const EXPERIENCES = [
  {
    title: "Backend Developer Intern",
    company: "Versa Asia Sdn. Bhd.",
    location: "Petaling Jaya, Malaysia",
    period: "Jan 2026 – Apr 2026",
    description:
      "Backend Developer Intern at Versa Asia, contributing across transaction monitoring, campaign tooling, backend reliability, and investment performance research in a fintech environment.",
    highlights: [
      "Enhanced an existing stuck-transaction detection system by analysing transaction lifecycle flows and adding rules for previously unidentified scenarios.",
      "Built a custom campaign submission platform with Next.js alongside the CTO and Marketing team, including the frontend interface and backend service integrations.",
      "Developed backend improvements, unit tests, and production-safe scripts while participating in code reviews.",
      "Researched and prototyped a Money-Weighted Rate of Return (MWRR) calculation engine for portfolio performance analysis.",
    ],
    technologies: ["Next.js", "Backend development", "Unit testing"],
  },
  {
    title: "Full Stack Developer",
    company: "SuDu AI (formerly A Serious Company)",
    location: "Kuala Lumpur, Malaysia",
    period: "Apr 2024 – Feb 2025",
    description:
      "Worked across part-time, internship, and full-time contract roles on SuDu.AI, an AI-powered ERP integrated with SQL Accounting Software. Contributed to the production-ready v1 release and led 1 of 3 development teams building SuDu.AI v2.",
    highlights: [
      "Led 1 of 3 development teams building SuDu.AI v2; established coding standards and mentored interns and junior developers.",
      "Refactored 20 backend modules (175 files) from JavaScript to TypeScript using MVC architecture.",
      "Implemented caching and API optimisation, reducing page load time by 90% and a large API response from 3s to 225ms.",
      "Worked with developers and QA to resolve 227 bugs before the SuDu.AI v1 release, and built the PWA version with the UI/UX designer and business analyst.",
      "Developed Vue.js frontends and Node.js/Express.js backend services for core ERP modules.",
    ],
    technologies: [
      "Vue.js",
      "Tailwind CSS",
      "TypeScript",
      "Node.js",
      "Express.js",
      "Prisma ORM",
      "PostgreSQL",
      "Redis",
      "Docker",
      "AWS",
    ],
  },
  {
    title: "Community Hero (Volunteer)",
    company: "Autocode.com",
    location: "Remote",
    period: "Aug 2021 – 2024",
    description:
      "Selected for Autocode's staff-picked volunteer program to help moderate Discord support channels and assist community members.",
    highlights: [
      "Helped community members of all skill levels with Autocode projects and coding questions.",
      "Contributed code snippets and open-source “App” repositories; reviewed community snippets and Apps on behalf of Autocode staff.",
      "Assisted with Discord channel moderation and community management.",
    ],
    technologies: [
      "Node.js",
      "JavaScript",
      "Discord.js",
      "API integrations",
      "Webhooks",
    ],
  },
]

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-b border-line"
    >
      <div className="site-container py-12 sm:py-16">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-3">
            <h2
              id="experience-heading"
              className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl"
            >
              Experience
            </h2>
          </div>

          <div className="min-w-0 lg:col-span-9">
            <div className="divide-y divide-line border-t border-line">
              {EXPERIENCES.map((experience) => (
                <article
                  key={experience.company}
                  className="grid grid-cols-1 gap-3 py-5 first:pt-4 lg:grid-cols-12 lg:gap-6"
                >
                  <div className="text-sm leading-relaxed text-muted lg:col-span-3">
                    <p className="font-medium text-ink">{experience.period}</p>
                    <p>{experience.location}</p>
                  </div>

                  <div className="min-w-0 lg:col-span-9">
                    <h3 className="text-lg font-semibold leading-snug tracking-tight text-ink sm:text-xl">
                      {experience.title}
                    </h3>
                    <p className="mt-0.5 text-[15px] font-medium text-ink/80">
                      {experience.company}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted sm:text-[15px]">
                      {experience.description}
                    </p>
                    <ul className="mt-2 space-y-1">
                      {experience.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex gap-2.5 text-sm leading-relaxed text-muted sm:text-[15px]"
                        >
                          <span
                            className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-muted/60"
                            aria-hidden="true"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-2 text-[13px] leading-relaxed text-muted">
                      <span className="font-medium text-ink">Tech</span> ·{" "}
                      {experience.technologies.join(" · ")}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
