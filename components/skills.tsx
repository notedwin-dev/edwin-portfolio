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
      "Process automation",
    ],
  },
]

const PRACTICES = [
  "Team leadership",
  "Code review",
  "Mentoring",
  "API design",
  "Performance optimisation",
  "Technical writing",
]

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-line"
    >
      <div className="site-container py-10 sm:py-14">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-3">
            <h2
              id="skills-heading"
              className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl"
            >
              Skills
            </h2>
          </div>

          <div className="min-w-0 lg:col-span-9">
            <dl className="grid grid-cols-1 border-t border-line sm:grid-cols-2 sm:gap-x-8">
              {SKILL_GROUPS.map((group) => (
                <div
                  key={group.title}
                  className="flex flex-col gap-1 border-b border-line py-3 sm:flex-row sm:gap-4"
                >
                  <dt className="w-36 shrink-0 text-sm font-medium text-ink">
                    {group.title}
                  </dt>
                  <dd className="text-sm leading-relaxed text-muted">
                    {group.items.join(" · ")}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              <span className="font-medium text-ink">
                Working with teams:
              </span>{" "}
              {PRACTICES.join(" · ")}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
