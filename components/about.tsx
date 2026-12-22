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

const STORY_MILESTONES = [
  {
    phase: "2021",
    body: "My coding journey began in August 2021 when I discovered Discord bot development through Autocode.com. Helping community members with their coding problems became a big part of learning JavaScript along the way, and that curiosity quickly grew into a passion for full-stack development.",
  },
  {
    phase: "Growth",
    body: "Through self-learning and hands-on experience, I progressed from creating simple automation scripts to leading development teams and building complex ERP systems. Mentoring and supporting other developers taught me the importance of clean code, clear communication, and collaborative problem-solving.",
  },
  {
    phase: "Today",
    body: "Today, I specialize in building scalable web applications and automation tools, with a focus on performance optimization and user experience. I believe in continuous learning and sharing knowledge with the developer community.",
  },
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
            <p className="mt-6 max-w-[20ch] font-display text-[30px] font-normal leading-[1.12] tracking-[-0.02em] text-ink sm:text-[34px]">
              I&apos;m Edwin Ng, known online as NotEdwin.
            </p>
            <p className="mt-5 max-w-[42ch] text-[16px] leading-[1.7] text-muted">
              I&apos;m a self-taught full-stack developer based in Kuala Lumpur,
              Malaysia. I started with Discord bots and now build web apps and
              automation.
            </p>
          </div>

          <div className="min-w-0 lg:col-span-7">
            <h3 className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
              My story
            </h3>
            <dl className="mt-4 border-t border-line">
              {STORY_MILESTONES.map((milestone) => (
                <div
                  key={milestone.phase}
                  className="grid grid-cols-[4.5rem_minmax(0,1fr)] gap-x-4 border-b border-line py-5 sm:grid-cols-[6.5rem_minmax(0,1fr)] sm:gap-x-6"
                >
                  <dt className="pt-0.5 text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
                    {milestone.phase}
                  </dt>
                  <dd className="text-[16px] leading-[1.7] text-ink sm:text-[17px]">
                    {milestone.body}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div
          id="skills"
          className="mt-12 grid scroll-mt-24 grid-cols-1 gap-6 border-t border-line pt-8 lg:mt-14 lg:grid-cols-12 lg:gap-8"
        >
          <div className="min-w-0 lg:col-span-3">
            <h3 className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
              Toolkit
            </h3>
            <p className="mt-3 max-w-[32ch] text-[13px] leading-[1.7] text-muted">
              <span className="font-medium text-ink">
                Working with teams
              </span>
              <br />
              {PRACTICES.join(" · ")}
            </p>
          </div>
          <dl className="grid min-w-0 grid-cols-2 gap-x-4 gap-y-6 sm:gap-x-8 lg:col-span-9 lg:grid-cols-4">
            {SKILL_GROUPS.map((group) => (
              <div key={group.title} className="min-w-0">
                <dt className="text-[13px] font-medium text-ink">
                  {group.title}
                </dt>
                <dd className="mt-1.5 text-[13px] leading-[1.65] text-muted">
                  {group.items.join(" · ")}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
