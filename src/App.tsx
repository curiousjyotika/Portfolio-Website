import { useEffect, useRef, useState } from 'react';
import { PageId, PROFILE } from './data/portfolio';
import { trackEvent, trackVirtualPageView } from './utils/analytics';
import Navbar from './components/Navbar';
import MeetPage from './components/MeetPage';
import WorkExPage from './components/WorkExPage';
import ProjectsPage from './components/ProjectsPage';
import OooPage from './components/OooPage';
import ContactPage from './components/ContactPage';

export default function App() {
  const [activePage, setActivePage] = useState<PageId>('meet');
  const isFirstRenderRef = useRef(true);
  const lastTrackedPageRef = useRef<PageId>('meet');

  useEffect(() => {
    if (isFirstRenderRef.current) {
      isFirstRenderRef.current = false;
      return;
    }
    if (lastTrackedPageRef.current === activePage) return;
    lastTrackedPageRef.current = activePage;
    trackVirtualPageView(activePage);
  }, [activePage]);

  return (
    <div className="flex min-h-screen flex-col bg-[#09090B] text-[#F4F4F5]">
      <Navbar activePage={activePage} onNavigate={setActivePage} />

      <main className="mx-auto w-full max-w-[1200px] flex-1 px-6 pt-12 sm:pt-16">
        {activePage === 'meet' && <MeetPage onNavigate={setActivePage} />}
        {activePage === 'work' && <WorkExPage />}
        {activePage === 'projects' && <ProjectsPage />}
        {activePage === 'ooo' && <OooPage />}
        {activePage === 'contact' && <ContactPage />}
      </main>

      <footer className="border-t border-white/10 bg-[#09090B]">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-4 px-6 py-8 text-xs text-[#71717A] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.location}
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <a
              href={`mailto:${PROFILE.email}`}
              onClick={() =>
                trackEvent('contact_email_click', { link_location: 'footer' })
              }
              className="transition-colors hover:text-[#F4F4F5]"
            >
              {PROFILE.email}
            </a>
            <button
              type="button"
              onClick={() => {
                trackEvent('cta_click', {
                  cta_label: 'Get in touch',
                  cta_location: 'footer',
                  destination_page: 'contact',
                });
                setActivePage('contact');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-[#e03f0d] transition-colors hover:text-[#ff5722] cursor-pointer"
            >
              Get in touch
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
