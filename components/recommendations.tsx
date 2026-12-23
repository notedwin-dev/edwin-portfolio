import {
  RecommendationsCarousel,
  type Recommendation,
} from "@/components/recommendations-carousel"

const RECOMMENDATIONS: Recommendation[] = [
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

        <RecommendationsCarousel
          recommendations={RECOMMENDATIONS}
          labelledBy="recommendations-heading"
        />
      </div>
    </section>
  )
}
