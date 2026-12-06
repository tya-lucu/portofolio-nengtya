import { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'motion/react';
import { ProjectItem } from '@/src/config/projectsConfig';
import { PortfolioProvider } from '@/src/context/PortfolioContext';
import { AuroraBackground } from '@/src/components/AuroraBackground';
import { LoadingScreen } from '@/src/components/LoadingScreen';
import { CustomCursor } from '@/src/components/CustomCursor';
import { Navbar } from '@/src/components/Navbar';
import { Footer } from '@/src/components/Footer';
import { FloatingUtilities } from '@/src/components/FloatingUtilities';
import { ProjectDetailModal } from '@/src/components/ProjectDetailModal';
import { CvModal } from '@/src/components/CvModal';
import { PageShell } from '@/src/components/PageShell';
import { HeroSection } from '@/src/components/HeroSection';
import { AboutSection } from '@/src/components/AboutSection';
import { SkillsSection } from '@/src/components/SkillsSection';
import { ProjectsSection } from '@/src/components/ProjectsSection';
import { ExperienceSection } from '@/src/components/ExperienceSection';
import { ContactSection } from '@/src/components/ContactSection';
import { ProjectCaseStudyPage } from '@/src/pages/ProjectCaseStudyPage';

function AppContent() {
  const location = useLocation();
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined') {
      const saved = window.localStorage.getItem('tya-portfolio-theme');
      if (saved === 'dark' || saved === 'light') return saved;
    }
    return 'light';
  });
  const [isLoading, setIsLoading] = useState(true);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [isCvOpen, setIsCvOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    window.localStorage.setItem('tya-portfolio-theme', theme);
  }, [theme]);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 720);
    return () => clearTimeout(timer);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <div className="relative flex min-h-screen flex-col">
      <AuroraBackground />
      <CustomCursor />
      <LoadingScreen isVisible={isLoading} />

      <Navbar
        onOpenCv={() => setIsCvOpen(true)}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <div className="flex-1">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route
              path="/"
              element={
                <PageShell>
                  <HeroSection />
                </PageShell>
              }
            />
            <Route
              path="/about"
              element={
                <PageShell>
                  <AboutSection />
                </PageShell>
              }
            />
            <Route
              path="/skills"
              element={
                <PageShell>
                  <SkillsSection />
                </PageShell>
              }
            />
            <Route
              path="/projects"
              element={
                <PageShell>
                  <ProjectsSection
                    onSelectProject={(project) => setSelectedProject(project)}
                  />
                </PageShell>
              }
            />
            <Route path="/project/:slug" element={<ProjectCaseStudyPage />} />
            <Route
              path="/experience"
              element={
                <PageShell>
                  <ExperienceSection />
                </PageShell>
              }
            />
            <Route
              path="/contact"
              element={
                <PageShell>
                  <ContactSection />
                </PageShell>
              }
            />
            <Route
              path="*"
              element={
                <PageShell>
                  <HeroSection />
                </PageShell>
              }
            />
          </Routes>
        </AnimatePresence>
      </div>

      <Footer />
      <FloatingUtilities theme={theme} onToggleTheme={toggleTheme} />

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <CvModal isOpen={isCvOpen} onClose={() => setIsCvOpen(false)} />
    </div>
  );
}

export default function App() {
  return (
    <PortfolioProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <AppContent />
      </BrowserRouter>
    </PortfolioProvider>
  );
}
