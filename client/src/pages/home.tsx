import { type FunctionComponent } from "react";
import Navigation from "@/components/navigation";
import HeroSection from "@/components/hero-section";
import AboutSection from "@/components/about-section";
import ProjectsSection from "@/components/projects-section";
import SkillsSection from "@/components/skills-section";
import ExperienceSection from "@/components/experience-section";
import OpenSourceSection from "@/components/open-source-section";
import BlogSection from "@/components/blog-section";
import AchievementsSection from "@/components/achievements-section";
import ContactSection from "@/components/contact-section";
import Footer from "@/components/footer";
import { themeConfig, type SectionKey } from "@/config/themeConfig";

const SECTION_COMPONENTS: Record<SectionKey, FunctionComponent> = {
  about: AboutSection,
  projects: ProjectsSection,
  experience: ExperienceSection,
  skills: SkillsSection,
  openSource: OpenSourceSection,
  writing: BlogSection,
  achievements: AchievementsSection,
  contact: ContactSection,
};

const Home = () => {
  return (
    <div className="min-h-screen relative">
      <Navigation />
      <main>
        <HeroSection />
        {themeConfig.sectionsOrder.map((key) => {
          const Section = SECTION_COMPONENTS[key];
          if (!Section) return null;
          return <Section key={key} />;
        })}
      </main>
      <Footer />
    </div>
  );
};

export default Home;
