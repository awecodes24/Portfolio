export function EducationSection() {
  return (
    <section id="education" className="scroll-mt-24">
      <div className="sticky top-0 z-20 -mx-6 mb-4 bg-background/80 px-6 py-5 backdrop-blur lg:sr-only">
        <h2 className="text-sm font-bold uppercase tracking-widest text-foreground">
          Education
        </h2>
      </div>
      <article className="flex flex-col gap-4 rounded-lg p-4 transition-colors hover:bg-card sm:flex-row sm:gap-6">
        <div className="shrink-0 pt-1 text-xs font-medium uppercase tracking-wide text-muted-foreground sm:w-32">
          Final year
        </div>
        <div>
          <h3 className="font-medium leading-snug text-foreground">
            B.E. in Computer Engineering
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Studying computer engineering and applying coursework through
            hands-on projects in software development, AI, and data systems.
          </p>
        </div>
      </article>
    </section>
  )
}
