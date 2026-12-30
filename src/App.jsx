import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProjectsSection from './components/ProjectsSection';
import SkillsSection from './components/SkillsSection';
import EducationSection from './components/EducationSection';
import ContactSection from './components/ContactSection';

export default function App() {
  return (
    <MotionConfig reducedMotion="never">
      <div className="min-h-screen bg-canvas text-ink">
        <Navbar />
        <main>
          <Hero />
          <ProjectsSection />
          <SkillsSection />
          <EducationSection />
          <ContactSection />
        </main>
      </div>
    </MotionConfig>
  );
}
