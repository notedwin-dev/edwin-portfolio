const EDUCATION = [
  {
    degree: "Bachelor's Degree",
    field: "Computer Software Engineering",
    institution:
      "Asia Pacific University of Technology and Innovation (APU / APIIT)",
    period: "Feb 2025 – 2027",
    status: "In progress",
    grade: null,
    activities: [
      "Google Developer Group on Campus (GDGoC) APU",
      "APU Blockchain and Cryptocurrency Club (APUBCC)",
    ],
  },
  {
    degree: "Diploma",
    field: "Information, Communication and Technology – Computer Software Engineering",
    institution:
      "Asia Pacific University of Technology and Innovation (APU / APIIT)",
    period: "Jul 2022 – Jul 2024",
    status: "Completed",
    grade: "CGPA 2.98",
    activities: [
      "APU Google Developers Club (GDC)",
      "APU Music Club",
    ],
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

export function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="border-b border-line"
    >
      <div className="site-container py-10 sm:py-14">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-3">
            <h2
              id="education-heading"
              className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl"
            >
              Education
            </h2>
          </div>

          <div className="min-w-0 lg:col-span-9">
            <div className="divide-y divide-line border-t border-line">
              {EDUCATION.map((item) => (
                <article
                  key={item.degree}
                  className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-12 sm:gap-6"
                >
                  <p className="text-sm leading-relaxed text-muted sm:col-span-3">
                    <span className="block font-medium text-ink">
                      {item.period}
                    </span>
                    <span>
                      {item.status}
                      {item.grade ? ` · ${item.grade}` : ""}
                    </span>
                  </p>
                  <div className="min-w-0 sm:col-span-9">
                    <h3 className="text-lg font-semibold leading-snug tracking-tight text-ink">
                      {item.degree} — {item.field}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">
                      {item.institution}
                    </p>
                    <p className="mt-2 text-[13px] leading-relaxed text-muted">
                      <span className="font-medium text-ink">Activities</span> ·{" "}
                      {item.activities.join(" · ")}
                    </p>
                  </div>
                </article>
              ))}
            </div>
            <p className="mt-4 text-[13px] leading-relaxed text-muted">
              <span className="font-medium text-ink">Academic focus</span> ·{" "}
              {ACADEMIC_FOCUS.join(" · ")}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
