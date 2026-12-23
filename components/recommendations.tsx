import Image from "next/image"
import { ArrowUpRight } from "lucide-react"

const RECOMMENDATIONS = [
  {
    name: "Mohamed Ashraf",
    title: "Technical Lead Manager",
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
    name: "Alex Lalonde",
    title: "Fiverr Client",
    company: "",
    date: "August 17, 2025",
    relationship: "Alex hired Edwin as a freelance developer on Fiverr",
    linkedinUrl: "https://www.linkedin.com/in/alexsl2174",
    profileImage: "/images/recommendations/alex-lalonde.jpg",
    content:
      "I would really recommend hiring Edwin if you are in any need of a developer. Personally he has helped me with a discord bot since November 2024 and I have never seen a more dedicated developer. He is really great at what he does and quick to bug fix if need be. I am really satisfied to have found them and I couldn't recommend them enough!",
  },
  {
    name: "Harmony Nizam",
    title: "Former QA Tester",
    company: "SuDu.AI",
    date: "November 16, 2025",
    relationship:
      "Harmony worked with Edwin on different teams at SuDu.AI",
    linkedinUrl: "https://www.linkedin.com/in/harmony-nizam-1786652a8",
    profileImage: "/images/recommendations/harmony-nizam.jpg",
    content:
      "I've had the pleasure to work with Mr. Edwin for a little over a year and he has brought a lot to the table from his skills and knowledge as a developer. Not only that he is a great leader and I've witness as he shared his knowledge and findings with his team and lead them to achieve their goals. On a personal level, Mr. Edwin is an honest person and fun to talk to especially when the topic on hand is tech related haha. I do hope we cross paths again in the future and I look forward to see your upcoming projects.",
  },
]

export function Recommendations() {
  return (
    <section
      id="recommendations"
      aria-labelledby="recommendations-heading"
      className="bg-stone"
    >
      <div className="site-container py-20 sm:py-24 lg:py-28">
        <div className="min-w-0">
          <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
            04 / Recommendations
          </p>
          <h2
            id="recommendations-heading"
            className="mt-4 text-[clamp(1.75rem,9vw,3.75rem)] font-semibold leading-[0.98] tracking-[-0.03em] text-ink"
          >
            Recommendations
          </h2>
        </div>

        <div className="mt-8 grid min-w-0 grid-cols-1 gap-10 md:grid-cols-2 md:grid-rows-[auto_auto] md:gap-x-10 md:gap-y-0 lg:mt-10">
          {RECOMMENDATIONS.map((recommendation) => (
            <article
              key={recommendation.name}
              className="flex min-w-0 flex-col border-t border-ink/15 pt-6 md:row-span-2 md:grid md:grid-rows-subgrid"
            >
              <blockquote className="text-[18px] leading-[1.55] text-ink/90 lg:text-[19px]">
                <p>&ldquo;{recommendation.content}&rdquo;</p>
              </blockquote>

              <div className="mt-6 flex items-start gap-3">
                <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-control bg-surface ring-1 ring-ink/10">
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
                  <h3 className="text-[15px] font-medium leading-snug text-ink">
                    {recommendation.name}
                  </h3>
                  <p className="text-[13px] leading-snug text-muted">
                    {recommendation.title}
                    {recommendation.company
                      ? ` at ${recommendation.company}`
                      : ""}
                  </p>
                  <p className="mt-1 text-[12px] leading-relaxed text-muted">
                    {recommendation.relationship} · {recommendation.date}
                  </p>
                  <a
                    href={recommendation.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group mt-1 inline-flex min-h-11 items-center gap-1 rounded-control text-[13px] font-medium text-ink transition-colors hover:text-accent"
                  >
                    View LinkedIn profile
                    <ArrowUpRight
                      className="h-3.5 w-3.5 shrink-0 transition-transform motion-safe:group-hover:translate-x-[3px]"
                      aria-hidden="true"
                    />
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
    </section>
  )
}
