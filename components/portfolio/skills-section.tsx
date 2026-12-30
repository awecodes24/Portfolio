import { Badge } from "@/components/ui/badge"

const skillGroups = [
  {
    label: "Languages",
    skills: ["C", "C++", "Python", "JavaScript", "TypeScript", "SQL", "HTML", "CSS"],
  },
  {
    label: "Web development",
    skills: [
      "React",
      "Next.js",
      "Vite",
      "Tailwind CSS",
      "React Router",
      "Axios",
      "FastAPI",
      "Django",
      "Streamlit",
    ],
  },
  {
    label: "Data & AI",
    skills: [
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Seaborn",
      "scikit-learn",
      "HDBSCAN",
      "NetworkX",
      "YOLO",
      "BLIP",
      "Qwen",
      "PyTorch",
      "Tesseract OCR",
    ],
  },
  {
    label: "Databases & tools",
    skills: [
      "PostgreSQL",
      "pgvector",
      "SQLite",
      "MySQL",
      "Parquet",
      "APScheduler",
      "Docker",
      "Git",
      "Jupyter",
    ],
  },
]

export function SkillsSection() {
  return (
    <section id="skills" className="scroll-mt-24">
      <div className="sticky top-0 z-20 -mx-6 mb-4 bg-background/80 px-6 py-5 backdrop-blur lg:sr-only">
        <h2 className="text-sm font-bold uppercase tracking-widest text-foreground">
          Skills
        </h2>
      </div>
      <div className="flex flex-col gap-5">
        {skillGroups.map((group) => (
          <div key={group.label}>
            <h3 className="mb-2 text-sm font-medium text-foreground">
              {group.label}
            </h3>
            <ul className="flex flex-wrap gap-2" aria-label={group.label}>
              {group.skills.map((skill) => (
                <li key={skill}>
                  <Badge
                    variant="secondary"
                    className="rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent"
                  >
                    {skill}
                  </Badge>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
