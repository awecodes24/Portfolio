export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-24">
      <div className="sticky top-0 z-20 -mx-6 mb-4 bg-background/80 px-6 py-5 backdrop-blur lg:sr-only">
        <h2 className="text-sm font-bold uppercase tracking-widest text-foreground">
          About
        </h2>
      </div>
      <div className="flex max-w-2xl flex-col gap-4 leading-relaxed text-muted-foreground">
        <p>
          I&apos;m Abhinash, a final-year Computer Engineering student. I learn
          by building software across web development, applied AI, and data.
          My projects range from a Nepali document Q&amp;A system to data
          analysis and full-stack applications.
        </p>
        <p>
          I enjoy understanding how a product works end to end: the interface,
          the API, and the data behind it. I&apos;m especially interested in
          building useful tools and learning the systems that make them
          reliable.
        </p>
      </div>
    </section>
  )
}
