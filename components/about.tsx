const SKILL_GROUPS = [
  {
    title: "Backend",
    items: ["Node.js", "TypeScript", "Express.js", "JavaScript", "REST APIs"],
  },
  {
    title: "Frontend",
    items: ["Next.js", "Vue.js", "React", "HTML/CSS", "Tailwind CSS"],
  },
  {
    title: "Data & tools",
    items: ["PostgreSQL", "Prisma ORM", "Redis", "Git", "CI/CD"],
  },
  {
    title: "Automation & bots",
    items: [
      "Discord.js",
      "API integration",
      "Webhooks",
      "AI integration",
      "Workflow automation",
    ],
  },
]

const PRACTICES = [
  "Team leadership",
  "Code review",
  "Mentoring",
  "API design",
  "Performance tuning",
  "Technical writing",
]

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-24 border-b border-line bg-canvas"
    >
      <div className="site-container py-20 sm:py-24 lg:py-28">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="min-w-0 lg:col-span-5">
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
              02 / About
            </p>
            <h2
              id="about-heading"
              className="mt-4 text-[clamp(2.5rem,4.6vw,3.75rem)] font-semibold leading-[0.98] tracking-[-0.03em] text-ink"
            >
              About
            </h2>
            <p className="mt-6 max-w-[22ch] text-[24px] font-medium leading-[1.25] tracking-[-0.01em] text-ink sm:text-[28px]">
              I started with Discord bots in 2021. Now I build web apps and
              tools that people use every day.
            </p>
            <div className="mt-5 max-w-[46ch] space-y-4 text-[16px] leading-relaxed text-muted">
              <p>
                I&apos;m Edwin Ng, known online as NotEdwin. One bot turned
                into more bots, then web apps, internal tools and accounting
                systems for companies.
              </p>
              <p>
                I care about apps that load fast, are easy to look after and
                make sense to the next person who reads the code.
              </p>
            </div>
          </div>

          <div id="skills" className="min-w-0 scroll-mt-24 lg:col-span-7">
            <h3 className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
              Toolkit
            </h3>
            <dl className="mt-4 grid grid-cols-1 border-t border-line sm:grid-cols-2 sm:gap-x-8">
              {SKILL_GROUPS.map((group) => (
                <div
                  key={group.title}
                  className="border-b border-line py-4"
                >
                  <dt className="text-[14px] font-medium text-ink">
                    {group.title}
                  </dt>
                  <dd className="mt-1.5 text-[14px] leading-relaxed text-muted">
                    {group.items.join(" · ")}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-[13px] leading-relaxed text-muted">
              <span className="font-medium text-ink">
                Working with teams
              </span>{" "}
              · {PRACTICES.join(" · ")}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
