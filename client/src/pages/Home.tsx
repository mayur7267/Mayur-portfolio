import { Navigation } from "@/components/Navigation";
import { HeroSection } from "@/components/sections/HeroSection";
import { HeroScrollDemo } from "@/components/HeroScrollDemo";
import { AboutSection } from "@/components/sections/AboutSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { EducationSection } from "@/components/sections/EducationSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950">
      <Navigation />
      <main>
        <HeroSection />
        <HeroScrollDemo />
        <section id="about">
          <AboutSection />
        </section>
        <ProjectsSection />
        <section id="experience">
          <ExperienceSection />
        </section>
        <SkillsSection />
        <EducationSection />
        <ContactSection />
      </main>
    </div>
  );
}
