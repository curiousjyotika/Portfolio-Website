import { useState } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { PageId, PROFILE } from '../data/portfolio';
import { trackEvent } from '../utils/analytics';
import EditorialImage from './EditorialImage';
import IntroVideoPlayer from './IntroVideoPlayer';

interface MeetPageProps {
  onNavigate: (page: PageId) => void;
}

const FUN_CARDS = [
  {
    title: 'At 10 AM',
    body: 'Translating tricky business nuances and rules into clear documentation and user stories engineers actually understand.',
  },
  {
    title: 'At 3 PM',
    body: 'Working with engineers, QA, and executives to report KPIs driving business decisions.',
  },
  {
    title: 'At 8 PM',
    body: 'Chasing 12 books a year, throwing darts, or sketching product ideas on dot-grid paper.',
  },
];

export default function MeetPage({ onNavigate }: MeetPageProps) {
  const [activeVibe, setActiveVibe] = useState(0);

  return (
    <div className="space-y-16 pb-20">
      {/* Hero Split: Left copy + Right portrait framed with bold solid geometric shapes */}
      <section className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col justify-between space-y-8 rounded-3xl bg-[#14141A] p-7 sm:p-10 lg:col-span-7">
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#A1A1AA]">
              <span className="text-[#e03f0d] font-semibold">{PROFILE.role}</span>
              <span aria-hidden="true">·</span>
              <span>{PROFILE.certification}</span>
              <span aria-hidden="true">·</span>
              <span>{PROFILE.location}</span>
            </div>

            <h1 className="max-w-2xl text-3xl font-bold leading-[1.14] tracking-tight text-[#F4F4F5] sm:text-5xl">
              {PROFILE.tagline}
            </h1>

            <div className="max-w-[62ch] space-y-4 text-[15px] leading-[1.7] text-[#D4D4D8]">
              {PROFILE.bioParagraphs.map((para, index) => (
                <p key={index}>{para}</p>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              type="button"
              onClick={() => {
                trackEvent('cta_click', {
                  cta_label: 'See Work Ex',
                  cta_location: 'meet_hero',
                  destination_page: 'work',
                });
                onNavigate('work');
              }}
              className="inline-flex items-center gap-2 rounded-xl bg-[#e03f0d] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#ff4e17] active:scale-95 cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>See Work Ex</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => {
                trackEvent('cta_click', {
                  cta_label: 'Say Hello',
                  cta_location: 'meet_hero',
                  destination_page: 'contact',
                });
                onNavigate('contact');
              }}
              className="inline-flex items-center gap-2 rounded-xl bg-[#F4F4F5] px-6 py-3.5 text-sm font-semibold text-[#09090B] transition-all duration-150 hover:bg-white active:scale-95 cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Say Hello</span>
            </button>
          </div>
        </div>

        <div className="relative lg:col-span-5">
          {/* Playful solid geometric offset shapes behind portrait */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-3 -right-3 h-28 w-28 rounded-full bg-[#e03f0d]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-3 -left-3 h-24 w-36 rounded-3xl bg-[#7dbadb]"
          />
          <div className="relative h-full min-h-[380px] overflow-hidden rounded-3xl bg-[#1A1A22]">
            <EditorialImage
              src={PROFILE.portrait}
              alt="Playful graphic editorial portrait of Jyotika Sawlani"
              title={PROFILE.name}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Solid Color-Blocked 4-Column Metric Tiles */}
      <section aria-label="Career highlights">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {PROFILE.metrics.map((metric, idx) => {
            const tileStyles = [
              'bg-[#e03f0d] text-white',
              'bg-[#17171F] text-[#F4F4F5]',
              'bg-[#F4F4F5] text-[#09090B]',
              'bg-[#1E1E28] text-[#F4F4F5]',
            ][idx % 4];
            const subStyles = [
              'text-white/85',
              'text-[#A1A1AA]',
              'text-[#52525B]',
              'text-[#A1A1AA]',
            ][idx % 4];

            return (
              <div
                key={metric.label}
                className={`flex flex-col justify-between rounded-3xl p-6 transition-transform duration-200 hover:-translate-y-1 ${tileStyles}`}
              >
                <p className="text-3xl font-bold tracking-tight tabular-nums sm:text-4xl">
                  {metric.value}
                </p>
                <p className={`mt-3 text-xs font-medium sm:text-sm ${subStyles}`}>{metric.label}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Playful Interactive "Day in the Life" Solid Selector + Credentials */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="flex flex-col justify-between rounded-3xl bg-[#14141A] p-7 sm:p-8 lg:col-span-6">
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold tracking-tight text-[#F4F4F5]">
                How my day usually flows
              </h2>
              <Sparkles className="h-4 w-4 text-[#e03f0d]" aria-hidden="true" />
            </div>

            <div className="flex items-center gap-2 rounded-xl bg-[#0D0D11] p-1.5">
              {FUN_CARDS.map((card, i) => (
                <button
                  key={card.title}
                  type="button"
                  onClick={() => setActiveVibe(i)}
                  className={`flex-1 rounded-lg px-3 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    activeVibe === i
                      ? 'bg-[#e03f0d] text-white'
                      : 'text-[#A1A1AA] hover:text-[#F4F4F5]'
                  }`}
                >
                  {card.title}
                </button>
              ))}
            </div>

            <p className="min-h-[64px] text-base leading-relaxed text-[#F4F4F5]">
              {FUN_CARDS[activeVibe].body}
            </p>
          </div>

          <div className="mt-6 flex items-center gap-2.5 pt-4 border-t border-white/10">
            <span className="inline-block h-3 w-8 rounded-full bg-[#e03f0d]" aria-hidden="true" />
            <span className="inline-block h-3 w-3 rounded-full bg-[#2fc457]" aria-hidden="true" />
            <span className="inline-block h-3 w-3 rounded-full bg-[#7dbadb]" aria-hidden="true" />
            <span className="inline-block h-3 w-3 rounded-full bg-[#f283a2]" aria-hidden="true" />
            <span className="ml-auto text-xs text-[#A1A1AA]">CSPO · Engineer · Analyst</span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6">
          <div className="rounded-3xl bg-[#1A1A23] p-6 space-y-4">
            <div className="h-3 w-10 rounded-full bg-[#e03f0d]" aria-hidden="true" />
            <h2 className="text-base font-semibold text-[#F4F4F5]">Credentials</h2>
            <ul className="space-y-2.5 text-sm text-[#D4D4D8]">
              {PROFILE.credentials.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl bg-[#1A1A23] p-6 space-y-4">
            <div className="h-3 w-10 rounded-full bg-[#7dbadb]" aria-hidden="true" />
            <h2 className="text-base font-semibold text-[#F4F4F5]">Daily Toolkit</h2>
            <ul className="space-y-2.5 text-sm text-[#D4D4D8]">
              {PROFILE.coreToolkit.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Intro Video Player at the end */}
      <section className="space-y-6">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold text-[#e03f0d]">Quick Intro Video</p>
            <h2 className="text-2xl font-bold tracking-tight text-[#F4F4F5] sm:text-3xl">
              Sixty seconds intro.
            </h2>
          </div>
          <p className="text-sm text-[#A1A1AA]">
            Hit play or jump between chapters below.
          </p>
        </div>

        <IntroVideoPlayer />
      </section>
    </div>
  );
}
