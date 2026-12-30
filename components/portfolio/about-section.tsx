export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-24">
      <div className="sticky top-0 z-20 -mx-6 mb-4 bg-background/80 px-6 py-5 backdrop-blur lg:sr-only">
        <h2 className="text-sm font-bold uppercase tracking-widest text-foreground">
          About
        </h2>
      </div>
      <div className="flex flex-col gap-4 text-muted-foreground leading-relaxed">
        <p>
          I'm Abhinash — a Computer Engineering undergrad who builds things to
          understand them. From shipping a full-stack{" "}
          <span className="text-foreground font-medium">blogging platform</span>{" "}
          to analyzing the{" "}
          <span className="text-foreground font-medium">
            UN Happiness Report
          </span>
          , I learn by doing.
        </p>

        <p>
          I gravitate toward the intersection of{" "}
          <span className="text-foreground font-medium">web development</span>{" "}
          and <span className="text-foreground font-medium">data</span> —
          building interfaces that feel good and systems that make sense under
          the hood. Currently deepening my foundations in Python, backend
          architecture, and data engineering.
        </p>

        <p>
          When I'm not coding, I'm breaking down something complex until it
          clicks from first principles.
        </p>
      </div>
    </section>
  );
}
