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
          I&apos;m Abhinash, a Computer Engineering student interested in
          building software that solves practical problems. My technical
          interests span software engineering, backend development, artificial
          intelligence, data systems, cybersecurity, and distributed
          computing. I enjoy exploring not only how applications work but also
          the underlying architectures, algorithms, and engineering principles
          that make them reliable and efficient.
        </p>
        <p>
          I learn primarily by building, experimenting, and understanding
          problems from first principles. My projects have involved developing
          AI-powered document retrieval systems, analyzing coordinated
          behaviour on social media, integrating computer vision with language
          models, and designing automated data pipelines. I aim to grow as a
          versatile engineer who can take an idea from concept to
          implementation while continuously exploring new technologies and
          engineering challenges.
        </p>
      </div>
    </section>
  )
}
