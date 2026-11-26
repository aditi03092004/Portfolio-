import HeroSection from "../components/HeroSection";
import AboutSection from "../components/AboutSection";
import EducationSection from "../components/EducationSection";
import AchievementsSection from "../components/AchievementsSection";
import ProjectsSection from "../components/ProjectsSection";
import ResearchSection from "../components/ResearchSection";
import SkillsSection from "../components/SkillsSection";
import ExperienceSection from "../components/ExperienceSection";
import ContactSection from "../components/ContactSection";

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <AboutSection />
      <EducationSection />
      <AchievementsSection />
      <ProjectsSection />
      <ResearchSection />
      <SkillsSection />
      <ExperienceSection />
      <ContactSection />
    </main>
  );
}
