"use client"

import { Github, Linkedin, Twitter, Mail } from "lucide-react"
import { useState, useEffect } from "react"

const navItems = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
]

const socialLinks = [
  { icon: Github, href: "https://github.com", label: "GitHub" },
  { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
  { icon: Twitter, href: "https://twitter.com", label: "X (Twitter)" },
  { icon: Mail, href: "mailto:hello@alexchen.dev", label: "Email" },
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
      { rootMargin: "-40% 0px -55% 0px" }
    )

    const sections = document.querySelectorAll("section[id]")
    sections.forEach((section) => observer.observe(section))

    return () => observer.disconnect()
  }, [])

  return (
    <header className="flex flex-col justify-between lg:sticky lg:top-0 lg:h-screen lg:w-1/2 lg:py-24 lg:px-12 xl:px-24">
      <div className="flex flex-col gap-4">
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          Abhinash Kumar Yadav
        </h1>
        <h2 className="text-lg font-medium text-accent">
          Computer Engineering Student
        </h2>
        <p className="max-w-xs text-muted-foreground leading-relaxed">
          I build accessible, high-performance web experiences with meticulous
          attention to detail.
        </p>

        <nav className="mt-12 hidden lg:block" aria-label="In-page navigation">
          <ul className="flex flex-col gap-4">
            {navItems.map((item) => {
              const isActive = activeSection === item.href.slice(1)
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="group flex items-center gap-3 text-sm font-medium tracking-widest uppercase transition-colors"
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
              target="_blank"
              rel="noopener noreferrer"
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
