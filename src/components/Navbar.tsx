import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { PageId, PROFILE } from '../data/portfolio';
import { trackEvent } from '../utils/analytics';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'meet', label: 'Meet Jyotika' },
  { id: 'work', label: 'Work Ex' },
  { id: 'projects', label: 'Projects' },
  { id: 'ooo', label: 'OOO' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ activePage, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (page: PageId) => {
    onNavigate(page);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#09090B]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-6 py-4">
        {/* Zone 1: Wordmark with subtle solid geometric mark */}
        <button
          type="button"
          onClick={() => {
            if (activePage !== 'meet') {
              trackEvent('nav_click', {
                nav_item: 'brand_home',
                nav_location: 'brand_logo',
                destination_page: 'meet',
              });
            }
            handleSelect('meet');
          }}
          className="group flex items-center gap-2.5 text-left text-lg font-semibold tracking-tight text-[#F4F4F5] transition-colors hover:text-[#e03f0d] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e03f0d] whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span
            aria-hidden="true"
            className="inline-block h-3.5 w-3.5 rounded-sm bg-[#e03f0d] transition-transform duration-200 group-hover:rotate-45"
          />
          <span>{PROFILE.name}</span>
        </button>

        {/* Zone 2: Concise single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  if (item.id !== activePage) {
                    trackEvent('nav_click', {
                      nav_item: item.id,
                      nav_location: 'desktop_nav',
                      destination_page: item.id,
                    });
                  }
                  handleSelect(item.id);
                }}
                className={`relative py-1 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e03f0d] ${
                  isActive ? 'text-[#F4F4F5]' : 'text-[#A1A1AA] hover:text-[#F4F4F5]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-1 h-[3px] rounded-full bg-[#e03f0d] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Primary action + mobile menu button */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackEvent('resume_click', {
                link_location: 'navbar_desktop',
                file_name: 'Jyotika-Sawlani-SrBA_f7a8b7a0.pdf',
              })
            }
            className="hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-[#e03f0d] px-4 py-2 text-xs font-semibold text-white transition-all duration-150 hover:bg-[#ff4e17] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e03f0d] whitespace-nowrap shrink-0"
          >
            <span>Resume</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#18181F] text-[#F4F4F5] transition-colors hover:bg-[#e03f0d] md:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#09090B] px-6 py-4 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    if (item.id !== activePage) {
                      trackEvent('nav_click', {
                        nav_item: item.id,
                        nav_location: 'mobile_nav',
                        destination_page: item.id,
                      });
                    }
                    handleSelect(item.id);
                  }}
                  className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#e03f0d] text-white'
                      : 'bg-[#141419] text-[#A1A1AA] hover:bg-[#1C1C23] hover:text-[#F4F4F5]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && <span className="text-xs font-semibold">Here</span>}
                </button>
              );
            })}
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent('resume_click', {
                  link_location: 'navbar_mobile',
                  file_name: 'Jyotika-Sawlani-SrBA_f7a8b7a0.pdf',
                })
              }
              className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#F4F4F5] px-4 py-2.5 text-sm font-semibold text-[#09090B]"
            >
              <span>View Resume PDF</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
