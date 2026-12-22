const PRINCIPLES = [
  {
    title: "Learn by building",
    body: "Started with Discord bots in August 2021 through Autocode; curiosity grew into full-stack work across automation, APIs and production web apps.",
  },
  {
    title: "Own the outcome",
    body: "Led a development team on SuDu.AI v2, mentored interns and junior developers, and worked closely with QA, design and business stakeholders.",
  },
  {
    title: "Make it faster",
    body: "Caching, query optimisation and careful API design are part of the work, not an afterthought.",
  },
  {
    title: "Share what helps",
    body: "As a Community Hero at Autocode, reviewed community code, answered questions and helped developers at every level.",
  },
]

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-line"
    >
      <div className="site-container py-12 sm:py-16">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-3">
            <h2
              id="about-heading"
              className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl"
            >
              About
            </h2>
          </div>

          <div className="min-w-0 lg:col-span-9">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-8">
              <div className="space-y-4 text-[17px] leading-relaxed text-muted lg:col-span-7">
                <p className="text-ink">
                  I&apos;m Edwin Ng, known online as NotEdwin. I started coding
                  in August 2021 with Discord bots on Autocode, and that
                  curiosity grew into full-stack development — from small
                  automation scripts to production ERP systems.
                </p>
                <p>
                  I like concrete problems and measurable outcomes: pages that
                  load faster, systems that are easier to maintain, and teams
                  that can pick up the code without guesswork. Today I build
                  with TypeScript, Next.js, Node.js and Vue.js.
                </p>
              </div>

              <ul className="divide-y divide-line border-t border-line lg:col-span-5">
                {PRINCIPLES.map((principle) => (
                  <li key={principle.title} className="py-3">
                    <h3 className="text-[15px] font-semibold text-ink">
                      {principle.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">
                      {principle.body}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
