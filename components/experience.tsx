"use client"

import { useEffect, useRef, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, MapPin, Code, Zap } from "lucide-react"

export function Experience() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const experiences = [
    {
      title: "Backend Developer Intern",
      company: "Versa Asia Sdn. Bhd.",
      location: "Petaling Jaya, Malaysia",
      period: "Jan 2026 – Apr 2026",
      description:
        "Backend Developer Intern at Versa Asia, contributing across transaction monitoring, campaign tooling, backend reliability, and investment performance research in a fintech environment.",
      highlights: [
        "Enhanced an existing stuck-transaction detection system by analyzing transaction lifecycle flows and adding detection rules for previously unidentified scenarios requiring manual investigation",
        "Collaborated with the CTO and Marketing team to build a custom campaign submission platform using Next.js, implementing the frontend interface and integrating backend services for automated response collection",
        "Developed backend improvements, unit tests, and production-safe scripts while participating in code reviews and system improvement initiatives",
        "Researched and prototyped a Money-Weighted Rate of Return (MWRR) calculation engine, evaluating industry-standard numerical approaches and designing data structures for portfolio performance analysis across investment products",
        "Collaborated with engineering and operational stakeholders to analyze requirements, investigate system behavior, and deliver solutions through iterative development and feedback cycles",
      ],
      technologies: [
        "Next.js",
        "Backend Development",
        "Unit Testing",
      ],
    },
    {
      title: "Full Stack Developer",
      company: "SuDu AI (formerly A Serious Company)",
      location: "Kuala Lumpur, Malaysia",
      period: "Apr 2024 – Feb 2025",
      description:
        "Worked across part-time, internship, and full-time contract roles on SuDu.AI, an AI-powered ERP integrated with SQL Accounting Software. Contributed to the production-ready v1 release and led 1 of 3 development teams building SuDu.AI v2.",
      highlights: [
        "Led 1 of 3 development teams building SuDu.AI v2; established coding standards and mentored interns and junior developers",
        "Refactored 20 backend modules (175 files) from JavaScript to TypeScript using MVC architecture",
        "Implemented a caching system and optimised API calls, reducing page load time by 90% and speeding up a large API response from 3s to 225ms",
        "Collaborated with developers and QA to resolve 227 bugs before the SuDu.AI v1 release, and built the PWA version with the UI/UX designer and business analyst",
        "Developed Vue.js frontends (Bootstrap early on, Tailwind CSS later) and Node.js/Express.js backend services for core ERP modules",
      ],
      technologies: [
        "Vue.js",
        "Tailwind CSS",
        "JavaScript",
        "TypeScript",
        "Node.js",
        "Express.js",
        "Prisma ORM",
        "PostgreSQL",
        "Redis",
        "Docker",
        "AWS Lightsail",
        "AWS S3",
        "Git",
      ],
    },
    {
      title: "Community Hero (Volunteer)",
      company: "Autocode.com",
      location: "Remote",
      period: "Aug 2021 – 2024",
      description:
        "Selected as an Autocode Community Hero to help moderate Discord support channels and assist community members. Part of a staff-picked volunteer program for professionals passionate about helping others learn and grow in the developer community.",
      highlights: [
        "Helped community members of all skill levels with their Autocode projects and questions",
        "Answered coding questions and provided constructive feedback",
        "Contributed code snippets and open source 'App' repositories",
        "Reviewed community snippets and 'Apps' on behalf of Autocode staff",
        "Assisted with Discord channel moderation and community management",
        "Made the community a better place through mentorship and support",
      ],
      technologies: [
        "Node.js",
        "JavaScript",
        "Discord.js",
        "API Integrations",
        "Webhooks",
      ],
    },
  ];

  return (
    <section ref={sectionRef} id="experience" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-950/50">
      <div className="max-w-6xl mx-auto">
        <div
          className={`transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-16 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
            Work Experience
          </h2>

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <Card
                key={index}
                className="bg-gray-900/50 border-gray-800 hover:bg-gray-900/70 transition-all duration-300"
              >
                <CardContent className="p-8">
                  <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start mb-6">
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-2">{exp.title}</h3>
                      <p className="text-xl text-gray-300 mb-4">{exp.company}</p>
                    </div>
                    <div className="flex flex-col lg:items-end space-y-2">
                      <div className="flex items-center text-gray-400">
                        <Calendar className="h-4 w-4 mr-2" />
                        {exp.period}
                      </div>
                      <div className="flex items-center text-gray-400">
                        <MapPin className="h-4 w-4 mr-2" />
                        {exp.location}
                      </div>
                    </div>
                  </div>

                  <p className="text-gray-300 mb-6 leading-relaxed">{exp.description}</p>

                  <div className="mb-6">
                    <h4 className="text-lg font-semibold text-white mb-3 flex items-center">
                      <Zap className="h-5 w-5 mr-2" />
                      Key Highlights
                    </h4>
                    <ul className="space-y-2">
                      {exp.highlights.map((highlight, idx) => (
                        <li key={idx} className="text-gray-300 flex items-start">
                          <span className="text-gray-500 mr-3">•</span>
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-lg font-semibold text-white mb-3 flex items-center">
                      <Code className="h-5 w-5 mr-2" />
                      Technologies
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech, idx) => (
                        <Badge key={idx} variant="secondary" className="bg-gray-800 text-gray-300 hover:bg-gray-700">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
