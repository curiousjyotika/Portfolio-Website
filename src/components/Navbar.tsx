import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Download, Menu, X } from 'lucide-react';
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

const RESUME_OPTIONS = [
  PROFILE.resumes.businessAnalysis,
  PROFILE.resumes.product,
];

export default function Navbar({ activePage, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [resumeMenuOpen, setResumeMenuOpen] = useState(false);
  const [mobileResumeOpen, setMobileResumeOpen] = useState(false);
  const resumeDropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!resumeMenuOpen) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (
        resumeDropdownRef.current &&
        !resumeDropdownRef.current.contains(e.target as Node)
      ) {
        setResumeMenuOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setResumeMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [resumeMenuOpen]);

  const handleSelect = (page: PageId) => {
    onNavigate(page);
    setMobileOpen(false);
    setResumeMenuOpen(false);
    setMobileResumeOpen(false);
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
          <div ref={resumeDropdownRef} className="relative hidden sm:block">
            <button
              type="button"
              onClick={() => setResumeMenuOpen((prev) => !prev)}
              aria-haspopup="menu"
              aria-expanded={resumeMenuOpen}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#e03f0d] px-4 py-2 text-xs font-semibold text-white transition-all duration-150 hover:bg-[#ff4e17] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e03f0d] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Resume</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-150 ${
                  resumeMenuOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {resumeMenuOpen && (
              <div
                role="menu"
                aria-label="Choose resume profile"
                className="absolute right-0 mt-2.5 w-72 overflow-hidden rounded-2xl border border-white/10 bg-[#14141A] p-2 shadow-2xl"
              >
                <div className="flex flex-col gap-1">
                  {RESUME_OPTIONS.map((option) => (
                    <a
                      key={option.id}
                      role="menuitem"
                      href={option.url}
                      download={option.downloadName}
                      onClick={() => {
                        trackEvent('resume_click', {
                          link_location: 'navbar_desktop',
                          resume_profile: option.id,
                          file_name: option.fileName,
                        });
                        setResumeMenuOpen(false);
                      }}
                      className="group flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition-colors hover:bg-[#1E1E26] focus-visible:outline-2 focus-visible:outline-[#e03f0d]"
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-[#F4F4F5] group-hover:text-white">
                          {option.label}
                        </p>
                        <p className="mt-0.5 text-[11px] text-[#A1A1AA]">
                          {option.meta}
                        </p>
                      </div>
                      <Download
                        className="h-4 w-4 shrink-0 text-[#e03f0d] transition-transform duration-150 group-hover:translate-y-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              setMobileOpen((prev) => !prev);
              setMobileResumeOpen(false);
            }}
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

            <div className="mt-2 space-y-2">
              <button
                type="button"
                onClick={() => setMobileResumeOpen((prev) => !prev)}
                aria-expanded={mobileResumeOpen}
                className="flex w-full items-center justify-between rounded-xl bg-[#F4F4F5] px-4 py-2.5 text-sm font-semibold text-[#09090B] cursor-pointer"
              >
                <span>Resume</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-150 ${
                    mobileResumeOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {mobileResumeOpen && (
                <div className="flex flex-col gap-1.5 rounded-2xl bg-[#141419] p-2">
                  {RESUME_OPTIONS.map((option) => (
                    <a
                      key={option.id}
                      href={option.url}
                      download={option.downloadName}
                      onClick={() => {
                        trackEvent('resume_click', {
                          link_location: 'navbar_mobile',
                          resume_profile: option.id,
                          file_name: option.fileName,
                        });
                        setMobileResumeOpen(false);
                        setMobileOpen(false);
                      }}
                      className="flex items-center justify-between gap-3 rounded-xl bg-[#1B1B23] px-3.5 py-2.5 text-left transition-colors hover:bg-[#23232D]"
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-[#F4F4F5]">
                          {option.label}
                        </p>
                        <p className="mt-0.5 text-[11px] text-[#A1A1AA]">
                          {option.meta}
                        </p>
                      </div>
                      <Download
                        className="h-4 w-4 shrink-0 text-[#e03f0d]"
                        aria-hidden="true"
                      />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
