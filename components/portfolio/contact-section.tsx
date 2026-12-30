import { ArrowUpRight, Linkedin, Mail } from "lucide-react"

export function ContactSection() {
  return (
    <section id="contact" className="scroll-mt-24">
      <div className="sticky top-0 z-20 -mx-6 mb-4 bg-background/80 px-6 py-5 backdrop-blur lg:sr-only">
        <h2 className="text-sm font-bold uppercase tracking-widest text-foreground">
          Contact
        </h2>
      </div>
      <div className="flex flex-col gap-3 text-sm leading-relaxed text-muted-foreground">
        <p>
          For questions about my work or collaborations, you can reach me by
          email or connect with me on LinkedIn.
        </p>
        <div className="flex flex-col gap-3">
          <a
            href="mailto:abhinashyadav3339@gmail.com"
            className="inline-flex w-fit items-center gap-2 font-medium text-foreground transition-colors hover:text-accent"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            abhinashyadav3339@gmail.com
          </a>
          <a
            href="https://www.linkedin.com/in/abhinash-yadav-61862b3a1/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-2 font-medium text-foreground transition-colors hover:text-accent"
          >
            <Linkedin className="h-4 w-4" aria-hidden="true" />
            LinkedIn profile
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
