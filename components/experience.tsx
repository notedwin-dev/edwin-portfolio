const EXPERIENCES = [
  {
    title: "Backend Developer Intern",
    company: "Versa Asia Sdn. Bhd.",
    location: "Petaling Jaya, Malaysia",
    period: "Jan 2026 to Apr 2026",
    description:
      "Backend intern at Versa Asia. I worked on transaction monitoring, campaign tools, backend reliability and investment performance research.",
    highlights: [
      "I improved the stuck-transaction detection system by reviewing transaction flows and adding rules for new cases.",
      "I built a campaign submission site with Next.js, working with the CTO and marketing team on the screens and backend connections.",
      "I wrote backend fixes, unit tests and scripts that are safe to run in production. I also built a prototype that calculates the Money-Weighted Rate of Return (MWRR) for investment portfolios.",
    ],
    technologies: ["Next.js", "Backend development", "Unit testing"],
  },
  {
    title: "Full Stack Developer",
    company: "SuDu AI (formerly A Serious Company)",
    location: "Kuala Lumpur, Malaysia",
    period: "Apr 2024 to Feb 2025",
    description:
      "I did part-time, intern and full-time contract work on SuDu.AI, a business app that connects to SQL Accounting and uses AI. I helped ship version 1 and led one of three teams building version 2.",
    highlights: [
      "I led one of three teams building SuDu.AI v2, set up coding standards and mentored interns and junior developers.",
      "I converted 20 backend modules (175 files) from JavaScript to TypeScript using an MVC structure.",
      "I worked with developers and a QA tester to fix 202 reported issues before version 1 shipped.",
      "I added caching and improved how the API loads data. That cut page load time by 90% and reduced a large API response from 3s to 225ms.",
    ],
    technologies: [
      "Vue.js",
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
    period: "Aug 2021 to 2024",
    description:
      "I was picked for Autocode's volunteer program, where I helped moderate their Discord support channels and answer community questions.",
    highlights: [
      "I helped community members of all skill levels with Autocode projects and coding questions.",
      "I shared code snippets and open-source example apps, reviewed community submissions for staff and helped moderate Discord channels.",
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

const EDUCATION = [
  {
    degree: "Bachelor's Degree",
    field: "Computer Software Engineering",
    institution:
      "Asia Pacific University of Technology and Innovation (APU / APIIT)",
    period: "Feb 2025 to 2027",
    status: "In progress",
    grade: null,
    activities: [
      "Google Developer Group on Campus (GDGoC) APU",
      "APU Blockchain and Cryptocurrency Club (APUBCC)",
    ],
  },
  {
    degree: "Diploma",
    field:
      "Information, Communication and Technology (Computer Software Engineering)",
    institution:
      "Asia Pacific University of Technology and Innovation (APU / APIIT)",
    period: "Jul 2022 to Jul 2024",
    status: "Completed",
    grade: "CGPA 2.98",
    activities: ["APU Google Developers Club (GDC)", "APU Music Club"],
  },
]

const ACADEMIC_FOCUS = [
  "Software engineering",
  "Computer science",
  "Information technology",
  "Developer communities",
  "Blockchain technology",
  "Music & arts",
]

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="scroll-mt-24 border-b border-line bg-canvas"
    >
      <div className="site-container py-20 sm:py-24 lg:py-28">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="min-w-0 lg:col-span-4">
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
              03 / Experience
            </p>
            <h2
              id="experience-heading"
              className="mt-4 text-[clamp(2.5rem,4.6vw,3.75rem)] font-semibold leading-[0.98] tracking-[-0.03em] text-ink"
            >
              Experience
            </h2>
          </div>

          <div className="min-w-0 lg:col-span-8">
            <div className="divide-y divide-line border-t border-line">
              {EXPERIENCES.map((experience) => (
                <article
                  key={experience.company}
                  className="grid grid-cols-1 gap-4 py-8 sm:grid-cols-12 sm:gap-6"
                >
                  <div className="min-w-0 sm:col-span-4">
                    <p className="font-display text-[22px] leading-[1.1] tracking-[-0.02em] text-ink sm:text-[24px]">
                      {experience.period}
                    </p>
                    <p className="mt-2 text-[13px] leading-relaxed text-muted">
                      {experience.location}
                    </p>
                  </div>

                  <div className="min-w-0 sm:col-span-8">
                    <h3 className="text-[20px] font-medium leading-snug tracking-[-0.01em] text-ink sm:text-[22px]">
                      {experience.title}
                    </h3>
                    <p className="mt-1 text-[15px] font-medium text-ink/75">
                      {experience.company}
                    </p>
                    <p className="mt-2.5 text-[15px] leading-relaxed text-muted">
                      {experience.description}
                    </p>
                    <ul className="mt-3.5 space-y-2">
                      {experience.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex gap-2.5 text-[15px] leading-relaxed text-muted"
                        >
                          <span
                            className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-muted/60"
                            aria-hidden="true"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-3 text-[13px] leading-relaxed text-muted">
                      <span className="font-medium text-ink/70">Tech</span> ·{" "}
                      {experience.technologies.join(" · ")}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            <div
              id="education"
              className="mt-2 scroll-mt-24 border-t border-line pt-8"
            >
              <h3 className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
                Education
              </h3>
              <div className="mt-4 divide-y divide-line">
                {EDUCATION.map((item) => (
                  <article
                    key={item.degree}
                    className="grid grid-cols-1 gap-3 py-5 sm:grid-cols-12 sm:gap-6"
                  >
                    <div className="min-w-0 sm:col-span-4">
                      <p className="text-[14px] font-medium text-ink">
                        {item.period}
                      </p>
                      <p className="mt-1 text-[13px] leading-relaxed text-muted">
                        {item.status}
                        {item.grade ? ` · ${item.grade}` : ""}
                      </p>
                    </div>
                    <div className="min-w-0 sm:col-span-8">
                      <h4 className="text-[16px] font-medium leading-snug text-ink">
                        {item.degree} in {item.field}
                      </h4>
                      <p className="mt-1 text-[14px] leading-relaxed text-muted">
                        {item.institution}
                      </p>
                      <p className="mt-2 text-[13px] leading-relaxed text-muted">
                        <span className="font-medium text-ink/70">
                          Activities
                        </span>{" "}
                        · {item.activities.join(" · ")}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
              <p className="mt-2 text-[13px] leading-relaxed text-muted">
                <span className="font-medium text-ink/70">
                  Academic focus
                </span>{" "}
                · {ACADEMIC_FOCUS.join(" · ")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
