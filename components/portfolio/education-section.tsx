const education = [
  {
    period: "Final year",
    qualification: "Bachelor of Engineering in Computer Engineering",
    institution: "Institute of Engineering (IOE), Purwanchal Campus",
    details: "Currently pursuing · Dharan, Nepal",
  },
  {
    period: "2023",
    qualification: "Higher Secondary Education (Grade XII), Science",
    institution: "Xavier International Secondary School",
    details: "National Examinations Board · Kathmandu, Nepal",
  },
]

export function EducationSection() {
  return (
    <section id="education" className="scroll-mt-24">
      <div className="sticky top-0 z-20 -mx-6 mb-4 bg-background/80 px-6 py-5 backdrop-blur lg:sr-only">
        <h2 className="text-sm font-bold uppercase tracking-widest text-foreground">
          Education
        </h2>
      </div>
      <div className="flex flex-col gap-2">
        {education.map((item) => (
          <article
            key={item.qualification}
            className="flex flex-col gap-4 rounded-lg p-4 transition-colors hover:bg-card sm:flex-row sm:gap-6"
          >
            <div className="shrink-0 pt-1 text-xs font-medium uppercase tracking-wide text-muted-foreground sm:w-32">
              {item.period}
            </div>
            <div>
              <h3 className="font-medium leading-snug text-foreground">
                {item.qualification}
              </h3>
              <p className="mt-1 text-sm text-foreground/80">
                {item.institution}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                {item.details}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
