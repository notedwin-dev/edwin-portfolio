import { Button } from "@/components/ui/button";
import { Calendar, Linkedin, Mail, Quote } from "lucide-react";
import Image from "next/image";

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
    highlights: [
      "Exceptional intelligence",
      "Stays ahead with latest technologies",
      "Proactive approach to learning",
      "Forward-thinking professional",
    ],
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
    highlights: [
      "Dedicated developer",
      "Quick bug fixes",
      "Great communication",
      "Highly recommended",
    ],
  },
];

export function Recommendations() {
  return (
    <section
      id="recommendations"
      aria-labelledby="recommendations-heading"
      className="bg-gray-950/50 px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <h2
          id="recommendations-heading"
          className="mb-16 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-center text-3xl font-bold text-transparent sm:text-4xl"
        >
          Recommendations
        </h2>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {RECOMMENDATIONS.map((recommendation) => (
            <article
              key={recommendation.name}
              className="flex h-full flex-col rounded-2xl border border-gray-800 bg-gray-900/50 p-6 sm:p-7"
            >
              <div className="mb-6 flex items-start justify-between gap-4">
                <div className="flex min-w-0 items-start gap-4">
                  <div className="relative mt-1 shrink-0">
                    <div className="h-14 w-14 overflow-hidden rounded-full border-2 border-gray-700 sm:h-16 sm:w-16">
                      <Image
                        src={recommendation.profileImage}
                        alt=""
                        width={64}
                        height={64}
                        className="h-full w-full object-cover"
                        quality={85}
                      />
                    </div>
                    <div className="absolute inset-0 -z-10 scale-110 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 opacity-20 blur-sm" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="mb-1 text-lg font-bold text-white sm:text-xl">
                      {recommendation.name}
                    </h3>
                    <p className="text-sm text-gray-300 sm:text-base">
                      {recommendation.title}
                      {recommendation.company &&
                        ` at ${recommendation.company}`}
                    </p>
                    <p className="mt-2 text-sm leading-snug text-gray-400">
                      {recommendation.relationship}
                    </p>
                    <p className="mt-2 flex items-center text-xs text-gray-400 sm:text-sm">
                      <Calendar
                        className="mr-2 h-4 w-4 shrink-0"
                        aria-hidden="true"
                      />
                      {recommendation.date}
                    </p>
                  </div>
                </div>
                <Quote
                  className="hidden h-8 w-8 shrink-0 text-gray-700 sm:block"
                  aria-hidden="true"
                />
              </div>

              <blockquote className="mb-6 flex-1 border-l-2 border-blue-500/70 pl-4 sm:pl-6">
                <p className="text-sm italic leading-relaxed text-gray-300 sm:text-base">
                  &ldquo;{recommendation.content}&rdquo;
                </p>
              </blockquote>

              <div className="mb-6">
                <h4 className="mb-3 text-xs font-semibold uppercase tracking-wide text-gray-400">
                  Key Highlights
                </h4>
                <ul className="flex flex-wrap gap-2">
                  {recommendation.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="rounded-full border border-gray-700 bg-gray-800 px-3 py-1 text-xs text-gray-300"
                    >
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-auto border-t border-gray-800 pt-5">
                <Button
                  asChild
                  variant="outline"
                  size="sm"
                  className="h-11 border-gray-600 bg-transparent text-white hover:border-blue-600 hover:bg-blue-600"
                >
                  <a
                    href={recommendation.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${recommendation.name}: View LinkedIn profile (opens in new tab)`}
                  >
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                    View LinkedIn profile
                  </a>
                </Button>
              </div>
            </article>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-12 text-center">
          <p className="mb-6 text-gray-400">
            Want to work with Edwin or provide a recommendation?
          </p>
          <Button
            asChild
            variant="outline"
            className="h-11 border-gray-600 bg-transparent text-white hover:bg-white hover:text-black"
          >
            <a href="#contact">
              <Mail className="h-4 w-4" aria-hidden="true" />
              Get In Touch
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
