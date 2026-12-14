import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { WORK_EXPERIENCE } from '../data/portfolio';
import { trackEvent } from '../utils/analytics';
import EditorialImage from './EditorialImage';

export default function WorkExPage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = WORK_EXPERIENCE.length;

  const selectExperience = useCallback(
    (nextIndex: number, method: 'stepper' | 'arrow_button' | 'keyboard') => {
      if (nextIndex === activeIndex || nextIndex < 0 || nextIndex >= total) return;
      const item = WORK_EXPERIENCE[nextIndex];
      trackEvent('experience_select', {
        experience_id: item.id,
        company: item.company,
        role: item.role,
        experience_index: item.index,
        selection_method: method,
      });
      setActiveIndex(nextIndex);
    },
    [activeIndex, total]
  );

  const goPrev = useCallback(
    (method: 'arrow_button' | 'keyboard' = 'arrow_button') => {
      const nextIndex = activeIndex === 0 ? total - 1 : activeIndex - 1;
      selectExperience(nextIndex, method);
    },
    [activeIndex, total, selectExperience]
  );

  const goNext = useCallback(
    (method: 'arrow_button' | 'keyboard' = 'arrow_button') => {
      const nextIndex = activeIndex === total - 1 ? 0 : activeIndex + 1;
      selectExperience(nextIndex, method);
    },
    [activeIndex, total, selectExperience]
  );

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') goPrev('keyboard');
      if (e.key === 'ArrowRight') goNext('keyboard');
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [goPrev, goNext]);

  const current = WORK_EXPERIENCE[activeIndex];

  return (
    <div className="space-y-12 pb-20">
      {/* Top tagline & description */}
      <section className="relative overflow-hidden rounded-3xl bg-[#14141A] p-7 sm:p-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 -right-10 h-44 w-44 rounded-full bg-[#e03f0d]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-4 right-32 hidden h-14 w-28 rounded-full bg-[#2fc457] sm:block"
        />
        <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold text-[#e03f0d]">Work Experience</p>
            <h1 className="text-3xl font-bold leading-tight tracking-tight text-[#F4F4F5] sm:text-5xl">
              From juggling 5 client launches to leading AI-powered analytics.
            </h1>
          </div>
          <p className="max-w-md text-[15px] leading-relaxed text-[#D4D4D8]">
            Swipe or click sideways through the chapters that shaped my career across SaaS insurance, healthcare, and finance.
          </p>
        </div>
      </section>

      {/* Carousel Controls & Company Stepper */}
      <section aria-label="Work experience horizontal carousel" className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1.5 rounded-2xl bg-[#14141A] p-1.5">
            {WORK_EXPERIENCE.map((item, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => selectExperience(idx, 'stepper')}
                  className={`rounded-xl px-4 py-2 text-xs font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#e03f0d] text-white'
                      : 'text-[#A1A1AA] hover:bg-[#1E1E26] hover:text-[#F4F4F5]'
                  }`}
                >
                  <span className="mr-1.5 font-mono tabular-nums opacity-85">{item.index}</span>
                  <span>{item.company.replace(' Pvt. Ltd.', '')}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3">
            <span className="rounded-xl bg-[#18181F] px-3 py-2 font-mono text-xs text-[#F4F4F5] tabular-nums">
              {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => goPrev('arrow_button')}
                aria-label="Previous work experience"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#1A1A22] text-[#F4F4F5] transition-colors hover:bg-[#e03f0d] hover:text-white cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => goNext('arrow_button')}
                aria-label="Next work experience"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#1A1A22] text-[#F4F4F5] transition-colors hover:bg-[#e03f0d] hover:text-white cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal sliding viewport */}
        <div className="overflow-hidden rounded-3xl bg-[#14141A]">
          <div
            className="flex transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={{ transform: `translateX(-${activeIndex * 100}%)` }}
          >
            {WORK_EXPERIENCE.map((item) => (
              <article
                key={item.id}
                className="grid w-full shrink-0 grid-cols-1 items-stretch lg:grid-cols-12"
              >
                {/* One image per company block */}
                <div className="relative min-h-[280px] overflow-hidden bg-[#101014] lg:col-span-6 lg:min-h-[480px]">
                  <EditorialImage
                    src={item.image}
                    alt={item.imageAlt}
                    title={item.company}
                    className="h-full w-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"
                  />
                  <div className="absolute inset-x-6 bottom-6 flex items-end justify-between gap-4">
                    <div>
                      <p className="font-mono text-xs font-semibold text-[#e03f0d] tabular-nums">
                        {item.period}
                      </p>
                      <p className="text-xl font-bold text-[#F4F4F5]">{item.company}</p>
                    </div>
                    <p className="rounded-lg bg-[#1A1A22]/90 px-3 py-1 text-xs text-[#D4D4D8]">
                      {item.location}
                    </p>
                  </div>
                </div>

                {/* Description of the work done */}
                <div className="flex flex-col justify-between space-y-6 p-6 sm:p-10 lg:col-span-6">
                  <div className="space-y-5">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#A1A1AA]">
                      <span className="font-mono font-semibold text-[#e03f0d] tabular-nums">
                        {item.index}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{item.sector}</span>
                    </div>

                    <h2 className="text-2xl font-bold tracking-tight text-[#F4F4F5] sm:text-3xl">
                      {item.role}
                    </h2>

                    <p className="text-[15px] leading-relaxed text-[#D4D4D8]">{item.summary}</p>

                    <ul className="space-y-3 pt-2">
                      {item.highlights.map((bullet, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-3 text-sm leading-relaxed text-[#A1A1AA]"
                        >
                          <span
                            className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-sm bg-[#e03f0d]"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Solid contrast outcome block */}
                  <div className="rounded-2xl bg-[#F4F4F5] px-5 py-4 text-[#09090B]">
                    <p className="text-[11px] font-semibold text-[#52525B]">Highlight</p>
                    <p className="mt-0.5 text-sm font-bold">{item.impactMetric}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between text-xs text-[#71717A]">
          <span>Viewing: {current.role} at {current.company}</span>
          <span className="hidden sm:inline">Tip: Use ← / → arrow keys too</span>
        </div>
      </section>
    </div>
  );
}
