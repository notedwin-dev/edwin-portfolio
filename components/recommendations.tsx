import Image from "next/image"

const RECOMMENDATIONS = [
  {
    name: "Mohamed Ashraf",
    title: "Senior Software Engineer",
    company: "CompAsia",
    date: "March 5, 2025",
    relationship:
      "Mohamed was senior to Edwin but didn't manage Edwin directly",
    linkedinUrl: "https://www.linkedin.com/in/mohamed-ashraf-2155831aa",
    profileImage: "/images/recommendations/mohamed-ashraf.jpg",
    content:
      "I had the pleasure of working alongside Edwin Ng in a professional capacity where I served as a senior colleague. Edwin consistently demonstrated exceptional intelligence and a remarkable ability to stay ahead of the curve with the latest technologies. His proactive approach to learning and applying cutting-edge solutions made him a valuable asset in our collaborative efforts. I highly recommend Edwin for any role that requires a forward-thinking and highly skilled professional.",
  },
  {
    name: "Alex Lolando",
    title: "Fiverr Client",
    company: "",
    date: "August 17, 2025",
    relationship: "Alex hired Edwin as a freelance developer on Fiverr",
    linkedinUrl: "https://www.linkedin.com/in/alexsl2174",
    profileImage: "/images/recommendations/alex-lolando.jpg",
    content:
      "I would really recommend hiring Edwin if you are in any need of a developer. Personally he has helped me with a discord bot since November 2024 and I have never seen a more dedicated developer. He is really great at what he does and quick to bug fix if need be. I am really satisfied to have found them and I couldn't recommend them enough!",
  },
]

export function Recommendations() {
  return (
    <section
      id="recommendations"
      aria-labelledby="recommendations-heading"
      className="border-b border-line"
    >
      <div className="site-container py-10 sm:py-14">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-3">
            <h2
              id="recommendations-heading"
              className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl"
            >
              Recommendations
            </h2>
          </div>

          <div className="grid min-w-0 grid-cols-1 gap-6 lg:col-span-9 lg:grid-cols-2 lg:gap-10">
            {RECOMMENDATIONS.map((recommendation) => (
              <article
                key={recommendation.name}
                className="flex min-w-0 flex-col border-t border-line pt-5"
              >
                <blockquote className="text-[15px] leading-relaxed text-ink/85">
                  <p>&ldquo;{recommendation.content}&rdquo;</p>
                </blockquote>

                <div className="mt-4 flex items-start gap-3">
                  <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-lg bg-surface ring-1 ring-line">
                    <Image
                      src={recommendation.profileImage}
                      alt=""
                      width={44}
                      height={44}
                      sizes="44px"
                      quality={85}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-[15px] font-semibold leading-snug text-ink">
                      {recommendation.name}
                    </h3>
                    <p className="text-sm leading-snug text-muted">
                      {recommendation.title}
                      {recommendation.company
                        ? ` at ${recommendation.company}`
                        : ""}
                    </p>
                    <p className="mt-1 text-[13px] leading-relaxed text-muted">
                      {recommendation.relationship} · {recommendation.date}
                    </p>
                    <a
                      href={recommendation.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex min-h-11 items-center rounded-lg text-sm font-medium text-ink underline decoration-ink/50 decoration-2 underline-offset-4 transition-colors hover:decoration-accent"
                    >
                      View LinkedIn profile
                      <span className="sr-only">
                        {" "}
                        for {recommendation.name} (opens in new tab)
                      </span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
