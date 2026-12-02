import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import { NAV_ITEMS } from './data/portfolioData';
import { useActiveSection } from './hooks/usePortfolioHooks';

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

export default function App() {
  const activeSection = useActiveSection(SECTION_IDS);

  return (
    <div className="fade-in-load min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      <Navbar activeSection={activeSection} />

      <main className="mx-auto w-full max-w-[1100px] px-6 sm:px-8">
        <Hero />
        <hr className="border-t border-[var(--border)]" />
        <AboutSection />
        <hr className="border-t border-[var(--border)]" />
        <SkillsSection />
        <hr className="border-t border-[var(--border)]" />
        <ProjectsSection />
        <hr className="border-t border-[var(--border)]" />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
