import { Header } from "@/components/portfolio/header"
import { AboutSection } from "@/components/portfolio/about-section"
import { SkillsSection } from "@/components/portfolio/skills-section"
import { ProjectsSection } from "@/components/portfolio/projects-section"
import { EducationSection } from "@/components/portfolio/education-section"
import { ContactSection } from "@/components/portfolio/contact-section"
import { Footer } from "@/components/portfolio/footer"
import { SpotlightWrapper } from "@/components/portfolio/spotlight-wrapper"

export default function Home() {
  return (
    <SpotlightWrapper>
      <div className="mx-auto min-h-screen max-w-screen-xl px-6 py-12 md:px-12 md:py-20 lg:flex lg:gap-4 lg:px-24 lg:py-0">
        <Header />
        <main className="flex flex-col gap-24 pt-6 lg:w-1/2 lg:py-24">
          <AboutSection />
          <EducationSection />
          <SkillsSection />
          <ProjectsSection />
          <ContactSection />
          <Footer />
        </main>
      </div>
    </SpotlightWrapper>
  )
}
