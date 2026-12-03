import { Navigate, Route, Routes } from 'react-router-dom';
import { AboutSection } from '../features/about/components/AboutSection';
import { ContactSection } from '../features/contact/components/ContactSection';
import { EducationSection } from '../features/education/components/EducationSection';
import { ExperienceSection } from '../features/experience/components/ExperienceSection';
import { HeroSection } from '../features/home/components/HeroSection';
import { ProjectsSection } from '../features/projects/components/ProjectsSection';
import { SkillsSection } from '../features/skills/components/SkillsSection';

function PortfolioPage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      <SkillsSection />
      <ProjectsSection />
      <EducationSection />
      <ContactSection />
    </>
  );
}

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<PortfolioPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
