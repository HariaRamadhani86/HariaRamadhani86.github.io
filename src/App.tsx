import { useCallback, useEffect, useRef, useState } from 'react';
import { CaseStudyModal } from './components/CaseStudyModal';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { PublicationSection } from './components/PublicationSection';
import { Toast } from './components/Toast';
import { PROFILE, PROJECTS, ProjectItem } from './data/portfolio';

export function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
      toastTimerRef.current = null;
    }, 2600);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const copyText = useCallback(
    async (text: string, successMessage: string) => {
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(text);
        } else {
          const area = document.createElement('textarea');
          area.value = text;
          area.style.position = 'fixed';
          area.style.opacity = '0';
          document.body.appendChild(area);
          area.select();
          document.execCommand('copy');
          document.body.removeChild(area);
        }
        showToast(successMessage);
      } catch {
        showToast('Gagal menyalin otomatis. Silakan salin manual.');
      }
    },
    [showToast],
  );

  const handleSelectProject = useCallback((project: ProjectItem, triggerEl: HTMLElement | null) => {
    lastTriggerRef.current = triggerEl;
    setSelectedProject(project);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedProject(null);
    const trigger = lastTriggerRef.current;
    if (trigger) {
      window.requestAnimationFrame(() => trigger.focus());
    }
  }, []);

  const handleOpenSiMbek = useCallback(
    (triggerEl: HTMLElement | null) => {
      const siMbek = PROJECTS.find((p) => p.id === 'si-mbek');
      if (siMbek) handleSelectProject(siMbek, triggerEl);
    },
    [handleSelectProject],
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] text-[#111827]">
      <a
        href="#konten-utama"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[80] focus:rounded-lg focus:bg-[#0F172A] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Lewati ke konten utama
      </a>

      <Navbar />

      <main id="konten-utama" className="flex-1">
        <Hero />
        <ProjectsSection projects={PROJECTS} onSelectProject={handleSelectProject} />
        <ExperienceSection />
        <PublicationSection onOpenSiMbek={handleOpenSiMbek} />
      </main>

      <Footer onCopyEmail={() => copyText(PROFILE.email, 'Tersalin')} />

      <CaseStudyModal project={selectedProject} onClose={handleCloseModal} />
      <Toast message={toastMessage} />
    </div>
  );
}

export default App;
