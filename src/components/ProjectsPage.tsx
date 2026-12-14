import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { PROJECTS } from '../data/portfolio';
import { trackEvent } from '../utils/analytics';
import EditorialImage from './EditorialImage';

export default function ProjectsPage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});
  const startedVideosRef = useRef<Set<string>>(new Set());
  const completedVideosRef = useRef<Set<string>>(new Set());
  const total = PROJECTS.length;

  const selectProject = useCallback(
    (nextIndex: number, method: 'rail' | 'arrow_button' | 'keyboard') => {
      if (nextIndex === activeIndex || nextIndex < 0 || nextIndex >= total) return;
      const project = PROJECTS[nextIndex];
      trackEvent('project_select', {
        project_id: project.id,
        project_title: project.title,
        project_index: project.index,
        selection_method: method,
      });
      setActiveIndex(nextIndex);
    },
    [activeIndex, total]
  );

  const goUp = useCallback(
    (method: 'arrow_button' | 'keyboard' = 'arrow_button') => {
      const nextIndex = activeIndex === 0 ? total - 1 : activeIndex - 1;
      selectProject(nextIndex, method);
    },
    [activeIndex, total, selectProject]
  );

  const goDown = useCallback(
    (method: 'arrow_button' | 'keyboard' = 'arrow_button') => {
      const nextIndex = activeIndex === total - 1 ? 0 : activeIndex + 1;
      selectProject(nextIndex, method);
    },
    [activeIndex, total, selectProject]
  );

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        goUp('keyboard');
      }
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        goDown('keyboard');
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [goUp, goDown]);

  // Pause inactive project videos when switching slides
  useEffect(() => {
    const activeId = PROJECTS[activeIndex]?.id;
    Object.entries(videoRefs.current).forEach(([id, el]) => {
      if (id !== activeId && el && !el.paused) {
        el.pause();
      }
    });
  }, [activeIndex]);

  const activeProject = PROJECTS[activeIndex];

  return (
    <div className="space-y-12 pb-20">
      {/* Top tagline & description matching Work Ex rhythm with solid shapes */}
      <section className="relative overflow-hidden rounded-3xl bg-[#14141A] p-7 sm:p-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-12 -right-8 h-44 w-44 rounded-3xl rotate-12 bg-[#e03f0d]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-6 right-40 hidden h-12 w-12 rounded-full bg-[#7dbadb] sm:block"
        />
        <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold text-[#e03f0d]">Selected Projects</p>
            <h1 className="text-3xl font-bold leading-tight tracking-tight text-[#F4F4F5] sm:text-5xl">
              Apps I built outside of work that I can use everyday. Just for fun.
            </h1>
          </div>
          <p className="max-w-md text-[15px] leading-relaxed text-[#D4D4D8]">
            Scroll vertically through two AI product builds—Meceo for structured root cause analysis and Better for adaptive daily habit coaching.
          </p>
        </div>
      </section>

      {/* Vertical Carousel Architecture */}
      <section aria-label="Projects vertical carousel" className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left Vertical Navigation Rail */}
        <div className="flex flex-col justify-between gap-6 lg:col-span-4">
          <div className="flex items-center justify-between">
            <span className="rounded-xl bg-[#18181F] px-3 py-2 font-mono text-xs text-[#F4F4F5] tabular-nums">
              {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => goUp('arrow_button')}
                aria-label="Previous project"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#1A1A22] text-[#F4F4F5] transition-colors hover:bg-[#e03f0d] hover:text-white cursor-pointer"
              >
                <ChevronUp className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => goDown('arrow_button')}
                aria-label="Next project"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#1A1A22] text-[#F4F4F5] transition-colors hover:bg-[#e03f0d] hover:text-white cursor-pointer"
              >
                <ChevronDown className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="space-y-2.5">
            {PROJECTS.map((proj, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => selectProject(idx, 'rail')}
                  className={`group flex w-full items-start gap-4 rounded-2xl p-4 text-left transition-all duration-150 cursor-pointer ${
                    isActive
                      ? 'bg-[#e03f0d] text-white'
                      : 'bg-[#14141A] text-[#F4F4F5] hover:bg-[#1D1D25]'
                  }`}
                >
                  <span
                    className={`font-mono text-xs font-semibold tabular-nums pt-0.5 ${
                      isActive ? 'text-white' : 'text-[#e03f0d]'
                    }`}
                  >
                    {proj.index}
                  </span>
                  <div className="min-w-0 flex-1 space-y-1">
                    <p className="truncate text-sm font-semibold">{proj.title}</p>
                    <p
                      className={`truncate text-xs ${
                        isActive ? 'text-white/85' : 'text-[#A1A1AA]'
                      }`}
                    >
                      {proj.category}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="hidden rounded-2xl bg-[#14141A] p-4 text-xs text-[#A1A1AA] lg:flex items-center justify-between">
            <span>Use ↑ / ↓ arrow keys to slide</span>
            <span className="h-2.5 w-2.5 rounded-full bg-[#e03f0d]" aria-hidden="true" />
          </div>
        </div>

        {/* Right Vertical Sliding Carousel Stage */}
        <div className="lg:col-span-8">
          <div className="relative h-[780px] overflow-hidden rounded-3xl bg-[#14141A] sm:h-[760px]">
            <div
              className="h-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
              style={{ transform: `translateY(-${activeIndex * 100}%)` }}
            >
              {PROJECTS.map((project) => (
                <article
                  key={project.id}
                  className="flex h-[780px] flex-col justify-between overflow-y-auto sm:h-[760px]"
                >
                  {/* Visual media top section: Video player when walkthrough exists, else editorial image */}
                  {project.video ? (
                    <div className="relative h-[280px] shrink-0 overflow-hidden bg-[#09090B] sm:h-[340px]">
                      <video
                        ref={(el) => {
                          videoRefs.current[project.id] = el;
                        }}
                        src={project.video}
                        poster={project.image}
                        controls
                        playsInline
                        preload="metadata"
                        onPlay={() => {
                          if (!startedVideosRef.current.has(project.id)) {
                            startedVideosRef.current.add(project.id);
                            trackEvent('project_video_start', {
                              project_id: project.id,
                              project_title: project.title,
                            });
                          }
                        }}
                        onEnded={() => {
                          if (!completedVideosRef.current.has(project.id)) {
                            completedVideosRef.current.add(project.id);
                            trackEvent('project_video_complete', {
                              project_id: project.id,
                              project_title: project.title,
                            });
                          }
                        }}
                        aria-label={`${project.title} walkthrough video`}
                        className="h-full w-full bg-[#09090B] object-contain"
                      >
                        Your browser does not support embedded video playback.
                      </video>
                    </div>
                  ) : (
                    <div className="relative h-[250px] shrink-0 overflow-hidden bg-[#101014] sm:h-[290px]">
                      <EditorialImage
                        src={project.image}
                        alt={project.imageAlt}
                        title={project.title}
                        className="h-full w-full object-cover"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"
                      />
                      <div className="absolute inset-x-6 bottom-5 flex items-end justify-between gap-4">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 text-xs text-[#E4E4E7]">
                            <span className="font-mono font-semibold text-[#e03f0d] tabular-nums">
                              {project.index}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{project.category}</span>
                          </div>
                          <h2 className="text-xl font-bold tracking-tight text-[#F4F4F5] sm:text-2xl">
                            {project.title}
                          </h2>
                        </div>
                        <span className="rounded-lg bg-[#1A1A22] px-3 py-1 font-mono text-xs text-[#F4F4F5] tabular-nums">
                          {project.year}
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Description & impact details */}
                  <div className="flex flex-1 flex-col justify-between space-y-5 p-6 sm:p-8">
                    <div className="space-y-4">
                      {project.video && (
                        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
                          <div className="space-y-1">
                            <div className="flex items-center gap-2 text-xs text-[#A1A1AA]">
                              <span className="font-mono font-semibold text-[#e03f0d] tabular-nums">
                                {project.index}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span>{project.category}</span>
                            </div>
                            <h2 className="text-xl font-bold tracking-tight text-[#F4F4F5] sm:text-2xl">
                              {project.title}
                            </h2>
                          </div>
                          <span className="shrink-0 rounded-lg bg-[#1A1A22] px-3 py-1 font-mono text-xs text-[#F4F4F5] tabular-nums">
                            {project.year}
                          </span>
                        </div>
                      )}

                      <p className="text-lg font-semibold text-[#F4F4F5]">
                        {project.tagline}
                      </p>
                      <p className="text-sm leading-relaxed text-[#D4D4D8] sm:text-[15px]">
                        {project.description}
                      </p>

                      <ul className="space-y-2.5 pt-2">
                        {project.outcomes.map((outcome, i) => (
                          <li key={i} className="flex items-start gap-3 text-sm text-[#D4D4D8]">
                            <span
                              className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-[#e03f0d]"
                              aria-hidden="true"
                            />
                            <span>{outcome}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Zero-pill stack list with typographic separators */}
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 rounded-2xl bg-[#1B1B23] px-4 py-3 text-xs text-[#A1A1AA]">
                      <span className="font-semibold text-[#e03f0d]">Built with</span>
                      {project.stack.map((tech, idx) => (
                        <span key={tech} className="inline-flex items-center gap-2.5">
                          <span className="text-[#F4F4F5]">{tech}</span>
                          {idx < project.stack.length - 1 && (
                            <span aria-hidden="true" className="text-[#52525B]">
                              ·
                            </span>
                          )}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between text-xs text-[#71717A]">
            <span>Focused: {activeProject.title}</span>
            <span className="font-mono tabular-nums">{activeProject.year}</span>
          </div>
        </div>
      </section>
    </div>
  );
}
