import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { Badge } from "@/components/ui/badge"

interface Project {
  title: string
  description: string
  image: string
  url: string
  technologies: string[]
}

const projects: Project[] = [
  {
    title: "Nepali Document Q&A",
    description:
      "A retrieval-augmented question-answering app for Nepali PDF documents, with OCR ingestion, vector search, cited answers, and a FastAPI interface.",
    image: "/images/project-4.jpg",
    url: "https://github.com/awecodes24/nepali-doc-q-a",
    technologies: ["Python", "FastAPI", "PostgreSQL", "pgvector", "Tesseract OCR", "Docker"],
  },
  {
    title: "Algorithmic Influence Detection System",
    description:
      "A research system for detecting coordinated influence activity on Reddit by combining behavioral, content, and network evidence in an analyst dashboard.",
    image: "/images/project-1.jpg",
    url: "https://github.com/awecodes24/Algorithmic-Influence-Detection-System",
    technologies: ["Python", "scikit-learn", "HDBSCAN", "NetworkX", "Streamlit", "SQLite"],
  },
  {
    title: "VizoLearn",
    description:
      "An interactive AI learning prototype that detects objects through a camera, explains a selected object, and supports typed or spoken follow-up questions.",
    image: "/images/project-3.jpg",
    url: "https://github.com/awecodes24/Visual-Learn",
    technologies: ["Python", "Streamlit", "YOLO11n", "BLIP", "Qwen", "PyTorch"],
  },
  {
    title: "CareSight Hospital Analytics",
    description:
      "An end-to-end hospital analytics pipeline covering data ingestion, ETL, a local warehouse, scheduled jobs, monitoring, and HTML/CSV reports.",
    image: "/images/project-1.jpg",
    url: "https://github.com/awecodes24/caresight-hospital-analytics",
    technologies: ["Python", "Parquet", "SQLite", "APScheduler", "HTML Reports", "CSV"],
  },
]

function ProjectCard({ project }: { project: Project }) {
  return (
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative flex flex-col gap-4 rounded-lg p-4 transition-all duration-300 hover:bg-card lg:flex-row lg:gap-6 -mx-4"
      aria-label={project.title}
    >
      <div className="shrink-0 overflow-hidden rounded-md border border-border/50 lg:w-36 lg:h-24">
        <Image
          src={project.image}
          alt={`Screenshot of ${project.title}`}
          width={288}
          height={192}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-col gap-2">
        <h3 className="text-foreground font-medium leading-snug group-hover:text-accent transition-colors">
          <span className="inline-flex items-center gap-0.5">
            {project.title}
            <ArrowUpRight className="ml-0.5 inline-block h-4 w-4 shrink-0 translate-y-px transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          {project.description}
        </p>
        <ul className="mt-1 flex flex-wrap gap-2" aria-label="Technologies used">
          {project.technologies.map((tech) => (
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

export function ProjectsSection() {
  return (
    <section id="projects" className="scroll-mt-24">
      <div className="sticky top-0 z-20 -mx-6 mb-4 bg-background/80 px-6 py-5 backdrop-blur lg:sr-only">
        <h2 className="text-sm font-bold uppercase tracking-widest text-foreground">
          Projects
        </h2>
      </div>
      <div className="flex flex-col gap-2">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </section>
  )
}
