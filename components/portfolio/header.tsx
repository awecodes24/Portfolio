"use client"

import { ArrowUpRight, Download, Github, Linkedin, Mail } from "lucide-react"
import { useEffect, useState } from "react"
import { ThemeToggle } from "@/components/portfolio/theme-toggle"

const navItems = [
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
]

const socialLinks = [
  {
    icon: Linkedin,
    href: "https://www.linkedin.com/in/abhinash-yadav-61862b3a1/",
    label: "LinkedIn",
    external: true,
  },
  {
    icon: Mail,
    href: "mailto:abhinashyadav3339@gmail.com",
    label: "Email",
    external: false,
  },
]

export function Header() {
  const [activeSection, setActiveSection] = useState("about")

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      { rootMargin: "-35% 0px -55% 0px" }
    )

    document.querySelectorAll("section[id]").forEach((section) => {
      observer.observe(section)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <header className="flex flex-col justify-between lg:sticky lg:top-0 lg:h-screen lg:w-1/2 lg:px-12 lg:py-24 xl:px-24">
      <div className="relative">
        <div className="flex flex-col gap-4 pr-12">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Abhinash Kumar Yadav
          </h1>
          <p className="text-base font-medium leading-relaxed text-accent sm:text-lg">
            Computer Engineering Student{" "}
            <span className="text-muted-foreground">|</span> Software
            Engineering &amp; Applied AI
          </p>
          <p className="max-w-lg leading-relaxed text-muted-foreground">
            I build practical software systems that combine backend
            engineering, data processing, and artificial intelligence. I enjoy
            understanding how technology works beneath the surface and turning
            complex ideas into useful, working applications.
          </p>
          <div className="mt-2 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-md bg-accent px-4 py-2 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              View Projects
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="/resume.pdf"
              download
              className="inline-flex items-center gap-2 rounded-md border border-border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              Download Resume
              <Download className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="https://github.com/awecodes24"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              GitHub
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="absolute right-0 top-0">
          <ThemeToggle />
        </div>

        <nav className="mt-12 hidden lg:block" aria-label="In-page navigation">
          <ul className="flex flex-col gap-4">
            {navItems.map((item) => {
              const isActive = activeSection === item.href.slice(1)

              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-current={isActive ? "location" : undefined}
                    className="group flex items-center gap-3 text-sm font-medium uppercase tracking-widest transition-colors"
                  >
                    <span
                      className={`inline-block h-px transition-all duration-300 ${
                        isActive
                          ? "w-16 bg-foreground"
                          : "w-8 bg-muted-foreground/40 group-hover:w-16 group-hover:bg-foreground"
                      }`}
                    />
                    <span
                      className={`transition-colors duration-300 ${
                        isActive
                          ? "text-foreground"
                          : "text-muted-foreground group-hover:text-foreground"
                      }`}
                    >
                      {item.label}
                    </span>
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>
      </div>

      <ul className="mt-8 flex items-center gap-5 lg:mt-0" aria-label="Social links">
        {socialLinks.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noopener noreferrer" : undefined}
              className="text-muted-foreground transition-colors hover:text-foreground"
              aria-label={link.label}
            >
              <link.icon className="h-5 w-5" />
            </a>
          </li>
        ))}
      </ul>
    </header>
  )
}
