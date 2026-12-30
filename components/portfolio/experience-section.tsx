import { ArrowUpRight } from "lucide-react"
import { Badge } from "@/components/ui/badge"

interface ExperienceItem {
  period: string
  title: string
  company: string
  url: string
  description: string
  technologies: string[]
}

const experiences: ExperienceItem[] = [
  {
    period: "2022 — Present",
    title: "B.E. Computer Engineering Student",
    company: "Institute of Engineering (IOE)",  // update with your actual college
    url: "https://github.com/awecodes24",
    description:
      "Pursuing a Bachelor's in Computer Engineering with coursework spanning web development, data science, and software engineering. Actively building full-stack projects and data analysis notebooks alongside academic studies.",
    technologies: ["Python", "JavaScript", "HTML", "CSS", "Django", "Data Structures"],
  },
  {
    period: "2025 — Present",
    title: "Full Stack Developer (Self-Directed)",
    company: "Personal Projects",
    url: "https://github.com/awecodes24/inkWell",
    description:
      "Designed and shipped InkWell, a full-featured blogging platform with role-based authentication, an admin dashboard, rich post editor, and Vercel deployment. Built with modern React ecosystem tools from scratch.",
    technologies: ["React 19", "Vite", "Tailwind CSS v4", "React Router v7", "Axios"],
  },
  {
    period: "2025",
    title: "Data Analyst (Academic Project)",
    company: "Personal Projects",
    url: "https://github.com/awecodes24/happiness-eda",
    description:
      "Conducted exploratory data analysis on the UN World Happiness Report (147 countries, 2025), identifying social support as the strongest predictor of national happiness (r = 0.812) and benchmarking Nepal at rank #99.",
    technologies: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn", "Jupyter Notebook"],
  },
]

function ExperienceCard({ experience }: { experience: ExperienceItem }) {
  return (
    <a
      href={experience.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative flex flex-col gap-4 rounded-lg p-4 transition-all duration-300 hover:bg-card lg:flex-row lg:gap-6 -mx-4"
      aria-label={`${experience.title} at ${experience.company}`}
    >
      <div className="shrink-0 pt-1 text-xs font-medium uppercase tracking-wide text-muted-foreground lg:w-32">
        {experience.period}
      </div>
      <div className="flex flex-col gap-2">
        <h3 className="text-foreground font-medium leading-snug group-hover:text-accent transition-colors">
          {experience.title} {"  "}
          <span className="inline-flex items-center gap-0.5">
            {"  "}{experience.company}
            <ArrowUpRight className="ml-0.5 inline-block h-4 w-4 shrink-0 translate-y-px transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          {experience.description}
        </p>
        <ul className="mt-1 flex flex-wrap gap-2" aria-label="Technologies used">
          {experience.technologies.map((tech) => (
            <li key={tech}>
              <Badge
                variant="secondary"
                className="rounded-full bg-accent/10 text-accent px-3 py-0.5 text-xs font-medium"
              >
                {tech}
              </Badge>
            </li>
          ))}
        </ul>
      </div>
    </a>
  )
}

export function ExperienceSection() {
  return (
    <section id="experience" className="scroll-mt-24">
      <div className="sticky top-0 z-20 -mx-6 mb-4 bg-background/80 px-6 py-5 backdrop-blur lg:sr-only">
        <h2 className="text-sm font-bold uppercase tracking-widest text-foreground">
          Experience
        </h2>
      </div>
      <div className="flex flex-col gap-2">
        {experiences.map((experience) => (
          <ExperienceCard key={experience.title} experience={experience} />
        ))}
      </div>
      <div className="mt-8">
        <a
          href="/resume.pdf"
          className="group inline-flex items-center gap-1 text-sm font-medium text-foreground transition-colors hover:text-accent"
        >
          View Full Resume
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      </div>
    </section>
  )
}
